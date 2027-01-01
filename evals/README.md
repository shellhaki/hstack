# hstack evals

Small tasks that are easy to state and easy to get subtly wrong. Each one probes a piece of judgement
a strong engineer brings without being told: exact money splits, stable pagination, ownership checks,
grapheme-safe text, migrations that keep data, idempotent webhooks under concurrency, local-time
dates across DST, sliding-window rate limits.

Every task has:
```
tasks/<name>/
  task/       what the model gets: README.md (the brief), src/ (starter), test/ (one visible test)
  hidden/     hidden.test.ts: the grading tests, never shown to the model
  solution/   a reference solution, used only to prove the hidden tests are fair
```

## Check the tasks
```
bash evals/validate.sh
```
Every reference solution must pass all hidden tests, and every starter must fail some.

## Run a round
For each task, copy `task/` to two fresh folders and give the same model the same prompt, once
plain and once with "Use hstack: first read ~/.config/hstack/skills/hstack/SKILL.md and follow it".
Tell it to work only inside its folder. Then grade each folder:
```
bash evals/grade.sh <task> <folder>
```
It prints the hidden tests passed, how many tests the model wrote, and which `.hstack/work/` files it
kept (with hstack: did it follow the routes?).

## Turning failures into rules
For every hidden test that fails with hstack on:
1. Find the reason in the model's work (its code, `PROGRESS.md`, `EVIDENCE.md`): did it skip a route,
   read a guide and ignore a rule, or did no guide cover it?
2. Skipped route: make the trigger in `ROUTES.md` more concrete. Ignored rule: move it higher, make it
   a check in `think/verify`. Not covered: add one rule to the guide that should have caught it.
3. Never add a rule that names the eval task; the fix must help on tasks you haven't seen.

`results/` keeps a dated summary of each round.

## Regression checks

Run `bash evals/check.sh` for offline routing, paired-result validation, installer tests and vet.
Add two or more existing round directories for one model to flag any task-level loss. For example:

    python3 -B evals/compare.py evals/.runs/haiku-r1 evals/.runs/haiku-r2

Use fresh directories for new runs. The runner invokes external models and may incur charges.
A failed process writes a .exit file and stops the round. Keep logs private. Compare only the
same model, suite version, task set and tool budget. New runs save round.json with the requested agent and model,
planned tasks and fingerprints for the installed guides, fixtures and runner. The comparer rejects
incompatible manifests, missing pairs and incomplete exit records. Model aliases can change on the
provider side, so prefer a pinned model ID. Archived rounds without manifests can only be compared
to other archived rounds. Verify their identity and coverage separately. A loss is a signal for investigation.

## Browser benchmark

Give the model a copy of ui/task only. Keep the grader and reference outside its workspace.
Use trusted local submissions in an isolated test environment. Network routing is blocked in the
page but this grader is not a security sandbox. Install Playwright Core and matching Chromium in
your test environment or set PLAYWRIGHT_CORE to the installed package directory and CHROMIUM to
the browser executable. From the repository root use a new output path for each run.

    UI_CHECK_DIR=ui-controls bash evals/check.sh   # also checks tools/probe.js
    node evals/ui/grade.cjs path/to/index.html evals/.runs/ui-trial

The output includes PNGs and checks.json. Exit 0 requires all 30 checks. Exit 1 means a failed
interaction or assertion, and exit 2 means startup failed. Inspect timeouts separately. Review
images at actual size and compare the primary action, hierarchy, readability and state changes
against the brief. Keep visual judgments separate from the behavioral score.
