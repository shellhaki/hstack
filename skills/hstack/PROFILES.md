# Adapt to observed behavior

Use only when an exact model and harness have relevant measurements, or a failure has just occurred.
No model name implies a level of ability. Keep private reasoning private and make actions auditable.

| Evidence | Adjustment for the next slice | Check that it helped |
|---|---|---|
| Long input or forgotten user constraint | Use route.py --compact, keep the goal and latest correction beside the next check, reopen the affected declaration | Compare the diff to the current request |
| Many tests but the same omission | Replace a redundant happy path with an independent negative control or a boundary test | Observe the pre-fix failure and the final result |
| Only starter tests exercised | Name the new regression case before implementation, then run it by name | Verify the runner discovers it and record the assertion |
| Race or lifecycle miss | Draw ownership and termination, then force cancellation and concurrent completion with controlled scheduling | Check all resources released and effects counted |
| Confident report with missing evidence | Use hstack-confidence and separate observed results from blocked checks | Every success maps to a fresh result |
| Strong correctness but rising context cost | Keep mandatory checks, retrieve only relevant symbols, defer other guides | Compare tokens and task-level success on matched trials |

## Historical pilot settings

The December 2026 archived Haiku and Spark runs provide hypotheses for those configurations only.
For Claude Haiku 5.5 with the earlier harness, prioritize independent oracles when a large test suite
already exists. For Muse Spark 1.3 Contributor with that harness, verify test discovery and exercise
lifecycle exits on concurrent work. For either, inspect exact boundaries and failure effects.
Drop these adjustments when new matched runs no longer demonstrate the issue. Do not apply them
based on a family name alone. No pilot setting changes permissions, budgets or the task contract.
