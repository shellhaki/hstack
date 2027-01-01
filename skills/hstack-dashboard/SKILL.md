---
name: hstack-dashboard
description: "Data-heavy interfaces. Use for /hstack-dashboard or dashboard, data table, chart, analytics, filters, sortable, admin panel, admin console, overview page, live log."
metadata:
  version: "1.1.0"
---

# Data-heavy interfaces

For page order, navigation, lists with details, row actions, live updates and wording read
../hstack-ui/guides/app-screens/SKILL.md first. This guide covers the correctness of tables and charts.

Start with the decision and the unit of one row. Put the primary comparison or work queue first. Show units, range, timezone and freshness next to the data. Separate zero, unavailable, partial, loading, empty source, no matches and forbidden.

- Tables — use headers with scope, sortable header buttons and aria-sort on the sorted header. Align comparable numbers using tabular figures. Keep identifiers and row actions reachable on narrow screens. Expose secondary columns through detail when needed.
- Filters — define URL and back-button behavior for non-sensitive state. Reset invalid cursors on sort/filter changes. Preserve stable IDs across refreshes. Make bulk selection scope explicit (this page or all matches), recheck authorization server-side and report partial failures.
- Charts — choose lines for trends and bars for magnitude, start magnitude bars at zero, label series without color alone, provide a text takeaway and equivalent data. Avoid smoothing that invents intermediate observations.
- Verify totals against a hand-computed fixture including null, negative and tied values. Change filters during loading, clear all filters, delete the last row on a page and inspect keyboard focus.

## References

- <https://carbondesignsystem.com/components/data-table/usage/>
- <https://www.w3.org/WAI/tutorials/tables/>
- <https://google.aip.dev/158>
- <https://v10.carbondesignsystem.com/data-visualization/chart-types/>
