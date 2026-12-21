---
name: hstack-fidelity
description: "Translate a reference into measurable constraints. Use /hstack-fidelity for match screenshot, match this screenshot, reference image, pixel perfect, pixel-perfect, visual fidelity, screenshot comparison, Figma."
metadata:
  version: "1.0.0"
---

# Translate a reference into measurable constraints

Determine whether the request calls for faithful reproduction, inspiration or critique. Record viewport, scale, scroll position, theme, text, loaded fonts and state. Label unknown dimensions as estimates. For inspiration extract principles and use the product's own assets.

1. Normalize capture conditions. Mark outer margins, column edges, baseline positions, repeated gaps, image aspect ratios and focal points. Infer reusable rules from repetitions. Avoid hard-coding coordinates from one frame.
2. Implement structure, then typography, imagery and states. Compare side by side or with an overlay at native scale. A consistent offset suggests a parent constraint. Drift increasing down the page suggests metrics or accumulated spacing.
3. Correct the earliest shared mismatch, then recapture. Check a width not present in the reference. Document any intentional divergence for accessibility or unsupported assets.

Keep screenshots private and avoid masking the region under test. A small pixel difference alone cannot prove that the workflow functions.

## Further reading

- <https://playwright.dev/docs/test-snapshots>
- <https://storybook.js.org/docs/writing-tests/visual-testing>
