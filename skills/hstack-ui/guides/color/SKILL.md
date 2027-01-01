---
name: hstack-ui-color
description: "Choosing a color combination. Use /hstack-ui-color or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# Choosing a color combination

For direct use, resolve this folder’s real path first. The hstack-ui skill root is `../../`. Resolve shared tools and templates there. Respect read-only requests.

## Choose roles

For a new project with no palette, do not invent one: run
`node ../../tools/derive.mjs --base <primer|carbon|shadcn> --accent "<brand color>"`
and use the derived tokens. For an existing project preserve its palette and inspect the affected semantic pairs. For new work start with brand assets, real surfaces, content and platform conventions. Compare plausible palettes only if the direction is open. The bundled third_party/taste-skill/palettes.json is an optional reference. Never upload a private palette to a public service.

Map surface, text, muted text, actions, selection, focus, warning and danger across themes. Check foreground and background together. Keep decoration subordinate to meaning. If color carries information, provide a redundant label, pattern or icon. See hstack-palette for perceptual scales and gamut handling.

## Verify real pairs

Use `node <skill>/tools/contrast.mjs "#0008" "#fff"` for a foreground on a solid surface, or pass a CSS path for common shadcn tokens. The checker approximates sRGB, handles alpha in the foreground and recognizes simple :root and .dark blocks with whole-value aliases. It cannot evaluate selector specificity, conditional scopes, images, gradients, dynamic styles, translucent backgrounds or every CSS color space.

Read the pairs it actually printed. Exit 0 covers only those pairs. An unresolved value needs a rendered check. Inspect the actual state under each theme and at the lowest-contrast point of any image. Test normal text at 4.5:1 and qualifying large text at 3:1. Check essential non-text indicators against adjacent colors at 3:1 where applicable. Never round a failing ratio into a pass.

References include [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) and [simple alpha compositing](https://www.w3.org/TR/compositing-1/#simplealphacompositing).
