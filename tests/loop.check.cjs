// Browser check for loop.mjs. Needs playwright-core (PLAYWRIGHT_CORE or installed).
const assert = require('node:assert/strict')
const { spawnSync } = require('node:child_process')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')

const root = path.join(__dirname, '..')
const derive = path.join(root, 'skills/hstack-ui/tools/derive.mjs')
const loop = path.join(root, 'skills/hstack-ui/tools/loop.mjs')
const slop = path.join(root, 'tests/fixtures/slop.html')
const clean = path.join(root, 'tests/fixtures/clean.html')

function scenario(fn) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'hstack-loop-'))
  const run = (tool, ...args) => spawnSync(process.execPath, [tool, ...args],
    { encoding: 'utf8', env: process.env, cwd: dir })
  try {
    const out = path.join(dir, 'ui')
    assert.equal(run(derive, '--base', 'primer', '--accent', '#0969da', '--out', out).status, 0)
    return fn(dir, run, path.join(out, 'tokens.json'))
  } finally {
    fs.rmSync(dir, { recursive: true })
  }
}
const answers = (dir, value) => {
  const file = path.join(dir, '.hstack/ui/loop/answers.json')
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify(value))
  return file
}
const goodAnswers = (round) => ({
  round, canSeeImages: true, seenFirst: 'Workspace settings',
  mainAction: 'Save settings', signature: 'none',
  weakest: { selector: '.lede',
    problem: 'The lede sentence repeats the heading without adding information',
    fix: 'Replace it with who the settings affect and when they apply' },
})

// slop: start prints exactly one task; repeated next ends STUCK with a report.
scenario((dir, run, tokens) => {
  const start = run(loop, 'start', '--url', slop, '--tokens', tokens)
  assert.equal(start.status, 1, start.stdout + start.stderr)
  assert.equal((start.stdout.match(/^TASK /gm) || []).length, 1, start.stdout)
  let result
  for (let i = 0; i < 6; i++) {
    result = run(loop, 'next')
    if (result.status === 3) break
    assert.equal(result.status, 1, result.stdout + result.stderr)
  }
  assert.equal(result.status, 3, result.stdout)
  assert.match(result.stdout, /STOP\. Show report\.md/)
  assert.ok(fs.existsSync(path.join(dir, '.hstack/ui/loop/report.md')))
  assert.equal(run(loop, 'next').status, 3, 'next is refused while stuck')
})

// clean reaches the visual check; wrong selector and canSeeImages false are rejected.
scenario((dir, run, tokens) => {
  const start = run(loop, 'start', '--url', clean, '--tokens', tokens)
  assert.equal(start.status, 1, start.stdout + start.stderr)
  assert.match(start.stdout, /VISUAL CHECK/)
  assert.match(start.stdout, /round-1-390\.png/)
  assert.match(start.stdout, /round-1-1440\.png/)

  const wrong = { ...goodAnswers(1),
    weakest: { ...goodAnswers(1).weakest, selector: '.does-not-exist' } }
  const rejected = run(loop, 'answer', '--file', answers(dir, wrong))
  assert.equal(rejected.status, 1)
  assert.match(rejected.stdout, /weakest selector does not exist/)

  const blind = run(loop, 'answer', '--file',
    answers(dir, { ...goodAnswers(1), canSeeImages: false }))
  assert.equal(blind.status, 1)
  assert.match(blind.stdout, /VISUAL CHECK NOT DONE/)
  assert.ok(!/^PASS$/m.test(blind.stdout))
})

// changing tokens.json is caught.
scenario((dir, run, tokens) => {
  assert.equal(run(loop, 'start', '--url', slop, '--tokens', tokens).status, 1)
  const data = JSON.parse(fs.readFileSync(tokens, 'utf8'))
  data.spacing.push(999)
  fs.writeFileSync(tokens, JSON.stringify(data))
  const next = run(loop, 'next')
  assert.equal(next.status, 1)
  assert.match(next.stdout, /TOKENS CHANGED/)
})

// full run on a copy of clean.html with one real change reaches PASS.
scenario((dir, run, tokens) => {
  const page = path.join(dir, 'page.html')
  fs.copyFileSync(clean, page)
  assert.equal(run(loop, 'start', '--url', page, '--tokens', tokens).status, 1)
  const first = run(loop, 'answer', '--file', answers(dir, goodAnswers(1)))
  assert.equal(first.status, 1, first.stdout + first.stderr)
  assert.match(first.stdout, /Fix the weakest part/)

  const unchanged = run(loop, 'next')
  assert.equal(unchanged.status, 1)
  assert.match(unchanged.stdout, /has not changed/)

  fs.writeFileSync(page, fs.readFileSync(page, 'utf8')
    .replace('These settings apply to everyone in the workspace.',
      'Changes apply to every member as soon as you save.'))
  const next = run(loop, 'next')
  assert.equal(next.status, 1, next.stdout + next.stderr)
  assert.match(next.stdout, /VISUAL CHECK/)

  const state = JSON.parse(fs.readFileSync(
    path.join(dir, '.hstack/ui/loop/state.json'), 'utf8'))
  const second = run(loop, 'answer', '--file', answers(dir, goodAnswers(state.round)))
  assert.equal(second.status, 0, second.stdout + second.stderr)
  assert.match(second.stdout, /^PASS$/m)
  assert.match(second.stdout, /screenshot: .*\.png/)
})

console.log('loop.check.cjs: task, stuck, visual check, tokens guard and PASS ok')
