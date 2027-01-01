import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const derive = fileURLToPath(new URL('../skills/hstack-ui/tools/derive.mjs', import.meta.url))
const contrast = fileURLToPath(new URL('../skills/hstack-ui/tools/contrast.mjs', import.meta.url))
const run = (tool, ...args) => spawnSync(process.execPath, [tool, ...args], { encoding: 'utf8' })

function withDir(fn) {
  const dir = mkdtempSync(join(tmpdir(), 'hstack-derive-'))
  try { return fn(dir) } finally { rmSync(dir, { recursive: true }) }
}

for (const base of ['primer', 'carbon', 'shadcn']) {
  test('derive ' + base + ' writes tokens that pass contrast', () => withDir((dir) => {
    const out = join(dir, 'ui')
    const r = run(derive, '--base', base, '--accent', '#0d7480', '--out', out)
    assert.equal(r.status, 0, r.stdout + r.stderr)
    for (const f of ['tokens.json', 'tokens.css', 'DESIGN.md'])
      assert.ok(existsSync(join(out, f)), f)
    const tokens = JSON.parse(readFileSync(join(out, 'tokens.json'), 'utf8'))
    assert.equal(tokens.base, base)
    assert.equal(tokens.light.primary, '#0d7480')
    assert.equal(tokens.light.ring, '#0d7480')
    const c = run(contrast, join(out, 'tokens.css'))
    assert.equal(c.status, 0, c.stdout + c.stderr)
  }))
}

test('derive adjusts a low-contrast accent and says so', () => withDir((dir) => {
  const out = join(dir, 'ui')
  const r = run(derive, '--base', 'primer', '--accent', '#eeeeee', '--out', out)
  assert.equal(r.status, 0, r.stdout + r.stderr)
  assert.match(r.stdout, /light accent adjusted/)
  const c = run(contrast, join(out, 'tokens.css'))
  assert.equal(c.status, 0, c.stdout + c.stderr)
}))

test('derive bad input exits 2 and prints valid values', () => {
  for (const args of [
    ['--base', 'nope', '--accent', '#0d7480'],
    ['--base', 'primer', '--accent', 'teal'],
    ['--base', 'primer', '--accent', '#0d7480', '--radius', '7'],
    ['--accent', '#0d7480'],
  ]) {
    const r = run(derive, ...args)
    assert.equal(r.status, 2, args.join(' '))
    assert.match(r.stderr, /Valid bases: primer, carbon, shadcn/)
  }
})

test('derive refuses to overwrite DESIGN.md without --force', () => withDir((dir) => {
  const out = join(dir, 'ui')
  assert.equal(run(derive, '--base', 'primer', '--accent', '#0d7480', '--out', out).status, 0)
  writeFileSync(join(out, 'DESIGN.md'), 'mine\n')
  const r = run(derive, '--base', 'primer', '--accent', '#0d7480', '--out', out)
  assert.notEqual(r.status, 0)
  assert.equal(readFileSync(join(out, 'DESIGN.md'), 'utf8'), 'mine\n')
  assert.equal(run(derive, '--base', 'primer', '--accent', '#0d7480', '--out', out, '--force').status, 0)
  assert.notEqual(readFileSync(join(out, 'DESIGN.md'), 'utf8'), 'mine\n')
}))

test('derive radius and font options', () => withDir((dir) => {
  const out = join(dir, 'ui')
  const r = run(derive, '--base', 'shadcn', '--accent', '#0d7480',
    '--radius', '4', '--font', 'Inter', '--out', out)
  assert.equal(r.status, 0, r.stdout + r.stderr)
  const tokens = JSON.parse(readFileSync(join(out, 'tokens.json'), 'utf8'))
  assert.equal(tokens.radius.control, 4)
  assert.equal(tokens.radius.card, 8)
  assert.equal(tokens.fontSans, 'Inter')
}))
