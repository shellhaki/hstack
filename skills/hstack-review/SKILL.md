---
name: hstack-review
description: "Evidence-based code review. Use for /hstack-review or code review, review PR, review this diff, audit changes, pull request."
metadata:
  version: "1.0.0"
---

# Evidence-based code review

For review-only requests keep the tree untouched. Identify base and head, changed behavior and intended compatibility. Read surrounding callers and tests before commenting. Trace an ordinary execution and then try to falsify an invariant with one concrete input, permission, ordering or version mismatch.

Prioritize data loss, wrong results, access, availability and regressions. Check tests would fail on the old behavior. Separate existing defects from introduced ones and style preferences from blockers. Use safe narrow checks where possible.

Lead with findings by impact. Each gets file and line, precondition, resulting behavior, consequence and smallest correction or test. Mark uncertain points as questions with the missing evidence. If clear, say what was checked and what remains untested.

## References

- <https://google.github.io/eng-practices/review/>
