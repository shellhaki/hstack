---
name: hstack-performance
description: "Performance and complexity. Use for /hstack-performance or benchmark, latency, slow, memory leak, throughput, CPU, profiling, optimize, algorithm."
metadata:
  version: "1.0.0"
---

# Performance and complexity

Define one workload, size distribution, correctness oracle and budget. Reproduce with pinned versions and comparable hardware. Separate setup, warmup and timed work. Measure repeated samples and tail latency under realistic concurrency. Record noise and avoid claiming a win smaller than variability.

Trace where time or memory goes. Distinguish waiting, CPU, allocation churn and retained objects. Count round trips and bytes. Vary input size geometrically, include skew and worst-case keys, and derive time and space complexity. For leaks compare retained objects after equivalent cleanup cycles.

Change one bottleneck. Compare outputs against a simple reference on small randomized cases. Re-run the original workload, inspect resource tradeoffs and keep a regression benchmark if stable.

## References

- <https://sre.google/sre-book/monitoring-distributed-systems/>
- <https://go.dev/blog/pprof>
