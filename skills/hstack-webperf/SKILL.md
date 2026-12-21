---
name: hstack-webperf
description: "Web performance diagnosis. Use for /hstack-webperf or web vitals, LCP, INP, CLS, bundle size, slow page, layout shift, slow interaction."
metadata:
  version: "1.0.0"
---

# Web performance diagnosis

Reproduce a specific route, device, connection and action in a production build. Separate cold load from repeat navigation. Compare field distributions with repeatable lab traces. Good Core Web Vitals targets at p75 are LCP ≤2.5 s, INP ≤200 ms and CLS ≤0.1, segmented by device. One lab run cannot establish field performance.

- LCP — identify the actual element. Split response time, resource discovery delay, transfer and render delay. Make above-fold imagery discoverable early, size it for its slot and avoid lazy-loading the LCP image.
- INP — inspect input delay, handler work and presentation delay. Remove duplicate work, split long noncritical tasks, batch layout reads before writes and show immediate useful feedback.
- CLS — locate the shifting node and what moved it. Reserve geometry for images and async content and match fallback font metrics.
- Repeat under the same conditions. Report before/after samples, transferred bytes and tradeoffs such as earlier requests contending with critical CSS. Check another route for regressions.

## References

- <https://web.dev/articles/defining-core-web-vitals-thresholds>
- <https://web.dev/articles/optimize-lcp>
- <https://web.dev/articles/optimize-inp>
