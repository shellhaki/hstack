---
name: hstack-architecture
description: "Architecture and tradeoffs. Use for /hstack-architecture or architecture, system design, subsystem, service boundary, rewrite, ADR."
metadata:
  version: "1.0.0"
---

# Architecture and tradeoffs

Trace a real request from caller through state changes to observable output. Mark owners, trust boundaries and what must remain true on partial failure. Quantify the constraint driving the design with observed data or label it unknown.

Compare the smallest extension with one plausible alternative on correctness, coupling, operational burden, cost and reversal. Example — introducing a queue absorbs bursts but adds delayed visibility, replay and worker ownership. Keep synchronous work when its deadline and failure semantics already fit.

Record decision, rejected tradeoff and the signal that would change it. Prove the riskiest assumption with a thin integration slice. For breaking changes expand compatibility first, migrate consumers with telemetry, then remove the old path after evidence of disuse.

## References

- <https://martinfowler.com/bliki/ParallelChange.html>
- <https://sre.google/sre-book/monitoring-distributed-systems/>
