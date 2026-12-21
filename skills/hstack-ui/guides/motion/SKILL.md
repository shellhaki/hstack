---
name: hstack-ui-motion
description: "Motion and animated backgrounds. Use /hstack-ui-motion or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# Motion and animated backgrounds

For direct use, resolve this folder’s real path first. The hstack-ui skill root is `../../`. Resolve shared tools and templates there. Respect read-only requests.

## Start with the state change

Use the platform's existing transitions for simple feedback. Choose a library only for a concrete need such as shared layout or interactive spring gestures. For tuning read hstack-motion-ui. For videos use hstack-motion.

- State change → let the new state become apparent immediately. Avoid waiting for a decorative transition before accepting input.
- Spatial navigation → preserve the origin and destination. Handle reversal halfway through and restore focus.
- Time-consuming work → show actual pending or progress state, reserve geometry and expose failures in place. Never imply success until confirmed.
- Ambient art → default to a still surface. Add movement only if it explains the product or the brief calls for it. Avoid competing with text and controls.

If an existing project uses a motion registry, inspect its source, dependencies, license and fallback before installing. Scope the effect to its intended region. Reuse theme tokens. Keep interactive hit targets stable. Avoid autoplay that blocks the main task.

## Inspect behavior

Test disabled motion, keyboard navigation, a touch device and rapid repeated input. Pause expensive work offscreen and when hidden. Avoid flashes. Provide pause or stop controls for sustained automatic motion when applicable. Check the slowest supported device, measure dropped frames when possible and retain a static fallback. Verify final state even when animation events never fire.
