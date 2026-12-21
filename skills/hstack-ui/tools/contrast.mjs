#!/usr/bin/env node
// hstack-ui: WCAG contrast check for a shadcn theme, or for color pairs you pass.
// Usage: node <skill>/tools/contrast.mjs app/globals.css      (checks :root and .dark theme pairs)
//        node <skill>/tools/contrast.mjs "#0a0d14" "#e9edf3"  (one pair)
// Exit 1 for failed or unchecked themes, 2 for unsupported direct input.
import { readFileSync } from "node:fs";

// Static sRGB estimate. Unsupported expressions require a rendered check.
function number(value, max = Infinity) {
  if (!/^[+-]?(?:\d+\.?\d*|\.\d+)$/.test(value)) return NaN;
  const n = Number(value);
  return Number.isFinite(n) && (max === Infinity || (n >= 0 && n <= max)) ? n : NaN;
}

function fraction(value, scale = 1) {
  return value.endsWith("%") ? number(value.slice(0, -1), 100) / 100 : number(value, scale) / scale;
}

function parse(input) {
  const value = input.trim().toLowerCase();
  if (/^#(?:[0-9a-f]{3,4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(value)) {
    let hex = value.slice(1);
    if (hex.length <= 4) hex = [...hex].map(x => x + x).join("");
    return hex.padEnd(8, "f").match(/../g).map(pair => parseInt(pair, 16) / 255);
  }
  const fn = value.match(/^(rgba?|hsla?|oklch)\(([^()]*)\)$/);
  const kind = fn?.[1] ?? "hsl";
  const body = (fn?.[2] ?? value).trim();
  let tokens, opacity;
  if (body.includes(",")) {
    if (!fn || kind === "oklch" || body.includes("/")) return null;
    tokens = body.split(",").map(x => x.trim());
    if (tokens.length === 4) opacity = tokens.pop();
  } else {
    const parts = body.split("/");
    if (parts.length > 2) return null;
    tokens = parts[0].trim().split(/\s+/);
    opacity = parts[1]?.trim();
  }
  if (tokens.length !== 3) return null;
  const alpha = fraction(opacity ?? "1");
  if (!Number.isFinite(alpha)) return null;
  let rgb;
  if (kind.startsWith("rgb")) {
    rgb = tokens.map(x => fraction(x, 255));
  } else if (kind.startsWith("hsl")) {
    if (!tokens[1].endsWith("%") || !tokens[2].endsWith("%")) return null;
    const h = (number(tokens[0].replace(/deg$/, "")) % 360 + 360) % 360;
    const s = fraction(tokens[1]), l = fraction(tokens[2]);
    const k = n => (n + h / 30) % 12, a = s * Math.min(l, 1 - l);
    rgb = [0, 8, 4].map(n => l - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1)));
  } else {
    const L = fraction(tokens[0]), C = number(tokens[1]), H = number(tokens[2].replace(/deg$/, "")) * Math.PI / 180;
    if (C < 0 || C > 1) return null;
    const a = C * Math.cos(H), b = C * Math.sin(H);
    const l_ = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
    const m_ = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
    const s_ = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
    const lin = [
      4.0767416621 * l_ - 3.3077115913 * m_ + 0.2309699292 * s_,
      -1.2684380046 * l_ + 2.6097574011 * m_ - 0.3413193965 * s_,
      -0.0041960863 * l_ - 0.7034186147 * m_ + 1.707614701 * s_,
    ];
    if (lin.some(v => v < -1e-6 || v > 1.000001)) return null;
    rgb = lin.map(v => v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055);
  }
  return rgb.every(Number.isFinite) ? [...rgb, alpha] : null;
}

function contrast(foreground, background) {
  const fg = parse(foreground), bg = parse(background);
  if (!fg || !bg || bg[3] !== 1) return null;
  const composite = fg.slice(0, 3).map((v, i) => v * fg[3] + bg[i] * (1 - fg[3]));
  return ratio(composite, bg.slice(0, 3));
}

const lum = (rgb) => { const [r, g, b] = rgb.map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const PAIRS = [
  ["foreground", "background", 4.5], ["muted-foreground", "background", 4.5], ["card-foreground", "card", 4.5],
  ["popover-foreground", "popover", 4.5], ["primary-foreground", "primary", 4.5], ["secondary-foreground", "secondary", 4.5],
  ["accent-foreground", "accent", 4.5], ["muted-foreground", "muted", 4.5], ["destructive", "background", 3], ["primary", "background", 3], ["ring", "background", 3],
];

let fail = 0;
let checked = 0;
const args = process.argv.slice(2);
if (args.length > 2) {
  console.error("Pass a CSS path or two colors.");
  process.exit(2);
}
if (args.length === 2) {
  const r = contrast(...args);
  if (r === null) {
    console.error("Unresolved color or translucent background. Check the rendered surface.");
    process.exit(2);
  }
  console.log(args.join(" on ") + ": " + r.toFixed(2) + ":1 " + (r >= 4.5 ? "ok (text)" : "FAIL (normal text)"));
  process.exit(r >= 4.5 ? 0 : 1);
}

// Resolve whole-token aliases only. Keep inherited aliases bound to their defining scope.
function resolve(vars, key, seen = new Set()) {
  if (seen.has(key)) return "";
  seen.add(key);
  const raw = vars.get(key) ?? "";
  const alias = raw.match(/^var\(\s*--([\w-]+)\s*\)$/);
  return alias ? resolve(vars, alias[1], seen) : raw;
}

const css = readFileSync(args[0] ?? "app/globals.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
const root = new Map(), dark = new Map();
for (const [, selector, declarations] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
  const selectors = selector.split(",").map(x => x.trim());
  for (const [scope, vars] of [[":root", root], [".dark", dark]]) {
    if (!selectors.includes(scope)) continue;
    for (const [, name, val] of declarations.matchAll(/(?:^|;)\s*--([\w-]+)\s*:\s*([^;]*)/g)) {
      vars.set(name, val.trim());
    }
  }
}
const inherited = new Map([...root.keys()].map(key => [key, resolve(root, key)]));
for (const [scope, vars] of [[":root", root], [".dark", new Map([...inherited, ...dark])]]) {
  if (scope === ".dark" && !dark.size) continue;
  for (const [fg, bg, min] of PAIRS) {
    if (!vars.has(fg) || !vars.has(bg)) continue;
    const r = contrast(resolve(vars, fg), resolve(vars, bg));
    if (r === null) {
      fail++;
      console.log(scope, fg, "on", bg, "FAIL (unresolved pair, check rendered colors)");
      continue;
    }
    checked++;
    const ok = r >= min;
    if (!ok) fail++;
    console.log(scope, fg, "on", bg, r.toFixed(2) + ":1", "(min " + min + ")", ok ? "ok" : "FAIL");
  }
}
if (checked === 0) { console.log("no color pairs found to check (expected --foreground/--background in :root or .dark) FAIL"); fail++; }
process.exit(fail ? 1 : 0);
