---
name: hstack-completeness
description: "Close every requested path. Use /hstack-completeness for finish this, incomplete, missing integration, acceptance criteria, ready to ship, end to end, unfinished."
metadata:
  version: "1.0.0"
---

# Close every requested path

Map each explicit requirement to a user-visible outcome and evidence. Mark each verified, failed or blocked. Trace the most important path from its real entry point to its consumer and back. Check newly introduced configuration, exports, navigation, permissions, docs and generated artifacts only where relevant.

Example — an export feature needs a reachable authorized action, correctly filtered contents, a usable file and a recoverable failure. A handler test alone leaves the download path unverified. Inspect the result in a real consumer when possible.

Check the diff for placeholders, disconnected buttons, fake success, swallowed errors and accidental changes. Compare the latest user correction to the finished output. Fix in-scope omissions, rerun impacted checks and name remaining gaps precisely. Never silently lower the acceptance standard.

## Further reading

- <https://www.anthropic.com/research/effective-harnesses-for-long-running-agents>
- <https://www.anthropic.com/research/demystifying-evals-for-ai-agents>
