---
name: hstack-palette
description: "Build accessible color relationships. Use /hstack-palette for OKLCH, contrast ratio, gamut, color theory, colour palette, semantic colors, color palette."
metadata:
  version: "1.0.0"
---

# Build accessible color relationships

Start from an existing brand anchor, surface and text. Define foreground/background pairs for actions, muted text, focus, warning, danger and selection. Derive tonal steps in a perceptual space such as OKLCH when supported. Separate hue, chroma and lightness decisions. Reduce chroma near gamut limits and inspect the actual target display or fallback.

A perceptual lightness difference does not certify WCAG contrast. Resolve tokens and alpha over the real backgrounds. Check both themes and the lowest-contrast part of imagery or gradients. Measure hover, pressed, selected, error and focus pairs separately with the accessibility guide. Provide a legible fallback for unsupported syntax.

With hue removed, confirm that selected, invalid and warning remain identifiable by shape, label or pattern. Check forced colors and avoid using a brand hue for success if the meanings collide.

## Further reading

- <https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Values/color_value/oklch>
- <https://www.w3.org/TR/css-color-4/>
- <https://www.w3.org/TR/WCAG22/>
