// Browser check for gate.mjs. Needs playwright-core (PLAYWRIGHT_CORE or installed).
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const root = path.join(__dirname, '..')
const derive = path.join(root, 'skills/hstack-ui/tools/derive.mjs')
const gate = path.join(root, 'skills/hstack-ui/tools/gate.mjs')
const run = (tool, ...args) =>
  spawnSync(process.execPath, [tool, ...args], { encoding: 'utf8', env: process.env })

const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hstack-gate-'))
try {
  const out = path.join(dir, 'ui')
  assert.equal(run(derive, '--base', 'primer', '--accent', '#0969da', '--out', out).status, 0)
  const tokens = path.join(out, 'tokens.json')

  const slop = run(gate, '--url', path.join(root, 'tests/fixtures/slop.html'),
    '--tokens', tokens)
  assert.equal(slop.status, 1, slop.stdout + slop.stderr)
  const rules = new Set([...slop.stdout.matchAll(/^(?:ERROR|WARN) ([\w-]+)/gm)].map(m => m[1]))
  for (const rule of ['uppercase', 'emoji', 'gradient-text', 'gradient-button', 'glow',
    'side-stripe', 'eyebrow', 'zero-number', 'vague-button', 'mono-ui', 'endless-motion',
    'font-weight', 'radius', 'contrast', 'text-card-grid', 'stats'])
    assert.ok(rules.has(rule), 'slop.html must report ' + rule + '\n' + slop.stdout)
  assert.ok(!rules.has('nested-modal'), 'slop.html has no dialogs')

  const modalPage = path.join(dir, 'modal.html')
  fs.writeFileSync(modalPage, `<!doctype html><html><body>
    <dialog open><p>First dialog</p></dialog>
    <dialog open><p>Second dialog</p></dialog>
    </body></html>`)
  const modal = run(gate, '--url', modalPage, '--tokens', tokens)
  assert.equal(modal.status, 1, modal.stdout + modal.stderr)
  assert.match(modal.stdout, /ERROR nested-modal/)

  // One failing and one passing page per strict rule.
  const page = (name, body, rule, shouldReport) => {
    const file = path.join(dir, name + '.html')
    fs.writeFileSync(file, `<!doctype html><html><head><style>
      body { margin: 0; font-family: sans-serif; font-size: 14px; }
      .btn { display: inline-block; padding: 12px 16px; background: #0969da;
        color: #fff; border-radius: 6px; text-decoration: none; }
      </style></head><body>${body}</body></html>`)
    const out = run(gate, '--url', file, '--tokens', tokens).stdout
    const reported = new RegExp('^(?:ERROR|WARN) ' + rule + ' ', 'm').test(out)
    assert.equal(reported, shouldReport,
      name + ' should ' + (shouldReport ? '' : 'not ') + 'report ' + rule + '\n' + out)
  }
  page('nav-filled', `<nav><a class="btn" href="#">Install</a></nav>
    <main><a class="btn" href="#">Install now</a></main>`, 'competing-buttons', true)
  page('nav-plain', `<nav><a href="#">Install</a></nav>
    <main><a class="btn" href="#">Install now</a></main>`, 'competing-buttons', false)
  page('nested-code', `<div style="border:1px solid #999;padding:24px">
    <pre style="border:1px solid #999;padding:24px">code</pre></div>`, 'nested-border', true)
  page('code-alone', `<pre style="border:1px solid #999;padding:24px">code</pre>`,
    'nested-border', false)
  const edges = (mainPad) => `<nav style="display:flex;padding:8px 24px">
      <a href="#">logo</a><span style="flex:1"></span><a href="#">Install</a></nav>
    <main><section style="padding:24px ${mainPad}px"><h1>Heading</h1>
      <div style="border:1px solid #999;padding:24px">content</div></section></main>
    <footer style="display:flex;padding:24px"><span>logo</span>
      <span style="flex:1"></span><a href="#">Questions</a></footer>`
  page('edges-off', edges(64), 'edge-align', true)
  page('edges-on', edges(24), 'edge-align', false)
  const gaps = (pad) => `<main><section style="padding:${pad}px 24px"><p>One</p></section>
    <section style="padding:${pad}px 24px"><p>Two</p></section></main>`
  page('gap-wide', gaps(64), 'section-gap', true)
  page('gap-ok', gaps(48), 'section-gap', false)
  page('status-accent', `<p><span style="color:#0969da">pass</span> 214 tests</p>`,
    'accent-status', true)
  page('status-green', `<p><span style="color:#116329">pass</span> 214 tests</p>`,
    'accent-status', false)
  page('text-padding', `<pre style="padding:24px;white-space:pre">` +
    'x'.repeat(120) + `</pre>`, 'text-in-padding', true)
  page('text-fits', `<pre style="padding:24px;white-space:pre-wrap">short line</pre>`,
    'text-in-padding', false)
  const forms = (n) => '<main>' + '<section><pre>term</pre></section>'.repeat(n) + '</main>'
  page('form-repeated', forms(3), 'repeated-form', true)
  page('form-twice', forms(2), 'repeated-form', false)

  const clean = run(gate, '--url', path.join(root, 'tests/fixtures/clean.html'),
    '--tokens', tokens)
  assert.equal(clean.status, 0, clean.stdout + clean.stderr)
  assert.match(clean.stdout, /0 errors/)

  console.log('gate.check.cjs: slop rules, nested-modal and clean page ok')
} finally {
  fs.rmSync(dir, { recursive: true })
}
