---
name: hstack-ui-anti-slop
description: "Anti-slop rules. Use /hstack-ui-anti-slop or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# Anti-slop rules

For direct use, resolve this folder’s real path first. The hstack-ui skill root is `../../`. Resolve shared tools and templates there. Respect read-only requests.

Banned defaults: each is what a model produces when nothing tells it otherwise. Rules marked (taste)
are adapted from tasteskill by [Leonxlnx](https://github.com/Leonxlnx/taste-skill).

## System

Preserve the project's own type, spacing, radius and color choices. Check the existing components first. Use native controls or project primitives unless a registry policy applies. Prefer a deliberate family of shapes over an identical card around every block. A user-specified style or supplied design takes precedence over these defaults.

## Type

Make role differences legible through scale, weight, measure and spacing. Avoid stock labels above every heading or decorative code fragments unrelated to the product. Choose fonts for the actual language and display size. Inspect the longest real label and a narrow viewport before polishing.

## No formula landing pages
These read as generated and bore people. Don't build them unless the user asks for that layout:
- **The stock hero:** a pill badge ("Free · Open source · MIT"), a three-line headline with one
  colored word, a grey subline, two buttons ("Try the demo" + "See how it works"), and a card floating
  on the right.
- **Decorative noise behind the hero:** diagonal streaks, shooting-star lines, beams, glowing orbs,
  dot or line grids.
- **The default dark-tech look:** near-black with one generic blue, indigo or violet accent and a glow.
- **The section conveyor:** hero → logo strip → three feature cards → steps → testimonials → pricing →
  CTA band → footer, every section the same width and rhythm.

Instead, build the page from the product's own material and concept (`guides/design-principles/SKILL.md`,
section 0): what the product actually is and does decides the first screen. One strong idea per section,
varied rhythm (full-bleed, narrow, split), and at least one section that only this product could have.

## Layout
- Align related content to shared edges. Break the grid only for a clear visual purpose.
- Choose alignment by reading order. Long or repeated text usually benefits from a stable starting edge.
- One primary action per view. Secondary actions are visually quieter.
- Every page works at 390px wide with no horizontal scroll.

## No mocks (unless the user explicitly asks)
- **No simulated product:** no "Live demo · simulated" widgets, no fake signup boxes that pretend to
  call an API, no invented counters ("483 people joined"), no "Try the demo" or "Take a number" call
  to action. A page that fakes the product looks like a template and makes the real product look
  fake. Add one only when the user explicitly asks for a demo.
- Show the **real** product instead: a real screenshot or screen recording, real code with its real
  output (copied from the project), a real number from the project's data with its source.
- No placeholder product made of grey boxes either: the real screen, or a marked `[NEED: screenshot of …]`.

## Show, don't tell
- **No grids of static text boxes** (title plus description) to explain features or steps. Show each
  feature with the real product: a cropped real screen, a real request and its real response, a short
  recording, a before/after of real output.
- **Steps sections:** not numbered text boxes. One walkthrough (tabs or a stepper) where each step shows
  the real screen or the real command and output for that step.
- A text-only card is allowed only for content that has nothing to show (a quote, a legal note).

## Motion and imagery

Keep static layouts where movement adds nothing. Use project motion and icon conventions.
Choose original or supplied material and legitimate brand assets. Never imply nonexistent customers or partnerships.

## Content
- Real copy from the brief, or `[NEED: what]`. Never lorem ipsum, invented customers, logos,
  testimonials or figures.
- Check copy against `<skill>/third_party/taste-skill/copy-tells.md` (banned words, stock lines, stat strips,
  "X. Y." headings).
- No fake product UI made of grey boxes: use the real product screen, or leave the slot marked.

## States
- Every list, table and data view has empty, loading and error states.
- Keep focus visible. Check hover where available, touch equivalents and disabled or busy states where applicable.
- Text contrast at least 4.5:1 (3:1 for large text).
