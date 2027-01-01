---
name: hstack-ui-logo
description: "Designing a logo, mark, app icon or favicon for the product. Use /hstack-ui-logo or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# Logo

For direct use, resolve this folder’s real path first. The hstack-ui skill root is `../../`. Resolve shared tools and templates there. Respect read-only requests.

Read this when the task is a logo, wordmark, monogram, brand mark, app icon or favicon for the product
being built (not a third-party logo: those come from the brands themselves, `guides/icons/SKILL.md`).

A logo identifies; it doesn't explain. Find one clear idea, build it in clean SVG, prove it works at
every size and in one color, then hand over the full set of versions.

Files go in `.hstack/ui/logo/`: `BRIEF.md`, `concepts/` (every iteration kept: `a-v1.svg`, `a-v2.svg`),
`final/`. Tools: `T=~/.config/hstack/skills/hstack-ui/third_party/logo-design-skill/scripts` (Python 3, no
dependencies; credits in that folder's `NOTICE.md`).

PNG rendering tries, in order: cairosvg, `rsvg-convert`, Inkscape, a headless Chromium-family browser,
then macOS Quick Look (`python3 $T/render_png.py --which` lists what this machine has). If neither
cairosvg nor `rsvg-convert` is there, suggest installing `rsvg-convert` once (macOS:
`brew install librsvg`; Debian and Ubuntu: `librsvg2-bin`). The browser fallback can hang: seen with
headless Brave during `export_variants.py --web-icons`. Without it, force Quick Look for single
renders with `render_png.py --backend qlmanage`, and run exports under a time limit. If that fails too, open
an HTML page with the SVGs as `<img>` in any working browser tool or Playwright and take a screenshot. Never
skip looking.

## 1. The four rules (every logo, every check)
1. **Simplicity.** Minimalism removes excess, not identity. If the logo could belong to five
   different brands, it has gone too far. Test: take the brand name away. Would people still recognise
   it and remember it? (A pure wordmark has nothing left without the name; judge its letterforms
   instead.)
2. **Versatility.** It must work beyond flat print: in motion, in dark mode, on app icons, avatars and
   merchandise. Ask "how does this move?" and "how does it sit on a dark UI?" before choosing.
3. **Memorability.** The brain remembers **shapes and colors first**, details last. Before adding any
   detail, check that the plain shape is memorable. If it's forgettable as a shape, no detail or effect
   will save it. Color is part of the identity, not decoration, but the shape must hold up without it.
4. **Scalability.** One logo, several versions, the same shape at every scale (Instagram: the
   gradient app icon, the icon above the wordmark, the flat one-color glyph):
   - **Full logo**: the detailed version, for large sizes.
   - **Simplified icon**: for tiny sizes (favicon, tab, avatar).
   - **Adaptive color versions**: for dark and light backgrounds.

   **If it doesn't work at 16 px, it's too detailed.** Either simplify the mark, or draw a separate
   small-size cut (Airbnb's favicon is the Bélo symbol alone, without the wordmark). Big brands keep
   several formats for different situations (the Premier League keeps at least four).

## 2. Before drawing anything: the brief
Write `.hstack/ui/logo/BRIEF.md`. Ask the user only what the project can't tell you (at most five
questions in one message), and list your assumptions.
- **The brand:** exact name; what it stands for; the emotions it should evoke; what makes it unique.
- **The audience, not the client:** who the brand targets, what they value, and where they meet it.
  The audience decides the design language. A luxury house and a Gen Z fashion label must not look
  alike.
- **3–5 brand adjectives.** These are the most useful input: each one becomes a visual cue.
- **Competitors**, and the **category's clichés** (fintech: blue, rising arrows, shields, globes;
  coffee: beans, steam, cups). Clichés are off-limits unless you give them a genuinely new form.
- **Where it must live:** app icon, favicon, dark and light UI, motion, print, merchandise.
- **References:** the inspiration board from section 2A, with the structural observation for each
  reference and what was deliberately not taken. No board, no concepts: drawing from memory is how
  category clichés get in.

## 2A. Inspiration research: where to look, and how to use it
Do this after the brief, before concepts. Galleries are for stealing *structure* — proportions,
spacing, negative space, how a mark simplifies, how it moves — never shapes. Every logo in them is
someone's trademark. Record what you took and what you deliberately didn't in `BRIEF.md`, with URLs
and the date you looked; galleries change weekly, so an undated reference rots.

Pick the gallery by the question you're asking, not by habit:

| Source | Ask it | Don't ask it |
|---|---|---|
| [Logosystem](https://logosystem.co) | What do current marks in this category actually look like? Filter by type, style, shape, color, mood and industry instead of scrolling; open a dozen side by side and note what repeats. | For an asset. Nothing there is downloadable or reusable. |
| [Inspora](https://inspora.design) | What does fresh look like right now? A curated feed of recent web, branding, logo, app-icon, motion and 3D work, strong on mood, material and type pairings. | For timeless geometry. A feed rewards novelty; treat its finishes as seasoning, not structure. |
| [Mobbin](https://mobbin.com) | How does a mark survive in a shipped product? App icons among other app icons, launch screens (usually just the logo on a solid brand color), onboarding and nav headers, from real products. | For branding ideas. Everything there shipped, so it shows the safe end of the range. |
| [Supahero](https://supahero.io) | How does the lockup sit in a hero? Nav size, spacing against a headline, how much whitespace and how few elements strong heroes get away with. | For the mark itself, or for motion: entries are frozen screenshots, with no style filters, so pick by structure. |
| [Loadmo.re](https://loadmo.re) | How could this mark move or reveal? An archive of experimental mobile sites — brutalist, glitch, tactile, playful — despite often being shared as a "loading screen" resource. | For mainstream patterns. Borrow the mechanism (assemble, morph, orbit, wipe), not the chaos. |

**What the current data says.** Logosystem's December 2026 count of its 1,382 curated logos
(https://logosystem.co/logo-design-trends) is a design-led snapshot, not market share, but it's the
best available picture of what "modern logo" currently means: 83% minimal, 79% geometric, 81%
sans-serif, 73% a single color, 54% combination marks against 35% wordmarks, 25% using negative
space, 59% presented on a dark background, and 8% animated. Read that as a warning, not a recipe:
minimal geometric sans is now the category uniform. A mark that is only that will pass every test in
section 6 and still be forgettable. It needs one ownable twist — a cut, a join, a counter, a rhythm —
that a competitor couldn't swap in. The reverse also holds: serif (3%), script (3%) and emblems
(<1%) are rare enough to be differentiating on their own when the brief can carry them.

**Materials are not identity.** The fresh end of Inspora leans chrome, iridescent and liquid-metal:
polished objects, shader-colored marks, glow on near-black. That energy is real and it dates fast.
Use it the way the strong examples do — one material moment against an otherwise restrained system,
often near-monochrome with a single warm or acid accent — and only as a *variant*. Design the flat
black mark first (section 5); if the silhouette dies when the chrome comes off, there was never a
logo, only a finish. The same goes for gradients, blur and 3D depth.

**A working method:**
1. **Filter, don't scroll.** Start from the brief's adjectives and category. On Logosystem that means
   facets (for a dev tool, say: symbol-and-text, monoline or geometric, tech/SaaS, the mood you want);
   on Mobbin and Supahero, search the category and the screen type. Scrolling an unfiltered feed
   produces mood, not evidence.
2. **Three buckets, 3–5 references each, 15 total at most:** *category* (competitors and near
   neighbours, for the shelf test), *form* (geometry, letterforms, negative space, lockup spacing),
   and *material/motion* (finish, color weight, how it could move). More than that and you're
   collecting, not deciding.
3. **One structural observation per reference**, written down: "symbol sits at cap height, gap is one
   stroke width", "the counter does the work at 16 px", "wordmark carries it, symbol is a favicon
   afterthought". If you can't name what a reference taught you, delete it from the board.
4. **One reference per decision.** A for lockup proportions, B for the small-size cut, C for motion.
   Averaging five references into one mark produces the generic result the user will reject.
5. **Keep the structure, replace every material:** your geometry, your type, your color, your name.
   Then run the familiarity check in section 5 against the board itself — if a concept could be
   mistaken for a reference at thumbnail size, it's too close, however different the details feel.
6. **Note the presentation bias.** Galleries show marks large, on dark, on mockups. Judge references
   — and later your own concepts — at nav height, at 16 px, on white, and in one color, because that
   is where the mark will actually live.

**Motion, decided early.** Animated marks are still a minority (8% above), which makes a good one
memorable and a gratuitous one embarrassing. If the brand will move, name the motion verb in the
brief — assemble, draw-on, orbit, pulse, morph, reveal — and check the references for that verb
(Loadmo.re and Mobbin's launch screens are the useful shelves). The static frame must still pass
every test in section 6 on its own; motion is a second life for the mark, not a rescue.

## 3. Shape, color and type come from the research
Shapes aren't decoration; they change how people feel about a brand. Name the emotion and personality
of the audience first, then pick the shapes that carry it, the way you'd choose a gift for someone you
know well.

| Shape | Reads as |
|---|---|
| Circles, curves | friendly, approachable, whole |
| Squares, rectangles | reliable, structured, stable |
| Triangles, points | dynamic, innovative, directional |
| Slanted, forward lines | motion, forward thinking, speed, sport |

- **Color from research, not trends.** It comes from the brand's message and audience (deep, rich tones
  for exclusivity; vibrant, high-energy colors for an innovation brand). Use 1–2 colors. Take them
  from the product the way `guides/color/SKILL.md` does: 2–3 candidates written in `BRIEF.md`, never
  the default blue-violet, and check contrast with its script. Decide whether color is essential to
  recognition, then make sure the logo still works without it (section 6).
- **Type matches the brand's voice:** formal, friendly, bold or refined. A clean geometric sans suits
  an innovation brand; a classic or engraved serif suits heritage and trust. These are starting points,
  not formulas: a stock sans with nothing changed is not a logo. Check that the type stays legible from
  a website header down to a tiny app icon, and holds up when its weight and spacing are adjusted. Use
  at most two families, and check that the font's license allows use in a logo. Finished marks have
  letters drawn as paths, never live `<text>`.

## 4. Concepts
1. Write **8–12 one-sentence concepts**, spread over at least two or three mark types. A sentence that
   could describe a competitor's logo is not a concept, and an idea that needs a paragraph won't read
   at a glance.

   | The name or brand is… | Try |
   |---|---|
   | short (≤ ~8 letters) and distinctive | wordmark, or a wordmark-led combination |
   | long, several words, hard to say | monogram or single-letter symbol plus wordmark |
   | carrying a vivid, ownable image | pictorial mark |
   | an idea with no object | abstract mark (needs high exposure to stick) |
   | mostly seen as an app icon or avatar | compact letterform or symbol first, then the lockup |
   | about heritage, craft, membership | emblem, with a simplified inner symbol for small sizes |
   | warm, playful, for families | mascot or friendly pictorial, with a simple head-only version |

2. Score each one for idea clarity, distinctness, simplicity, relevance and strength at small sizes.
   Keep the **three strongest that are most different from each other**.
3. **Relevant, not literal:** a cup for a café or a tooth for a dentist is clip art. Evoke the attitude
   instead of drawing the product.

## 5. Build in SVG, black first
- Describe the construction in words first (primitives, radii, angles, grid unit), then write the SVG.
  Symbols use `viewBox="0 0 256 256"`; lockups keep a height of 256.
- Use solid black on white, with no color yet. Use few anchor points, arcs for round geometry, clean
  angles (0/15/30/45/60/90°), and consistent stroke widths and radii. Make holes real
  (`fill-rule="evenodd"`) for negative space.
- **Look at what you drew.** Writing SVG is drawing blind:
  `python3 $T/render_png.py concepts/*.svg --out-dir .hstack/ui/logo/renders --size 512`, then open the
  PNGs and look.
- Refine optically:
  - round and pointed forms overshoot by about 1–3%
  - fix the "bone" effect on rounded strokes
  - thin horizontals slightly
  - centre it optically, a little above the geometric centre
  - thin the white-on-dark version, which reads heavier
- **Craft pass:**
  1. **Letter test:** every changed letter still reads as that letter at first glance.
  2. **Junctions:** check every place strokes meet. No notches, slivers or lumps.
  3. **Literalness:** if it's just the product drawn, push it further or drop it.
  4. **Familiarity:** if it feels familiar and isn't yours, it's someone else's.

## 6. Tests (run them; don't claim a test you didn't run)
```bash
python3 $T/svg_audit.py concepts/a.svg concepts/b.svg concepts/c.svg
python3 $T/preview_sheet.py concepts/a.svg concepts/b.svg concepts/c.svg --refs <competitor svgs> -o .hstack/ui/logo/preview.html
```
Open the sheet. It shows the size ladder, a 16/32 px pixel test, backgrounds, one color, a blur,
mirror and rotation, favicon and app-icon contexts, and a shelf test against the files you pass with
`--refs`. Then check:

- **16 px:** the idea survives at favicon size. If not, simplify or draw the small-size cut.
- **Blur:** the shape is still recognisable when blurred. A swoosh still reads as a swoosh. If it falls
  apart, it depends too much on details.
- **5-second recall:** show the mark for 5 seconds, then ask for a description or a drawing from
  memory. Show it to the user, or to a fresh sub-agent that sees only the 64 px render and must
  describe it in one sentence. If the description doesn't match the concept sentence, it isn't
  memorable yet.
- **Scale down:** shrink it until it turns into mush. Either redesign, or keep a simplified favicon
  version.
- **Greyscale and inverted:** colors still separate by value, nothing relies on hue alone, and it
  reads both white on black and black on white. If it only works in color, the shape is too weak.
- **Readings:** flip it and turn it 90° and 180°, so there are no unintended shapes or meanings.
- **Shelf:** next to the competitors, it stands apart.

Loop build and test at least twice. **Drop a concept that fails here; do not explain it.** Typical failures that
are only visible once drawn: a zigzag that was meant to say "signal" reads as a heartbeat or a stock chart; letters
joined into one line can no longer be read (PRIVWA became PRIVVVA); a clever gap closes at 16 px. Go back to the
list from section 4 and draw the next idea.

## 7. Concept review
```bash
python3 $T/concept_sheet.py a.svg b.svg c.svg --lockups a-lockup.svg b-lockup.svg c-lockup.svg \
  --names "A" "B" "C" --notes "<one-line idea>" "…" "…" --recommend 1 --greyscale -o .hstack/ui/logo/concepts.png
```
Look at the image yourself, then show it to the user. For each concept give the name, the mark type,
the one-sentence idea, and 2–3 lines on why it fits the brief, with one honest risk. Then give your
recommendation. Pause for a choice when the user requests a checkpoint or the decision belongs to them.

Show the concepts in greyscale first, so they are judged on form; a small color hint on your
recommendation is fine. When the user delegated the decision, proceed with the strongest verified direction and state the assumption. If they
want changes, go back to sections 5–6.

If the user calls a concept generic, don't just draw more of the same: go back to the board in
section 2A and say which bucket was too safe — usually form. Widen that bucket (a different mark
type, a rarer typeface class, a material or motion idea from Inspora or Loadmo.re), then redraw.
"Generic" almost always means the mark is the category uniform with no ownable twist.

## 8. Deliver the requested variants
1. **Final geometry:** final geometry and optical corrections; the small-size cut; the thinned
   reversed version.
2. **Color:** final colors, with one-color black, one-color white, brand-mono and greyscale versions.
3. **Lockups:** horizontal, stacked, symbol only, and wordmark only, with relative sizes and spacing
   locked.
4. **Export:**
   ```bash
   python3 $T/export_variants.py final/symbol.svg --title "<Brand> logo" --mono "#HEX" --icon-bg "#HEX" \
     --web-icons --favicon-source final/symbol-small.svg
   python3 $T/export_variants.py final/horizontal.svg --title "<Brand> logo" --only black white mono --mono "#HEX" --png 1200
   ```
5. **Motion:** say how the mark moves: what morphs into what, and how it enters and leaves. If the
   brand will have video, hand this to `hstack-motion`, whose transitions are morph-first.
6. **A one-page usage guide** in `.hstack/ui/logo/USAGE.md`:
   - clear space, measured in a logo element
   - minimum sizes
   - color codes (HEX and RGB)
   - approved backgrounds
   - three ways not to use it
7. **Put it in the product.** Only after the user has picked a concept.
   - Inside the interface use one inline SVG component with `fill="currentColor"`. If the `viewBox` is cropped to the
     mark, add `overflow: visible`, or round edges look shaved at fractional sizes.
   - For the browser tab use the mark on a solid tile. A bare black or white mark disappears on some tabs. Check
     16 px on a light and a dark tab. Ship an SVG icon, an `.ico` with 16, 32 and 48, and a 180 px touch icon.
   - Search the project for the old file names. Remove old copies, also hashed ones and `.gz` or `.br` twins.
     Many servers send the compressed twin first, so the old logo keeps showing in production only.
   - Request every icon URL from the running app and check status and type.
8. **DESIGN.md:** add the logo to the project's `DESIGN.md` (the mark, the favicon, and which version
   to use where).

## Red flags: fix these before showing anything
- Clip-art literalism, or a category cliché with no new form.
- Minimal geometric sans with no ownable twist: correct, current, and indistinguishable.
- A chrome, iridescent, gradient or 3D finish hiding a silhouette that dies flat and black.
- A concept that could be mistaken for one of its own references at thumbnail size.
- Initials in an unmodified stock font.
- More than three colors without a reason. Gradients or shadows covering a weak form.
- Details smaller than about 1/48 of the mark, hairlines, or gaps that close at small sizes.
- Near-miss angles, lumpy curves, or uneven stroke weights.
- Live `<text>`, embedded images, filters or masks in a "final" file.
- Anything that looks like an existing logo.

## Honesty
- You can't clear a trademark. Recommend a professional search (trademark databases, reverse image
  search).
- Say which fonts you assumed, and that their letters were drawn as outlines.
- If you couldn't render a file and look at it, say so.

Sources: the four rules, the brief questions, shape psychology and the three tests follow Satori
Graphics, "The ONLY Logo Design Guide You'll EVER Need (2025 Edition)"
(https://www.youtube.com/watch?v=2RO44hoGdlE). The process, craft pass and tools are adapted from
kaankiziltug/logo-design-skill (MIT, `third_party/logo-design-skill/NOTICE.md`). Section 2A's galleries —
Logosystem (https://logosystem.co, statistics from https://logosystem.co/logo-design-trends,
December 2026), Inspora (https://inspora.design), Mobbin (https://mobbin.com), Supahero
(https://supahero.io) and Loadmo.re (https://loadmo.re) — are reference shelves only; the marks in
them belong to their brands and designers.
