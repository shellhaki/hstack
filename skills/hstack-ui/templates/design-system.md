# DESIGN.md template

Copy this into `.hstack/ui/DESIGN.md` and fill it as `guides/writing-design-md/SKILL.md` describes. Write values, not
adjectives ("16px", not "comfortable"). Label proposals separately from verified values. Omit irrelevant sections.

```
# Design system
Written from guides/design-principles/SKILL.md on <date>; user-named sites: <none | site>
Type and color sources <project tokens, licensed assets or named references>

## Product
Who uses it and what for; themes supported
The seven lines: subject, material, signature, composition, type, color, rhythm (guides/design-principles, section 0)

## Choices (each with the product line it follows from)
Type, color (primary button: inverted neutral | accent), layout pattern, hero imagery, brand art,
radius family, motion

## Tokens
Colors (role: value): background, surface, surface-2, text, muted, border, primary, primary-text, danger, success
Fonts: display <family, weights>, text <family, weights>, mono <family>
Type scale (px / line height / weight): xs, sm, base, lg, xl, 2xl, display
Spacing scale: <project spacing tokens and units>
Radius: controls <px>, cards <px>, pills <px or none>
Borders: <width, color>; shadows: <none | the one shadow>
Motion: duration <ms>, easing <curve>; what moves (hover, open, enter) and what never moves
Background <static by default, or purpose, implementation and fallback>
Scroll <native unless specified>
Contrast <rendered pairs, ratios, themes, unresolved states>
Icons: <library, e.g. Hugeicons free>, stroke <px>, sizes <px, px>; logos from svgl / Simple Icons

## Layout
Content widths: text <px>, page <px>; gutters: desktop <px>, phone 16px
Shells used: marketing / app (sidebar <px> + header <px>) / settings / auth
Section rhythm: vertical padding desktop <px>, phone <px>
Density: comfortable | compact (row height <px>)

## Components (variant names this project uses)
Button: primary, secondary, ghost, destructive; sizes; one per view is primary
Input, select, checkbox, switch: height <px>, label position, error style
Card, table, list, tabs, dialog, sheet, menu, toast, badge, avatar: the look in one line each
States for every data view: empty (icon, one line, one action), loading (skeleton), error (message + retry)

## Signature (this project's own)
2 to 4 concrete moves that come from the product's material, never type tricks (guides/anti-slop/SKILL.md) and never a move from guides/design-principles/SKILL.md section 8.

## Do / don't (project-specific)
```
