---
name: hstack-design-system
description: "Design systems and component contracts. Use for /hstack-design-system or design system, design tokens, component library, theme, dark mode, color palette, variants."
metadata:
  version: "1.0.0"
---

# Design systems and component contracts

Inventory recurring values and usages in two real screens. Distinguish foundational values from semantic roles (surface, text, action, danger) and local exceptions. Map each theme by role. Change a shared token only after checking all consumers, including overlays, charts and forced colors.

For a primitive specify semantics, slots, supported combinations, controlled and uncontrolled behavior, accessible name, keyboard contract, focus forwarding and escape hatches. Prefer composition to flags for independent regions. Preserve consumer overrides and deprecate renamed tokens with a migration path.

Render default, focus, hover, pressed, pending, invalid, disabled, long label and icon-only states where relevant. Compare across themes and a consuming page. Document usage and update the project's existing design record.

## References

- <https://github.com/google-labs-code/stitch-skills>
- <https://storybook.js.org/docs/writing-tests/visual-testing>
- <https://www.w3.org/WAI/ARIA/apg/>
