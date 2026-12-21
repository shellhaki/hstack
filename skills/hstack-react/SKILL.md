---
name: hstack-react
description: "React state and rendering. Use for /hstack-react or React, Next.js, JSX, TSX, hydration, useEffect, rerender, suspense."
metadata:
  version: "1.0.0"
---

# React state and rendering

Trace one interaction from event to owner to rendered result. Keep one source of truth. Derive filtered data during render, put user-triggered mutations in handlers and reserve effects for synchronization with external systems. Pair setup with cleanup and test remounts.

- Keep list identity stable by domain key. Reset a draft by changing identity only when the product expects it. For overlapping requests cancel or ignore obsolete results, including obsolete errors and loading resets.
- Check the installed framework version and route mode. Keep credentials server-side. For server rendering compare first server and client output under different locales, clocks and storage. Limit client boundaries to interactive islands where supported.
- Draw the data dependency graph. Start independent reads together where safe, stream independently useful sections, scope caches by tenant and permission and invalidate after writes. Measure a trace before memoizing or adding a dependency.
- Exercise rapid navigation, stale responses, error recovery and a production build. Check console warnings and the actual shipped client bundle.

## References

- <https://react.dev/learn/you-might-not-need-an-effect>
- <https://github.com/vercel-labs/agent-skills/tree/main/skills/react-best-practices>
