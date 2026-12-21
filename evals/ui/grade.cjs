// Grade a trusted local single-file submission. Use a separate directory for each run.
const { chromium } = require(process.env.PLAYWRIGHT_CORE || 'playwright-core')
const fs = require('node:fs')
const path = require('node:path')
const [file, out] = process.argv.slice(2)
if (!file || !out) throw Error('usage: node grade.cjs input.html new-output-directory')
const html = fs.readFileSync(file, 'utf8')
fs.mkdirSync(out)
const results = {}
async function grade(browser, width) {
  const page = await browser.newPage({ viewport: {width, height: 720}, reducedMotion: 'reduce', serviceWorkers: 'block' })
  page.setDefaultTimeout(2000)
  await page.route('**/*', route => route.abort())
  const check = (name, ok) => { results[width + '/' + name] = Boolean(ok) }
  const capture = name => page.screenshot({path:path.join(out, width + '-' + name + '.png'), animations:'disabled'})
  try {
    await page.setContent(html)
    const long = 'Meadow'.repeat(14)
    await page.locator('#title').evaluate((el, text) => el.textContent = text, long)
    await page.evaluate(() => {
      window.calls = []
      window.save = name => new Promise((resolve, reject) => {
        window.calls.push(name)
        window.accept = resolve
        window.fail = reject
      })
    })
    await capture('initial')
    check('reflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth &&
      document.querySelector('#title').scrollWidth <= document.querySelector('#title').clientWidth))
    const edit = page.getByRole('button',{name:'Edit',exact:true})
    const field = page.getByRole('textbox',{name:'Name',exact:true})
    const save = page.getByRole('button',{name:'Save',exact:true})
    await edit.focus()
    await page.keyboard.press('Enter')
    const box = await page.getByRole('dialog',{name:'Edit project'}).boundingBox()
    check('fit', box && box.x >= 0 && box.x + box.width <= width && box.y >= 0 && box.y + box.height <= 720)
    check('focus', await field.evaluate(el => el.matches(':focus')))
    await field.fill('Cancelled')
    await page.keyboard.press('Tab')
    await page.keyboard.press('Tab')
    check('modal', await page.evaluate(() => {
      const edit = document.querySelector('#edit')
      edit.focus()
      return document.activeElement !== edit
    }))
    await page.keyboard.press('Escape')
    await page.waitForFunction(() => !document.querySelector('dialog').open)
    check('return', await edit.evaluate(el => el.matches(':focus')))
    await edit.click()
    check('discard', await field.inputValue() === long)
    await field.fill('Orchid')
    await save.click()
    await page.evaluate(() => document.querySelector('#save').click())
    check('once', await page.evaluate(() => window.calls.length === 1 && window.calls[0] === 'Orchid' && document.querySelector('dialog').open))
    await page.evaluate(() => { window.fail(new Error('offline')) })
    await page.waitForFunction(() => document.querySelector('[role=alert]')?.innerText.trim())
    check('recovery', await field.inputValue() === 'Orchid' && await page.getByRole('alert').isVisible() &&
      await page.locator('#title').textContent() === long)
    await capture('error')
    await save.click()
    await page.evaluate(() => { window.accept('Orchid') })
    await page.waitForFunction(() => !document.querySelector('dialog').open)
    check('saved', await page.locator('#title').textContent() === 'Orchid' &&
      await edit.evaluate(el => el.matches(':focus')) && await page.evaluate(() => window.calls.join() === 'Orchid,Orchid'))
    await capture('saved')
    await edit.click()
    await field.fill('Obsolete')
    await save.click()
    await page.waitForFunction(() => window.calls.length === 3)
    await page.keyboard.press('Escape')
    await edit.click()
    await field.fill('New draft')
    await page.evaluate(async () => {
      window.accept('Obsolete')
      await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    })
    check('stale', await field.isVisible() && await field.inputValue() === 'New draft' &&
      await page.locator('#title').textContent() === 'Orchid' && await save.isEnabled())
  } catch (err) {
    check('completed', false)
    console.error(width, err.message.split('\n')[0])
  } finally { await page.close() }
}
async function main() {
  const browser = await chromium.launch({executablePath:process.env.CHROMIUM || undefined})
  try { for (const width of [320,390,1440]) await grade(browser,width) }
  finally { await browser.close() }
  fs.writeFileSync(path.join(out,'checks.json'), JSON.stringify(results,null,2))
  const pass = Object.values(results).filter(Boolean).length
  console.log(pass + '/30 passed', Object.keys(results).filter(key => !results[key]))
  if (pass !== 30 || Object.values(results).includes(false)) process.exitCode = 1
}
main().catch(e => {console.error(e);process.exitCode = 2})
