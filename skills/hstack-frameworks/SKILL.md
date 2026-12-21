---
name: hstack-frameworks
description: "Check framework-specific lifecycle behavior. Use /hstack-frameworks for Next.js, Vue, Nuxt, Django, SvelteKit, Angular, framework lifecycle, SSR."
metadata:
  version: "1.0.0"
---

# Check framework-specific lifecycle behavior

Read the installed version, router, rendering mode and one adjacent integration test. Follow the matching branch only.

- Next.js App Router — locate the client boundary, keep server-only dependencies behind it and check serialization. Trace data freshness after navigation and mutation using the installed version's caching rules. Test initial render and client navigation.
- Vue or Nuxt — distinguish computed derivation from watcher effects. Cancel obsolete async work through supported cleanup hooks, verify scope disposal and compare SSR with hydration.
- Django — check queryset evaluation, transaction boundaries and signal timing. Use on_commit for actions that must wait for commit, and a durable outbox when losing an action after commit is unacceptable. Test rollback.
- Angular or SvelteKit — trace route loading, invalidation, teardown and browser-only dependencies in a production build. Verify the project-specific lifecycle API before use.

For unknown frameworks follow hstack-stack. Test a cold request, resumed state and a failed dependency through the actual framework.

## Further reading

- <https://nextjs.org/docs/app/getting-started/server-and-client-components>
- <https://vuejs.org/guide/essentials/watchers>
- <https://docs.djangoproject.com/en/stable/topics/db/transactions/>
