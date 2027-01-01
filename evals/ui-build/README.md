# UI build eval

Question: does the strict guide make a small model produce good UI by following
steps, without using taste?

Do not run any model for this eval without asking first. It costs money.

## Method

Run each brief twice on the **same small model**, in fresh folders, with the same
prompt except for the guide:

1. **Without**: the brief only. The model builds `index.html` however it likes.
2. **With**: the brief, plus one instruction: follow
   `skills/hstack-ui/guides/strict-landing/SKILL.md` for brief 1, or
   `skills/hstack-ui/guides/strict-app/SKILL.md` for briefs 2 and 3, and open no
   other design guide.

Same model, same temperature, same time or token budget both runs. Record the model
name and version, the date, and the budget.

## Scoring

Score both runs with the same gate, against tokens derived from the brief's brand
color. Brief 1 and 3 use base `primer`; brief 2 uses base `carbon`.

```sh
node skills/hstack-ui/tools/derive.mjs --base primer --accent "#0d7480" --out /tmp/ui-eval-tokens
node skills/hstack-ui/tools/gate.mjs --url <run folder>/index.html --tokens /tmp/ui-eval-tokens/tokens.json
```

For the "with" run, also record the loop result from its own run: rounds used,
PASS or STUCK, and the rule that caused STUCK.

Record for every run:

- Gate errors, counted per rule (for example `type-size: 4, eyebrow: 1`).
- Gate warnings, counted per rule.
- Rounds to PASS or STUCK ("with" run only; write `n/a` for "without").
- PASS or STUCK, and the rule that caused STUCK.
- Both screenshots: 390px and 1440px, full page.
- Anything the gate cannot see: invented content, wrong copy, broken layout
  the gate missed. One line each.

## Results

Copy this table per model and fill it in. Keep screenshots beside the table.

| Brief | Run | Gate errors by rule | Warnings | Rounds | PASS/STUCK | Stuck rule |
| --- | --- | --- | --- | --- | --- | --- |
| 1 landing | without | | | n/a | | |
| 1 landing | with | | | | | |
| 2 admin table | without | | | n/a | | |
| 2 admin table | with | | | | | |
| 3 sign-up form | without | | | n/a | | |
| 3 sign-up form | with | | | | | |

Model: [NEED: name and version]  Date: [NEED: date]  Budget: [NEED: time or tokens]

Screenshots: [NEED: path to 390px and 1440px screenshots for each run]

Notes the gate cannot see: [NEED: one line per problem, or "none"]
