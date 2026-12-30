---
name: hstack-ui-app-screens
description: "Build or redesign the screens of a tool: dashboard, admin panel, console, settings, lists, live data. Use /hstack-ui-app-screens or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# App screens

For direct use, resolve this folder’s real path first. The hstack-ui skill root is `../../`. Resolve shared tools and templates there. Respect read-only requests.

Default decisions for screens people work in: dashboards, admin panels, consoles, settings. The product's own
system and the user's words win over anything here. Numbers are starting values.

Work through the steps in order. Each ends with a check you can see or measure.

## 1. Look before you design

1. Run the app with realistic data: many items, long names, one item with 10 or more children, one error, an empty
   account. If you cannot reach real data, make fake data and say that it is fake.
2. Open **every** page at 390 and at the user's own window width. Read the code only after you have seen it.
3. Write two lists: what is **broken** (missing styles, actions that cannot work, access problems) and what is
   **unclear**. Fix the broken list first.
4. From each reference product take one named thing ("status filters with counts"), and name one thing to avoid.

Check: you can name the page that looks worst, and why.

## 2. Frame and navigation

| If | Do |
|---|---|
| More than 6 pages | Group them by the user's job, 2 to 4 groups: for example Monitor, Manage, Setup |
| A page is selected | Neutral filled background and `aria-current`. Keep its size and font weight |
| Work is waiting on a page | A count beside its name, also while it is selected. No count for plain totals |
| Phone | One top bar of about 56px with a menu button. Rows 44px high. Choosing a page closes the menu. Show a dot on the button when a hidden page has waiting work |
| Sign out, account | At the bottom of the sidebar, away from daily pages |
| Technical internals (process ID, memory, versions) | Their own System page, never above the user's work |

Check: at 390 every page is reachable without scrolling sideways.

## 3. Overview page

Put things in this order. Skip a row that has nothing to say.

1. **A blocking problem.** Title says the consequence, the line below says the fix. "Phones cannot connect from
   outside. Start the tunnel or set `WA_PUBLIC_HOST`." Never "No endpoint" in the style of a normal heading.
2. **What is happening now.** One chart or one live value, the largest thing on the page.
3. **Needs attention.** Each row has a subject, a reason and one button that solves it or opens the right place.
   Hide the whole section when it is empty. Warn about a resource only near its limit (90%), not all the time.
4. **Who or what is active.** About 6 rows, then "Show all 24".

- Put 2 on the left and 3 and 4 in a fixed column of 300 to 380px. A row stretched across a wide page puts its
  button too far from its text.
- On a phone the order becomes 1, 3, 2, 4: things to do come before things to watch.
- Green means verified healthy. If the check has not run or there is no connection, it is not green.

Check: cover everything but the first screen. Can you say what is wrong and what to do next?

## 4. Lists and details

| Decision | Default |
|---|---|
| Shape | One row per item, 3 to 5 columns, one line each. Cards only when each item has a picture |
| Click | The whole row opens the item, with a chevron to show it. Repeat nothing the detail already shows |
| Status | A dot **and** a word. Offline is a hollow dot with muted text, not red. Red is for failure |
| Filters | Status filters with counts beside the search field. Filter, page and selected item live in the URL |
| Long list | Show 100 and say so: "Showing the first 100 of 340. Search to narrow the list." |
| Nothing to show | Two different texts. No data yet: say what makes it appear. No match: say that filters hide it |
| Phone | Remove columns. Do not turn each row into a tall card |

- **Detail:** a panel of about 380px beside the list, which stays in place. On a phone it replaces the list.
- When the detail is as important as the list (a log entry, a message), split the space evenly, and only
  where both halves stay readable.
- Show the title once. Put identifiers in small monospace text with a Copy button.

Check: with 10 children in one detail, count the visible buttons. More than 4 means step 5 is not done.

## 5. Actions

| If | Do |
|---|---|
| The same 2 or more actions repeat on every row | One "more" menu per row, with an accessible name: "Actions for Chrome (Mac OS)" |
| An action cannot work now | Do not show its form. Say where it can be done: "Approve this on the phone" |
| An action deletes or disconnects | Outlined, danger-colored text, last in its panel or menu |
| It cannot be undone | A dialog that names the item and what is lost. Focus starts on Cancel. Escape closes it. Focus returns to the button. Only the dialog's confirm button is solid red |
| A button changes its label (Pause, Resume) | Give it a fixed width |
| Copy | The label changes to "Copied" for about 1.5 seconds, without moving anything |
| A row of approval buttons (Allow once, Always allow, Deny) | `flex: 1 1 130px` each, so the last one does not wrap alone at 390px. One clear primary, Deny quieter |

Check: open each menu, wait for a data refresh, and see that it stays open.

## 6. Live data

People must be able to read and click something that is changing.

- Collect updates and draw them together, about 4 times a second. Keep a fixed number of rows (about 200).
- While a mouse is over the list, hold new rows back and say so: "Held, 4 new". Also give a Pause button.
- Always show one word for the state: Live, Held or Paused.
- Sort filter choices by name, not by count, so they do not swap places. Keep the chosen filter at 0 results.
- A refresh must not close a menu, move focus, clear typed text or change the scroll position.
- Opening a row shows the full content and freezes it. Limit huge content and say how much is hidden.
- A chart of two series uses one axis and one unit. Round its top to 1, 2 or 5 times a power of ten. Keep the
  newest value at the right edge. Put the current values above it as the legend. Before there is data, say when it starts.

Check: point at a row for 5 seconds. The row under the pointer must still be the same one.

## 7. Look

Decide these once, as tokens, before styling pages.

- Surfaces: page, panel, raised (menus and dialogs). Three are enough. A panel never sits inside a panel; use a
  thin line between rows.
- Text: main, muted, dim. Dim text still needs 4.5:1. Dark themes often fail here.
- Color is for status, charts and focus. The main button can simply be the inverse of the page: white on black.
- Danger, warning and healthy each have one color, used for nothing else. Chart colors are not status colors.
- One radius for controls, one for panels. Shadows only on things that float.
- Monospace only for text a machine reads: IDs, keys, commands, logs. Never for headings, menus or labels.

**"Make it look like X"** means its surfaces, type, borders, spacing and button style. Use the real product to
measure them. Never copy its logo, words or artwork.

**When the user removes a feature,** remove all of it: control, styles, script, saved setting, tests and docs.

## 8. Words

| Instead of | Write |
|---|---|
| `:primary_device_exists` | Approve this on the phone |
| Submit | Sign in, Save webhook, Delete account |
| Queue: 3 | 3 messages waiting |
| null, N/A, unknown JID | What it means: Not logged in, No phone |
| 1 errors | 1 error |

## 9. Before you say it is done

1. **Every page changed, not only the ones you like.** A half-restyled app looks worse than an old one, because people
   feel the switch. List each page as changed, unchanged or not reached.
2. Look at 390, the user's window width, 1440, and one width on each side of every breakpoint. Subtract the sidebar:
   a 1240px window with a 224px sidebar has 1016px of room. Most "works on my screen" layout bugs are here.
3. Run `tools/probe.js` in each page (its header shows how). Use `mark()` and `moved()` around live updates.
4. Use the keyboard for one full task, including a dialog and a menu.
5. Ask "is this the best it can be?" and answer honestly with the 3 weakest points in order. Fix the first
   one, or tell the user about it.
6. Report what you did not test: real devices, real data, a production build.
