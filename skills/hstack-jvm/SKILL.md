---
name: hstack-jvm
description: "JVM boundaries and structured concurrency. Use for /hstack-jvm or Java, Kotlin, JVM, Gradle, Maven, Spring Boot, .kt."
metadata:
  version: "1.0.0"
---

# JVM boundaries and structured concurrency

Check wrapper version, target JDK, nullability across Java and Kotlin and framework lifecycle. Use try-with-resources or use for owned resources. Keep mutable request state out of shared singleton services. Check whether a transaction actually crosses the framework proxy.

Bound blocking work and connection pools together. Tie tasks to an explicit scope, propagate interruption or coroutine cancellation and release resources on failure. Avoid treating cancellation as a recoverable business error.

Run the project wrapper's focused tests and integration configuration. Force cancellation during I/O, verify cleanup and exercise rollback and lazy loading across the real persistence boundary.

## References

- <https://kotlinlang.org/docs/coroutines-tutorial-cancel-coroutines.html>
- <https://docs.oracle.com/javase/tutorial/essential/exceptions/tryResourceClose.html>
