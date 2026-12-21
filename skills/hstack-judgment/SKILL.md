---
name: hstack-judgment
description: "Decide between viable designs. Use /hstack-judgment for tradeoff, tradeoffs, trade-offs, decide between, choose between, best approach, build vs buy."
metadata:
  version: "1.0.0"
---

# Decide between viable designs

Identify hard constraints, including the user's choices, compatibility, operational limits and who will maintain the result. Eliminate infeasible options with evidence. Compare the smallest viable change and a credible alternative against the same workload, failure modes, adoption cost and reversibility.

Example — a slow list might need a query change, a cache or neither. Inspect query counts and an actual trace. A cache introduces freshness, eviction and authorization obligations. Choose the cheaper reversible fix if it meets the measured target.

Name the deciding observation and what would reverse the choice. If one missing fact would change the winner, run the smallest safe experiment to obtain it. When a choice is truly a product policy, ask one focused question and continue independent work.

## Further reading

- <https://docs.cloud.google.com/architecture/framework/cost-optimization>
- <https://martinfowler.com/bliki/ParallelChange.html>
