---
name: hstack-domain
description: "Model business boundaries. Use /hstack-domain for domain driven, domain-driven, bounded context, aggregate root, business rules, domain model."
metadata:
  version: "1.0.0"
---

# Model business boundaries

Collect examples in the vocabulary used by domain owners. Identify which concepts have different meanings across contexts. A shipping address snapshot can remain immutable even if the customer's current address changes.

For each command name the actor, preconditions, invariant, state transition and observable result. Group only state that must change consistently. Keep external representation mapping at the boundary. Prefer direct rules for simple workflows and add aggregates only when they protect a real invariant.

Write examples of allowed, forbidden and repeated transitions. Verify invariants through both the domain operation and its persistence boundary.

## Further reading

- <https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles>
