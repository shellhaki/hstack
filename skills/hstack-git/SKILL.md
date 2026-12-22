---
name: hstack-git
description: "Preserve intent in version control. Use /hstack-git for Git conflict, merge conflict, git rebase, cherry-pick, git bisect, branching strategy, resolve conflicts."
metadata:
  version: "1.0.0"
---

# Preserve intent in version control

Inspect status, current operation, branch, staged changes and untracked files. Distinguish unrelated user work. Read the base and both variants and describe each side's intended behavior. During rebase verify which commit each side represents.

Resolve meaning before syntax. Preserve both valid behaviors where compatible. Regenerate derived files with the pinned toolchain after source resolution. Do not discard a side wholesale or rewrite shared history without authorization.

Check for conflict markers, inspect the resulting diff and run tests covering each side together. Stage only requested paths. Do not start, continue or publish an operation beyond the requested scope.

Enumerating working-tree changes for a hash, fingerprint or changed-files list: plain `git status`
collapses an untracked directory into one entry, hiding the files inside it. Use
`git status --porcelain --untracked-files=all` (or equivalent) so every untracked file is listed,
exclude ignored files, and test with an untracked file inside a brand-new directory — that is the
case that silently disappears.

## Further reading

- <https://git-scm.com/book/en/v2/Git-Tools-Advanced-Merging>
