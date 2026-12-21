---
name: hstack-delivery
description: "Build and release engineering. Use for /hstack-delivery or CI, CD, GitHub Actions, build pipeline, release, dependency upgrade, supply chain, package publishing."
metadata:
  version: "1.0.0"
---

# Build and release engineering

Map source revision → lockfile and toolchain → checks → immutable artifact → destination. Reproduce in a clean environment. Key caches on relevant inputs and ensure a cold build works. For upgrades inspect release notes, transitive lockfile changes, peer requirements and runtime compatibility.

Separate untrusted contributions from privileged jobs. Minimize token scopes, pin third-party actions to verified full commits and keep secrets out of caches, logs and artifacts. Pass event text as data. Check skipped jobs, cancellation and required status behavior.

Test the packaged artifact as a consumer. Promote the tested digest, define canary success and abort criteria and ensure the previous version still reads current data. Validate locally or in a sandbox. Publishing and production changes require authorization.

## References

- <https://docs.github.com/en/actions/reference/security/secure-use>
- <https://sre.google/workbook/canarying-releases/>
