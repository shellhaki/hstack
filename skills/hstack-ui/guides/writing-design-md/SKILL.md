---
name: hstack-ui-writing-design-md
description: "Writing DESIGN.md (worker). Use /hstack-ui-writing-design-md or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# Writing DESIGN.md (worker)

For direct use, resolve this folder’s real path first. The hstack-ui skill root is `../../`. Resolve shared tools and templates there. Respect read-only requests.

Use the project's existing design record. For a new reusable system the template is templates/design-system.md under the hstack-ui root. A local repair normally needs no new file.

1. Identify the audience, task, visual evidence, theme requirements and assets. Distinguish documented constraints from proposed choices.
2. Record exact token names, units, values and sources. Reuse the existing scale. Include typography roles, supported scripts, navigation, focus, colors, spacing, control density and responsive transitions. Record when a value changes across themes.
3. Document representative states in the components the product actually needs. Include behavior at narrow widths, error recovery and reduced motion. Name the source component and one real consumer.
4. For inspiration, explain what the reference teaches. For a faithful implementation record measured spacing, typography, dimensions and any uncertainty. Use hstack-fidelity.
5. Verify against the actual screen. If no screen exists, distinguish untested intentions from observed behavior. Name unresolved material decisions, preserve reversible assumptions and use the review process requested by the project.
