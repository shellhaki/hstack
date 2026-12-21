---
name: hstack-reasoning
description: "Turn a problem into checks. Use /hstack-reasoning for complex problem, decompose, ambiguous behavior, multiple constraints, derive, edge cases."
metadata:
  version: "1.0.0"
---

# Turn a problem into checks

Reduce the request to a visible outcome, one invariant and the first unknown that could change the design. Read the contract and a caller before choosing an interpretation. Keep a short decision record when useful. Share conclusions and evidence, never a private reasoning transcript.

1. Pick a tiny worked example. Compute the answer independently. Draw the sequence of state changes or the input grammar if order matters.
2. Split only at a boundary with a testable result. For a file import, test decoding, validation and durable effects separately, then one real path across them.
3. Change one variable at a time. Check an accepted unusual value, a forbidden near-neighbor, the exact limit and the state after failure. When the contract is silent inspect sibling behavior and flag consequential ambiguity.
4. Predict what would disprove the approach. Run that check before expanding the patch. If observed behavior disagrees, revisit the assumption before adjusting expected output.

## Further reading

- <https://arxiv.org/abs/2310.01798>
- <https://www.anthropic.com/research/demystifying-evals-for-ai-agents>
