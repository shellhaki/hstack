# Hstack 1.7 evaluation and research

## Decisions

- [Lost in the Middle](https://arxiv.org/abs/2307.03172) reports sensitivity to evidence position in long contexts. [Context engineering](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) describes retrieving only relevant material. The new compact lookup surfaces risk first and prints deferred guides separately. Measure its impact per harness.
- [Research on self-correction](https://arxiv.org/abs/2310.01798) questions whether repeated reflection alone improves reasoning. Hstack asks for independent predictions, executable probes and a changed hypothesis after a failure. No hidden reasoning logs are requested.
- [Long-running agent workflows](https://www.anthropic.com/research/effective-harnesses-for-long-running-agents) informed the separation of current progress from reusable project decisions. Revalidate old notes and never interpret memory as authorization.
- [Agent evaluation design](https://www.anthropic.com/research/demystifying-evals-for-ai-agents) and [grader guidance](https://developers.openai.com/api/docs/guides/graders) motivated grading the artifact, tracking repeated misses, preserving individual losses and testing against deliberately incomplete solutions.
- [Material type roles](https://m3.material.io/styles/typography/applying-type), [USWDS typography](https://designsystem.digital.gov/components/typography/), [CSS Color 4](https://www.w3.org/TR/css-color-4/), [Apple springs](https://developer.apple.com/videos/play/wwdc2023/10158/) and [Playwright visual comparisons](https://playwright.dev/docs/test-snapshots) inform the UI guides. Browser checks verify specific behaviors. Human review still covers direction, hierarchy, imagery and visual quality.
- Engineering guides link to their primary sources, including [Beam](https://beam.apache.org/documentation/programming-guide/), [Google ML rules](https://developers.google.com/machine-learning/guides/rules-of-ml/), [OpenTelemetry](https://opentelemetry.io/docs/security/handling-sensitive-data/) and [Linux pressure metrics](https://docs.kernel.org/accounting/psi.html).

## Archived comparison

Two rounds each, 14 paired tasks per round. These are [earlier runs](../evals/results/2026-12-09-claims.md) reanalyzed to select checks. They do not measure version 1.7.

| Historical model | Plain | Guided | Better / tied / worse task pairs |
|---|---:|---:|---:|
| Haiku 5.5 | 166/194 | 178/194 | 10 / 17 / 1 |
| Spark 1.3 Contributor | 169/194 | 176/194 | 5 / 21 / 2 |

Both had losses on pagination. Repeated misses also included transformations, validation and cleanup. The guide now asks for an exact-boundary probe and an observable postcondition. Model-specific settings in [PROFILES.md](../skills/hstack/PROFILES.md) are hypotheses. Use unseen tasks to assess generalization. Existing grades predate agent exit records.

## Browser trial

The initial reference passed 27 checks. An independent agent working only from the UI brief and staged guides guarded against late results after dismissal. That exposed a missing test. Adding that scenario at each width gave these results in local headless Chromium.

| Submission | Passed out of 30 |
|---|---:|
| Starter | 4 |
| Original reference | 27 |
| Revised reference | 30 |
| Independent implementation | 30 |

The independent implementation was a single forward test on the earlier brief. It was not a named small-model comparison. Failed early interactions prevent later checks from earning credit. The test covers three viewport widths, keyboard behavior, save deduplication and recovery. It does not simulate mobile keyboards or assistive technology.

## Next iteration

Pair trials by model, tool permissions, suite revision, budget and fixture. Save the revision, date and environment with each run. Reject failed agents, inspect task losses and track cost and time alongside the existing summaries. Grade novel tasks blind where practical. Change one rule per observed failure pattern. Retain changes only after a fresh comparison supports them. Do not silently retrain the test suite on new expectations.

## December 2026: dashboard trial for the UI guides

`guides/app-screens` was written from one real project: a self-hosted admin dashboard rebuilt over several
rounds with its user. Each default answers a defect seen on the rendered screen or a correction from the user.

| Seen | Rule it became |
|---|---|
| Server internals stood above pending approvals | Overview order: problem, now, needs attention, active |
| At 1240px the page fell back to the phone layout | Subtract the sidebar, and test the user's own width |
| Ten devices showed twenty buttons | One menu per row when actions repeat |
| Rows moved under the pointer during live updates | Hold while pointed at, and say how many are waiting |
| Half the app kept its old style after the first pass | List every page as changed, unchanged or not reached |
| An approval form was shown when it could never work | Say where the action can be done |
| Replacing Basic auth would have broken a file upload | Trace every request that relied on the browser popup |
| A compressed copy of the old logo would win in production | Remove hashed and compressed twins |

The experimental `hstack-ui-pro` was merged at the same time: its numbers are `guides/spec`, its direction
questions are in `guides/design-principles`, and its tools are in `tools/`. On that dashboard its probe
reported eight false "competing buttons" on dark pages and missed white main buttons. It now compares a button with
the surface behind it, and `tests/probe.check.cjs` covers both cases.

This is experience from one project, not a measured gain. No small model has been run against these guides yet.
