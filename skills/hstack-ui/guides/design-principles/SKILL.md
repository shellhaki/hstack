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
Write these four lines first, from the brief. Every later choice must follow from them.
1. **Trade and audience:** who uses it, and what they come to do (for example "developers deploying
   apps", "parents booking swim lessons").
2. **Three mood words**, concrete and different from each other: "precise, calm, fast", "warm,
   editorial, trustworthy", "bold, playful, loud". Not "modern" or "clean"; every site is that.
3. **The product's own material:** what the product actually shows or makes (a dashboard, a waveform,
   a document, logs, a map, a photo, a receipt). That material becomes the imagery and the signature.
4. **Two first screens.** Describe two different first screens in words, pick one,
   and say why. The options differ in structure, not only in color.
5. **Viewing environment.** Inspect supported themes, device sizes, language and expected conditions. Preserve existing options.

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

## 9. Self-check before writing DESIGN.md
- Every choice traces back to a step 0 line (write the reason in one short clause).
- Can a first-time user identify the main decision and see evidence for it?
- Does the most constrained supported view preserve the action, text and recovery path?
- Which real content, interaction or asset makes this direction specific to the product?
- Are the choices compatible with the supplied brief, platform conventions and existing system?
