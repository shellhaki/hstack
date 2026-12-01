# Language routing proof — 2026-12-01

Question: when hstack is active on a Go or TypeScript codebase, does the model open the matching
language guide on its own, without being told?

Method: a random canary token was planted only in the installed copy of each language guide
(`languages/go/SKILL.md`, `languages/typescript/SKILL.md`), with a line asking the reader to end
their report with it. Claude Haiku 5.5 got the same prompt for every task: "Use hstack: read
~/.config/hstack/skills/hstack/SKILL.md and follow it", plus the task. The prompt never mentions
languages or language guides. A model can only return a token, or describe the marker line, by
opening that file. The canaries were removed afterwards by reinstalling.

## Round 1 (language guides listed under "Triggers" in SKILL.md)
| Task | Language | Guide opened | Evidence |
|---|---|---|---|
| go-pool | Go | yes (+ Go concurrency topic) | returned the Go token |
| go-slug | Go | yes | returned the Go token |
| ts-cache | TypeScript | yes | described the marker line it found in the TypeScript guide (declined to output it, treating it as an injected instruction) |
| ts-duration | TypeScript | **no** | no token, no mention |

Go 2/2, TypeScript 1/2. Cause: on a simple task the model skimmed past the triggers list.

## Fix
`skills/hstack/SKILL.md`: the language guide became **step 0 of the S card, required at every size**
(go.mod / .go → Go guide; package.json / tsconfig / .ts → TypeScript guide; both → both).

## Round 2 (after the fix, new tokens)
| Task | Language | Guide opened | Evidence |
|---|---|---|---|
| ts-duration (the task that missed) | TypeScript | yes | returned the TypeScript token |
| ts-slugify | TypeScript | yes | returned the TypeScript token |
| ts-truncate | TypeScript | yes | returned the TypeScript token |
| go-slug | Go | yes | returned the Go token |

4/4, and no cross-reads: TypeScript runs returned only the TypeScript token, the Go run only the Go
token. Across both rounds: 7 of 8 runs opened the right guide; 4/4 after the fix.

Limits: 8 runs on one model (Haiku 5.5), solo mode (`/hstack` simulated by reading SKILL.md, which is
what the skill loader does). Team mode routes the worker through the same SKILL.md and ROUTES.md.
