---
name: ship
description: Send the current feature branch to GitHub as a pull request and follow the automatic checks.
disable-model-invocation: true
---

The owner has tried the feature on this branch and wants to ship it.

1. Run `git status`. If anything is uncommitted, show it and ask whether to commit it.
2. Run `pnpm check`. If it fails, fix it first.
3. Push the branch (`git push -u origin HEAD`).
4. Open a pull request with `gh pr create`. Title: the feature in plain words. Description:
   link to the spec in `docs/specs/`, what changed, how it was tested (tests and the owner's
   own testing), and anything the owner should know.
5. Watch the checks with `gh pr checks --watch`. Tell the owner the result in one line.
   - If a check fails, read the log (`gh run view --log-failed`), explain the cause in plain
     words, fix it on this branch, push, and watch again.
   - If all checks pass, tell the owner they can merge it on github.com (the green
     "Merge" button), or say "merge it" and you'll run `gh pr merge --squash --delete-branch`.
6. After merging: `git switch main`, `git pull`, and suggest `/clear` before the next feature.
