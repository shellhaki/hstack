# PACK-<part>: context pack for one worker

Write to `.hstack/work/PACK-<part>.md` (≤~120 lines), regenerate per wave. The worker reads this
first, then opens only the guides/sections named below. Identifiers and digests only — the full
guide wins on conflict.

PART: <n>  WAVE: <n>  DEPENDS: <parts or —>

WHY/WHAT:
<brief, unchanged from the planner's brief>

ROUTES FIRED:
- <ROUTES row> → <guide path + heading>

OWNED FILES + DONE CMD:
- owned (edit only these and their tests): <files/globs>
- tests: <cmd> · done: <cmd>

TASK/MAP EXCERPTS:
- criteria: <pointer to TASK.md lines, or the lines themselves>
- template to copy: <path> · baseline: <test counts>

PLUGINS:
<matching plugin head -4 lines, or none>

TRAPS THAT APPLY:
<rows from TRAPS.md / trap table that apply, or none>

REPORT SCHEMA:
PART: <n>
FILES: <changed files> (must be ⊆ owned)
TESTS: <command → counts>
DONE: <exit>
NOT VERIFIED: <gaps or none>
BLOCKED: none|quota|schema|other
