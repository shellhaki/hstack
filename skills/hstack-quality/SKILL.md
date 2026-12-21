---
name: hstack-quality
description: "Code design and maintainability. Use for /hstack-quality or clean code, maintainability, complexity, abstraction, code quality, readability, technical debt."
metadata:
  version: "1.0.0"
---

# Code design and maintainability

Read a caller, sibling implementation and test. State the contract in one example, including units, missing values, side effects and error ownership. Give states names that exclude impossible combinations (e.g. pending, failed(error), ready(value)). Keep parsing at boundaries and business decisions testable without I/O.

Walk each branch. Separate policy from transport when they change independently. Extract repetition only when it represents the same rule. Prefer a named operation over boolean flags that force callers to know internal order. Remove accidental public surface. Preserve causes and clean up acquired resources on early return.

Verify through a caller. Try empty, invalid, repeated and interrupted operations where meaningful. Diff the public API, dependency graph and generated artifacts. Drop unrelated cleanup and explain any abstraction by the specific change it isolates.

## References

- <https://google.github.io/eng-practices/review/reviewer/looking-for.html>
- <https://github.com/obra/superpowers>
