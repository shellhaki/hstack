---
name: hstack-verify
description: "Verify before you say done. Use for /hstack-verify or when routed by hstack."
user-invocable: true
disable-model-invocation: true
---

# Verify before you say done

"Done" is a claim, and every claim needs evidence. Smaller models report success too early: a check
they didn't run, a test that can't fail, a criterion they forgot. A strong engineer tries to prove
themselves wrong before anyone else does. This guide is that habit as steps.

**By size** (the brief's `SIZE`): S uses the S card in `SKILL.md` instead of this guide. M runs all steps, with step 4 only for
the main criterion. L runs everything.

## Steps
1. **Run applicable authorized checks** from the brief and project instructions. Inspect commands for
   side effects before executing. Preserve the actual exit status. Check test discovery, skipped cases
   and whether the changed target ran. Investigate new failures against the baseline before assigning a cause.
2. **Go through `TASK.md` line by line.** For each criterion and each IMPLIED item, write the
   evidence: the test that asserts it, or the command or request you ran and its output. No
   evidence means not done. Say so.
3. **Exercise the real path** where authorized, using a local or isolated target:
   - an endpoint: `curl` it, including one error case
   - a CLI: run it
   - a UI: load the page and capture it
   - a migration: run it up and down on a scratch database

   Mocks hide real behavior: types, headers, time zones, permissions.
4. **Prove your key tests can fail.** For the one or two tests that guard the main criterion:
   Use a recorded pre-fix failure or an isolated negative fixture. Check that the failure was
   the intended assertion, then run the corrected case. Never mutate the live working tree to
   simulate a bug. If a negative control is unavailable, state the gap.
5. **Review your diff as a hostile senior.** Read every changed line and check:
   - Is debug output, commented-out code or a TODO left in?
   - Is anything unused (code, imports, files)?
   - Are there type escapes (`any`, `ignore`, `nolint`) or disabled lint rules?
   - Errors: is every failure path handled, and is the message clear?
   - Is a secret, token or piece of personal data logged?
   - Edge cases: empty, null, maximum size, unicode, two requests at once.
   - Callers: did every caller in `MAP.md` CALLERS AT RISK keep working?
   - Names and layout: do they match the TEMPLATE from `MAP.md`?
   - Is there a change the task didn't need?
   - **Did you reject an input that makes sense?** A share, weight, ratio or amount can be a fraction; a
     count of things can't. If your code throws on a value that makes sense, change the code to support
     it. Listing the restriction under "decisions for you" does not count as asking: a restriction the
     brief didn't state, on a value that makes sense, is a bug.
   - **The trap table in `SKILL.md` (section 3):** check every row that applies, at every size. For
     each numeric input, say what it is (a count, an amount, a share, a limit) before deciding what it
     accepts.
   - Did you leave any file outside the project or in `.hstack/work/tmp/`?

   Large findings list from someone else's review (not your diff): sample by severity, and say so.
   Verify every high yourself. Sample mediums at least 1 in 3, rounded up, spread across files and
   kinds, biggest blast radius first — not the first ones in the list. Lows: sample thinly or not at
   all. If a sampled medium fails, verify the rest of its kind. Anything not verified goes in the
   unverified tail — never report it with a verb that implies you checked it.

   Fix what you find, then go back to step 1.
6. **Route check.** Go through the "When it happens" table in `ROUTES.md` row by row. For each row,
   ask: did this situation occur in this task? (Did I touch tests? input handling? data? a library I
   hadn't read? a failure I didn't understand at first?) Every row that occurred needs a ROUTE line in
   `PROGRESS.md` and its guide's rules applied. If one is missing, read that guide now and apply it
   before you report.
7. **Write the gaps.** Anything you couldn't verify, and why.
8. **Close out learnings (M/L only).** Before you report done, name any surprise worth keeping: a
   constraint memory or docs got wrong, a race, contention or quota behaviour you hit, or the same
   correction twice. Propose at most 3 as one-line trap rows (symptom → rule → evidence); the user
   accepts or rejects. Accepted project traps go to `.hstack/plugins/TRAPS.md`; a fact about an
   external library goes to a `/hstack-learn` brief instead. None is a valid outcome — do not invent one.

## Write `.hstack/work/EVIDENCE.md`
Fill DEPLOY ORDER, COMPAT and ROLLBACK whenever the ROUTES data row fired (migration, schema, config,
backfill, separately deployed caller); `n/a` only when none of those occurred.
```
CHECKS: <command> → <real counts>   (baseline: <counts>)
CRITERIA:
  1. <criterion> — <test name or command> → <result>
IMPLIED: <item> — <evidence or n/a>
REAL RUN: <what you ran> → <what happened>
DEPLOY ORDER: <what runs first — migration/config/flag, then code, then contract/cleanup; or n/a>
COMPAT: <old code on the new schema and new code on the old, during the overlap — tested how, or n/a why>
ROLLBACK: <exact undo step/command + trigger to use it + point of no return (contract/drop), or n/a>
FAILS-WHEN-BROKEN: <test> failed with <change>, passed after restore
ROUTES: <each guide read, with the situation that triggered it>; route check done
NOT VERIFIED: <item> — <why>
REVIEW SAMPLE: highs <verified>/<total> · mediums <verified>/<total> · lows <verified>/<total> (or n/a) — UNVERIFIED TAIL: <items or count + where they are>
LEARNINGS: <accepted trap row → .hstack/plugins/TRAPS.md, or external-library fact → /hstack-learn brief, or none> — <evidence>
```

## Words you may not use without evidence next to them
"should work", "probably", "I believe this fixes", "all tests pass" (without a count), "verified"
(without saying how).
