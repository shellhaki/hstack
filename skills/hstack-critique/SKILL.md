---
name: hstack-critique
description: "Prioritize visual defects by user impact. Use /hstack-critique for design critique, design review, UI audit, looks amateur, why does this look, visual review, UI critique."
metadata:
  version: "1.0.0"
---

# Prioritize visual defects by user impact

For critique only, make no edits. Identify the user and task, then inspect the supplied artifact at full size and as a thumbnail. Record unseen states as unknown. A static image cannot demonstrate keyboard behavior or responsiveness.

First find blocked actions, unreadable information and deceptive states. Then evaluate hierarchy, content fit, spacing, type, control consistency and fit to the product. Compare against the brief before applying personal taste. Preserve strong decisions.

Use a concrete finding such as “At 390 px the fixed footer covers the last error. Reserve its measured height and retest with the keyboard open.” Prefer a few ranked fixes with observable acceptance checks. If implementing, change one cause, recapture and verify neighboring states.

## Further reading

- <https://designsystem.digital.gov/design-principles/>
- <https://www.w3.org/WAI/test-evaluate/>
