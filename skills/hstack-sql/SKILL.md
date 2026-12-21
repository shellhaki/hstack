---
name: hstack-sql
description: "Query plans and transaction safety. Use for /hstack-sql or SQL, index, query plan, postgres, N+1, database performance, SQLite, transaction."
metadata:
  version: "1.0.0"
---

# Query plans and transaction safety

Derive expected cardinality before changing a query. Check join multiplicity, missing rows, null comparisons, duplicate ties, tenant predicates and time boundaries on a tiny fixture. Compare returned rows as well as time.

Inspect a plan on representative data with the project's engine. Compare estimated and actual rows, loops, sorts, spills and total queries per request. ANALYZE can execute the statement. Use isolated fixtures for execution and writes. Check index column order against equality, range and sort requirements and account for write cost.

For competing writers spell out the isolation anomaly. Use a constraint, conditional update or appropriate lock. Acquire locks consistently, retry the whole eligible transaction after serialization failure and keep external effects outside replay. Test two connections at the critical boundary.

## References

- <https://www.postgresql.org/docs/current/transaction-iso.html>
- <https://www.postgresql.org/docs/current/using-explain.html>
