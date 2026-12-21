---
name: hstack-typography
description: "Type that survives real content. Use /hstack-typography for typography, type scale, font pairing, kerning, line height, typesetting, font loading."
metadata:
  version: "1.0.0"
---

# Type that survives real content

Inventory actually loaded faces, available weights, scripts, license and fallback metrics. Assign roles to display, heading, reading text, control labels and numeric data. Start with one family. Add a second only when it solves a clear contrast or script problem.

- Compare cap height, x-height, stroke contrast and texture at intended sizes. Use real available weights. For variable faces inspect optical sizing support. Avoid aggressive tracking on small text.
- Choose line measure by reading the longest paragraph. Try roughly 60–75 Latin characters for long prose, then inspect the actual language and layout. Keep line height unitless on the web. Balance short headlines without hard-coded line breaks that fail on narrow screens.
- Align columns of comparable numbers with tabular figures. Check currency signs, long identifiers, descenders, accents, RTL and zoom. Avoid a fixed-height wrapper that clips another script.
- Compare a cold load with the font blocked and loaded. Inspect line breaks, layout movement and actual rendered fonts. Recheck at the width just before wrapping.

## Further reading

- <https://designsystem.digital.gov/components/typography/>
- <https://m3.material.io/styles/typography/applying-type>
- <https://design-system.service.gov.uk/styles/layout/>
