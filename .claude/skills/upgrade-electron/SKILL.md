---
name: upgrade-electron
description: Upgrade Electron and the build tools to their newest stable versions and check everything still works. Run about every three months.
disable-model-invocation: true
---

Electron releases a new major version about every eight weeks and supports only the latest
three, so Cairn upgrades regularly.

1. Make sure `git status` is clean, then create a branch `chore/upgrade-electron`.
2. Find the newest stable versions of `electron`, `electron-vite`, `electron-builder`, `vite`
   and `@vitejs/plugin-react` (`pnpm view <name> version`). Show the owner the list with
   current and new versions, and links to each project's release notes.
3. Read the release notes for breaking changes that affect this project, and tell the owner
   in plain words what they mean for Cairn.
4. Update the versions (`pnpm up --latest <names>`), run `pnpm install`, then `pnpm check`
   and `pnpm test:app`. Fix anything that breaks.
5. Commit, and tell the owner to try the app (`pnpm dev`) and then run `/ship`.
