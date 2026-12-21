---
name: hstack-legacy
description: "Modernize incrementally. Use /hstack-legacy for legacy, modernization, incremental rewrite, strangler fig, replace subsystem."
metadata:
  version: "1.0.0"
---

# Modernize incrementally

Trace one live use case and characterize its current outputs, failures, side effects and performance. Separate accidental quirks relied on by clients from bugs the request explicitly changes. Introduce the smallest boundary that can route one cohort to a replacement.

Compare old and new behavior with sanitized recorded inputs. Normalize only known nondeterminism. Do not replay real side effects or double-write without reconciliation. Keep one authoritative writer during transition.

Define a rollback switch, data compatibility check and exit criterion. Move consumers in observable stages and remove obsolete paths only when dependency and traffic evidence agree.

## Further reading

- <https://martinfowler.com/bliki/OriginalStranglerFigApplication.html>
