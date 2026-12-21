---
name: hstack-properties
description: "Property and differential tests. Use for /hstack-properties or property testing, property-based, fuzzing, invariant, parser, serializer, randomized test."
metadata:
  version: "1.0.0"
---

# Property and differential tests

Write a falsifiable law and its domain. Examples — decode(encode(x)) equals normalized x, pagination concatenates to the ordered unique input on a fixed snapshot, allocation conserves total. Round trips can hide paired errors, so add known external examples.

Generate valid values by construction and invalid ones separately. Bias toward empty, limits, duplicate keys, Unicode and operation sequences. Bound time and memory and isolate all effects. Compare a fast implementation to an independent simple oracle on small cases.

Record the seed, reduce failures to a minimal case and retain it as a deterministic regression. Run a deliberately wrong fixture to ensure the property distinguishes the defect.

## References

- <https://github.com/trailofbits/skills/tree/main/plugins/property-based-testing>
- <https://hypothesis.readthedocs.io/>
