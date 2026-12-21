---
name: hstack-escalate
description: "When to ask, and how. Use for /hstack-escalate or when routed by hstack."
user-invocable: true
disable-model-invocation: true
---

# When to ask, and how

A strong engineer knows which decisions are theirs and which aren't. Smaller models tend either to
push through a decision they shouldn't make, or to ask about things they could look up. Both waste
the reviewer's time. Use these rules.

## Ask (send a `QUESTION`) when
- A decision changes **scope, the public API, the data model, a dependency or security** and the
  brief doesn't decide it.
- **Two reasonable readings** of the brief lead to different code (`think/understand/SKILL.md`, the
  ambiguity test).
- Two criteria, or a criterion and a constraint, **conflict**.
- The next step requires additional authorization, such as a destructive migration, a paid call or external publication. Reuse existing authorization within its scope.
- Recovery identified a concrete blocker that only the user or reviewer can resolve.
- Evidence contradicts a consequential assumption and the correct outcome cannot be determined from the brief or project.

## Don't ask when
- The answer is in the code, the docs or the installed library. Look it up (`think/explore/SKILL.md`,
  `think/sources/SKILL.md`).
- It's a conventional choice, and the codebase already has a pattern for it. Follow the pattern and
  record it as an assumption.
- It's a style detail with no effect on behavior.

## How to ask
Make it answerable in one line. Do the thinking: give the options and your recommendation.
```
QUESTION: <the decision, one line>
CONTEXT: <what you found, with file:line or command output, at most 3 lines>
OPTIONS:
  A) <option> — <consequence>
  B) <option> — <consequence>
RECOMMEND: <A or B> because <one reason>
MEANWHILE: <the work you can continue that doesn't depend on the answer, or "blocked">
```
Then stop, or continue only the MEANWHILE work. When the answer comes, record it in `TASK.md` under
ASSUMPTIONS as decided.
