---
name: hstack-ui-review
description: "Review checklist (frontier). Use /hstack-ui-review or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# Review checklist (frontier)

For direct use, resolve this folder’s real path first. The hstack-ui skill root is `../../`. Resolve shared tools and templates there. Respect read-only requests.

Review the actual screens or supplied artifact against the brief and existing design system.
Check applicable items. Rank issues by blocked task, confusion, then polish. For each give the
viewport, element, observed impact, specific repair and retest. In a review-only task report findings.

1. **System:** colors, fonts, sizes, radii and borders all come from the project's tokens or design record.
   No stray values. Pages match each other: same title place, same row, same main button.
2. **Layout:** equal edges, one content width per section type, consistent section rhythm, alignment on a shared grid.
3. **Hierarchy:** one obvious primary action per view; headings read in a clear order.
4. **Phone (390px):** no horizontal scroll, nothing clipped, tap targets at least 44px, text not tiny.
   In mouse-first desktop tools 32px controls are fine, and 24 by 24 is the floor.
5. **States:** empty, loading and error exist where data appears; focus is visible.
6. **Content and type:** real copy and assets, readable measure and line breaks, no unsupported claims.
7. **Product fit:** the page reflects the user's domain and intent. For a reference match compare
   proportions, type, spacing, imagery and interaction at the same dimensions.
8. **Behavior:** verify the main action, keyboard traversal, failure and recovery. Check that loading
   and success announcements are understandable. Respect reduced motion and increased text size.
9. **Components:** reuse project primitives. For registry-only projects run tools/check-prebuilt.mjs.
10. **Contrast and motion:** check composite foregrounds, focus indicators, disabled and hover states.
    Ensure animations can be interrupted and scroll areas, anchors and nested overlays still work.

Report partial coverage honestly. Recheck observed defects after changes.
