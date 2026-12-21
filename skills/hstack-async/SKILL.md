---
name: hstack-async
description: "Concurrency and reliable delivery. Use for /hstack-async or queue, worker, background job, retry, idempotency, duplicate delivery, race condition, concurrency, timeout, deadlock."
metadata:
  version: "1.0.0"
---

# Concurrency and reliable delivery

Draw two interleaved executions and label the durable commit, external effect and acknowledgement. Name the invariant and where it is enforced. An in-process lock cannot arbitrate several workers. Prefer a conditional update or unique claim in shared storage when appropriate.

Example — crash after durable order creation but before publish. Commit an outbox record with the order, relay with bounded retries, deduplicate at the consumer. Crash after remote success still needs provider idempotency or reconciliation. Never promise exactly-once solely from a queue.

Propagate a deadline and cancellation. Bound concurrency and backlog. Retry transient safe operations at one layer with capped backoff, jitter and a total budget. Quarantine permanent failures with redacted context. Use barriers or controlled clocks to force contention, lost acknowledgements, cancellation and shutdown. Assert final state and effect count.

## References

- <https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html>
- <https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/>
