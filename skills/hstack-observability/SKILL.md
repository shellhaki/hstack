---
name: hstack-observability
description: "Operations and incident response. Use for /hstack-observability or observability, tracing, metrics, alert, incident, outage, SLO, logging, telemetry."
metadata:
  version: "1.0.0"
---

# Operations and incident response

Start with impact, affected cohort, time window and last known good version. Separate observations from hypotheses. During an incident preserve evidence and propose the smallest authorized reversible mitigation with a success signal. Compare unaffected peers and recent changes.

Track traffic, errors, latency distributions and saturation. Follow one failing request across service and queue boundaries with propagated context. Keep high-cardinality IDs out of metric labels and personal data, credentials and request bodies out of telemetry. Treat incoming trace metadata as untrusted.

Inject an isolated failure. Confirm trace continuity, useful error classification and an actionable alert tied to user impact. Verify recovery against the same cohort. Record timeline, contributing conditions and prevention check.

## References

- <https://sre.google/sre-book/monitoring-distributed-systems/>
- <https://opentelemetry.io/docs/concepts/context-propagation/>
