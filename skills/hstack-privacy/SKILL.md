---
name: hstack-privacy
description: "Minimize sensitive data exposure. Use /hstack-privacy for privacy, personal data, PII, data retention, data deletion, sensitive data, redaction, consent."
metadata:
  version: "1.0.0"
---

# Minimize sensitive data exposure

Map fields from collection through storage, caches, telemetry, exports, backups and third parties. Name purpose, required access and retention owner for each. Prefer omission and allowlisted attributes over post-hoc masking. Treat stable pseudonymous identifiers as potentially linkable.

Check authorization on export and deletion paths. Specify how deletion propagates to derived data and what restore procedures do with deleted records. Defer unresolved legal retention obligations to the appropriate owner.

Use synthetic markers and inspect logs, traces, error reports and emitted events including failure paths. Demonstrate which stores are covered and list unverified destinations without displaying real personal data.

## Further reading

- <https://opentelemetry.io/docs/security/handling-sensitive-data/>
