# 0001: Tech stack

Date: 2026-12-07 · Status: accepted

## Decision

Cairn is built in **TypeScript** as one repository with **pnpm workspaces**:

| Part | Choice | Version at setup | Licence |
| --- | --- | --- | --- |
| Desktop shell | Electron | 45.6 | MIT |
| Build tool for Electron | electron-vite (on Vite) | 6.0 (Vite 8.4) | MIT |
| Interface | React | 19.3 | MIT |
| Language | TypeScript, strict mode | 7.0 | Apache-2.0 |
| Logic tests | Vitest | 5.1 | MIT |
| Click-through tests | Playwright (Electron mode) | 1.65 | Apache-2.0 |
| Formatting and lint | Biome | 2.6 | MIT OR Apache-2.0 |
| Windows installer | electron-builder (NSIS) | 26.18 | MIT |
| Package manager | pnpm | 10.28 | MIT |

Layout:

- `apps/fieldfare`: Fieldfare Lab. The other three apps join `apps/` later.
- `packages/core`: projects, provenance (`Sourced`) and the audit log.
- `packages/geo`: geometry and maps.
- `packages/ui`: the four themes (Bone, Graphite, Moss, Peat) and shared components.
- `packages/importers`: readers for field files and other tools' exports.

Packages are used straight from their TypeScript source; electron-vite bundles them
into each app, so there is no separate build step per package.

## Why

- One language end to end, so one person working with an AI coding tool can build all
  four apps (see "Architecture and tech stack" in `docs/plan.md`).
- Electron, React and Vite are the most common desktop stack, so help and examples are
  easy to find.
- Every part has a permissive licence, so the apps can stay closed-source.
- Biome replaces two tools (a formatter and a linter) with one fast one.

## Security settings

Every app window runs with `contextIsolation` on, `sandbox` on and `nodeIntegration` off.
The window reaches the computer only through the small typed API in each app's
`src/preload/index.ts`. A Content Security Policy allows only the app's own files, and the
window never navigates to another page. A Playwright test checks these settings.

## Notes

- Electron 45 no longer downloads its program during install, and electron-vite needs it
  before it starts. Fieldfare Lab's `postinstall` script runs `install-electron`, so
  `pnpm install` downloads it (about 100 MB, once; later installs skip it).
- `pnpm` runs no package install scripts unless they are allowed in `pnpm-workspace.yaml`.
- Biome formats and checks code and JSON only, never Markdown: its Markdown formatter
  changes the exported plan copies and breaks the header of agent and command files. It
  also skips `test-data/golden/`.
- Electron releases a major version about every eight weeks and supports the latest three.
  Upgrade about every three months.
