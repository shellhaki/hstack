---
name: hstack-runtime
description: "Operating system resources and shutdown. Use /hstack-runtime for operating system, process lifecycle, file descriptor, resource leak, memory pressure, graceful shutdown, OOM."
metadata:
  version: "1.0.0"
---

# Operating system resources and shutdown

Map each allocated process, file, timer, socket and buffer to its owner and cleanup path. Inspect actual process and container limits. Separate resident memory from heap, allocator retention and page cache. Correlate CPU, memory and I/O pressure with latency before tuning.

On termination stop intake, drain bounded work, cancel pending operations, close handles and reap children. Preserve durable checkpoints and surface partial failure. Make cleanup safe when initialization stopped halfway.

In a disposable process simulate low limits and shutdown during work. Compare open resources and retained state across repeated cycles. Avoid modifying system-wide limits to hide growth.

## Further reading

- <https://docs.kernel.org/accounting/psi.html>
- <https://nodejs.org/api/process.html>
