---
name: hstack-ui-strict-app
description: "Strict app screen build. Use /hstack-ui-strict-app or follow the parent guide."
user-invocable: true
disable-model-invocation: true
---

# Strict app screen

For direct use, resolve this folder's real path first. The hstack-ui skill root is `../../`.
Resolve tools and snippets there. Respect read-only requests.
Open no other design guide for this task.

Warning: never edit tokens.json, the tools, or data-gate-allow just to pass the gate.
Fix the screen instead.

1. Look for the project's own design system. Check: if one exists, use it, write its
   values to `.hstack/ui/tokens.json` in the format `tools/derive.mjs` writes if that
   file is missing, then go to step 4.
2. Pick ONE base. Code, logs or a developer tool: `primer`. Dense tables or admin:
   `carbon`. Anything else: `shadcn`. Check: write the base name down. Never mix bases.
3. Run `node ../../tools/derive.mjs --base <base> --accent "<brand color>" --out .hstack/ui`.
   No brand color: take one from the product's subject and write the reason in DESIGN.md.
   Check: tokens.json, tokens.css and DESIGN.md exist, and
   `node ../../tools/contrast.mjs .hstack/ui/tokens.css` exits 0.
4. Write one sentence: who uses this screen, and the one thing they came to do.
   Check: the sentence names a person and one action.
5. Describe two different first screens in words. Pick one and say why.
   Check: the two options differ in structure, not only in color.
6. Pick parts from `../../snippets/`: nav, table, field, button, status,
   empty-state, dialog. Check: no part type repeats twice in a row, and the screen
   has loading, empty, error and success states.
7. App screens may skip the signature element. Instead, put the real data the user
   came for above the fold. Check: the main data or action is visible at 390px.
8. Build with the snippets. Copy them, link tokens.css, replace every `[NEED: ...]`
   with real content. Check: no `[NEED:` remains and no content is invented.
9. Delete each sentence the user can act without. Keep warnings, errors and rules
   needed before typing. Check: every label, hint and badge left does work.
10. Put each control next to what it changes. Selected, hover and loading states must
    not change size or font weight. Use a badge only for an exception.
    Check: tab through the screen; focus is visible and nothing jumps.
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
<!-- Bad: label inside the input, vague button -->
<input placeholder="Email">
<button>Submit</button>

<!-- Good: visible label, error names the fix, named action -->
<label for="email">Email address</label>
<p class="error" id="email-error">Error: enter an email address like name@example.com</p>
<input id="email" type="email" aria-invalid="true" aria-describedby="email-error">
<button class="btn btn-primary">Save email address</button>
```

```css
/* Bad: nested borders and a colored side stripe */
.panel { border: 1px solid #ddd; border-left: 4px solid purple; }
.panel .inner { border: 1px solid #ddd; padding: 18px; }

/* Good: one border, spacing from tokens */
.panel { border: 1px solid var(--border); border-radius: var(--radius-card); padding: 24px; }
```

```html
<!-- Bad: badge on every row, two filled buttons -->
<li>api <span class="badge">Running</span></li>
<li>worker <span class="badge">Running</span></li>
<button class="btn btn-primary">Save</button>
<button class="btn btn-primary">Deploy</button>

<!-- Good: badge only for the exception, one primary -->
<li>api</li>
<li>worker <span class="badge">Paused</span></li>
<button class="btn btn-primary">Save changes</button>
<button class="btn btn-quiet">Cancel</button>
```
