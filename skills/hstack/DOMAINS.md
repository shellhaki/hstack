# Select by task and affected surface

Use `route.py --list` for every manual name, including nested topics. Use `route.py --guide NAME` to read one. Read the matching SKILL.md files before the relevant step. Use meaning, including symptoms and file types.
Skip incidental mentions, exclusions and untouched packages. Each row also names a manual skill.
Resolve names beside this directory (../hstack-NAME/SKILL.md). Exceptions inside this directory:
go, typescript and python under languages/NAME, debug through practice under engineering/NAME,
sources through escalate under think/NAME, ui-app-screens, ui-logo and ui-spec under
../hstack-ui/guides/NAME without the ui- prefix. Resolve symlinks first.

| Skill | Example signals |
|---|---|
| hstack-ui | UI, UX, frontend, front-end, website, web page, webpage, pricing page, app layout, homepage, home page, web app, page design, app screen, button, navigation bar, navbar, sidebar, component styling, CSS, .css, .scss, HTML, .html, restyle, logo, favicon |
| hstack-motion | video, motion graphics, storyboard, voiceover |
| hstack-motion-explain | explainer, explainer video, explanatory video, how it works video |
| hstack-blender | Blender, .blend, bpy, geometry nodes, EEVEE, Rigify, shape keys, retopology, UV unwrap, texture baking, gaussian splat, gaussian splats, 3D model, 3D asset, 3D render, GLB, .glb, .gltf, .fbx, .usdz |
| hstack-research | web research, market research, compare providers |
| hstack-learn | create a library skill, learn this library |
| hstack-visual | landing page, homepage, redesign, polish, typography, hero, branding, make it beautiful, looks generic, hierarchy, look better, look nicer, looks ugly, looks bad, looks boring |
| hstack-a11y | accessibility, a11y, keyboard, tab order, tab key, escape key, zoom, screen reader, dialog, dropdown, modal, focus, combobox, WCAG |
| hstack-responsive | responsive, off screen, horizontal scroll, cut off, overflows, overflow, must fit, breakpoint, CSS, layout, mobile web, behind the keyboard, software keyboard, clipping, grid, viewport |
| hstack-forms | form, labelled name input, validation message, checkout, forms, signup, login form, onboarding, sign up, input field, wizard, sign-in page, sign in page, signin page, login page, login screen, sign-in form, password prompt, password popup |
| hstack-dashboard | dashboard, data table, chart, analytics, filters, sortable, admin panel, admin console |
| hstack-ui-test | visual regression, screenshot, playwright, storybook, browser test, e2e, interaction test |
| hstack-react | React, Next.js, JSX, TSX, .tsx, .jsx, hydration, useEffect, rerender, suspense |
| hstack-webperf | web vitals, LCP, INP, CLS, bundle size, slow page, layout shift, slow interaction |
| hstack-architecture | architecture, system design, subsystem, service boundary, rewrite, ADR |
| hstack-quality | clean code, maintainability, complexity, abstraction, code quality, readability, technical debt |
| hstack-review | review, code review, PR review, review this diff, audit changes, pull request |
| hstack-api | API, endpoint, HTTP, REST, GraphQL, double charge, charge twice, pagination, webhook, RPC, OpenAPI |
| hstack-async | queue, worker, background job, retry, retries, double charge, charge twice, idempotency, duplicate delivery, race condition, concurrency, timeout, deadlock |
| hstack-sql | SQL, database index, query plan, postgres, N+1, database performance, SQLite, transaction |
| hstack-cache | cache, CDN, invalidation, stale data, ETag, Redis |
| hstack-performance | benchmark, latency, slow, memory leak, throughput, CPU, profiling, optimize, algorithm |
| hstack-observability | observability, tracing, metrics, production alert, incident, outage, SLO, logging, telemetry |
| hstack-delivery | CI, CD, GitHub Actions, .github/workflows, build pipeline, release, dependency upgrade, supply chain, package publishing |
| hstack-infra | Docker, Dockerfile, Kubernetes, Terraform, container image, infrastructure, deploy, readiness, IaC |
| hstack-i18n | i18n, localization, translation, RTL, locale, timezone, Unicode, plural |
| hstack-desktop | desktop app, desktop application, desktop UI, Mac app, macOS app, Windows app, Linux app, Electron, Tauri, GPUI, title bar, menu bar, split pane, split view, command palette, context menu, keyboard shortcuts |
| hstack-mobile | iOS, Android, SwiftUI, Flutter, React Native, native app, mobile app, Jetpack Compose |
| hstack-seo | SEO, sitemap, canonical URL, crawl, indexing, structured data, metadata tags |
| hstack-cli | CLI, shell script, .sh, Bash, command line, terminal command, Makefile, zsh |
| hstack-rust | Rust, Cargo.toml, Cargo.lock, .rs, tokio, clippy |
| hstack-systems | C++, C language, .cpp, .hpp, .c, CMake, embedded systems, firmware, native memory |
| hstack-jvm | Java, .java, Kotlin, JVM, Gradle, Maven, Spring Boot, .kt |
| hstack-dotnet | C#, .NET, dotnet, .cs, ASP.NET, Entity Framework |
| hstack-swift | Swift, SwiftUI, Xcode, .swift, actor isolation |
| hstack-javascript | JavaScript, Node.js, .js, .mjs, .jsx, .cjs, promise, event loop |
| hstack-docs | README, documentation, tutorial, runbook, how-to, developer guide, changelog |
| hstack-agents | LLM, agent skill, prompt engineering, RAG, evals, AI agent, tool calling, retrieval |
| hstack-properties | property testing, property-based, fuzzing, invariant, parser, serializer, randomized test |
| hstack-interaction | microinteraction, micro-interaction, drag, gesture, toast, repeated clicks, pending, loading state, skeleton, transition, animation, interaction design, undo, confirmation dialog, delete confirmation, account confirmation |
| hstack-design-system | design system, design tokens, component library, theme, dark mode, color palette, variants, theme switcher, color switcher, colour switcher |
| hstack-stack | unfamiliar framework, Ruby, Rails, PHP, Laravel, Elixir, Erlang, Scala, Dart, Lua, Zig, Haskell, R language, Clojure, Vue, Svelte, Angular, .vue, .svelte |
| hstack-reasoning | complex problem, decompose, ambiguous behavior, multiple constraints, derive, edge cases |
| hstack-judgment | tradeoff, tradeoffs, trade-offs, decide between, choose between, best approach, build vs buy |
| hstack-adversarial | counterexample, falsify, stress test, challenge this, failure modes, adversarial, boundary conditions |
| hstack-context | context window, compaction, long task, context limit, handoff, resume work |
| hstack-recovery | stuck, failed again, still failing, repeated failure, retry loop, keeps failing |
| hstack-autonomy | work autonomously, take ownership, end to end, keep going, independently, finish this |
| hstack-confidence | confidence, verify claim, evidence gap, uncertain, fact check, unverified |
| hstack-memory | project memory, remember this, recurring mistake, lessons learned, project knowledge |
| hstack-completeness | finish this, incomplete, missing integration, acceptance criteria, ready to ship, end to end, unfinished |
| hstack-art-direction | art direction, creative direction, visual identity, brand feel, looks generic, distinctive, originality |
| hstack-typography | typography, type scale, font pairing, kerning, line height, typesetting, font loading |
| hstack-composition | composition, visual balance, whitespace, spacing rhythm, alignment, crowded, cluttered |
| hstack-palette | OKLCH, contrast ratio, gamut, color theory, colour palette, semantic colors, color palette |
| hstack-critique | design critique, design review, UI audit, looks amateur, why does this look, visual review, UI critique, best it can be, page looks wrong, screen looks wrong, looks off |
| hstack-ui-app-screens | admin panel, admin console, admin page, settings page, settings screen, overview page, log viewer, live log, live logs, live traffic, internal tool, back office, control panel |
| hstack-ui-logo | logo concept, logo concepts, logo design, design a logo, new logo, wordmark, monogram, brand mark, favicon, app icon |
| hstack-ui-spec | spacing scale, type scale, inconsistent spacing, inconsistent sizes, make it consistent, 8px grid |
| hstack-ui-deslop | deslop, AI slop, remove slop, declutter UI, too much text, generic AI UI, clean up this screen, less UI |
| hstack-fidelity | match screenshot, match this screenshot, reference image, pixel perfect, pixel-perfect, visual fidelity, screenshot comparison, Figma |
| hstack-product | user journey, product design, information architecture, cognitive load, usability, navigation flow, task flow |
| hstack-assets | asset direction, photography, illustration, image crop, iconography, hero image, imagery |
| hstack-motion-ui | spring animation, easing, gesture velocity, drag release, motion design, animation timing, spring physics |
| hstack-platform-ui | platform conventions, Material Design, Apple HIG, macOS, adaptive navigation, tablet layout |
| hstack-distributed | distributed system, distributed systems, replication, quorum, partition tolerance, leader election, eventual consistency |
| hstack-events | event driven, event-driven, event bus, event schema, event sourcing, message broker, Kafka |
| hstack-domain | domain driven, domain-driven, bounded context, aggregate root, business rules, domain model |
| hstack-algorithms | algorithm, data structure, complexity analysis, dynamic programming, graph traversal, binary search, sorting algorithm |
| hstack-network | networking, TCP, DNS, socket, WebSocket, HTTP/2, proxy, protocol, streaming response |
| hstack-runtime | operating system, process lifecycle, file descriptor, resource leak, memory pressure, graceful shutdown, OOM |
| hstack-parsing | parser, compiler, lexer, tokenizer, grammar, AST, interpreter, parse, normalizer, slug |
| hstack-git | Git conflict, merge conflict, git rebase, cherry-pick, git bisect, branching strategy, resolve conflicts |
| hstack-dependencies | dependency upgrade, dependency conflict, lockfile, peer dependency, package manager, dependency management |
| hstack-cloud-cost | cloud cost, cloud architecture, cost optimization, egress, cloud spend, capacity planning, FinOps |
| hstack-pipelines | ETL, data pipeline, data warehouse, watermark, stream processing, batch ingestion, data engineering |
| hstack-ml | machine learning, training data, feature engineering, inference, model drift, classifier, model training |
| hstack-pqc | post-quantum, post quantum, PQC, quantum-safe, quantum safe, quantum computer, quantum computers, ML-KEM, ML-DSA, Kyber, Dilithium, X-Wing, harvest now, CBOM, crypto inventory, cryptography inventory, cryptography bill of materials |
| hstack-privacy | privacy, personal data, PII, data retention, data deletion, sensitive data, redaction, consent |
| hstack-compat | backward compatibility, backwards compatibility, breaking change, old client, API versioning, deprecation, rolling upgrade |
| hstack-legacy | legacy, modernization, incremental rewrite, strangler fig, replace subsystem |
| hstack-frameworks | Next.js, Vue, Nuxt, Django, SvelteKit, Angular, framework lifecycle, SSR |
| hstack-go | Go, Golang, .go, go.mod |
| hstack-typescript | TypeScript, .ts, .tsx, .mts, .cts, tsconfig |
| hstack-python | Python, .py, .pyi, pyproject.toml, requirements.txt, uv.lock |
| hstack-debug | debug, regression, crash, flaky, failing, broken, investigate, bug |
| hstack-security | security, authorization, access control, token rotation, OAuth, auth, login, session, secrets, permissions, endpoint, webhook, double charge, charge twice, password, env var, authentication, handler, form |
| hstack-data | migration, schema, backfill, duplicate delivery, bulk write, payment, payments, double charge, charge twice, money, race condition, transaction, concurrent writes |
| hstack-testing | unit test, integration test, test suite, regression test, coverage, tests |
| hstack-refactor | refactor, rename, restructure |
| hstack-practice | specification, copywriting, error message |
| hstack-sources | provider contract, library API, external API |
| hstack-plan | implementation plan |
| hstack-explore | explore codebase |
| hstack-verify | verify changes |
| hstack-understand | requirements analysis |
| hstack-focus | resume work |
| hstack-escalate | conflicting requirements |

## Combinations that are easy to miss

- A button disappearing at zoom needs ui + responsive + a11y even if the request says only “fix clipping”.
- A checkout timeout needs forms on the client, api + security at the handler, data + async for effects. Check the order count after retry.
- Review a React PR without editing it. Use review + react and add ui only for visible behavior.
- A Go queue worker is not a request to delegate. Use go + async. Follow the Go topic table.
- A schema change revealed during implementation triggers data immediately. Check mixed versions before shipping.
- For unlisted runtimes use stack and the closest project plugin. Explicit update or team modes remain user choices.
