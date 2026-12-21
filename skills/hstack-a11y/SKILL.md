---
name: hstack-a11y
description: "Accessible interaction. Use for /hstack-a11y or accessibility, a11y, keyboard, screen reader, dialog, modal, focus, combobox, WCAG."
metadata:
  version: "1.0.0"
---

# Accessible interaction

Start with native semantics and the project's accessible primitives. For custom widgets find the matching APG pattern. Map name, role, value, state, keyboard commands and focus destination. Make icon-only actions name their outcome. Avoid duplicate labels and positive tabindex.

- Traverse the actual flow with Tab and Shift+Tab, Enter/Space as appropriate, and widget-specific arrows. Check visible focus under sticky bars. Offer a single-pointer alternative to dragging.
- Modal example — open from Edit, place focus inside, keep background inert and tabbing contained, provide a visible close control, handle Escape, return focus to Edit or a sensible successor if deleted. Test nested dismissal.
- Inspect the accessibility tree. Announce asynchronous status once without stealing focus. Give errors text beyond color. Test with a screen reader where available and name untested combinations.
- For WCAG 2.2 AA check normal text 4.5:1, large text 3:1, essential non-text affordances 3:1 against adjacent colors, target size 24×24 CSS px or applicable exceptions including spacing. Prefer larger touch targets. Check actual composite colors, forced colors, reduced motion, 200% text and 320 CSS px reflow where applicable.

An automated scan only covers part of this. Report the exact failed interaction and its retest.

## References

- <https://www.w3.org/TR/WCAG22/>
- <https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/>
- <https://www.w3.org/WAI/ARIA/apg/patterns/>
