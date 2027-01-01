# Post-quantum report: <system>

<date>. Covers <repositories, versions, environments>. Written by <who or which agent>. Not an outside audit.
<Keep private, or approved for publication by whom.>

## The answer

<Three to five sentences. Is stored data exposed? What is the most serious item? What changed, if anything? What should
happen next?>

| | Count |
|---|---:|
| Uses of cryptography found | |
| Broken by a quantum computer | |
| Of those, collectable today | |
| Replaced and checked | |
| Waiting for a vendor or standard | |

## Inventory

Machine-readable copy: `<cbom.json>`.

| Id | Use | Algorithm | Protects | Secret for | Stored | Where | Verdict |
|---|---|---|---|---|---|---|---|

## Plan

| Priority | Id | Decision | Breaks for old clients | How to check | Way back | Owner | State |
|---|---|---|---|---|---|---|---|

**Waiting for others**

| Id | Who has to move | What to watch |
|---|---|---|

## What changed

<Only for a migration. Algorithm and why, format, key handling, order of deployment, the point of no return.>

## Evidence

| Check | Command or method | Result |
|---|---|---|
| Published test vector, each implementation | | |
| Implementations open each other's output | | |
| Rehearsal on a copy | | |
| Every value opened afterwards | | |
| Old-format records left | | |
| Old clients | | |
| TLS group on each host | | |

## Still exposed

- <Copies made before the change>
- <Rows not finished, and why>
- <Bridges and fallbacks, and when they go>

## Not checked

- <Systems, repositories, vendors or environments nobody looked at>

## Sources

<Standards and library pages, with the date you read them>
