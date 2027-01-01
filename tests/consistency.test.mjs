import { test } from 'node:test'
import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'

const skill = fileURLToPath(new URL('../skills/hstack-ui/', import.meta.url))
const tool = join(skill, 'tools/consistency.mjs')
function check(files, ...args) {
  const dir = mkdtempSync(join(tmpdir(), 'hstack-ui-'))
  try {
    for (const [name, body] of Object.entries(files)) writeFileSync(join(dir, name), body)
    const run = spawnSync(process.execPath, [tool, dir, '--json', ...args], {encoding: 'utf8'})
    assert.equal(run.stderr, '')
    const out = JSON.parse(run.stdout)
    assert.equal(run.status, out.findings.length ? 1 : 0)
    return {...out, found: out.findings.map(f => `${f.kind} ${f.px} ${f.line}`)}
  } finally {
    rmSync(dir, {recursive: true})
  }
}

test('css spacing, shorthand, rem and negative values', () => {
  const out = check({'a.css': '.a{margin:8px 13px;\npadding:1rem 0.625rem;\ngap:16px;margin-top:-4px}\n.b{margin:0 auto;padding:5%}'})
  assert.deepEqual(out.found, ['spacing 13 1', 'spacing 10 2'])
})
test('comments are ignored and exceptions need a reason', () => {
  const css = '/* margin: 13px; */\n.a{margin:3px} /* off-scale: cap height */\n.b{margin:3px} /* off-scale: */'
  assert.deepEqual(check({'a.css': css}).found, ['spacing 3 3'])
})
test('expressions are counted, not passed silently', () => {
  assert.equal(check({'a.css': '.a{padding:calc(13px + 1px) var(--x);margin:max(5px, 1vw)}'}).unchecked, 3)
})
test('font sizes and breakpoints', () => {
  const css = '.a{font-size:13px}\n@media (max-width:599.98px){.a{gap:8px}}\n@media (min-width:768px){.a{gap:8px}}\n@media (width >= 75rem){.a{gap:8px}}'
  assert.deepEqual(check({'a.css': css}).found.sort(), ['breakpoints 768 3', 'type 13 1'])
})
test('font shorthand', () => {
  assert.deepEqual(check({'a.css': '.a{font:600 13px/20px serif}\n.b{font:1rem/1.5 system-ui}\n.c{font:inherit}'}).found, ['type 13 1'])
})
test('tailwind classes, theme overrides and inline styles', () => {
  const tsx = '<a className="p-4 px-2.5 -mt-1 md:gap-[13px] text-lg text-3xl top-5" />\n<b style={{ padding: 10, fontSize: "14px" }} />'
  const out = check({'a.tsx': tsx, 't.css': '@theme{--text-3xl:2rem}'})
  assert.deepEqual(out.found.sort(), ['spacing 10 1', 'spacing 10 2', 'spacing 13 1', 'type 18 1'])
})
test('server templates are read', () => {
  assert.deepEqual(check({'a.heex': '<a class="p-4 gap-[13px]">'}).found, ['spacing 13 1'])
})
test('tokens are followed to their values, across files, aliases and media queries', () => {
  const out = check({
    't.css': ':root{--space-a:13px;--space-b:var(--space-a);--space-c:8px}\n@media (min-width:600px){:root{--space-c:18px}}',
    'a.css': '.a{gap:var(--space-b)}\n.b{padding:var(--space-c) 16px}\n.c{margin:var(--missing)}',
    'b.tsx': '<a className="p-(--space-a) m-[var(--space-c)]" />',
  })
  assert.deepEqual(out.found.sort(), ['spacing 13 1', 'spacing 13 1', 'spacing 18 1', 'spacing 18 2'])
  assert.equal(out.used.spacing[8], 2)
  assert.equal(out.unchecked, 1)
})
test('a token that points to itself does not hang', () => {
  assert.equal(check({'a.css': ':root{--a:var(--b);--b:var(--a)}.a{gap:var(--a)}'}).unchecked, 1)
})
test('a product scale replaces the default', () => {
  assert.deepEqual(check({'a.css': '.a{gap:20px;margin:24px}'}, '--spacing', '0,4,20').found, ['spacing 24 1'])
})
test('starter tokens follow the spec', () => {
  const run = spawnSync(process.execPath, [tool, join(skill, 'templates/tokens.css')], {encoding: 'utf8'})
  assert.equal(run.status, 0, run.stdout + run.stderr)
})
test('the larger signature sizes are an explicit exception', () => {
  assert.deepEqual(check({'a.css': '.a{font-size:4rem} /* off-scale: signature line */\n.b{font-size:4rem}'}).found, ['type 64 2'])
})
test('bad input does not look clean', () => {
  for (const args of [[], ['/no/such/path'], [skill, '--spacing', 'x'], [skill, '--other', '1']]) {
    assert.equal(spawnSync(process.execPath, [tool, ...args]).status, 2)
  }
})
