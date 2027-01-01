# Base system sources

Token values in this folder are copied from the sources below, then mapped onto the
shadcn color names (`background`, `card`, `primary`, ...) so `tools/contrast.mjs` and
`tools/gate.mjs` can read every base the same way. Mapping choices are listed per system.
Nothing here is written from memory.

## primer.json

- Source: `@primer/primitives` 11.10.1, MIT.
- Files: `dist/css/functional/themes/light.css`, `dist/css/functional/themes/dark.css`,
  `dist/css/functional/typography/typography.css`, `dist/css/base/typography/typography.css`,
  `dist/css/base/size/size.css`, `dist/css/functional/size/size.css`,
  `dist/css/functional/size/radius.css`.
- Mapping: `primary`/`ring` are Primer's accent emphasis, not its green primary button.
  `card` is the default background in light and the muted background in dark.
  `accent` is the accent-muted background; the dark value has alpha and is composited
  over the dark background. `secondary` is the resting control background.
  Spacing is a subset of the base size scale. Control height is the medium control
  size; touch height is the coarse minimum target.

## carbon.json

- Source: `@carbon/themes` 11.88.0, `@carbon/layout` 11.65.0, `@carbon/type` 11.73.0,
  all Apache-2.0.
- Files: `@carbon/themes` `es/index.js` (white theme for light, g100 for dark),
  `@carbon/themes` `scss/generated/_button-tokens.scss`,
  `@carbon/layout` `es/index.js` (spacing, container, borderRadius),
  `@carbon/type` `es/index.js` (type styles, font families).
- Mapping: `card`/`muted` are layer 01, `popover` is layer 02, `accent` is the layer
  hover color, `input` is the strong border, `ring` is the focus color.
  Carbon controls and cards are square, so control/card/overlay radius is 0.
  Control height is container 03; touch height is container 04.

## shadcn.json

- Source: shadcn/ui default neutral theme from https://ui.shadcn.com/docs/theming
  (read 2027-01-01), MIT; `tailwindcss` 4.3.5, MIT; `@radix-ui/colors` 3.0.0, MIT.
- Files: the theming page's default neutral scaffold (oklch values, converted to hex),
  `tailwindcss` `theme.css` (font stacks, text sizes and line heights, spacing base,
  radius scale), `@radix-ui/colors` `gray.css` and `gray-dark.css`.
- Mapping: colors keep the scaffold's own names. Dark `border` and `input` have alpha
  in the scaffold and are composited over the dark background. The scaffold's
  `muted-foreground` fails 4.5:1 on `muted`, so it is replaced with Radix gray-11
  (light and dark), which passes. Radius comes from the scaffold's `--radius: 0.625rem`
  scale (small 0.6x, control 0.8x, card 1.4x). Control and touch heights are spacing
  scale steps (9 and 11 units of the 0.25rem base).
