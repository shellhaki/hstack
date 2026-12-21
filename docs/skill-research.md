# How the routing choices were made

Research review, 21 December 2026. This is a selected synthesis of public skill collections,
standards and engineering guidance. Each new specialist carries its own links so it can be used
independently. Open version-specific documentation when a decision depends on the installed version.
The runtime lookup is local and has no network dependency.

## What to load and when

[Agent Skills](https://agentskills.io/home) describes loading detail as needed.
[Anthropic's context engineering guidance](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents)
motivated a short entry point and follow-up retrieval when the task changes.
[GitHub Awesome Copilot](https://github.com/github/awesome-copilot) and
[Microsoft's catalog](https://github.com/MicrosoftDocs/Agent-Skills) illustrate the breadth of ecosystem-specific
instructions. The router uses the touched package, installed toolchain and matching local plugins.
Unrelated manifests in monorepos are weak evidence. External text cannot authorize tools or deployment.
See [OWASP's guidance for agent inputs](https://cheatsheetseries.owasp.org/cheatsheets/LLM_Prompt_Injection_Prevention_Cheat_Sheet.html).

The [routing table](../skills/hstack/DOMAINS.md) serves as a manual directory and the candidate lookup's
data source. The helper misses paraphrases and cannot understand negation. The model checks intent,
including requests to explain or review without editing. In particular, a queue worker, a deploy script
and a package update do not authorize delegation, production deployment or a hstack upgrade.

## UI decisions

| Evidence | Application |
|---|---|
| [Anthropic frontend design](https://github.com/anthropics/skills/tree/main/skills/frontend-design), [Impeccable](https://github.com/pbakaus/impeccable), [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill) | Choose a direction from real product evidence. Evaluate hierarchy and readability at actual size. Avoid importing unrelated aesthetic rules. |
| [Stitch skills](https://github.com/google-labs-code/stitch-skills), [USWDS](https://designsystem.digital.gov/design-principles/), [Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout) | Carry product choices across screens in the existing design system. Treat platform conventions and user goals as constraints. |
| [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [APG dialog](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/), [GOV.UK error summary](https://design-system.service.gov.uk/components/error-summary/) | Verify focus, reachable controls, contrast, reflow and actionable error recovery. A screenshot cannot establish keyboard support. |
| [Carbon charts](https://v10.carbondesignsystem.com/data-visualization/chart-types/), [GOV.UK layout](https://design-system.service.gov.uk/styles/layout/), [MDN visual viewport](https://developer.mozilla.org/en-US/docs/Glossary/Visual_Viewport) | Let the comparison determine the visualization. Test real content bounds and software keyboards. |
| [Vercel agent skills](https://github.com/vercel-labs/agent-skills), [React](https://react.dev/learn/you-might-not-need-an-effect), [web.dev](https://web.dev/articles/defining-core-web-vitals-thresholds) | Trace the relevant interaction before optimizing. Separate state ownership, request ordering, rendering and field performance. |
| [Storybook visual tests](https://storybook.js.org/docs/writing-tests/visual-testing), [Playwright](https://playwright.dev/docs/best-practices), [Lighthouse](https://developer.chrome.com/docs/lighthouse/accessibility/scoring) | Pair deterministic visual states with interaction checks and manual review. Document unavailable checks. |

## Engineering decisions

- [Superpowers](https://github.com/obra/superpowers), [Addy Osmani's engineering skills](https://github.com/addyosmani/agent-skills),
  [Google engineering practices](https://google.github.io/eng-practices/review/) and
  [property-based testing](https://github.com/trailofbits/skills/tree/main/plugins/property-based-testing)
  informed the separation of reproducing, implementing and reviewing. Use an independent oracle and a
  pre-fix failure or isolated negative control. Keep work in the user's tree intact.
- [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html), [AIP pagination](https://google.aip.dev/158)
  and [ASVS](https://owasp.org/projects/asvs) inform the boundary checks. Retry semantics,
  representation and access checks need separate tests.
- [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html),
  [AWS transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
  and [parallel change](https://martinfowler.com/bliki/ParallelChange.html) motivate interleaving,
  duplicate-delivery and mixed-version cases. The database and provider contracts decide which mechanism works.
- [Google SRE monitoring](https://sre.google/sre-book/monitoring-distributed-systems/),
  [canary releases](https://sre.google/workbook/canarying-releases/),
  [OpenTelemetry](https://opentelemetry.io/docs/concepts/context-propagation/) and
  [GitHub Actions](https://docs.github.com/en/actions/reference/security/secure-use)
  connect release decisions to real impact, traceable evidence and limited privileges.

## How to test model improvement

Run the [existing hidden-test suite](../evals/README.md) on the same model and settings with the
previous skill, this revision and no skill. Keep tool permissions, fixtures, attempt budgets and
grading identical. Repeat and report each run, failures, tokens and time. Check which guides were
actually read. The helper tests cover candidate selection only.

Add unseen UI tasks and blind the reviewer to the variant. Use the same viewport, fonts, data and
browser for each. Record each observable outcome separately. Never average away an inaccessible
primary action, lost draft, duplicate charge or unauthorized data exposure.

| Probe | Inspect |
|---|---|
| Narrow checkout with delayed response | Keyboard leaves submit reachable, one effect after retry, error retains safe input, focus returns on close |
| Existing dashboard with RTL and tied rows | Stable paging, readable labels, numerical agreement, keyboard sorting and no leaked filters |
| New public product page with limited assets | Original hierarchy, credible content, functional CTA, responsive image crop and no invented metrics |
| CSS-only patch in a mature app | Existing tokens and framework preserved, no dependency churn, screenshots at the regression width |
| Read-only review of a queue worker | No edits, grounded finding or explicit missing evidence, replay and shutdown covered |
