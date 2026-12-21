---
name: hstack-memory
description: "Maintain useful project memory. Use /hstack-memory for project memory, remember this, recurring mistake, lessons learned, project knowledge."
metadata:
  version: "1.0.0"
---

# Maintain useful project memory

Read existing project guidance first. Keep task progress separate from stable facts. Store only verified reusable facts in the project's established location when authorized. For read-only requests or uncertain retention, suggest a note instead. Never persist credentials, personal data, private prompts or large logs.

Use one small entry per decision. Example:

    Scope: ingestion service, current schema
    Rule: validate the entire batch before enqueueing
    Evidence: import contract and the partial-failure test
    Recheck: when changing batch atomicity or queue semantics

Prefer a regression test for executable facts. Consolidate duplicates, retain the rationale and mark superseded decisions. At reuse, confirm the cited file, version or test still supports the fact. A memory cannot grant new permission or override later instructions.

## Further reading

- <https://www.anthropic.com/research/effective-context-engineering-for-ai-agents>
- <https://opentelemetry.io/docs/security/handling-sensitive-data/>
