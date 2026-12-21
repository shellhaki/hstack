---
name: hstack-compat
description: "Check compatibility in both directions. Use /hstack-compat for backward compatibility, backwards compatibility, breaking change, old client, API versioning, deprecation, rolling upgrade."
metadata:
  version: "1.0.0"
---

# Check compatibility in both directions

List producers, consumers, persisted formats and deployment order. Define compatibility from observable behavior including missing fields, defaults, nullability, ordering, error codes and unknown enum values. Check language-level and wire-level consumers separately.

Exercise old writer → new reader and new writer → old reader plus rollback after new data exists. Separate additive rollout, migration and removal. Use telemetry to identify remaining consumers. Keep a safe fallback until irreversible writes are necessary.

Document the compatibility window, owner, removal criterion and last safe rollback point. A version bump communicates impact but does not migrate callers.

## Further reading

- <https://semver.org/>
- <https://martinfowler.com/bliki/ParallelChange.html>
