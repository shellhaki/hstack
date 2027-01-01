# Where the rules come from

Read on 2026-12-27 from each system's own site, documentation repository or token source. The rules in
guides/spec/SKILL.md are written in our words. Where systems disagree, one value was chosen and the reason is below.
"Our choice" means no source states that exact rule.

| System | Read | Used for |
|---|---|---|
| Apple HIG | [Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Buttons](https://developer.apple.com/design/human-interface-guidelines/buttons), [Color](https://developer.apple.com/design/human-interface-guidelines/color), [Motion](https://developer.apple.com/design/human-interface-guidelines/motion) | Base: hierarchy, hit areas, native type, button roles, size classes, no color-only meaning |
| Microsoft Fluent 2 | [Layout](https://fluent2.microsoft.design/layout), [Typography](https://fluent2.microsoft.design/typography), [Accessibility](https://fluent2.microsoft.design/accessibility) | 4px base, reflow at 400% zoom and 320px, sentence case |
| Google Material 3 | [Breakpoints](https://m3.material.io/foundations/layout/breakpoints/overview), [Typography](https://m3.material.io/styles/typography/type-scale-tokens), [Android accessibility](https://developer.android.com/design/ui/mobile/guides/foundations/accessibility) | Five width classes, panes, 16 and 24 margins, 48dp targets |
| IBM Carbon | [Spacing](https://carbondesignsystem.com/elements/spacing/overview/), [2x Grid](https://carbondesignsystem.com/elements/2x-grid/overview/), [Typography](https://carbondesignsystem.com/elements/typography/overview/) | Spacing steps, parent-owned gaps, product and marketing type kept apart |
| Atlassian | [Spacing](https://atlassian.design/foundations/spacing), [Grid](https://atlassian.design/foundations/grid), [Accessibility](https://atlassian.design/foundations/accessibility) | 8px rhythm, small, medium and large ranges, only containers on the grid |
| Ant Design | [Layout](https://ant.design/docs/spec/layout), [Font](https://ant.design/docs/spec/font), [Proximity](https://ant.design/docs/spec/proximity), [Alignment](https://ant.design/docs/spec/alignment), [Buttons](https://ant.design/docs/spec/buttons), [Grid](https://ant.design/components/grid) | Dashboard panels, few type sizes, number alignment, one primary button per group |
| WCAG 2.2 | [Contrast](https://www.w3.org/TR/WCAG22/#contrast-minimum), [Non-text contrast](https://www.w3.org/TR/WCAG22/#non-text-contrast), [Target size](https://www.w3.org/TR/WCAG22/#target-size-minimum), [Reflow](https://www.w3.org/TR/WCAG22/#reflow) | The accessibility floor on the web |

## Conflicts and choices

| Topic | What they say | Chosen |
|---|---|---|
| Spacing | Fluent: 4px base with 2, 6 and 10 extras. Atlassian, Ant and Carbon's grid: 8. Carbon's scale: 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160. Apple publishes no general scale. | Carbon's steps without 40, 80 and 160. Every step from 4 up is a multiple of 4, layout uses multiples of 8, and wider jumps make a wrong choice visible. |
| Columns | Fluent and Atlassian 12, Carbon 16, Ant 24 | 12, with nesting. Halves, thirds and quarters cover Ant's four-panel limit. Two grids would be a mixed system. |
| Column count on small screens | Carbon 4 then 8, Atlassian 2 then 6 | Carbon's 4 and 8 |
| Breakpoints | All five published sets differ. Apple advises available space over device type. | Material's 600, 840, 1200, 1600, because they define panes and navigation as well as widths |
| Margins and gutters | Material margins 16, then 24. Atlassian desktop margin 32, gutter 12 then 16. Carbon gutter 32. | 16, 24, 32 margins; 16 then 24 gutters |
| Body size | Apple 17 on iOS and 13 on macOS. Material 16 or 14. Fluent, Ant and Atlassian 14. | 16 for reading and touch, 14 for dense desktop use, system styles on native |
| Smallest text | Apple 11 on iOS and 10 on macOS, Fluent 10, Android advises 12 | 12 |
| Weights | Apple advises against light weights. Fluent uses 400, 600 and 700. Ant 400 and 500. | 400 and 600 |
| Hit area | Apple 44 by default, 28 minimum on iOS; 28 and 20 on macOS. Android 48. WCAG AA 24. | 44 by default. 24 only in mouse-first tools. We reject 20 on the web because WCAG AA is 24. |
| Large-text contrast | Apple's table allows 3:1 from 18pt or for any bold text. WCAG allows it from 24px, or 18.7px bold. | WCAG, the stricter rule |

Our choices: the exact type table (line heights are multiples of 4), content widths, radii, durations,
five sizes per screen as a ceiling (Ant suggests three to five) and "aim for double" between groups.
Material suggests 40 to 60 characters per line; we allow 65 on wide screens.
