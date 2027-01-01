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

  const clean = run(gate, '--url', path.join(root, 'tests/fixtures/clean.html'),
    '--tokens', tokens)
  assert.equal(clean.status, 0, clean.stdout + clean.stderr)
  assert.match(clean.stdout, /0 errors/)

  console.log('gate.check.cjs: slop rules, nested-modal and clean page ok')
} finally {
  fs.rmSync(dir, { recursive: true })
}
