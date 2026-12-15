---
name: hstack-swarm
description: Split independent parts across parallel copies of this model, then review. Use for /hstack-swarm.
purpose: Finish large tasks faster on one model, without letting parallel work skip review.
author: shellhaki
version: 1.0.0
disable-model-invocation: true
---

# /hstack-swarm

You split the work and run it in parallel on **your own model**: no smaller worker, no model picker.
Every part follows the `hstack` guides (`~/.config/hstack/skills/hstack/ROUTES.md`). Use it only when
the parts are truly independent; for one connected change, plain `/hstack` is faster.

## Steps
1. **Understand and explore** the whole task yourself (`think/understand/SKILL.md`, `think/explore/SKILL.md`):
   `.hstack/work/TASK.md` and the project map `.hstack/MAP.md`.

2. **Plan the split** in `.hstack/work/MANIFEST.md`: 2–6 parts with **disjoint files**, one row each:

   | part | wave | depends | owned files | tests | done cmd | schema |
   |---|---|---|---|---|---|---|

   Shared types, contracts, routes or schema go in a **part 0** (wave 0). If two parts need the same
   file, merge them or move that file to part 0. If the split is a judgement call the user cares
   about, show it to them first; otherwise carry on.

3. **Build part 0 yourself**, then run its checks. The other parts build on it.

4. **Fan out.** Start one sub-agent per remaining part, **in parallel and in the background**, on
   your own model (see "By harness"). Give each one:
   - "Follow `~/.config/hstack/agents/hstack-worker.md` as your instructions. SIZE: <S or M>. Build."
   - the task in a few lines and its part from `MANIFEST.md`
   - its owned files and the rule "edit only your owned files and their tests"
   - its done command
   - its `.hstack/work/PACK-<part>.md`; it opens only the guides/sections the pack names

   Wait for completion notifications. Never poll.

5. **Independent review.** Start one `hstack-reviewer` sub-agent on your model with the task, the
   parts and the done commands. It runs the full checks and tries to break the result with new
   tests, without fixing product code, and returns defects with file and line.

6. **Fix.** Send each defect to the part that owns the file (a new sub-agent with the defect lines
   and the part's report), or fix it yourself if it is small or crosses parts.

7. **Merge and verify.** Bring every part into your checkout, run the full done commands once, and
   write `.hstack/work/EVIDENCE.md` (`think/verify/SKILL.md`). Report to the user as `hstack` says.

## Manifest, packs and retries

**Launch gate — check `MANIFEST.md` before any launch:** (1) no owned-file overlap in the same wave;
(2) every `depends` is an earlier wave; (3) every part has tests and a done command; (4) shared files
only in part 0; (5) wave size is a deliberate concurrency choice. Overlap → merge the parts or move
the file to part 0.

**Retries:** quota/429 → wait for `Retry-After` if the harness surfaces one, else 5s → 15s → 45s with
jitter; max 3 launches per part, then mark it `QUEUED`, continue independent parts/waves, and report
it — never spin or drop it silently. A bad result block or wrong files → one re-ask naming the
defect, max 2, then take the part yourself and note it in `EVIDENCE.md`.

**Result block (every part):** `PART` / `FILES` (must be ⊆ owned) / `TESTS` (command → counts) /
`DONE` (exit) / `NOT VERIFIED` / `BLOCKED` (`none|quota|schema|other`). Check `FILES` ⊆ owned
before merging.

**Context pack:** write `.hstack/work/PACK-<part>.md` from `hstack-team/templates/PACK.md`
(≤~120 lines: brief, ROUTES fired, owned files + done command, TASK/MAP excerpts, matching plugin
heads, applicable traps, report schema). Regenerate per wave, never per correction. Identifiers and
digests only — the full guide wins on conflict. Note ROUTE-line timestamps on the next 2–3 swarm
tasks to measure the saving.

## By harness
- **Claude Code:** the Agent tool with `subagent_type: "hstack-worker"` and **no `model`**, so it
  runs on your model; reviewer with `subagent_type: "hstack-reviewer"`. Several Agent calls in one
  message run in parallel.
- **Muse Code:** `parallel([...])` of `agent()` children in `muse.workflow`, each with
  `isolation: true` (its own worktree) and no `model` override. Merge each worktree afterwards.
- **Codex:** spawn `hstack_worker` per part and `hstack_reviewer` for review, on your own model.
- **Hermes Agent:** one `hermes chat -m "<your model id>" -w` process per part, in the background,
  each with its part's instructions; paste reports inline (no result refs).
- **No sub-agents in this harness:** build the parts one after another yourself, in the planned
  order, running each part's done command before the next. You still get the split, part 0 and the
  review; only the parallelism is lost.

Cost note: every part runs on your model, so this costs about the same tokens as doing it yourself
(slightly more for the review). What you buy is time. To also cut cost, use
`/hstack-team-swarm` with a smaller worker.
