---
name: hstack-dependencies
description: "Dependency changes and reproducibility. Use /hstack-dependencies for dependency upgrade, dependency conflict, lockfile, peer dependency, package manager, dependency management."
metadata:
  version: "1.0.0"
---

# Dependency changes and reproducibility

Find the workspace root, runtime constraints, lockfile owner and package manager version. Trace why a package is present and whether it executes in production, tests or install scripts. Check compatibility, maintenance, license and direct versus transitive footprint.

Prefer a targeted update with documented migration steps. Inspect unexpected lockfile churn and changed scripts. Use a disposable environment for untrusted builds. Avoid forcing peer conflicts or disabling integrity checks.

Verify a clean frozen install in an isolated tree, the smallest consumer test, production build and package exports. Check a clean rollback to the previous manifest and lock together.

## Further reading

- <https://docs.npmjs.com/cli/commands/npm-ci>
- <https://semver.org/>
