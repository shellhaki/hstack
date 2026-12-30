---
name: hstack-ui-design-principles
description: "Design principles (compiled). Use /hstack-ui-design-principles or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# Design principles (compiled)

For direct use, resolve this folder’s real path first. The hstack-ui skill root is `../../`. Resolve shared tools and templates there. Respect read-only requests.

This is the design instruction the worker follows to write a project's `DESIGN.md`. It was compiled by
a frontier model from nine products with excellent interfaces: Linear, Vercel, Stripe, Raycast,
Resend, Figma, Notion, Supabase and Brimble (measured 2026-11-25: computed fonts, sizes, colors, radii
and widths, plus full-page captures).

Treat the site observations as examples of different decisions. Preserve an existing product's identity and follow explicit reference-matching requests. For a new product, justify choices by the audience, task, content and available assets.

## 0. Start from the product, not from a look
For a new page, product or redesign. For a fix inside an established product, keep its direction and skip this.
Write who uses the product and what they come to do. Then fill in these seven lines in the design record
**before writing code**. Each needs a fact from the brief, not an adjective: "clean", "modern" and "premium"
are not answers. If the user asked to approve the direction, stop after section 9.

1. **Subject.** The one thing this product does that its neighbors do not, as subject, verb, object.
2. **Material.** Five concrete things from the user's world: objects, documents, marks, units, places, words. A
   tide app has a harbor wall, a tide table, a rope mark, minutes and moon phases. "Data" is not a thing.
3. **Signature.** The one picture that shows the subject happening. It must carry the idea with the headline
   covered. Real product screens and output come first. If there are none, draw the mechanism and label it an
   illustration. Never fake live usage.
4. **Composition.** Write three first screens that differ in structure, not in color. Name what is largest, where
   the eye goes second, and what crosses the page edge or breaks the grid. Reject any that is headline left and
   card right, or centered headline over a screenshot, unless its content truly needs that. Pick one; say why.
5. **Type.** Choose a face for a reason from the material, with the license and languages it needs. A system font
   is a fair choice for a tool; then scale, measure and position must carry the character. Marketing
   pages may use one signature size above 48 (guides/spec).
6. **Color.** Take the palette from the material and name the source of each color. State the background, the one
   accent and what the accent means. Not a default: dark panels with a green or violet accent need a reason
   other than "technical".
7. **Rhythm.** List the sections. For each write the question it answers and its form. No two neighbors share a
   form, and at least one section could exist only for this product.

Also note the themes, device sizes and languages the product already supports. Preserve them.

## 1. Type

Start with the actual words. Identify the longest heading, smallest label, typical paragraph and repeated numeric value. Test them in the fonts that will really load. Compare rendered size, line breaks and readability before choosing a scale. A heavy headline, serif or mono face may fit when grounded in the identity. Follow hstack-typography for fallbacks, multilingual coverage and optical alignment.

## 2. Color

Choose a readable surface and foreground before accents. Decide which action should draw attention and where a status needs a distinct meaning. Inspect adjacent surfaces, focus, error and selection in each theme. Use guides/color/SKILL.md. Derive an identity from the product instead of avoiding an entire hue because another site uses it.

## 3. Layout

Choose a structure from the main task. A queue benefits from scanning and fast selection. A reading page needs a comfortable text measure. A product introduction needs credible evidence near the primary decision. Start with the content and establish shared edges. Vary density between groups, then resize until the layout needs to change. Design for intermediate widths too.

## 4. Imagery

Give imagery a job such as showing an outcome, demonstrating scale or clarifying a workflow. Use accurate material, supplied assets or an original illustration. Choose an intentional crop and test it at both ends of the width range. Where imagery would be filler, let type and space carry the design.

## 5. Components

Use existing primitives first and follow guides/components/SKILL.md. Check semantics, hit area, keyboard operation, busy and error behavior. Verify a consumer after changing a shared token or primitive.

## 6. Motion

Choose motion for state feedback or continuity. Support interruption and reduced motion. Static is a valid choice. See guides/motion/SKILL.md.

## 7. Copy

Use the user's vocabulary. Name the outcome of an action. Explain the consequences of irreversible operations and offer a recovery path where possible. Avoid claims, figures or testimonials that the project cannot substantiate.

## 8. The nine sites (evidence, never a template)
Use these historical observations for inspiration when no direction is supplied. For explicit matching, rely on the actual reference and available licensed assets.

| Site | Mood | Learn from it | Distinctive detail |
|---|---|---|---|
| Linear | precise, dark, fast | Inter 510 headlines with tight tracking, two-tone section intros, product UI as hero, hairline borders | its exact dark product chrome, isometric line drawings |
| Vercel | stark, technical | one face (Geist) at 400 to 450, huge negative tracking, case-study rows: big statement + product shot + small feature list | the lit triangle, pure black with white glow |
| Stripe | bright, confident, finance | light 300-weight headlines, two-tone paragraphs, dense real product cards, stats strip with real numbers | ribbon gradients, Söhne, its purple |
| Raycast | bold, playful, dark | product window as hero, keyboard as imagery from its own material, testimonials as small cards | red diagonal stripes, 3D keyboard |
| Resend | dark, editorial, developer | serif display (Domaine) over Inter, live code examples, 3D icon art per section | black glass cube, its serif |
| Figma | creative, light, loud | community work as imagery, plain black buttons, huge display type with restraint everywhere else | collage hero, figmaSans, its color blocks |
| Notion | friendly, light, calm | centered short hero, black pill buttons, product window on a painted background, customer workspaces | its painted backgrounds, illustrations, Die Grotesk |
| Supabase | developer, dark green | bento grid of products each with a tiny real demo, code tabs per framework, community quotes | its green, its bento layout |
| Brimble | warm, crafted, developer | Lora serif headlines over IBM Plex Sans, engraved illustration as brand art, real logs and UI as feature proof, hairline feature grid, light grey section bands | the engraved bee, its blue CTA band |

## 9. Test the plan before building

- **Swap test:** put another company's name on the plan. If it still works, lines 3 and 4 are too weak.
- **Show test:** each feature is shown by its own small picture of what happens. A row of equal cards with icon,
  title and sentence fails. Four features may need four different sizes and forms.
- **Claim test:** every factual sentence points to a sentence in the brief or the code. A detail that sounds likely
  is still invented. Cut it, or write `[NEED: ...]` in the report. Diagrams make claims too.
- **Agreement test:** read each picture without its text, then the text without its picture. They must say the same
  thing. A sentence that says work continues beside a picture marked "Stuck" fails. So does a highlighted tile
  whose highlight means nothing.
- **Repeat test:** no picture appears twice. If the first screen already shows a feature, its section shows the
  next thing about it or goes away.
- **Icon test:** cover the label. If the icon could mean something else, use a word or a picture instead.

The signature must work:
- Its result appears where the user is looking. Reserve the space first, so nothing around it moves.
- The first screen has one filled button. If the signature is interactive, its button is that one.
- It reads at 390px as its own composition, not as the wide version squeezed.
- Its still state explains the idea without a click, without motion and in a screenshot.

After building, view the page at a quarter of its size and name the first thing you see. If it is not the
signature, fix scale and contrast before details.
