# Page recipes

Possible structures. Adapt them to real tasks, content and project conventions. Skip irrelevant sections.

| Page | Sections, in order | Notes |
|---|---|---|
| Marketing landing | header, a first screen built from the product's own concept and its real product, proof (only if real), features shown with the real product, how it works as one walkthrough of real screens or commands, pricing teaser or call to action, footer | not the stock hero or the section conveyor (anti-slop "No formula landing pages"); no mock demos; vary the section rhythm; native scroll by default |
| Pricing | header, actual plans and billing periods, comparison table, FAQ, CTA | prices only from the brief |
| App shell | sidebar (grouped nav, account last), page title with its main action if it has one, content | on a phone the sidebar becomes a menu behind one button; see `guides/app-screens/SKILL.md` |
| List + detail | filters row, table or list, row opens a sheet or a detail page | choose a table for comparisons |
| Dashboard | blocking problem, what is happening now, needs attention, what is active | no chart without real data; see `guides/app-screens/SKILL.md` |
| Settings | left section nav (top tabs on phone), grouped forms, save per section | destructive actions last, with confirm |
| Auth | title, only the fields and providers the product really has, one main button, then the switch link if sign-up exists | no marketing on auth pages; see hstack-forms, "Sign-in pages" |
| Empty project | one illustration or icon, one line, one primary action | |

## Components: when to use which
- **Dialog:** a focused decision or short form. Consider a page for complex work.
- **Sheet:** details or edits without leaving a list.
- **Table vs list:** a table for comparing attributes; a list for scanning items.
- **Toast:** confirms an action that already happened; never for errors that need action.
- **Tabs:** sibling views of one object; not for navigation between pages.
- **Badge:** a status, at most one per row.
