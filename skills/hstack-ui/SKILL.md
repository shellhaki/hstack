---
name: hstack-ui
description: "Use /hstack-ui for visual design, UI implementation, critique and interaction fixes across existing and new products."
metadata:
  author: shellhaki
  version: "0.8.1"
---

# hstack-ui

Work solo unless already in team mode. For critique only, inspect the supplied artifact and report
prioritized findings without editing. In team mode the worker builds and the senior reviews evidence.
Resolve ../hstack-* from this skill's real directory. These scope rules govern the older guides and recipes.

## First pass

1. State who is using this screen, their primary action and what must remain recognizable. Inspect the
   nearest real screen, design record, tokens, components and actual data. Preserve current framework,
   platform, accessibility conventions and user constraints. For a bug, reproduce it before restyling.
2. **Existing product** — use its design system, including a repo DESIGN.md or .hstack/ui/DESIGN.md.
   No new system or approval cycle for a local fix. Reuse primitives, then native semantics. Apply the
   registry-only workflow and check-prebuilt.mjs only where that policy is established.
3. **New direction** — read guides/design-principles/SKILL.md and ../hstack-visual/SKILL.md. Choose a
   direction grounded in the product. Use guides/writing-design-md/SKILL.md and templates/design-system.md
   for a durable system when needed. Review it before building. In team mode get senior review. Follow
   requested user checkpoints. Record reversible assumptions and keep moving when the brief permits.
4. A named reference informs hierarchy, density, visual rhythm and behavior. Inspect it if available.
   Prefer original assets or supplied material. Do not fabricate a brand, customer, review or metric.
   For a screenshot match compare the same viewport and state, then correct geometry before decoration.

**Removed elements are decisions.** Before modifying existing UI — especially nav/sidebar — check
recent commits/history for elements intentionally removed and treat removals as design decisions, not
gaps to refill. When another agent or human recently worked on the same surface, pull and diff against
their state first. Screenshot-compare against the current baseline before merging; any element present
in your version that the baseline deliberately lacks is a regression unless the user asked for it.

## Select only the affected work

| Situation | Read relative to this folder |
|---|---|
| New page, redesign, polish or critique | ../hstack-visual/SKILL.md and guides/anti-slop/SKILL.md |
| Deslop, declutter or cut generic AI UI | ../hstack-ui-deslop/SKILL.md |
| Shared components, themes or tokens | ../hstack-design-system/SKILL.md and guides/color/SKILL.md |
| Project uses shadcn registry | guides/components/SKILL.md and relevant section of library/recipes.md |
| Branding, favicon or iconography | guides/logo/SKILL.md for identity or guides/icons/SKILL.md for icons |
| Layout, width or overflow | ../hstack-responsive/SKILL.md |
| Interactive controls, keyboard or accessibility | ../hstack-a11y/SKILL.md |
| Forms or data views | ../hstack-forms/SKILL.md or ../hstack-dashboard/SKILL.md |
| Transitions, feedback, dragging or gestures | ../hstack-interaction/SKILL.md |
| Requested motion assets or smooth scrolling | guides/motion/SKILL.md or guides/scroll/SKILL.md |
| Native mobile screens | ../hstack-mobile/SKILL.md |
| Desktop app windows, panes, menus and shortcuts | ../hstack-desktop/SKILL.md |
| Web load, responsiveness or layout shift | ../hstack-webperf/SKILL.md |
| Browser verification | ../hstack-ui-test/SKILL.md |

### When a design decision needs depth

Use these sibling skills directly (../hstack-NAME/SKILL.md) even on a manual /hstack-ui invocation.
Start with the problem the user sees. Revisit another guide only for a distinct decision.

- New identity or generic output → art-direction. Choosing a photograph, illustration or crop → assets.
- A cluttered screen or weak hierarchy → composition. Text density, pairing or wraps → typography.
- Theme, gamut or hard-to-read states → palette. Platform-specific navigation or window sizes → platform-ui.
- User journey, misplaced controls or excessive steps → product. Gesture handoff or spring tuning → motion-ui.
- Given a target reference → fidelity. Asked for feedback or unsure why a result feels wrong → critique.

## Build and inspect

- Start with one working path and real content. Define loading, empty, partial, error, retry, success,
  read-only and denied states as applicable. Verify action results, persisted state and back navigation.
- Use the existing type and spacing scale. Remove decorative competition with the primary task. Keep
  native scroll and respect reduced motion. Add dependencies only for a concrete project need.
- Run project checks. For supported CSS theme changes run `node <skill>/tools/contrast.mjs <css>`
  and inspect actual rendered pairs. Unresolved colors need manual measurement. For registry-only projects run `node <skill>/tools/check-prebuilt.mjs .`.
- Capture changed web screens at 390 and 1440 CSS px plus the failing width, or the applicable device sizes.
  Use the existing browser harness or the bundled tool with Node 22+ and Chromium. Example from the project:

  ```sh
  node <skill>/third_party/taste-skill/shoot.mjs --url <url> --w 390 --no-tiles --out .hstack/ui/screens/page-390.png --profile .hstack/ui/.chrome
  ```

- Approval/action cards (Allow once / Always allow / Deny and kin): give the action row flexible
  sizing (e.g. `flex: 1 1 130px` per button) so buttons share the row at 390px instead of the last
  one wrapping full-width, and keep one clear primary with Deny visually subordinate. Check the card
  at 390px specifically; this wrap defect is invisible at desktop width.
- Open the captures and apply guides/review/SKILL.md. Inspect actual focus, touch and recovery paths
  separately. Check marketing copy with third_party/taste-skill/copy-tells.md. Fix the highest impact defect,
  recapture and recheck adjacent states. Never claim visual verification from a build or screenshot file alone.
- Report the design source, states and viewports inspected, checks, evidence paths and outstanding gaps.
  When rendering is unavailable, name the missing evidence and complete feasible semantic and layout checks.

## Credits
The section screenshot script (`shoot.mjs`), the copy tells, the type pairings and the palettes come
from tasteskill by [Leonxlnx](https://github.com/Leonxlnx/taste-skill) (MIT), vendored unchanged at
commit `f6b7657`; see `<skill>/third_party/taste-skill/NOTICE.md`. Several rules in `guides/anti-slop/SKILL.md` are adapted from it.
The logo tools (`svg_audit.py`, `render_png.py`, `preview_sheet.py`, `concept_sheet.py`, `export_variants.py`) come from
[kaankiziltug/logo-design-skill](https://github.com/kaankiziltug/logo-design-skill) (MIT), vendored unchanged at commit
`e9eaddc`; see `<skill>/third_party/logo-design-skill/NOTICE.md`.
The sibling `hstack-ui-deslop` skill is adapted from `deslop-ui` by
[Grant Evans](https://github.com/gwevans/skills); see its Credits section.
