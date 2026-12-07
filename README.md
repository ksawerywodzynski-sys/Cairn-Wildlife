# Cairn

Cairn (Cairn Wildlife) is a suite of desktop apps for wildlife surveys:

- **Fieldfare Lab** plans surveys: study areas, device layouts, transects, routes and costs.
- **Nightjar Lab** organises camera-trap and acoustic-recorder files by place and time.
- **Waxwing Lab** writes factual survey reports with traceable figures and references.
- **Stonechat Lab** brings field data in: field sheets, scanned maps, territories and telemetry.

Only Fieldfare Lab exists so far, as an empty window. The plan is in `docs/plan.md`, the
build guide in `docs/build-setup.md` and the screen designs in `docs/design/`.

## What you need

Node.js 22 or newer, pnpm and Git. On Windows, Part 1 of `docs/build-setup.md` installs
them. Then, once, in the project folder:

```bash
pnpm install
```

## Everyday commands

Type these in a terminal in the project folder.

| Command | What it does |
| --- | --- |
| `pnpm dev` | Opens Fieldfare Lab. It reloads by itself when the code changes. Close the window to stop. |
| `pnpm check` | Runs every automatic check: formatting, type checks, tests and the licence check. Must pass before any change is saved to GitHub. |
| `pnpm test` | Runs the tests of the calculations only (fast). |
| `pnpm test:app` | Builds the app and lets Playwright click through the real window. |
| `pnpm format` | Fixes code formatting. |
| `pnpm lint` | Checks formatting and common mistakes without changing anything. |
| `pnpm typecheck` | Checks that the code's types fit together. |
| `pnpm licence-check` | Checks that every installed package's licence lets Cairn be sold. Accepted exceptions, each with its reason, are listed in `scripts/check-licences.mjs`. |
| `pnpm build` | Builds the app into `apps/fieldfare/out/`, with `THIRD-PARTY-LICENSES.txt` listing every package bundled inside it and its licence. |
| `pnpm installer` | Builds a Windows installer into `apps/fieldfare/release/`. Run it on Windows. |

The first `pnpm install` also downloads the Electron program (about 100 MB).

## How the folder is laid out

| Folder | What's in it |
| --- | --- |
| `apps/fieldfare/` | Fieldfare Lab. Apps only show things and call the packages. |
| `packages/core/` | Projects, where values came from (`Sourced`), the audit log. |
| `packages/geo/` | Geometry and maps. |
| `packages/ui/` | The four themes (Bone, Graphite, Moss, Peat) and shared interface parts. |
| `packages/importers/` | Readers for files from the field and from other tools. |
| `docs/` | The plan, build guide, designs, feature specs and decisions. |
| `test-data/golden/` | Real survey data with answers worked out by hand. Only the owner changes it. |
| `scripts/` | Small helper programs, such as the licence check. |
| `.claude/` | Claude Code's safety settings, helper agents, commands (`/new-feature`, `/ship`, `/upgrade-electron`) and hooks. |
| `.github/` | The automatic checks GitHub runs on every pull request and on `main`, and the weekly Dependabot updates. |

## Rules for AI coding tools

See `AGENTS.md`.
