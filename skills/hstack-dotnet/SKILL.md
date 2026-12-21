---
name: hstack-dotnet
description: "Managed lifetimes and .NET services. Use for /hstack-dotnet or C#, .NET, dotnet, .cs, ASP.NET, Entity Framework."
metadata:
  version: "1.0.0"
---

# Managed lifetimes and .NET services

Read target frameworks, nullable settings and DI registrations. Keep scoped services within a request or explicit worker scope. Dispose owned resources with using or await using. Avoid concurrent operations on a shared DbContext.

Keep I/O async through the call chain. Pass cancellation tokens to operations that can safely stop. Define the point after which durable work needs completion or reconciliation. Project only needed query columns and inspect generated SQL for repeated round trips.

Build and test supported targets. Exercise scope disposal, request cancellation, empty results and provider-specific query translation against a representative database.

## References

- <https://learn.microsoft.com/en-us/dotnet/standard/threading/cancellation-in-managed-threads>
- <https://learn.microsoft.com/en-us/ef/core/dbcontext-configuration/>
