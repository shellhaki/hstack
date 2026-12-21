---
name: hstack-api
description: "API contracts and compatibility. Use for /hstack-api or API, endpoint, HTTP, REST, GraphQL, pagination, webhook, RPC, OpenAPI."
metadata:
  version: "1.0.0"
---

# API contracts and compatibility

Write one real-shaped request and response including actor, method, status, headers, body and failure shape. Check clients and schema for absent versus null, unknown fields, limits and old enum values. Validate before mutation and authorize each resource and field in the current tenant. Bound payload and fan-out.

- Lists need deterministic ordering with a unique tie-breaker. Bind opaque continuation to query scope and recheck permission each page. Decide what concurrent inserts mean.
- Writes need clear retry semantics. Where replay is supported bind keys to actor and operation, detect payload mismatch and store outcome atomically. Distinguish accepted work from completed work.
- For webhooks follow provider verification guidance on raw bytes before parsing and durably claim delivery before effects.

Test success, malformed, forbidden, cross-tenant, duplicate and old-client cases. Update contract docs and generated clients via the project generator.

## References

- <https://www.rfc-editor.org/rfc/rfc9110.html>
- <https://google.aip.dev/158>
- <https://owasp.org/projects/asvs>
