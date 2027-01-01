---
name: hstack-responsive
description: "Responsive layout and content stress. Use for /hstack-responsive or responsive, overflow, breakpoint, CSS, layout, mobile web, clipping, grid, viewport."
metadata:
  version: "1.1.0"
---

# Responsive layout and content stress

Find the first width that breaks by resizing through the range. Inspect the overflowing child and its ancestors' computed min-size, intrinsic width, flex basis, white-space, position and containing block. Compare scrollWidth to clientWidth. Don't hide document overflow to conceal the defect.

- For flexible tracks try minmax(0,1fr) and min-inline-size:0 on the shrinking item. Wrap long tokens where meaningful. Keep a copy action for truncated identifiers. Give genuinely two-dimensional data a labelled local scroller.
- Use container queries for reusable modules that live in differently sized parents when supported. Set breakpoints where content collides, and subtract fixed sidebars: a 1240px window with a 224px sidebar has 1016px of room, so a two-column rule at 1280 leaves it stacked and half empty. Keep DOM order logical through rearrangement.
- Reserve media aspect ratio. Check sticky actions with software keyboard, safe areas and browser chrome. At touch widths expose hover actions directly.
- Watch for one utility class overriding another at a breakpoint, such as `lg:block` undoing a flex layout. Check the computed `display`.
- Verify at the failing width and either side, the width of any screenshot the user sent, narrow phone, desktop, zoom, long translation and RTL. Check fixed overlays, anchor targets and the last interactive item. Capture before and after at equal dimensions.

## References

- <https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_containment/Container_queries>
- <https://www.w3.org/TR/WCAG22/#reflow>
- <https://developer.mozilla.org/en-US/docs/Glossary/Visual_Viewport>
