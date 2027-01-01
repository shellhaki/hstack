#!/usr/bin/env node
// Self-feedback loop: gate, fix ONE task, gate again, then a visual check.
// Usage:
//   node loop.mjs start --url <url or file> --tokens .hstack/ui/tokens.json
//   node loop.mjs next
//   node loop.mjs answer --file .hstack/ui/loop/answers.json
// Exit 0 PASS, 1 work left, 2 could not run, 3 STUCK.
import { createHash } from 'node:crypto'
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { checkPage, inspectPage } from './gate.mjs'

const LOOP_DIR = join(process.cwd(), '.hstack', 'ui', 'loop')
const STATE_PATH = join(LOOP_DIR, 'state.json')
const hash = (text) => createHash('sha256').update(text).digest('hex')
const errorKey = (e) => e.rule + '|' + e.selector + '|' + e.found
const PRIORITY = ['sideways-scroll', 'contrast', 'no-name', 'small-target']

function save(state) {
  mkdirSync(LOOP_DIR, { recursive: true })
  writeFileSync(STATE_PATH, JSON.stringify(state, null, 2) + '\n')
}
function load() {
  if (!existsSync(STATE_PATH)) {
    console.error('No loop state. Run: node loop.mjs start --url <url or file> --tokens <tokens.json>')
    process.exit(2)
  }
  return JSON.parse(readFileSync(STATE_PATH, 'utf8'))
}

function pickTask(errors, previousKeys) {
  const fresh = errors.filter(e => !previousKeys.has(errorKey(e)))
  const pool = fresh.length ? fresh : errors
  for (const rule of PRIORITY) {
    const hit = pool.find(e => e.rule === rule)
    if (hit) return hit
  }
  return pool[0]
}

function printTask(state, round) {
  const task = round.task
  const sharing = round.errors.filter(e => e.rule === task.rule).length
  console.log('TASK ' + task.rule + ' ' + task.selector)
  console.log('found: ' + task.found)
  console.log('fix: ' + task.fix)
  console.log(sharing + ' element(s) share this rule. Fix only this task, then run: node loop.mjs next')
}

function printVisualCheck(state, round) {
  for (const w of round.warnings)
    console.log('WARN ' + w.rule + ' ' + w.selector + ' | found ' + w.found + ' | fix: ' + w.fix)
  console.log('VISUAL CHECK')
  for (const shot of round.screenshots) console.log('screenshot: ' + shot)
  console.log('Open both screenshots. Then write .hstack/ui/loop/answers.json:')
  console.log(JSON.stringify({
    round: state.round, canSeeImages: true,
    seenFirst: 'exact text or selector of the most noticeable thing',
    mainAction: 'exact button or link text',
    signature: 'selector of the element that shows the product working, or none for app screens',
    weakest: { selector: '...', problem: '...', fix: '...' },
  }, null, 2))
  console.log('Then run: node loop.mjs answer --file .hstack/ui/loop/answers.json')
}

function stuckReason(state) {
  const rounds = state.rounds
  if (state.round >= 12) return 'round 12 reached'
  const tasks = rounds.filter(r => r.task).map(r => r.task.rule + '|' + r.task.selector)
  const last3 = tasks.slice(-3)
  if (last3.length === 3 && new Set(last3).size === 1)
    return 'same task 3 rounds in a row: ' + last3[0]
  const counts = rounds.map(r => r.errors.length)
  if (counts.length >= 5) {
    const last5 = counts.slice(-5)
    let noDrop = true
    for (let i = 1; i < last5.length; i++) if (last5[i] < last5[i - 1]) noDrop = false
    if (noDrop && last5[4] > 0) return 'error count has not gone down for 4 rounds'
  }
  return null
}

function writeReport(state, reason) {
  const last = state.rounds[state.rounds.length - 1]
  const lines = ['# Loop report: STUCK', '', 'Reason: ' + reason, '',
    'URL: ' + state.url, 'Rounds: ' + state.round, '',
    '## What is left', '']
  for (const e of last.errors)
    lines.push('- ERROR ' + e.rule + ' ' + e.selector + ' | found ' + e.found + ' | fix: ' + e.fix)
  for (const w of last.warnings)
    lines.push('- WARN ' + w.rule + ' ' + w.selector + ' | found ' + w.found + ' | fix: ' + w.fix)
  lines.push('', '## Each round', '')
  for (const r of state.rounds)
    lines.push('- Round ' + r.round + ': ' + r.errors.length + ' errors' +
      (r.task ? ', task ' + r.task.rule + ' ' + r.task.selector : ', visual check'))
  lines.push('', '## Screenshots', '')
  for (const r of state.rounds) for (const s of r.screenshots) lines.push('- ' + s)
  writeFileSync(join(LOOP_DIR, 'report.md'), lines.join('\n') + '\n')
}

async function runRound(state) {
  const tokens = JSON.parse(readFileSync(state.tokensPath, 'utf8'))
  const result = await checkPage({
    url: state.url, tokens,
    screenshotDir: LOOP_DIR, screenshotPrefix: 'round-' + state.round,
    screenshotWidths: [390, 1440],
  })
  const previous = state.rounds[state.rounds.length - 1]
  const previousKeys = new Set((previous?.errors ?? []).map(errorKey))
  const keys = new Set(result.errors.map(errorKey))
  const round = {
    round: state.round, errors: result.errors, warnings: result.warnings,
    screenshots: result.screenshots, task: null,
  }
  if (result.errors.length)
    round.task = pickTask(result.errors, state.round === 1 ? new Set() : previousKeys)
  state.rounds.push(round)
  return { result, round, previous, keys, previousKeys }
}

function reportRound(state, { round, previous, keys, previousKeys }) {
  if (previous) {
    const fixed = [...previousKeys].filter(k => !keys.has(k)).length
    const fresh = [...keys].filter(k => !previousKeys.has(k)).length
    console.log('fixed ' + fixed + ', new ' + fresh + ', left ' + round.errors.length)
  } else {
    console.log('round 1: ' + round.errors.length + ' errors, ' +
      round.warnings.length + ' warnings')
  }
}

async function gateAndReport(state) {
  const outcome = await runRound(state)
  reportRound(state, outcome)
  const { round } = outcome
  if (round.errors.length) {
    const reason = stuckReason(state)
    if (reason) {
      state.phase = 'stuck'
      save(state)
      writeReport(state, reason)
      console.log('STOP. Show report.md to the user.')
      console.log('report: ' + join(LOOP_DIR, 'report.md'))
      return 3
    }
    state.phase = 'errors'
    save(state)
    printTask(state, round)
    return 1
  }
  state.phase = state.visualFixDone ? 'visual-final' : 'visual'
  save(state)
  printVisualCheck(state, round)
  return 1
}

const [command, ...rest] = process.argv.slice(2)
const opts = {}
for (let i = 0; i < rest.length; i++) {
  const key = { '--url': 'url', '--tokens': 'tokens', '--file': 'file' }[rest[i]]
  if (!key || i + 1 >= rest.length) {
    console.error('Usage: node loop.mjs start --url <url or file> --tokens <tokens.json>')
    console.error('       node loop.mjs next')
    console.error('       node loop.mjs answer --file .hstack/ui/loop/answers.json')
    process.exit(2)
  }
  opts[key] = rest[++i]
}

try {
  if (command === 'start') {
    if (!opts.url || !opts.tokens) {
      console.error('Usage: node loop.mjs start --url <url or file> --tokens <tokens.json>')
      process.exit(2)
    }
    rmSync(LOOP_DIR, { recursive: true, force: true })
    const state = {
      url: opts.url, tokensPath: resolve(opts.tokens),
      tokensHash: hash(readFileSync(resolve(opts.tokens), 'utf8')),
      round: 1, rounds: [], phase: 'errors', visualFixDone: false, pageHash: null,
    }
    save(state)
    process.exit(await gateAndReport(state))
  } else if (command === 'next') {
    const state = load()
    if (state.phase === 'stuck') {
      console.log('STOP. Show report.md to the user.')
      process.exit(3)
    }
    if (state.phase === 'pass') {
      console.log('PASS')
      process.exit(0)
    }
    if (hash(readFileSync(state.tokensPath, 'utf8')) !== state.tokensHash) {
      console.log('TOKENS CHANGED. Undo it, or ask the user and run start again.')
      process.exit(1)
    }
    const wasVisualFix = state.phase === 'visual-fix'
    state.round += 1
    const outcome = await runRound(state)
    reportRound(state, outcome)
    const { round } = outcome
    if (round.errors.length) {
      const reason = stuckReason(state)
      if (reason) {
        state.phase = 'stuck'; save(state); writeReport(state, reason)
        console.log('STOP. Show report.md to the user.')
        console.log('report: ' + join(LOOP_DIR, 'report.md'))
        process.exit(3)
      }
      state.phase = 'errors'; save(state); printTask(state, round)
      process.exit(1)
    }
    if (wasVisualFix) {
      const facts = await inspectPage(state.url)
      const changed = hash(facts.html) !== state.pageHash
      await facts.close()
      if (!changed) {
        state.phase = 'visual-fix'; save(state)
        console.log('The page HTML or CSS has not changed. Fix the weakest part, then run next.')
        process.exit(1)
      }
      state.visualFixDone = true
    }
    state.phase = state.visualFixDone ? 'visual-final' : 'visual'
    save(state)
    printVisualCheck(state, round)
    process.exit(1)
  } else if (command === 'answer') {
    const state = load()
    if (!opts.file) {
      console.error('Usage: node loop.mjs answer --file .hstack/ui/loop/answers.json')
      process.exit(2)
    }
    let answers
    try {
      answers = JSON.parse(readFileSync(opts.file, 'utf8'))
    } catch (cause) {
      console.error('Could not read answers: ' + cause.message)
      process.exit(2)
    }
    const reject = (why) => { console.log('Answer rejected: ' + why); process.exit(1) }
    if (answers.round !== state.round)
      reject('round is ' + answers.round + ', current round is ' + state.round)
    if (answers.canSeeImages === false) {
      console.log('VISUAL CHECK NOT DONE. Ask the user to look at the screenshots.')
      process.exit(1)
    }
    if (answers.canSeeImages !== true) reject('canSeeImages must be true or false')
    if (!answers.seenFirst) reject('seenFirst is missing')
    const vague = new Set(['clean', 'modern', 'nice', 'good', 'better', 'improve', 'fix', 'the', 'a', 'it', 'more'])
    for (const field of ['problem', 'fix']) {
      const text = answers.weakest?.[field] ?? ''
      const words = text.trim().split(/\s+/).filter(Boolean)
      if (words.length < 5) reject('weakest.' + field + ' needs 5+ words')
      if (words.every(w => vague.has(w.toLowerCase().replace(/[^a-z]/g, ''))))
        reject('weakest.' + field + ' is only vague words; name the exact problem and change')
    }
    const facts = await inspectPage(state.url)
    try {
      if (!facts.actions.includes(answers.mainAction))
        reject('mainAction "' + answers.mainAction +
          '" is not a button or link visible without scrolling at 1440')
      if (answers.signature !== 'none' && !(await facts.checkSelector(answers.signature ?? '')))
        reject('signature selector does not exist: ' + answers.signature)
      if (!(await facts.checkSelector(answers.weakest?.selector ?? '')))
        reject('weakest selector does not exist: ' + answers.weakest?.selector)
    } finally {
      await facts.close()
    }
    if (state.phase === 'visual-final') {
      state.phase = 'pass'; save(state)
      const round = state.rounds[state.rounds.length - 1]
      console.log('PASS')
      for (const shot of round.screenshots) console.log('screenshot: ' + shot)
      process.exit(0)
    }
    state.phase = 'visual-fix'
    state.pageHash = hash(facts.html)
    save(state)
    console.log('Fix the weakest part, then run next.')
    process.exit(1)
  } else {
    console.error('Usage: node loop.mjs start --url <url or file> --tokens <tokens.json>')
    console.error('       node loop.mjs next')
    console.error('       node loop.mjs answer --file .hstack/ui/loop/answers.json')
    process.exit(2)
  }
} catch (cause) {
  console.error(cause.message)
  process.exit(cause.code === 2 ? 2 : 2)
}
