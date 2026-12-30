// Checks tools/probe.js in a real browser. Needs the same setup as evals/ui/grade.cjs. Exit 1 on a failure.
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core')
const assert = require('node:assert/strict')
const path = require('node:path')
const probe = path.join(__dirname, '../skills/hstack-ui/tools/probe.js')

const button = (background, text = 'Save it') => `<button style="background:${background};height:40px;border:0">${text}</button>`
const cases = [
  ['two white buttons on black compete', `<body style="background:#000">${button('#ededed')} ${button('#ededed')}`, 'competing buttons'],
  ['two colored buttons on white compete', `<body>${button('oklch(50% .2 260)')} ${button('oklch(50% .2 260)')}`, 'competing buttons'],
  ['quiet buttons on black do not', `<body style="background:#000">${button('#0a0a0a')} ${button('#0a0a0a')}`, ''],
  ['quiet buttons on white do not', `<body>${button('#f1f1f1')} ${button('#f1f1f1')}`, ''],
  ['an icon button needs a name', '<body><button style="width:40px;height:40px"><svg width="20" height="20"></svg></button>', 'no name'],
  ['a wide child scrolls sideways', '<body><div style="width:3000px;height:20px">wide</div>', 'sideways scroll'],
]

async function main() {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM })
  try {
    const page = await browser.newPage()
    for (const [name, html, expected] of cases) {
      await page.setContent(html)
      await page.addScriptTag({ path: probe })
      const kinds = await page.evaluate(() => hstackProbe.check().map(found => found.kind))
      assert.equal(kinds.join(), expected, name)
    }
    await page.setContent('<body><p>first</p>')
    await page.addScriptTag({ path: probe })
    await page.evaluate(() => { hstackProbe.mark(); document.body.prepend(Object.assign(document.createElement('div'), { style: 'height:50px' })) })
    const moved = await page.evaluate(() => hstackProbe.moved().map(found => found.kind))
    assert.ok(moved.includes('moved'), 'content pushed down is reported')
    console.log(`probe: ${cases.length + 1} checks passed`)
  } finally {
    await browser.close()
  }
}
main().catch(error => { console.error(error.message); process.exit(1) })
