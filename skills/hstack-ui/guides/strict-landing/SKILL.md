---
name: hstack-ui-strict-landing
description: "Strict landing page build. Use /hstack-ui-strict-landing or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# Strict landing page

For direct use, resolve this folder's real path first. The hstack-ui skill root is `../../`.
Resolve tools and snippets there. Respect read-only requests.
Open no other design guide for this task.

Warning: never edit tokens.json, the tools, or data-gate-allow just to pass the gate.
Fix the page instead.

1. Look for the project's own design system. Check: if one exists, use it, write its
   values to `.hstack/ui/tokens.json` in the format `tools/derive.mjs` writes if that
   file is missing, then go to step 4.
2. Pick ONE base. Code, logs or a developer tool: `primer`. Dense tables or admin:
   `carbon`. Anything else: `shadcn`. Check: write the base name down. Never mix bases.
3. Run `node ../../tools/derive.mjs --base <base> --accent "<brand color>" --out .hstack/ui`.
   No brand color: take one from the product's subject and write the reason in DESIGN.md.
   Check: tokens.json, tokens.css and DESIGN.md exist, and
   `node ../../tools/contrast.mjs .hstack/ui/tokens.css` exits 0.
4. Write one sentence: who uses this, and the one thing they came to do.
   Check: the sentence names a person and one action.
5. Describe two different first screens in words. Pick one and say why.
   Check: the two options differ in structure, not only in color.
6. Pick sections from `../../snippets/`: hero-product or hero-code first, then
   feature-split, walkthrough, comparison, code-output, faq, footer.
   Check: no section type repeats twice in a row, and every section earns its place.
7. Make ONE signature element that shows the product's RESULT, from real content:
   the diff, the restored backup, the sent message, the finished report.
   It must be the largest element on the first screen, full content width,
   under a short headline. Never a card beside the headline.
   Check: deleting it would remove proof, not decoration, and nothing on the
   first screen is larger than it.
8. Build with the snippets. Copy them, link tokens.css, replace every `[NEED: ...]`
   with real content. Check: no `[NEED:` remains and no content is invented.
9. Delete each sentence the user can act without. Keep warnings, errors and rules
   needed before typing. Check: read the page aloud; every sentence left does work.
10. Put each control next to what it changes. Selected, hover and loading states must
    not change size or font weight. Use a badge only for an exception.
    Check: click through the page; nothing jumps.
11. If data looks useless, list it in the report and ask. Do not delete it.
    If you remove UI, remove its CSS, script and tests too.
    Check: no orphan styles or dead code remain.
12. Run `node ../../tools/loop.mjs start --url <page> --tokens .hstack/ui/tokens.json`.
    Do only the one task it prints, then run `node ../../tools/loop.mjs next`.
    Check: repeat until PASS or STOP. Do not batch fixes.
13. On PASS, report the last output and both screenshots. On STOP, show report.md
    and ask for help. Check: the report names the base, the accent and the rounds used.

## Bad to good

```html
<!-- Bad: eyebrow, vague button, invented proof -->
<span class="badge">NEW</span>
<h1>Ship faster</h1>
<a class="btn" href="#">Get started</a>
<p>Trusted by 10,000+ teams</p>

<!-- Good: headline, named action, real proof -->
<h1>Back up Postgres and prove the restore works</h1>
<a class="btn btn-primary" href="#">Connect a database</a>
<figure>[real screenshot of a verified restore]</figure>
```

```css
/* Bad: values from taste */
.card { border-radius: 24px; padding: 28px; font-size: 15px; }

/* Good: values from tokens */
.card { border-radius: var(--radius-card); padding: 24px; font-size: 14px; }
```

```html
<!-- Bad: three text cards explaining features -->
<section class="cards">
  <article><h3>Fast</h3><p>Blazing speed for every workflow.</p></article>
  <article><h3>Secure</h3><p>Enterprise grade security.</p></article>
  <article><h3>Scalable</h3><p>Grows with your company.</p></article>
</section>

<!-- Good: one walkthrough showing the product -->
<ol>
  <li><h3>Connect the database</h3><pre><code>$ sintry connect postgres://...</code></pre></li>
  <li><h3>Run the first backup</h3><pre><code>backup verified in 41s</code></pre></li>
</ol>
```
