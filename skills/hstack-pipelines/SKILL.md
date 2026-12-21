---
name: hstack-pipelines
description: "Reproducible data pipelines. Use /hstack-pipelines for ETL, data pipeline, data warehouse, watermark, stream processing, batch ingestion, data engineering."
metadata:
  version: "1.0.0"
---

# Reproducible data pipelines

Name the grain of each record, source key, schema, partition, event time and ingestion time. Define treatment of duplicates, late arrivals, malformed rows, missing values and corrections. Track lineage and rejected totals.

Stage output under a stable run identifier. Validate counts, distinct keys, null rates and sums before publication. Advance checkpoints after durable output. Define how late data revises previously emitted windows.

Reprocess one partition and compare results. Interrupt after writing but before checkpointing, then resume. Reconcile source counts to accepted, rejected and deliberately merged records. Check historical backfills separately from live ingestion.

## Further reading

- <https://beam.apache.org/documentation/programming-guide/>
