---
name: hstack
description: Senior-engineer guides for the model you're using: understand, plan, verify, debug, Go/TypeScript/Python. Use for /hstack and any real coding task.
purpose: Make a smaller model work like a strong senior engineer, with no orchestration needed.
author: shellhaki
version: 1.5.0
---

# hstack

**Size S (one function, one component, a contained bug, up to ~3 files): this file is all you need.
Do not open `ROUTES.md` or any guide in `think/` or `engineering/`; they repeat what is here. Open a
guide only when a trigger in section 4 fires.**

On `/hstack`, reply `hstack on · guides active (/hstack-team to direct a smaller worker instead)`,
then do the task.

## 1. Size
- **S:** the S card (section 2). When unsure between S and M, pick S.
- Every size starts with step 0 of the S card: the language guide.
- **M** (a feature over several files) and **L** (a new subsystem, a migration on shared data, auth,
  money flows): follow `ROUTES.md` next to this file (`~/.config/hstack/skills/hstack/ROUTES.md`).
- A one-line fix or a question: just do it.

## 2. The S card
**Budget: about 6 tool calls.** Every call resends the whole conversation, so steps cost more than
words. Combine them:

0. **Language guide first, always (every size).** Look at the project's files:
   - `go.mod` or `.go` files → read `languages/go/SKILL.md` (next to this file) before anything else.
   - `package.json`, `tsconfig*.json`, or `.ts` / `.tsx` files → read `languages/typescript/SKILL.md`.
   - `pyproject.toml`, `requirements*.txt`, `setup.cfg`, or `.py` files → read `languages/python/SKILL.md`.
   - Several → read each. None → skip. This step is required even for a one-function task.

1. **One call to read everything:** `cat README.md src/<file> test/<file>` (and run the tests in the
   same command: `…; bun test 2>&1 | tail -5`). Note the counts.
2. **List the cases** in one `hstack-cases` block in your reply (not a file; tools like hstackade
   show it live). One case per line, `input → expected`, then the test's name in brackets once you
   have named it:
   ```hstack-cases
   size: S
   split(100, 3) → [34, 33, 33]  [splits cents evenly]
   seats(2.5) → throws  [rejects fractional seats]
   ```
   Cover:
   - each requirement, with an exact input and the exact expected output
   - boundaries: empty, one, the limit, one over the limit
   - values that make sense, expected to **work** (see the trap table)
   - values that make no sense, expected to **throw**: a count that isn't whole (2.5 seats), a limit
     of 0, a negative size, NaN
3. **Write 6–12 tests** from that list, expected values worked out by hand, then the code: one write
   per file, then one test run. More tests isn't better; one per case is.
4. **Prove the main test can fail, in one command:**
   `mkdir -p .hstack/work/tmp && cp src/f.ts .hstack/work/tmp/ && sed -i '' 's/<good>/<broken>/' src/f.ts && bun test 2>&1 | tail -3; cp .hstack/work/tmp/f.ts src/f.ts && bun test 2>&1 | tail -3 && rm -rf .hstack/work/tmp`
   (GNU sed: `sed -i` without `''`). The first run must fail, the second pass. Never write to `/tmp`.
   Python: put `PYTHONDONTWRITEBYTECODE=1` before each test run in this command. A restored file can
   match the broken one's size and mtime second, and Python then runs the stale `.pyc`.
5. **Trap check:** read your code once against the trap table. Fix what doesn't match.
6. **Report** in at most 8 lines: what changed, test counts (before → after), what you didn't
   verify.

At size S, skip everything else: no work files, no demo scripts, no fuzzing or property runs, no
typecheck the project doesn't already have, no re-running a passing suite "to be sure".

## 3. The trap table (every size)
For each numeric input, first say what it **is** (a count, an amount, a share, a limit).

| Case | Right answer |
|---|---|
| Cut `"see you soon"` to 5 characters with `…` | `"see…"`: keep 4, `trimEnd()`, add `…` |
| Length of `"👋🏾"`, `"🇯🇵"`, `"ñ"` (n + tilde) | 1 each: count graphemes (`Intl.Segmenter`), never `.length` |
| Split 100 cents 3 ways | `[34, 33, 33]`: integer cents, parts add up exactly |
| Weights `[0.25, 2.75]` | work: shares and weights can be fractions |
| `seats: 2.5` | rejected: a count of things is a whole number |
| Timestamps from other systems | ISO with `Z`, offsets, fractions, epoch seconds (10 digits), epoch ms (13 digits), stray spaces; only garbage becomes NULL |
| Equal sort keys, then paging | every item exactly once: break ties with a unique id |
| The same event or request twice, or at once | applied once |
| "Dedupe" in a per-instance map or singleflight, many instances running | applied once per instance, not once: claim it in a shared store; parallel clients spending a one-time token can read as reuse and revoke the family |
| Read-then-write with `await` in between | serialise it or make it atomic |
| A date for a user | the user's time zone, not the server's |
| A provider feature that works in sandbox | sandbox ≠ live approval: verify the live contract on the account you ship to, before building on it |
| Requested amount sent through a provider that passes fees on | ≠ charged total: verify, and show, what the payer is actually charged |
| A secret or env var the code reads | declared in the inventory — name and where it lives — and set on that target, not set by hand once, somewhere |

## 4. Triggers (any size)
- A schema change, migration or bulk write: `engineering/data/SKILL.md`.
- A handler taking input or touching another user's data: `engineering/security/SKILL.md`.
- A failure you can't explain after one look: `engineering/debug/SKILL.md`.
- A library API you haven't read in this task: `think/sources/SKILL.md`.
- Designing around an external provider (capability, rail, fee or total charged): verify the live contract first — `think/sources/SKILL.md`.
- Auth/session work, or adding/changing a secret or env var: name every secret the code reads and where it lives — `engineering/security/SKILL.md`.
- `.hstack/plugins/` exists: `head -4 .hstack/plugins/*/SKILL.md`, load what matches.
- Asked for a document (a spec, plan, report, README draft, comparison, diagram, a page): write it
  to `.hstack/docs/<short-name>.md` (or `.html` for a page, `.csv` for a table) and say its path.
  Tools like hstackade open it as a live document. Mermaid diagrams go in ```mermaid blocks.
- UI work: `hstack-ui`. Videos: `hstack-motion`. Web research: `hstack-research`. Turning a library
  into a skill: `hstack-learn`. Updating: `hstack-update`. Directing a cheaper worker:
  `hstack-team`. Parallel parts: `hstack-swarm` / `hstack-team-swarm`.
