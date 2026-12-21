---
name: hstack-distributed
description: "Distributed consistency and failover. Use /hstack-distributed for distributed system, distributed systems, replication, quorum, partition tolerance, leader election, eventual consistency."
metadata:
  version: "1.0.0"
---

# Distributed consistency and failover

Name the invariant and its authority. Separate operations needing a single ordering from reads that can tolerate lag. Define what clients see during a partition and after reconnect. Trace acknowledgement loss separately from actual rejection.

A lease can expire while a paused writer still runs. Use a store-enforced version or fencing token when stale writes must be rejected. Read-after-write may require routing to the authority or a minimum observed version. Document how conflicts resolve and how replicas converge.

In an isolated harness pause a writer, change leadership, delay replication and replay a request. Assert final state, stale-write rejection, client-visible status and recovery time.

## Further reading

- <https://aws.amazon.com/builders-library/leader-election-in-distributed-systems/>
