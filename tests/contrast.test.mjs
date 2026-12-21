import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const tool = fileURLToPath(new URL('../skills/hstack-ui/tools/contrast.mjs', import.meta.url))
function run(status, ...args) {
  const result = spawnSync(process.execPath, [tool, ...args], {encoding:'utf8'})
  assert.equal(result.status, status, args.join(' ') + result.stdout + result.stderr)
  return result.stdout + result.stderr
}
function theme(status, css) {
  const dir = mkdtempSync(join(tmpdir(), 'hstack-theme-'))
  try {
    const path = join(dir, 'theme.css')
    writeFileSync(path, css)
    return run(status, path)
  } finally {
    rmSync(dir, {recursive:true})
  }
}
test('alpha composites on an opaque surface', () => {
  for (const color of ['#0001', '#0000001a', 'rgba(0,0,0,0.1)', 'rgb(0 0 0 / 10%)', 'hsl(0 0% 0% / .1)', 'oklch(0 0 0 / .1)']) {
    assert.match(run(1, color, '#fff'), /FAIL/)
  }
  assert.match(run(0, '#000f', '#fff'), /21\.00/)
  assert.match(run(1, 'rgb(0 0 0 / 50%)', '#fff'), /3\.98/)
})
test('unsupported or malformed inputs cannot pass', () => {
  for (const color of ['#00000', 'rgb(0,0,0)bad', '#0xyz', 'rgb(0 0 0 / 2)', 'oklch(0 0 0garbage)']) {
    run(2, color, '#fff')
  }
  run(2, '#000', 'unknown')
  run(2, '#000', '#ffffffe0')
})
test('aliases, repeated declarations, inherited dark variables and missing final semicolons', () => {
  const css = '/* :root{--foreground:#fff;} */ :root{--ink:#000; --foreground:var(--ink); --background:#fff}'
  assert.match(theme(0, css), /21\.00/)
  assert.match(theme(1, css + '.dark {--background:#111}'), /\.dark foreground on background.*FAIL/)
  assert.match(theme(1, css + ':root{--foreground:#eee}'), /FAIL/)
  assert.match(theme(1, css + ':root{--ink:var(--foreground)}'), /FAIL/)
  assert.match(theme(1, css + ':root{--muted-foreground:#0001}'), /FAIL/)
  assert.match(theme(0, ':root{--foreground:0 0% 0%;--background:0 0% 100%}'), /21\.00/)
})
