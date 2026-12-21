---
name: hstack-cache
description: "Caching and freshness. Use for /hstack-cache or cache, CDN, invalidation, stale data, ETag, Redis."
metadata:
  version: "1.0.0"
---

# Caching and freshness

Name the source of truth, acceptable staleness, reader population and behavior on a miss or outage. Derive keys from all representation inputs including tenant, permissions, locale, query and version. Keep personalized data out of shared responses. Distinguish no-store from revalidation.

Trace read → concurrent write → late fill. Prevent an older fill from resurrecting stale data with a generation check or immutable keys. Invalidate only after commit. Bound entries, TTL and parallel recomputations. Serve stale on error only if the domain permits it.

Exercise cold, warm, expiry burst, revoked access, two tenants and backend failure. Measure origin load, freshness and latency alongside hit rate.

## References

- <https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching>
- <https://www.rfc-editor.org/rfc/rfc9111.html>
