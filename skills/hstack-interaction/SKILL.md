---
name: hstack-interaction
description: "Interaction feedback and motion. Use for /hstack-interaction or microinteraction, drag, gesture, toast, loading state, skeleton, transition, animation, interaction design, undo."
metadata:
  version: "1.0.0"
---

# Interaction feedback and motion

Describe the state machine before choosing motion. Example — idle → dragging → dropped or cancelled. Define pointer capture loss, Escape, keyboard and tap alternatives, scrolling during drag and focus after reorder. Keep the hit region stable as the visual changes.

Match feedback to consequence. Keep validation by its field, persistent failures near the task with retry, transient confirmation in a polite status region. Reserve geometry for predictable loading, expose determinate progress only when measurable and avoid flashing placeholders on instant responses. Offer undo only if the operation can actually be reversed.

Use motion to explain origin, destination or continuity. Reuse project timing, prefer compositor-friendly transforms and opacity, support interruption and bypass spatial travel under reduced motion. Completion logic must work without animation events. Test rapid reversal, slow network, keyboard, touch and motion disabled.

## References

- <https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Media_queries/Using_for_accessibility>
- <https://www.w3.org/TR/WCAG22/#dragging-movements>
