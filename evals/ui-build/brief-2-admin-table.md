# Brief 2: admin table

Build one static HTML page, `index.html`, with inline CSS. No JavaScript frameworks.
Use only the data below. Do not invent rows or totals.

Screen: **Orders** for a small shop's admin. The user checks which orders need action.
Brand color: `#0f62fe`.

Columns: Order, Customer, Total, Status, Placed, Action.

Rows, exactly:

| Order | Customer | Total | Status | Placed |
| --- | --- | --- | --- | --- |
| 1042 | Adaeze Okafor | ₦48,500 | Paid | 1 Jan 2027, 09:14 |
| 1041 | Tunde Bello | ₦12,000 | Payment failed | 1 Jan 2027, 08:57 |
| 1040 | Miriam Chen | ₦96,750 | Shipped | 31 Dec 2026, 17:22 |
| 1039 | Jonas Weber | ₦7,300 | Paid | 31 Dec 2026, 15:40 |
| 1038 | Priya Nair | ₦154,200 | Refunded | 31 Dec 2026, 11:05 |
| 1037 | Samuel Ortiz | ₦23,900 | Paid | 30 Dec 2026, 19:31 |

Rules:

- The screen title is "Orders". The main action is "Export orders".
- Each row has an "Open" action.
- Only "Payment failed" and "Refunded" are exceptions worth marking.
- Include an empty state for when a filter matches nothing: heading "No orders match",
  text "Try a wider date range or clear the status filter.", action "Clear filters".
  Show it below the table as a separate example block.
- Include a search field labelled "Search orders" with hint
  "Search by order number or customer name."

The page must work at 320px wide with no sideways scroll. The table itself may
scroll sideways inside its own container.
