---
name: hstack-events
description: "Evolve asynchronous event contracts. Use /hstack-events for event driven, event-driven, event bus, event schema, event sourcing, message broker, Kafka."
metadata:
  version: "1.0.0"
---

# Evolve asynchronous event contracts

Distinguish a command with an owner from a published fact with many consumers. Define the envelope, event ID, producer, entity key, schema version, causation and occurrence time. State ordering scope and retention. Avoid transmitting unnecessary private state.

Test old and new reader/writer combinations. Make defaults explicit. For replay preserve original identity, separate rebuilds from external effects and maintain checkpoints only after durable processing. For dual writes combine with hstack-async.

Deliver events twice, out of order, after schema evolution and after a consumer restart. Check convergence and the handling of unknown or malformed events.

## Further reading

- <https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-schema-registry.html>
- <https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html>
