#!/usr/bin/env node
// Gate a page against derived tokens and the anti-slop rules.
// Usage: node gate.mjs --url <url or file> --tokens .hstack/ui/tokens.json
// Exit 0 no errors, 1 errors, 2 could not run.
import { existsSync, mkdirSync, readFileSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { createRequire } from 'node:module'

const here = dirname(fileURLToPath(import.meta.url))
const require = createRequire(import.meta.url)

export function loadPlaywright() {
  try {
    return require(process.env.PLAYWRIGHT_CORE || 'playwright-core')
  } catch {
    return null
  }
}

function findChromium() {
  if (process.env.CHROME_PATH && existsSync(process.env.CHROME_PATH))
    return process.env.CHROME_PATH
  const cache = join(homedir(), '.cache', 'ms-playwright')
  if (!existsSync(cache)) return undefined
  const dirs = readdirSync(cache).sort().reverse()
  for (const dir of dirs) {
    for (const rel of [
      'chrome-headless-shell-linux64/chrome-headless-shell',
      'chrome-linux/chrome',
      'chrome-linux64/chrome',
    ]) {
      const path = join(cache, dir, rel)
      if (existsSync(path)) return path
    }
  }
  return undefined
}

export async function checkPage({ url, tokens, widths = [320, 390, 1440],
  screenshotDir = null, screenshotPrefix = 'shot', screenshotWidths = null }) {
  const pw = loadPlaywright()
  if (!pw) {
    const e = new Error('playwright-core is not installed. Install it with:\n' +
      '  npm install --save-dev playwright-core\n' +
      '  npx playwright-core install chromium\n' +
      'or set PLAYWRIGHT_CORE to an installed playwright-core path.')
    e.code = 2
    throw e
  }
  const target = /^https?:\/\//.test(url) ? url : pathToFileURL(resolve(url)).href
  const gatePage = readFileSync(join(here, 'gate-page.js'), 'utf8')
  let browser
  try {
    browser = await pw.chromium.launch({ executablePath: findChromium() })
  } catch (cause) {
    const e = new Error('Could not launch Chromium: ' + cause.message +
      '\nInstall it with: npx playwright-core install chromium')
    e.code = 2
    throw e
  }
  const merged = { errors: [], warnings: [], allows: [], screenshots: [] }
  try {
    for (const width of widths) {
      const page = await browser.newPage({ viewport: { width, height: 900 } })
      await page.goto(target, { waitUntil: 'load', timeout: 30000 })
      await page.waitForTimeout(150)
      await page.addScriptTag({ content: gatePage })
      const result = await page.evaluate((t) => window.__gate(t), tokens)
      for (const kind of ['errors', 'warnings', 'allows'])
        for (const item of result[kind]) merged[kind].push({ ...item, width })
      if (screenshotDir && (!screenshotWidths || screenshotWidths.includes(width))) {
        mkdirSync(screenshotDir, { recursive: true })
        const path = join(screenshotDir, screenshotPrefix + '-' + width + '.png')
        await page.screenshot({ path, fullPage: true })
        merged.screenshots.push(path)
      }
      await page.close()
    }
  } finally {
    await browser.close()
  }
  // Merge duplicates across widths, keeping the widths each item appeared at.
  for (const kind of ['errors', 'warnings', 'allows']) {
    const byKey = new Map()
    for (const item of merged[kind]) {
      const key = item.rule + '|' + item.selector + '|' + item.found
      if (byKey.has(key)) byKey.get(key).widths.push(item.width)
      else byKey.set(key, { ...item, widths: [item.width] })
    }
    merged[kind] = [...byKey.values()]
  }
  return merged
}

// Open the page at 1440 and report facts the loop's visual check needs.
export async function inspectPage(url) {
  const pw = loadPlaywright()
  if (!pw) {
    const e = new Error('playwright-core is not installed. Install it with:\n' +
      '  npm install --save-dev playwright-core\n  npx playwright-core install chromium')
    e.code = 2
    throw e
  }
  const target = /^https?:\/\//.test(url) ? url : pathToFileURL(resolve(url)).href
  const browser = await pw.chromium.launch({ executablePath: findChromium() })
  try {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.goto(target, { waitUntil: 'load', timeout: 30000 })
    await page.waitForTimeout(150)
    return await page.evaluate(() => {
      const actions = [...document.querySelectorAll('button, a')]
        .filter(el => {
          const r = el.getBoundingClientRect(), s = getComputedStyle(el)
          return s.display !== 'none' && r.width > 0 && r.height > 0 &&
            r.top >= 0 && r.bottom <= window.innerHeight
        })
        .map(el => (el.textContent || '').trim().replace(/\s+/g, ' '))
      return { actions, html: document.documentElement.outerHTML }
    }).then(async (facts) => {
      // querySelector cannot cross evaluate; expose a checker via a second pass
      facts.checkSelector = async (sel) => {
        try { return await page.evaluate((s) => Boolean(document.querySelector(s)), sel) }
        catch { return false }
      }
      facts.close = () => browser.close()
      return facts
    })
  } catch (cause) {
    await browser.close()
    throw cause
  }
}

export function formatResult(result) {
  const lines = []
  for (const a of result.allows)
    lines.push('ALLOW ' + a.rule + ' ' + a.widths.join(',') + ' ' + a.selector +
      ' | reason: ' + a.reason)
  for (const e of result.errors)
    lines.push('ERROR ' + e.rule + ' ' + e.widths.join(',') + ' ' + e.selector +
      ' | found ' + e.found + ' | fix: ' + e.fix)
  for (const w of result.warnings)
    lines.push('WARN ' + w.rule + ' ' + w.widths.join(',') + ' ' + w.selector +
      ' | found ' + w.found + ' | fix: ' + w.fix)
  return lines
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = process.argv.slice(2)
  const opts = {}
  for (let i = 0; i < args.length; i++) {
    const key = { '--url': 'url', '--tokens': 'tokens' }[args[i]]
    if (!key || i + 1 >= args.length) {
      console.error('Usage: node gate.mjs --url <url or file> --tokens <tokens.json>')
      process.exit(2)
    }
    opts[key] = args[++i]
  }
  if (!opts.url || !opts.tokens) {
    console.error('Usage: node gate.mjs --url <url or file> --tokens <tokens.json>')
    process.exit(2)
  }
  let tokens
  try {
    tokens = JSON.parse(readFileSync(opts.tokens, 'utf8'))
  } catch (cause) {
    console.error('Could not read tokens: ' + cause.message)
    process.exit(2)
  }
  try {
    const result = await checkPage({ url: opts.url, tokens })
    for (const line of formatResult(result)) console.log(line)
    console.log(result.errors.length + ' errors, ' + result.warnings.length + ' warnings')
    process.exit(result.errors.length ? 1 : 0)
  } catch (cause) {
    console.error(cause.message)
    process.exit(cause.code === 2 ? 2 : 2)
  }
}
