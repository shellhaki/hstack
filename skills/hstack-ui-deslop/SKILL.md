---
name: hstack-ui-deslop
description: "Remove AI slop from a UI. Use /hstack-ui-deslop when building, restyling, reviewing or cleaning up pages, components, forms, tables, charts or UI copy, or when asked to deslop a screen, cut clutter, or remove generic AI-looking UI."
metadata:
  version: "1.1.0"
---

# Remove AI slop from a UI

Adapted from `deslop-ui` by [Grant Evans (gwevans)](https://github.com/gwevans/skills).
See Credits below. The project's own design rules win where they conflict with these defaults.
For a critique-only request, report findings without editing.

To clean an existing screen: walk each section, fix every violation, then look for more to delete.
Critique your own screen before showing it, then delete more. When removing UI, also remove the
obsolete plumbing and zombie code behind it.

## Text

- Cut any text the user can act without. Optional explanation may go in a tooltip. Anything needed to
  act or to avoid harm stays visible: a tooltip does not exist on a phone.
- One term per concept, in words customers use. Keep codebase names and jargon out of the UI.
- State each fact once per page.
- An input gets one label. Add a line below it only for an error, or for a rule the user must know
  before typing ("At least 12 characters").
- Plain, literal copy: no slogans, cute headings, or contrast phrasing for effect.
- Buttons name the exact action ("Create project", not "Submit").
- No eyebrow labels, zero-padded numbering, or all-caps decoration.
- Do not join unrelated words with separator characters to fake structure. Use layout instead.

## Less UI

- Default to the smallest interface that does the job. A page should not feel busy.
- Drop data nobody acts on: vanity counts, timestamps, KPI tiles, share bars.
- Fewest borders possible, never nested. Never a colored left border as an accent.
- A badge marks an exception the user must notice, not the default case or plain metadata.
- Color carries meaning or it goes. No glows, gradients, pulsing dots, or decorative icons.
- No sparkle icons. Pick an icon that matches the meaning, or none.
- Hide sections that do not apply. An empty state earns a call to action only when the user can
  add the missing data.

## Layout

- Proximity groups meaning: related items close, larger gaps between groups.
- Put each control beside the thing it changes.
- Main content above the fold on a 14-inch laptop; check narrow widths too.
- One dominant element per view.
- Use the project's shared page container. Inside it, use the available width before wrapping or
  truncating, and do not stack extra max-widths on text.
- Align exactly; sibling controls share a size.
- No layout shift: reserve space for loading, hover and selected states, and never change font
  weight on selection.

## Behavior

- Make the full row clickable, with a cue visible before hover.
- Summary first; cap long lists behind "Show more".
- One skeleton matching the final layout. Never chain skeletons or flash an empty state.
- One filled primary button per view.
- Never nest modals. Find or propose a different mechanism.
- Keep tabs and filters in the URL so views are shareable and survive a refresh.

## Consistency

- Reuse the existing component, and apply each change to all sibling pages.
- Simple is not bland: keep one strong visual anchor per screen.
- Show logos instead of words for brands, dependencies and integrations where possible.
- Monospace only for literal machine text: code, commands, IDs. Menus and dropdowns use the
  body font.
- Charts: straight lines, square marks, isolated points always shown.

## Process

- For a large redesign, sketch about three structurally different options in a design tool
  (Paper, Figma, Subframe) when one is available. Wait for a choice when the user asked to choose;
  otherwise pick one, say why, and continue.
- Study reference libraries such as Mobbin for patterns before inventing one.
- Run `node ../hstack-ui/tools/gate.mjs --url <page> --tokens .hstack/ui/tokens.json`
  before and after cleanup. Report the error count both times; never edit tokens,
  the tools, or data-gate-allow just to pass.
- Clean every page of the app, or name the ones you left. Half-cleaned is the most visible slop.
- Verify with rendered screens at desktop and narrow widths before claiming the cleanup worked;
  see ../hstack-ui/SKILL.md and ../hstack-ui-test/SKILL.md.

## Credits

Adapted from the `deslop-ui` skill by [Grant Evans](https://github.com/gwevans)
([gwevans/skills](https://github.com/gwevans/skills), commit `cf18a31`), with thanks.
The upstream repository states no license, so this guide paraphrases its rules in hstack's
own structure rather than vendoring the original text. If upstream adds a license or asks for
changes, update this section to match.
