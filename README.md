# hstack

**Small models do big-model work.**

hstack is a collection of agent skills for **Claude Code**, **Muse Code**, **Codex** and **Hermes Agent** that give the model you're running senior-engineer habits: a fixed loop (understand, explore, plan, tests first, build, verify), routed guides for security, data, UI and languages, and a trap table of the mistakes that actually break production work.

Small models fail less from missing knowledge than from skipping steps. hstack encodes the steps, so a small model performs like a much bigger one. Run it solo and your current model gets the full discipline directly. Measured on 14 eval tasks with hidden tests: Claude Haiku 5.5 passed 178/194 with hstack vs 166/194 without, and Muse Spark 1.3 passed 176/194 vs 169/194, for about 1.4x the tokens ([details](evals/results/2026-12-09-claims.md)).

And if you do have a frontier model, it can direct a cheaper worker through the same loop — the worker explores, plans, writes tests and code, and reports; the frontier writes a short brief, approves the plan, reviews, and sends at most a few lines of correction. Same hidden-test results, 46% less on average on our waitlist benchmark (below). Orchestration is a feature of hstack, not the point of it: the point is the habits, whichever model runs them.

> **Measured:** on a production-grade waitlist backend, Claude Opus 5.5 directing a Claude Haiku 5.5 worker cost **46% less** than Opus alone on average over four runs (36–53%), with the same hidden-test results on every run (20/20) and Opus writing **91% fewer** output tokens. On a second task (six engine modules) it cost 20% less, with 82/82 on both sides. [Details](benchmarks/02-waitlist-backend/results.md) · [every claim, tested](evals/results/2026-12-09-claims.md).

> Status: early. hstack runs **inside Claude Code** (its sub-agents), **inside Muse Code** (its `muse.workflow` agents), **inside Codex** (its custom agents) and **inside Hermes Agent** (separate `hermes chat` worker processes). Others come later.

---

## Why

Models fail at real engineering tasks less from missing knowledge than from missing process: coding before exploring, writing tests that only confirm their own assumptions, missing the race condition, declaring done without evidence. That process — the loop senior engineers run by habit — is what hstack encodes as skills any model can load:

- **A fixed loop:** understand, explore, plan, tests that can fail, build, verify with evidence.
- **Routed depth:** UI, security, data, APIs, architecture, delivery, performance, research and [language guides](skills/hstack/DOMAINS.md), opened only when the task triggers them.
- **A trap table:** one-line rules for the mistakes that actually break production work — money in integer minor units, claims made atomic, dedupe in shared stores, sandbox is not live.
- **Evidence before 'done':** counts, mutation proofs, and an explicit not-verified list — so "it works" is a claim with receipts.

Frontier tokens cost far more than small-model tokens, so there is a second way to use the same habits: let the frontier decide why and what at checkpoints, and let a cheaper worker execute at small-model prices. That is `/hstack-team` — a feature, not the headline.

## Two modes

- **`/hstack` (solo) — the product:** the model you're already using gets the guides directly: understand, explore, plan, verify, debug and the rest, plus the UI, motion and research skills. No second model, no orchestration. On 14 eval tasks with hidden tests, Claude Haiku 5.5 passed 178/194 with it and 166/194 without, and Muse Spark 1.3 passed 176/194 vs 169/194, for about 1.4x the tokens ([details](evals/results/2026-12-09-claims.md)).
- **`/hstack-team` (optional orchestration):** a frontier model directs a cheaper worker that uses the same guides, for less money. Same hidden-test results for less money on both benchmarks (46% cheaper on average on benchmark 2, 20% on benchmark 1). The rest of this section describes this mode.

## How it works (`/hstack-team`)

![hstack workflow: the frontier writes the brief, the worker plans and builds, optionally with parallel workers and an independent reviewer, and the frontier approves at the plan and done checkpoints](docs/hstack-flow.png)

<sub>Source: [`docs/hstack-flow.excalidraw`](docs/hstack-flow.excalidraw), editable at excalidraw.com.</sub>

1. **`/hstack-team`:** the session's model becomes the frontier and asks which smaller model should do the work. It keeps asking until you name a valid one; loose names like "haiku 5.5" are fine. If you're already on the smallest model, it stays off.
2. **Brief:** the frontier writes about 15 lines: why, acceptance criteria, constraints, the risks it will review, and the done commands.
3. **Plan:** an `hstack-worker` sub-agent on the worker model explores and returns a short plan. The frontier replies `APPROVE` or `REVISE` in a few lines.
4. **Build:** the same worker keeps its context. It writes tests first, implements, runs the checks until they pass, and returns a compact done report.
5. **Review:** the frontier runs the checks itself, spot-checks only its risk areas, and sends at most one correction round.
6. **`/hstack-team-swarm`** (optional): the worker plans a split, several workers build independent parts in parallel, and an `hstack-reviewer` tries to break the result.

## Risks and how hstack handles them

| Risk | Mitigation |
|---|---|
| The worker's plan drifts from what the user meant | The frontier's brief states acceptance criteria up front, and plan review checks against them |
| The worker's tests only confirm its own mistakes | The frontier runs the checks itself and spot-checks risk areas; in swarm mode an independent reviewer tries to break the work |
| Review rounds add up | One correction round by default, and short directives |
| The task is too vague for a small model | The frontier stays involved longer: more plan iterations, still terse |

## Automatic routing and manual skills

Start with `/hstack` and describe the result. The model selects guides before sizing the work and
checks again when another risk appears. For example, a checkout dialog can need layout, accessibility,
forms and payment replay checks. A code review stays read-only. See the [full skill index](skills/hstack/DOMAINS.md)
for manual names such as `/hstack-visual`, `/hstack-a11y`, `/hstack-api`, `/hstack-debug` and `/hstack-rust`.
Use the host's own skill picker or invocation syntax where slash commands differ.

Try the optional candidate lookup from a clone with
`echo 'Fix keyboard focus in Checkout.tsx' | python3 skills/hstack/route.py`.
It matches text locally. The model chooses applicable guides and reads them itself. There is no background
process. Run `python3 -B evals/test_routes.py` and `go test . ./cmd/...` to check routing and installation. Use `bash evals/validate.sh` for the separate benchmark fixtures.
The [research notes](docs/skill-research.md) explain the choices and how to measure improvements.
Earlier benchmark numbers describe the earlier skill set.

Use `route.py --compact` for a shorter first selection. The model revisits deferred specialists
when a decision arises. Examples include `/hstack-reasoning`, `/hstack-recovery`, `/hstack-completeness`,
`/hstack-typography`, `/hstack-fidelity`, `/hstack-critique` and `/hstack-ui-deslop`
(adapted from `deslop-ui` by [Grant Evans](https://github.com/gwevans/skills), with thanks).
See the [1.7 research and browser trial](docs/skill-iteration.md) and
[regression checks](evals/README.md#regression-checks). Run `bash evals/check.sh` locally.

## Skills and sub-agents

| | Type | Role |
|---|---|---|
| [`hstack`](skills/hstack/SKILL.md) | skill, `/hstack` | Solo mode, the root: gives the running model the guides and routes to the domain skills, with no orchestration |
| [`hstack-team`](skills/hstack-team/SKILL.md) | skill, `/hstack-team` (frontier) | Orchestration: asks for a valid, smaller worker model, then runs the senior-engineer loop: task size, brief, plan review, build review, one correction round, token discipline |
| [`hstack-swarm`](skills/hstack-swarm/SKILL.md) | skill, `/hstack-swarm` | Solo parallel: the running model splits the work and builds independent parts with parallel copies of itself, then an independent reviewer |
| [`hstack-team-swarm`](skills/hstack-team-swarm/SKILL.md) | skill, `/hstack-team-swarm` | Team parallel: the frontier directs several smaller workers on independent parts, then an independent reviewer |
| [`hstack-ui`](skills/hstack-ui/SKILL.md) | skill, `/hstack-ui` | UI work grounded in the product, verified with screenshots, keyboard checks and recovery paths. Includes ordered guides for app screens (`/hstack-ui-app-screens`), exact numbers (`/hstack-ui-spec`) and logos (`/hstack-ui-logo`), plus two checkers: `consistency.mjs` for source and `probe.js` for the rendered page |
| [`hstack-motion`](skills/hstack-motion/SKILL.md) | skill, `/hstack-motion` | Motion-graphics videos from a prompt or a codebase: storyboard first, scenes built in Remotion from a starter kit, voice and sound timed to words, reviewed as stills |
| [`hstack-motion-explain`](skills/hstack-motion-explain/SKILL.md) | skill, `/hstack-motion-explain` | 30 to 120 second animated explainers that a small model can follow step by step: script, free local voice, every move timed to a spoken word, drawn graphics, generated music, and a real film as the worked example |
| [`hstack-blender`](skills/hstack-blender/SKILL.md) | skill, `/hstack-blender` | 3D work in Blender 5.2 LTS and 5.3: modeling, materials, rigs, animation, rendering and export, with 45 headless tools that check the result. The skills and tools are by [EL4CTEO](https://github.com/EL4CTEO/blender-skills) (MIT), with thanks |
| [`hstack-pqc`](skills/hstack-pqc/SKILL.md) | skill, `/hstack-pqc` | Post-quantum migration: finds every use of cryptography, writes a cryptography bill of materials (CycloneDX), ranks what a quantum computer could break, plans and carries out the change on live data, and reports with evidence |
| [`hstack-learn`](skills/hstack-learn/SKILL.md) | skill, `/hstack-learn` | Compiles a library or tool's codebase into a ready-to-use skill, pinned to the version in use: how it works inside, proved usage examples, where to fix what and how to fix it upstream. Installs for this project (`.hstack/plugins/`) or globally |
| [`hstack-update`](skills/hstack-update/SKILL.md) | skill, `/hstack-update` | Updates hstack to the latest skills and sub-agents in every harness it is installed in, and lists the skill versions that changed |
| [`hstack-research`](skills/hstack-research/SKILL.md) | skill, `/hstack-research` | Market and technical research: workers read the web and write sourced notes, the frontier writes one report with a recommendation |
| [`hstack` guides](skills/hstack/ROUTES.md) | guides | How the model thinks (solo, or as the worker), read one at a time from a routing table: understand, explore, plan, sources, focus, verify, escalate, plus practice, debug and refactor |
| [Go guide](skills/hstack/languages/go/SKILL.md) | language guide | Routed from `ROUTES.md` on any Go task, solo or team: always-on Go rules plus 17 topics (errors, concurrency, testing, security, database, performance, …), compiled from [samber/cc-skills-golang](https://github.com/samber/cc-skills-golang) (MIT) |
| [TypeScript guide](skills/hstack/languages/typescript/SKILL.md) | language guide | Routed from `ROUTES.md` on any TypeScript task: conventions observed in vscode, TypeScript, angular and next.js (commit format, strictness scoping, avoiding `any`, typecheck before claiming), each traced to real commits and configs |
| [Python guide](skills/hstack/languages/python/SKILL.md) | language guide | Routed from `ROUTES.md` on any Python task: production-backend rules (transactions, locks, duplicate task delivery, retries, worker processes, API boundaries, migrations) compiled from getsentry/sentry's fix commits and incident reverts, each rule citing its commit |
| [Evals](evals/README.md) | hardening loop | Small tasks with hidden tests, run with and without hstack; failures become guide rules |
| [`hstack-worker`](agents/hstack-worker.md) | sub-agent | Plans, then builds and reports, in two phases |
| [`hstack-researcher`](agents/hstack-researcher.md) | sub-agent | Answers one research question from the web, with sourced notes |
| [`hstack-reviewer`](agents/hstack-reviewer.md) | sub-agent | Tries to break the work and reports defects without fixing them |

## Install

```bash
curl -fsSL https://hstack.shellhaki.dev/install | sh
```

The installer downloads the `hstack` CLI and sets everything up for the harness you pick:
- **Claude Code:** it links the skills into `~/.claude/skills` and the sub-agents into `~/.claude/agents`
- **Muse Code:** it links the skills into `~/.agents/skills`, which Muse reads
- **Codex:** it links the skills into `~/.agents/skills`, which Codex reads, and writes the sub-agents as TOML files into `~/.codex/agents` (or `$CODEX_HOME/agents`)
- **Hermes Agent:** it links the skills into `$HERMES_HOME/skills` (default `~/.hermes/skills`; set `HERMES_HOME` or use `hermes -p <profile>` to target a profile). The worker is a separate `hermes chat` process, so there are no sub-agent files to write
- nothing else: in a session, `/hstack` turns the guides on, and `/hstack-team` asks for the worker model

Other ways to install:
- **From source:** `go install github.com/shellhaki/hstack/cmd/hstack@latest && hstack`
- **From a clone:** `./install.sh` (Claude Code), `HSTACK_AGENT=muse ./install.sh` (Muse Code), `HSTACK_AGENT=codex ./install.sh` (Codex; the skills only, then run `hstack install --agent codex` for the sub-agents) or `HSTACK_AGENT=hermes ./install.sh` (Hermes Agent)

| Command | What it does |
|---|---|
| `hstack` | Install for Claude Code (same as `hstack install`) |
| `hstack install --agent muse` | Install for Muse Code |
| `hstack install --agent codex` | Install for Codex |
| `hstack install --agent hermes` | Install for Hermes Agent |
| `hstack models [--agent claude\|muse\|codex\|hermes] [--frontier <id>] [--json]` | The models used to validate workers, most to least capable, read live from the harness's local catalog when it has one |
| `hstack status` | Show your saved setup |
| `hstack uninstall` | Remove the links, and optionally `~/.config/hstack` |

## Use

**Solo:** run **`/hstack`** on any model and give it a task. That's all.

**Team:**
1. Start your harness on its frontier model: `claude --model opus`, `muse --model muse-wonder-1.0`, or Hermes Agent on your frontier model.
2. Run **`/hstack-team`** and name the worker: e.g. `haiku` in Claude Code, `ember` or `spark-1.3` in Muse Code, `luna` in Codex, `spark-1.2` in Hermes Agent.
3. Give it a real task:

   > Build the waitlist API from SPEC.md, with tests.

   For tasks that split into independent parts, run **`/hstack-team-swarm`** first (or **`/hstack-swarm`** in solo mode).

One-line fixes and questions are done directly, without delegation. Anything bigger, even one function, goes to the worker. On one-function tasks that cost about 20% more than the frontier alone ([measured](evals/results/2026-12-09-claims.md)), so use `/hstack` for those.

## Models

[`models/claude.json`](models/claude.json), [`models/muse.json`](models/muse.json), [`models/codex.json`](models/codex.json) and [`models/hermes.json`](models/hermes.json) list each harness's models from most to least capable. `/hstack` uses them to accept only workers smaller than the session's model. Hermes's live list is read dynamically from every provider in `$HERMES_HOME/provider_models_cache.json`; inside Hermes always run `hstack models --agent hermes`, since its model ids overlap other harnesses.

| Model | Alias |
|---|---|
| Claude Fable 5.2 | `fable` |
| Claude Opus 5.5 | `opus` |
| Claude Sonnet 5.5 | `sonnet` |
| Claude Haiku 5.5 | `haiku` |

Benchmark scores (SWE-bench Pro, SWE-bench Verified, Terminal-Bench, FrontierCode) will be added from published results, with credit to their maintainers.

## Benchmarks

Every benchmark compares the same task done by the frontier alone against hstack. Both use exact per-model token counts and are judged by a hidden acceptance suite that neither side sees. Results are published in [`benchmarks/`](benchmarks/) whatever they show.

| Benchmark | Frontier alone | hstack | Hidden tests |
|---|---:|---:|---|
| [2: waitlist backend, Claude Code](benchmarks/02-waitlist-backend/results.md), average of 4 runs | $1.55 (Opus) | **$0.84 (-46%)**: Opus $0.45 + Haiku $0.40; runs ranged -36% to -53% | 20/20 · 20/20 every run |
| 1: six engine modules, Claude Code (2026-12-09) | $1.66 (Opus) | $1.33 (-20%) | 82/82 · 82/82 |
| [1: six engine modules, earlier Muse version](benchmarks/01-engine-modules/results.md) (historical) | $2.46 (Muse Wonder) | $1.59 (-35%) | 82/82 · 82/82 |

## History

hstack went through four designs:
1. The frontier wrote the specs and briefs, and the saving was 10% at best.
2. The small model took over the writing.
3. The small model led the whole task through an external CLI (Muse Code), for a 35% saving.
4. hstack now runs inside Claude Code, where the frontier keeps one cached session and directs a worker sub-agent: 53% on the first run, 46% on average over four.

[docs/HISTORY.md](docs/HISTORY.md) covers each version, its benchmarks, and every change that cut the cost.

## Roadmap

- **Skill bank (next):** a curated set of skills that make the worker better on its own (stack conventions, testing, security, frameworks, data, UI), so the frontier corrects less.
- **More optimizations:** skip the plan checkpoint for low-risk tasks, and a lighter brief.
- **Model scores:** published benchmark results for every supported model, credited.
- **More agents:** Cursor, OpenCode and others, using the same activation flow.

## License

See [LICENSE](LICENSE).
