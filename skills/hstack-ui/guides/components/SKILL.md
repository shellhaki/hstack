---
name: hstack-ui-components
description: "Component selection and integration. Use /hstack-ui-components or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# Component selection and integration

For direct use, resolve this folder’s real path first. The hstack-ui skill root is `../../`. Resolve shared tools and templates there. Respect read-only requests.

## Choose the smallest compatible component

Inspect the nearest equivalent screen, project primitives, supported platforms, dependencies and styling conventions. Check how the component handles ref forwarding, labels, busy state and errors. Preserve the existing component API when changing a shared implementation.

1. Reuse the local primitive or compose existing parts. A button performs an action, a link navigates, a radio group selects one value, and a checkbox toggles an independent flag.
2. When a primitive is missing, prefer native controls for standard behavior. For complex widgets use the project's accessible library if available. Check the interaction contract in hstack-a11y before implementing custom behavior.
3. If the project explicitly uses a registry, inspect its configured sources and CLI version. In shadcn projects check components.json and the package manager first. Use the supported search, view and docs commands to inspect files, dependencies and variants before adding an item. Avoid silently initializing a framework, replacing local primitives or overwriting existing styles.
4. A registry-only policy is project-specific. Run tools/check-prebuilt.mjs only when it applies. When it cannot express a required interaction, explain the gap and propose the smallest compatible solution.

## Verify the composition

- A card with multiple actions needs separate focusable targets. Avoid nested interactive elements. Test pointer, keyboard and touch with a long translated label.
- A combobox needs visible active and selected states, arrow navigation and predictable dismissal. Check empty results, loading, stale suggestions and free text if supported.
- A dialog needs a name, deliberate initial focus and focus restoration. If a save resolves after dismissal, ensure it cannot update a newer draft. Check the server result separately when cancellation cannot undo a committed write.
- Test one real consumer in each affected theme. Inspect changed lockfiles, generated styles, focus indicators and production build output. Keep unrelated changes out of the diff.
