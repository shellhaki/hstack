---
name: hstack-recovery
description: "Recover from failed approaches. Use /hstack-recovery for stuck, failed again, still failing, repeated failure, retry loop, keeps failing."
metadata:
  version: "1.0.0"
---

# Recover from failed approaches

Stop repeating an action when its inputs and evidence have not changed. Preserve unrelated edits. Record the exact failing check, first divergence and what the last attempt ruled out.

- Command never reached the code → verify working directory, installed version, permissions, fixture and invocation.
- Test reaches the code but contradicts the prediction → reduce to one failing example. Trace the value across adjacent boundaries. Compare the last good and first bad state.
- Intermittent failure → control ordering, clock, seeds and shared state. Avoid sleeps or relaxing assertions.
- A previous fix caused a different failure → isolate your own change, keep the regression check, then try a smaller repair.

Choose a different hypothesis with a different prediction. If blocked by missing access or a consequential decision, report the exact dependency and continue independent work. Respect explicit limits. Verify the original case as well as the new failure.

## Further reading

- <https://github.com/obra/superpowers/tree/main/skills/systematic-debugging>
- <https://arxiv.org/abs/2310.01798>
