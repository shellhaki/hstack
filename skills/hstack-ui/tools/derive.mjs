#!/usr/bin/env node
// Derive project tokens from one base system. Only the accent, font and radius change.
// Usage: node derive.mjs --base primer --accent "#0d7480" [--radius 4|8|12]
//        [--font "Name"] [--out .hstack/ui] [--force]
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const BASES = ['primer', 'carbon', 'shadcn']
const RADII = [4, 8, 12]
const here = dirname(fileURLToPath(import.meta.url))

function fail2(message) {
  console.error(message)
  console.error('Valid bases: ' + BASES.join(', ') + '. Valid radii: ' + RADII.join(', ') +
    '. Accent must be a hex color like "#0d7480".')
  process.exit(2)
}

const args = process.argv.slice(2)
const opts = { out: '.hstack/ui', force: false }
for (let i = 0; i < args.length; i++) {
  const a = args[i]
  if (a === '--force') { opts.force = true; continue }
  const key = { '--base': 'base', '--accent': 'accent', '--radius': 'radius',
    '--font': 'font', '--out': 'out' }[a]
  if (!key || i + 1 >= args.length) fail2('Unknown or incomplete option: ' + a)
  opts[key] = args[++i]
}
if (!BASES.includes(opts.base)) fail2('Unknown base: ' + (opts.base ?? '(missing)'))
if (!/^#[0-9a-fA-F]{6}$/.test(opts.accent ?? '')) fail2('Bad accent hex: ' + (opts.accent ?? '(missing)'))
if (opts.radius !== undefined && !RADII.includes(Number(opts.radius)))
  fail2('Bad radius: ' + opts.radius)

const tokens = JSON.parse(readFileSync(join(here, '..', 'systems', opts.base + '.json'), 'utf8'))
const accent = opts.accent.toLowerCase()

// --- color math (sRGB <-> OKLCH) ---
const toRgb = (hex) => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
const toHex = (rgb) => '#' + rgb.map(v =>
  Math.round(Math.min(1, Math.max(0, v)) * 255).toString(16).padStart(2, '0')).join('')
const lin = (v) => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
const unlin = (v) => v <= 0.0031308 ? 12.92 * v : 1.055 * Math.max(0, v) ** (1 / 2.4) - 0.055
function luminance(hex) {
  const [r, g, b] = toRgb(hex).map(lin)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
function contrast(a, b) {
  const [x, y] = [luminance(a), luminance(b)].sort((p, q) => q - p)
  return (x + 0.05) / (y + 0.05)
}
function hexToOklch(hex) {
  const [r, g, b] = toRgb(hex).map(lin)
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b)
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b)
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b)
  const L = 0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s
  const A = 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s
  return [L, Math.hypot(A, B), Math.atan2(B, A)]
}
function oklchToHex(L, C, H) {
  const a = C * Math.cos(H), b = C * Math.sin(H)
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3
  return toHex([
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map(unlin))
}

// Move the accent away from the background in OKLCH lightness until it reaches 3:1.
function fitAccent(mode) {
  const bg = tokens[mode].background
  let color = accent
  if (contrast(color, bg) >= 3) return color
  const [L, C, H] = hexToOklch(accent)
  const step = luminance(bg) > luminance(accent) ? -0.02 : 0.02
  for (let i = 1; i <= 30; i++) {
    color = oklchToHex(Math.min(1, Math.max(0, L + step * i)), C, H)
    if (contrast(color, bg) >= 3) {
      console.log(mode + ' accent adjusted for contrast: ' + accent + ' -> ' + color)
      return color
    }
  }
  console.error('Accent ' + accent + ' cannot reach 3:1 on the ' + mode +
    ' background ' + bg + '. Pick a different accent.')
  process.exit(1)
}

for (const mode of ['light', 'dark']) {
  const primary = fitAccent(mode)
  tokens[mode].primary = primary
  tokens[mode].ring = primary
  tokens[mode]['primary-foreground'] =
    contrast('#ffffff', primary) >= contrast('#000000', primary) ? '#ffffff' : '#000000'
}
if (opts.font) tokens.fontSans = opts.font
if (opts.radius !== undefined) {
  const r = Number(opts.radius)
  tokens.radius.control = r
  tokens.radius.card = RADII.find(x => x > r) ?? r
}
tokens.base = opts.base
tokens.accent = accent

const designPath = join(opts.out, 'DESIGN.md')
if (existsSync(designPath) && !opts.force) {
  console.error(designPath + ' already exists. Refusing to overwrite; pass --force to replace it.')
  process.exit(1)
}
mkdirSync(opts.out, { recursive: true })

const allSizes = [...new Set(tokens.type.map(t => t.size))].sort((a, b) => a - b)
const closestSize = (target) => allSizes.reduce((a, b) =>
  Math.abs(b - target) < Math.abs(a - target) ? b : a)
const textVars = [
  ['small', allSizes[0]], ['body', closestSize(14)], ['title', closestSize(32)],
  ['display', allSizes[allSizes.length - 1]],
].map(([name, size]) => '  --text-' + name + ': ' + size + 'px;').join('\n')
const colorVars = (mode) => Object.entries(tokens[mode])
  .map(([k, v]) => '  --' + k + ': ' + v + ';').join('\n')
const themeVars = Object.keys(tokens.light)
  .map(k => '  --color-' + k + ': var(--' + k + ');').join('\n')
const css = `/* Derived by hstack-ui derive.mjs from ${opts.base}, accent ${accent}. Do not edit by hand. */
:root {
${colorVars('light')}
  --font-sans: ${tokens.fontSans};
  --font-mono: ${tokens.fontMono};
  --radius-small: ${tokens.radius.small}px;
  --radius-control: ${tokens.radius.control}px;
  --radius-card: ${tokens.radius.card}px;
  --radius-overlay: ${tokens.radius.overlay}px;
  --radius-pill: ${tokens.radius.pill}px;
  --control-height: ${tokens.control.height}px;
  --control-height-touch: ${tokens.control.heightTouch}px;
${textVars}
}
.dark {
${colorVars('dark')}
}
@theme inline {
${themeVars}
  --font-sans: var(--font-sans);
  --font-mono: var(--font-mono);
  --radius-sm: var(--radius-small);
  --radius-md: var(--radius-control);
  --radius-lg: var(--radius-card);
  --radius-xl: var(--radius-overlay);
}
`
const sizes = [...new Set(tokens.type.map(t => t.size))].sort((a, b) => a - b)
const design = `# Design

Base system: ${opts.base} (${tokens.useFor}). Accent: ${accent}.
Source: ${tokens.source.package} ${tokens.source.version}, ${tokens.license}.
Derived with hstack-ui derive.mjs. Do not edit tokens.json to pass the gate.

## Allowed values

- Font sizes (px): ${sizes.join(', ')}
- Font weights: ${tokens.weights.join(', ')}
- Spacing (px): ${tokens.spacing.join(', ')}
- Radius (px): small ${tokens.radius.small}, control ${tokens.radius.control}, card ${tokens.radius.card}, overlay ${tokens.radius.overlay}, pill ${tokens.radius.pill}
- Control height: ${tokens.control.height}px, touch ${tokens.control.heightTouch}px
- Sans font: ${tokens.fontSans}
- Mono font: ${tokens.fontMono} (code, commands and IDs only)

## Type roles

${tokens.type.map(t => '- ' + t.role + ': ' + t.size + 'px / ' + t.line + 'px, weight ' + t.weight).join('\n')}

## Rules

- Use only the sizes, weights, spacing and radii above.
- Colors come from tokens.css variables. Never hard-code a hex in a component.
- One filled primary button per view.
- Check every screen with tools/gate.mjs before showing it.
`
writeFileSync(join(opts.out, 'tokens.json'), JSON.stringify(tokens, null, 2) + '\n')
writeFileSync(join(opts.out, 'tokens.css'), css)
writeFileSync(designPath, design)
console.log('Wrote tokens.json, tokens.css and DESIGN.md to ' + opts.out +
  ' (base ' + opts.base + ', accent ' + accent + ')')
