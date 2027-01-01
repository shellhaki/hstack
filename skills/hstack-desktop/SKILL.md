---
name: hstack-desktop
description: "Desktop app interface and feel. Use for /hstack-desktop or desktop app, Mac app, Windows app, Linux app, Electron, Tauri, GPUI, title bar, menu bar, sidebar, split pane, tabs, command palette, context menu, or when an app feels like a stretched web page."
metadata:
  version: "1.0.0"
---

# Desktop app interface and feel

People keep a desktop app open all day, beside other apps, with a keyboard and a precise pointer.
It should feel instant, keep its place and never move something they did not touch.

The numbers here are starting values. Use the project's own tokens first, and keep one set of
values across the app.

## 1. Design for the desk

- Name the main job and the two or three things people compare or switch between. Show those side by side in panes. A phone layout made wider is a failure.
- A common shape is sidebar for places, center for work, optional right panel for detail, dock for tools such as a terminal. Use only the regions the job needs. Limit prose width (about 700 to 830 px) and let tables, code and diffs use the full width.
- Set a real minimum window size and test at it. When space runs out, close side panels before squeezing the center. Bring back what the app closed when space returns. Leave closed what the user closed.
- Dense is fine. Compact rows are about 24 to 32 px high, with text around 13 px. Use alignment, space and text strength before boxes and lines.
- Show rare controls on hover only if keyboard focus shows them too. Never let their arrival move other content.

## 2. Behave like the platform

- Use the native menu bar on macOS, with every main command in it and the live shortcut beside it. Disable commands that cannot run.
- Use the platform modifier key: Command on macOS, Control on Windows and Linux. Never take over a system or text-editing shortcut.
- A custom title bar must still drag the window, follow the system double-click action, support window snapping, leave room for the window buttons and reclaim that room in full screen.
- Restore window size, open tabs, selection, split sizes, drafts and scroll position. Bring a window back on screen if its display is gone.
- Closing a window, quitting and stopping work are three different things. Say what happens to running work, and ask only when something would be lost.

## 3. Keyboard and focus

- Every frequent action works without the pointer. Show its shortcut in the menu, tooltip or command palette, all read from one keymap.
- Each pane keeps its own focus. Make the active pane visible. After closing something, move focus to its nearest neighbour, never to nothing.
- Menus and dialogs take focus on open and give it back to the same place on close. Escape closes the top layer only.
- Background work never steals focus, switches a tab or raises a window. Use a badge or a quiet notification.
- Arrow keys move inside a list, menu or tab strip. Tab moves between regions.

## 4. Panes, tabs and menus

- A split edge needs a grab area wider than the line it draws (about 6 to 10 px), a resize cursor, minimum sizes, and double-click to reset or even out. Resizing follows the pointer with no easing.
- Dragging a tab shows where it will land while neighbours make room. Escape cancels and restores the old order.
- Closing a tab keeps its neighbours steady under the pointer, so several can be closed in a row. Fade or shorten long labels only when they overflow.
- Menus open next to their trigger and flip only when space runs out, with about 8 px kept from the window edge. A submenu survives a diagonal pointer path. An outside press closes a menu without also pressing what is under it.

## 5. Motion

Motion shows where something came from and where it went. If it shows neither, remove it.

| Change | Start with |
|---|---|
| Hover, press, selection, typing, shortcut result | No delay, 0 to 100 ms |
| Menu or popover | 100 to 160 ms in, immediate or faster out |
| Tab opens, closes or moves | 160 to 200 ms, ease-out |
| Dialog | 200 ms fade with a rise of about 6 px |
| Panel or split slides | A spring without bounce, settled in about 200 to 350 ms |
| One rare, important moment | Up to 500 ms, once |

- Interrupted motion turns around from its current position and speed. It never restarts or finishes first. Set the final state at once and let only the drawing catch up, so input is never blocked.
- Start the clock at the first painted frame. Otherwise slow loading eats the opening of the animation.
- Closing is a little faster than opening. Longer distances take slightly longer, within a cap.
- When a pane changes width, rewrapped text jumps by whole lines. Keep each visible row's painted position and ease it into the new layout.
- Animate content and its frame together. Fixed-size text must not stretch.
- With reduced motion, go straight to the final state and show the resting frame of any loop.

## 6. Scrolling and live content

- Trackpad scrolling is direct. Only a mouse wheel's large steps may glide. Never smooth both.
- Follow new content only while the user is at the bottom. If they scroll up or select text, stop, and offer a way back to the latest item.
- Content that loads above the view must not move what is being read.
- Draw only visible rows of long lists, and keep measured heights so a return visit lands in the same place.
- Show running, waiting for you, done and failed as separate states with text or shape as well as color. "Waiting for you" is the loudest.

## 7. Performance is part of the design

- Input appears in the next frame. Never read files, run a process, query a database or parse large text on the UI thread.
- Show the window and saved state first, then load the rest. Do not flash a loader for fast work.
- Drive all decorative loops, such as spinners and shimmers, from one shared clock at 30 fps or less. Stop them when off screen and slow or stop them when the window is hidden.
- Redraw only what changed. In web views, avoid animating layout, stacked blurs and large shadows.
- Measure frame time in a release build with real, large data on a 60 Hz and a 120 Hz display. Averages hide stutter, so look at the slowest frames.

## 8. Personality

Keep the frame quiet and spend character in one or two places: how work starts, how it finishes, an
empty state. Sounds are short, tied to a useful event and easy to turn off. Decoration never delays
a task or repeats on every action.

## Check before calling it done

Run the real app, not only a browser preview:

1. Do the main job with the keyboard alone. Focus is always visible and returns after each menu and dialog.
2. Open and close a panel five times quickly. No jump, no restart, correct final state.
3. Resize slowly from very wide to the minimum. Nothing overlaps, flickers or loses its place.
4. Scroll up while content streams in. The view stays still.
5. Load a very large list or history. Typing, scrolling and switching tabs stay smooth.
6. Leave it idle, then hide it. CPU use drops close to zero.
7. Quit and reopen. Window, tabs, drafts and scroll position return.
8. Check light and dark, increased contrast, larger text or zoom, reduced motion and a screen reader. Custom-drawn controls need a role, name and state.
9. Check full screen, a second display and window snapping.

Report which platforms and displays you really ran. "Not tested on Windows" is a good answer.

## Related

Spring math and gestures → hstack-motion-ui. Phone and tablet shapes → hstack-platform-ui. Tables and
charts → hstack-dashboard. Names, roles and contrast → hstack-a11y.

## Further reading

- <https://developer.apple.com/design/human-interface-guidelines/designing-for-macos>
- <https://learn.microsoft.com/en-us/windows/apps/design/basics/titlebar-design>
- <https://www.w3.org/WAI/ARIA/apg/patterns/>
- Many patterns and starting values come from studying the source of MonoCode, a GPUI app under the MIT licence: <https://github.com/hardbeat920/monocode>
