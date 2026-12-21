---
name: hstack-adversarial
description: "Try to falsify the implementation. Use /hstack-adversarial for counterexample, falsify, stress test, challenge this, failure modes, adversarial, boundary conditions."
metadata:
  version: "1.0.0"
---

# Try to falsify the implementation

Pick the claim whose failure would hurt most. Choose one probe with an independent expected result. Run on isolated synthetic data.

| Claim | Probe | Evidence |
|---|---|---|
| Input is normalized correctly | Vary harmless representation, then remove all meaningful content | Valid equivalents agree and unusable input follows the contract |
| Iteration terminates correctly | Exact multiple of the batch size, ties and final partial batch | No omissions, repeats or spurious continuation |
| Failure leaves no effects | Fail the last validation or dependency after earlier work | Compare persistent state and emitted effects before and after |
| Resource use stays bounded | Many distinct short-lived keys, advance time without revisiting old ones | Retained state returns to its expected bound |
| Latest action wins | Complete two controlled requests in reverse order | Stale success and error cannot overwrite current state |

A green check against a stub verifies only that boundary. Reduce any failure to a stable regression case and rerun the original user path.

## Further reading

- <https://github.com/trailofbits/skills/tree/main/plugins/property-based-testing>
- <https://arxiv.org/abs/2310.01798>
