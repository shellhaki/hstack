---
name: hstack-ui-spec
description: "Exact numbers for spacing, grid, type, controls and responsive behavior. Use /hstack-ui-spec or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# The spec

For direct use, resolve this folder’s real path first. The hstack-ui skill root is `../../`. Resolve shared tools and templates there. Respect read-only requests.

Use these numbers when a project has no design system, or has several mixed ones. **A project with its own
consistent scale keeps it**; take only the "Must" rules from here. Never run two scales side by side.

Values are CSS px at the default text size; write them as rem for type and as tokens everywhere. "Must" is
checked in review. "Default" may change with a written reason. Where each number comes from:
`references/spec-sources.md`. Starting tokens for CSS and Tailwind v4: `templates/tokens.css`.

## 0. Apply it in this order

1. List every page, shared component and overlay in scope. Run `node <skill>/tools/consistency.mjs <source folder>`
   to see which sizes are in use now. Pass a project's own scale with `--spacing 0,4,8,16`.
2. Put the tokens in the project's existing theme file. Do not add a second theme.
3. Fix shared components, then pages. Choose a step from the relationship it expresses (inside a group, between
   groups, between sections). Do not just round old values to the nearest step.
4. Run the checker again. Fix each finding or give the reason on the same line:
   `margin-top: 3px; /* off-scale: aligns the icon to the cap height */`

## 1. Order of priority

1. The user can complete the task: it is reachable, readable and recoverable.
2. The platform's convention.
3. This spec.
4. Decoration.

## 2. Spacing

The only steps: **0, 2, 4, 8, 12, 16, 24, 32, 48, 64, 96.**

| Use | Step |
|---|---|
| Optical detail inside a control or badge | 2 |
| Icon to its text, label to its field, title to its subtitle | 4 or 8 |
| Items in one group, buttons in a row, dense cell padding | 8 or 12 |
| Card, dialog and list padding; space between form fields | 16 or 24 |
| Between groups on a page | 24 or 32 |
| Between page sections | 48 or 64 |
| Between marketing sections on wide screens | 64 or 96 |

- Must: the space around a group is larger than any space inside it. Aim for double.
- Must: equal relationships use equal space across all pages.
- Must: use the parent's `gap`. Components set padding only.
- Space first, then a background, then a line. Do not wrap a card in a card.
- 1px is a border width, never a spacing step. Border widths, `calc()` for safe areas and percentages are
  not spacing steps.

## 3. Grid and page frame

| Width | Name | Columns | Gutter | Page margin | Panes | Navigation |
|---|---|---|---|---|---|---|
| under 600 | compact | 4 | 16 | 16 | 1 | bottom bar or menu |
| 600 to 839 | medium | 8 | 16 | 24 | 1, or 2 when sparse | rail or menu |
| 840 to 1199 | expanded | 12 | 24 | 24 | 1 or 2 | rail or sidebar |
| 1200 to 1599 | large | 12 | 24 | 32 | 2 | sidebar |
| 1600 and up | extra large | 12 | 24 | 32 | up to 3 | sidebar |

- Must: only top-level containers sit on columns: cards, tables, forms, text blocks. Space small elements
  inside them with spacing steps.
- Dashboards: split 12 columns as 12, 6+6, 8+4, 4+4+4 or 3+3+3+3. At most four panels in a row. If a panel
  needs a finer split, nest a grid inside it. Do not add a 24-column grid beside the 12.
- Default maximum content width 1200, forms 640, running text 65 characters. Tables and canvases may fill.
- Must: one left edge per page. Title, toolbar, content and footer start on it.

## 4. Responsive behavior

- Must: respond to available width, not device names. A 224px sidebar leaves 1016px of a 1240px window, so a
  "desktop" rule tied to 1280 leaves that common window with the phone layout. Use container queries for components that appear in
  panes of different sizes.
- Must: work from 320px with no sideways page scroll. Wide tables scroll inside their own container.
- At each breakpoint decide what is revealed, divided, resized, moved or swapped. More room is not a
  reason to enlarge everything.
- Must: every function stays available at every width. Hidden actions move to a menu.
- Must: keep selection, scroll position and typed input when the layout changes.
- Must: the result of an action appears next to the action and inside the visible area. Reserve its space, so
  surrounding content does not jump. Do not center a column beside a neighbor that can grow; align it to the top.
- `flex-basis` is a height inside a column. Set widths there with `width` or `min-width`, not `flex: 1 1 12rem`.
- Existing products may keep their own breakpoints if there is one set and it covers these behaviors.

## 5. Type

| Role | Size / line | Weight | Use |
|---|---|---|---|
| Display | 48 / 56 | 600 | Marketing hero only; 40 / 48 on compact. a signature line may be larger, see below |
| Large title | 32 / 40 | 600 | Marketing section or a top-level page |
| Title | 24 / 32 | 600 | Page title in a product |
| Heading | 20 / 28 | 600 | Section or dialog title |
| Subheading | 16 / 24 | 600 | Card title, group label |
| Body | 16 / 24 | 400 | Reading text, form input, compact screens |
| Body dense | 14 / 20 | 400 or 600 | Tables, controls and sidebars on expanded and up |
| Caption | 12 / 16 | 400 or 600 | Secondary metadata only |

- One signature line per marketing page may use 64/72 or 80/88 from 840 up. Mark it `/* off-scale: signature line */`.
- Must: nothing under 12. Text inputs are 16 on compact, which also stops iOS Safari zooming on focus.
- Must: two weights, 400 and 600. No light weights. Bold a word, not a paragraph.
- Default: at most five of these sizes on one product screen.
- Must: sizes in rem, no fixed heights around text. Text at 200% must not clip or overlap.
- Must: headings step down in order (h1, h2, h3) and look like it.
- Sentence case. No all-caps labels. Left-align text; center only short, isolated text.
- Numbers people compare: tabular figures, same decimals, right-aligned with their header.
- Native: iOS body is 17 / 22 and macOS body is 13 / 16. Use the system text styles there, with Dynamic Type
  on iOS. Do not port this table.

## 6. Controls

| | Touch, or unknown input | Mouse-first dense tools | Android |
|---|---|---|---|
| Control height | 44 | 32 | 48 |
| Smallest hit area | 44 x 44 | 24 x 24 | 48 x 48 |

- The visible shape may be smaller than its hit area. Extend the area with padding, and keep hit areas from
  overlapping. Return dense controls to 44 under `(pointer: coarse)`.
- Must: controls in one row share a height.
- Must: one filled button per screenful or dialog. Others are outlined or plain. Show preference with style,
  not size.
- Must: a destructive action is never the prominent default button. Name what it does: "Delete project".
- Must: every control has default, hover, focus, pressed, disabled and, where it applies, loading and
  selected states. A state change must not move the layout.
- Must: fields have a visible label above them. A placeholder is not a label. The error sits under its field
  and says how to fix it.
- Icon-only buttons need an accessible name and a tooltip. Common icon sizes are 16, 20 and 24.

## 7. Color, shape and depth

- Must: text contrast 4.5:1, or 3:1 from 24px regular or 18.7px bold. Meaningful icons, control edges and focus
  rings 3:1. Aim for 7:1 on long reading text. Check light and dark separately.
- Must: color is never the only signal. Add text, an icon or a shape.
- Name colors by role (text, muted text, surface, border, accent, danger). One accent, used for actions and
  selection. If a color means "clickable", do not use it on plain text.
- Radius: 4 small, 8 controls and cards, 12 dialogs and sheets, full for pills and avatars. An inner radius is
  not larger than its container's.
- Borders 1px. Shadows only for things that float: menus, popovers, dialogs.

## 8. Accessibility and motion

- Must: all functions work by keyboard, in reading order, with no traps. Focus is a 2px ring with 2px offset
  or equally visible. Closing an overlay returns focus to its trigger.
- Must: native elements first. One `main`, labelled landmarks, real buttons and links.
- Must: a gesture has a visible control that does the same thing.
- Must: status changes are announced. Important messages do not disappear on a timer.
- Motion explains a change. Default 100ms for feedback, 200ms for small moves, 300ms for panels. Under
  `prefers-reduced-motion`, replace movement with a fade or nothing.
- Must: loading, empty, error, partial and denied states exist where data appears, and they keep the final
  layout's size.

## 9. Consistency questions

Answer yes for each pair of pages:

1. Same margins, left edge and title position?
2. Same role, same type style?
3. Same relationship, same gap?
4. Same action, same label, place and button style?
5. Same component, same padding, radius and states?
6. Same status, same color, icon and word?
7. Same behavior at the same width?
