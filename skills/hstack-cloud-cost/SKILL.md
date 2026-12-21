---
name: hstack-cloud-cost
description: "Estimate cloud cost from workload. Use /hstack-cloud-cost for cloud cost, cloud architecture, cost optimization, egress, cloud spend, capacity planning, FinOps."
metadata:
  version: "1.0.0"
---

# Estimate cloud cost from workload

Define a useful unit such as successful jobs per day. Collect actual region, tier, billable dimensions, utilization, retention, network paths and dated prices. Label unknowns and use ranges for bursty demand.

Estimate fixed capacity plus requests, compute duration, stored data, cross-zone transfers, egress, observability and retries. Compare normal, peak and failure cases. Check rounding, minimum charges and free-tier assumptions. Divide by completed units.

Compare estimates with measured usage and reliability requirements. Simulate changes before reducing capacity. Define alerts, rollback and how to verify savings without losing availability.

## Further reading

- <https://docs.cloud.google.com/architecture/framework/cost-optimization>
