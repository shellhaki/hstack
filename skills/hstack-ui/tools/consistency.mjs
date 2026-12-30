#!/usr/bin/env node
// hstack-ui: find spacing, text sizes and breakpoints that are off the one scale.
// Usage: node <skill>/tools/consistency.mjs src [more paths]
//        --spacing 0,4,8,16   --type 12,14,16   --breakpoints 600,840   --json
// Reads source text only. An "off-scale: reason" comment on the same line accepts an exception.
// Exit 0 clean, 1 findings, 2 bad input or nothing to read.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const scales = {
  spacing: [0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96],
  type: [12, 14, 16, 20, 24, 32, 40, 48],
  breakpoints: [600, 840, 1200, 1600],
};
const STYLES = new Set([".css", ".scss", ".sass", ".less"]);
const MARKUP = new Set([".html", ".jsx", ".tsx", ".vue", ".svelte", ".astro",
  ".heex", ".ex", ".erb", ".php", ".twig", ".hbs", ".njk", ".cshtml", ".templ"]);
const SKIP = new Set(["node_modules", "dist", "build", "out", "coverage", "vendor", "deps", "_build"]);

function fail(message) {
  console.error(message);
  process.exit(2);
}

const paths = [];
let json = false;
const args = process.argv.slice(2);
while (args.length) {
  const arg = args.shift();
  const name = arg.replace(/^--/, "");
  if (arg === "--json") json = true;
  else if (arg.startsWith("--")) {
    if (!Object.hasOwn(scales, name)) fail(`unknown option ${arg}`);
    const raw = (args.shift() ?? "").split(",");
    const values = raw.map(Number);
    if (raw.some(x => !x.trim()) || values.some(x => !Number.isFinite(x) || x < 0)) fail(`${arg} needs numbers, for example 0,4,8`);
    scales[name] = values;
  } else paths.push(arg);
}
if (!paths.length) fail("usage: consistency.mjs <file or folder> [--spacing 0,4,8] [--type 12,14] [--breakpoints 600,840] [--json]");

const files = [];
function collect(path, named) {
  let info;
  try { info = statSync(path); } catch { return named ? fail(`cannot read ${path}`) : undefined; }
  if (info.isDirectory()) {
    for (const entry of readdirSync(path).sort()) {
      if (!entry.startsWith(".") && !SKIP.has(entry)) collect(join(path, entry), false);
    }
  } else if (STYLES.has(extname(path)) || MARKUP.has(extname(path))) files.push(path);
}
for (const path of paths) collect(path, true);
if (!files.length) fail("no style or markup files found");

const sources = files.map(path => ({ path, text: readFileSync(path, "utf8") }));

// Tailwind defaults in px. A project's own @theme values replace them.
// Every value given to a custom property, in any file, theme or media query.
const properties = new Map();
const text = { xs: 12, sm: 14, base: 16, lg: 18, xl: 20, "2xl": 24, "3xl": 30, "4xl": 36, "5xl": 48, "6xl": 60, "7xl": 72, "8xl": 96, "9xl": 128 };
let unit = 4;
function px(value) {
  const match = value.trim().match(/^([+-]?(?:\d+\.?\d*|\.\d+))(px|rem)?$/);
  if (!match || (!match[2] && Number(match[1]) !== 0)) return null;
  return Math.abs(Number(match[1])) * (match[2] === "rem" ? 16 : 1);
}
for (const { path, text: source } of sources) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, name, value] of css.matchAll(/(--[\w-]+)["']?\s*:\s*([^;}\n]+)/g)) {
    if (!properties.has(name)) properties.set(name, new Set());
    properties.get(name).add(value.trim());
  }
  if (!STYLES.has(extname(path))) continue;
  for (const [, name, value] of css.matchAll(/--text-([a-z0-9]+)\s*:\s*([^;}]+)/g)) {
    if (px(value) !== null) text[name] = px(value);
  }
  const base = css.match(/--spacing\s*:\s*([^;}]+)/);
  if (base && px(base[1])) unit = px(base[1]);
}

const findings = [];
const counts = { spacing: new Map(), type: new Map(), breakpoints: new Map() };
let unchecked = 0;
const close = (kind, value) => scales[kind].some(step => Math.abs(step - value) < 0.02);
function record(kind, value, where, sample) {
  const rounded = Math.round(value * 100) / 100;
  counts[kind].set(rounded, (counts[kind].get(rounded) ?? 0) + 1);
  if (!close(kind, value)) findings.push({ kind, px: rounded, ...where, sample });
}

// Split a shorthand on spaces, keeping calc(...) and var(...) whole.
function parts(value) {
  return value.replace(/!important/, "").match(/(?:[^\s()]+\([^()]*(?:\([^()]*\)[^()]*)*\)|[^\s()]+)/g) ?? [];
}
// Follow var(--token) to every value it can have. A token may point to another token.
function declaration(kind, value, where, sample, seen = []) {
  for (const part of parts(value)) {
    const size = px(part);
    if (size !== null) { record(kind, size, where, sample); continue; }
    const name = part.match(/^var\(\s*(--[\w-]+)/)?.[1];
    if (name && properties.has(name) && !seen.includes(name)) {
      for (const next of properties.get(name)) declaration(kind, next, where, seen.length ? sample : `${sample} (${name})`, [...seen, name]);
    } else if (/\d(?:px|rem)\b|var\(/.test(part)) unchecked++;
  }
}

const SPACE = /(?<![\w-])((?:margin|padding)(?:-(?:top|right|bottom|left|inline|block)(?:-(?:start|end))?)?|gap|row-gap|column-gap)\s*:\s*([^;{}]+)/g;
const SIZE = /(?<![\w-])font-size\s*:\s*([^;{}]+)/g;
const FONT = /(?<![\w-])font\s*:\s*([^;{}]+)/g;
const MEDIA = /@(?:media|container)[^{]*/g;
const WIDTH = /(?:min-width|max-width|width)\s*(?::|[<>]=?)\s*([\d.]+(?:px|rem|em))|([\d.]+(?:px|rem|em))\s*[<>]=?\s*width/g;
const CLASS = /(?<![\w-])-?(?:p|px|py|pt|pr|pb|pl|ps|pe|m|mx|my|mt|mr|mb|ml|ms|me|gap|gap-x|gap-y|space-x|space-y)-(\d+(?:\.\d+)?|px|\[[^\]\s]+\]|\(--[\w-]+\))(?![\w-])/g;
const TEXT = /(?<![\w-])text-(xs|sm|base|lg|[2-9]?xl|\[[\d.]+(?:px|rem)\])(?![\w-])/g;
const INLINE = /\b((?:margin|padding)(?:Top|Right|Bottom|Left|Inline|Block)?|gap|rowGap|columnGap|fontSize)\s*:\s*(?:(\d+(?:\.\d+)?)(?=\s*[,}\n])|["']([^"']+)["'])/g;

for (const { path, text: source } of sources) {
  const markup = MARKUP.has(extname(path));
  const raw = source.split("\n");
  // Blank comments but keep line numbers.
  const clean = source.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, x => x.replace(/[^\n]/g, " "));
  const starts = [0];
  for (let i = 0; i < clean.length; i++) if (clean[i] === "\n") starts.push(i + 1);
  function where(index) {
    let low = 0, high = starts.length - 1;
    while (low < high) {
      const middle = (low + high + 1) >> 1;
      if (starts[middle] <= index) low = middle; else high = middle - 1;
    }
    return /off-scale:[ \t]*\w/.test(raw[low]) ? null : { file: path, line: low + 1 };
  }
  function scan(pattern, visit) {
    for (const match of clean.matchAll(pattern)) {
      const at = where(match.index);
      if (at) visit(match, at, match[0].trim().replace(/\s+/g, " ").slice(0, 80));
    }
  }

  scan(MEDIA, (match, at, sample) => {
    for (const [, a, b] of match[0].matchAll(WIDTH)) {
      const width = (a ?? b).replace(/(?<=\d)em$/, "rem");
      if (match[0].startsWith("@container")) continue;
      // max-width: 599px and 599.98px are the lower side of a 600 breakpoint.
      const value = px(width);
      record("breakpoints", close("breakpoints", Math.ceil(value + 0.01)) ? Math.ceil(value + 0.01) : value, at, sample);
    }
  });
  scan(SPACE, (match, at, sample) => {
    if (!markup || !/["'`]/.test(match[2])) declaration("spacing", match[2], at, sample);
  });
  scan(SIZE, (match, at, sample) => declaration("type", match[1], at, sample));
  scan(FONT, (match, at, sample) => {
    // font: [style weight] size[/line-height] family. The size is the first part with a unit.
    const size = match[1].match(/(?:^|\s)([\d.]+(?:px|rem))(?=[\s/])/);
    if (size) record("type", px(size[1]), at, sample);
    else if (/var\(/.test(match[1])) unchecked++;
  });
  if (!markup) {
    for (const [, classes] of clean.matchAll(/@apply\s+([^;]+)/g)) if (/-\[?\d/.test(classes)) unchecked++;
    continue;
  }
  scan(CLASS, (match, at, sample) => {
    const token = match[1];
    if (token === "px") return record("spacing", 1, at, sample);
    if (token.startsWith("(")) return declaration("spacing", `var${token}`, at, sample);
    if (!token.startsWith("[")) return record("spacing", Number(token) * unit, at, sample);
    declaration("spacing", token.slice(1, -1).replace(/_/g, " "), at, sample);
  });
  scan(TEXT, (match, at, sample) => {
    const token = match[1];
    record("type", token.startsWith("[") ? px(token.slice(1, -1)) : text[token], at, sample);
  });
  scan(INLINE, (match, at, sample) => {
    const kind = match[1] === "fontSize" ? "type" : "spacing";
    if (match[2] !== undefined) record(kind, Number(match[2]), at, sample);
    else declaration(kind, match[3], at, sample);
  });
}

const used = Object.fromEntries(Object.entries(counts).map(([kind, map]) => [kind, Object.fromEntries([...map].sort((a, b) => a[0] - b[0]))]));
if (json) console.log(JSON.stringify({ files: files.length, scales, used, unchecked, findings }, null, 2));
else {
  for (const f of findings) console.log(`${f.file}:${f.line}  ${f.kind} ${f.px}px  ${f.sample}`);
  if (findings.length) console.log("");
  for (const [kind, map] of Object.entries(counts)) {
    const list = [...map].sort((a, b) => a[0] - b[0]).map(([value, n]) => `${value}${close(kind, value) ? "" : "!"}x${n}`);
    if (kind === "spacing" && !map.size && unchecked) list.push("nothing resolved, so spacing is NOT checked");
    console.log(`${kind}: ${list.join("  ") || "none found"}`);
  }
  console.log(`${files.length} files, ${findings.length} off scale (marked !), ${unchecked} expressions not checked. Source only: inspect the rendered pages too.`);
}
process.exit(findings.length ? 1 : 0);
