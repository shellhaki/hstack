---
name: hstack-ui-test
description: "Browser and visual verification. Use for /hstack-ui-test or visual regression, screenshot, playwright, storybook, browser test, e2e, interaction test."
metadata:
  version: "1.1.0"
---

# Browser and visual verification

Build a small matrix from risk. Example — narrow + long account name, desktop + permission denied, keyboard + dialog retry. Use deterministic fixtures, isolate accounts and freeze time only where necessary. Never capture secrets or real personal information in shared artifacts.

1. Navigate via the real entry point. Locate by role and accessible name, wait for observable state and assert the result after reload when persistence matters. Avoid sleeps and CSS implementation selectors.
2. Exercise the unhappy path. Delay the first search response until after the second arrives and verify the second result stays visible. Check console and failed network requests.
3. Compare like-for-like images with pinned viewport, device scale, fonts loaded and motion settled. Inspect the full page and the changed element at 1:1. Mask only truly volatile regions. Review every baseline change before accepting it.
4. Report route, state, viewport, expected versus observed, and evidence path. If no renderer is available run available component and semantic checks and explicitly leave visual quality unverified.

Common false results:

- Errors from pages left open across a code reload. Load the page fresh before you call it a bug.
- A test that signs in with a Basic auth header no longer proves anything after the app gets a sign-in form.
- One item per list. Seed 10 or more children, a long name, a waiting item and an error, or menus and overflow never get tested.
- A screenshot taken before fonts or data arrived. Wait for a visible result, not for a fixed time.

## References

- <https://playwright.dev/docs/best-practices>
- <https://playwright.dev/docs/test-snapshots>
- <https://storybook.js.org/docs/writing-tests/visual-testing>
