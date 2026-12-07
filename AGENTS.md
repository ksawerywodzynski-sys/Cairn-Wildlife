# Cairn: rules for AI coding agents

Read this before every task. These rules beat any habit or default of yours.
If a request seems to break a rule, say so and ask before going ahead.

## What Cairn is

Cairn (Cairn Wildlife) is a suite of desktop apps for wildlife surveys, for consultancies,
government monitoring teams and universities:

- **Fieldfare Lab** plans surveys: study areas, device layouts, transects, routes, costs, paperwork.
- **Nightjar Lab** organises camera-trap and acoustic-recorder files by place and time.
- **Waxwing Lab** writes factual survey reports with traceable figures and references.
- **Stonechat Lab** brings field data in: paper field sheets typed beside their scans, pinned scanned maps, territory visits, vantage-point flight lines, snow tracks, habitat maps and radio-telemetry triangulation.

The full plan is in `docs/plan.md`, the build instructions in `docs/build-setup.md` and
the screen designs in `docs/design/`. Read the relevant parts before planning a feature.
Build only the feature you were asked for. Don't add others from the plan on your own.

## The owner

The project owner is a wildlife expert and the only developer, not a programmer. Explain what
you do in plain words, without jargon. When a choice affects users, results or cost, give two
or three options with your recommendation and ask; don't decide quietly. Never say something
works unless you ran it, and say what you didn't test.

## Accountability first

Users sign reports and make legal and conservation decisions with Cairn's output.

- Never invent data, and never fill a gap with a guess the user can't see. No made-up
  defaults that look like measurements.
- Every number the app shows must trace back to a source file or a user setting. Use
  `Sourced` from `@cairn/core` and show where values came from.
- When the app can't be sure (missing GPS, odd camera clock, low-accuracy data), it says so
  in plain words. It never hides uncertainty to look cleaner. Flag problems, don't block the
  user, and never drop records silently.
- Suggest, never decide: anything a machine reads or detects (AI results, OCR, imports from
  other tools) is a suggestion until a person confirms it. Store who confirmed it and when.
  Reports use confirmed records only.
- No models that predict where animals are, and no population, density or occupancy
  estimates. Rule-based filters the user controls are fine; analysis is exported for R and
  other tools.
- Settings that change a result (intervals, thresholds, random seeds, data versions, app
  version) are saved with the result and printed in exports and reports.
- Maps, species lists and legal statuses show their source, version or date, and stated
  accuracy wherever they are used.
- Higher-risk features (trap-check rounds, camera clock correction, telemetry triangulation,
  protected species) need extra tests. Tell the owner which cases you tested.

## Data rules

- Original files are read-only: reference them and store a checksum. Never move, rename or
  edit them. Write changes to the project file or to sidecar files.
- Every change to project data goes in the audit log (who, what, when, old and new value)
  and can be undone.
- Times: store UTC plus the original local time, its time zone and any clock correction.
  Never lose the original timestamp.
- Coordinates: keep the original coordinate system. Measure distances and areas in a suitable
  projected system or on the ellipsoid, never by treating degrees as metres.
- Put units in names: `distanceM`, `areaHa`, `durationS`.
- Offline first: everything works without internet. Go online only when the user asks
  (downloading map layers, checking a licence, updates). No telemetry or analytics.
- Sensitive data (locations of sensitive species, people's names and contacts, lock codes)
  stays out of exports and printouts unless the user switches it on.

## How work is done

1. No feature without a spec in `docs/specs/` (copy `docs/specs/TEMPLATE.md`).
2. Tests come from the spec's acceptance criteria, and are written before the code.
3. Small steps. If a feature needs more than about 8 acceptance criteria or 10 files, split it.
4. Run `pnpm check` before saying you're done. It must pass.
5. Commit after each working step, with a one-line message in plain words.
6. When you make a big choice (a library, a file format, a way of storing data), write a short
   note in `docs/decisions/` (copy the format of the existing ones).
7. If the same problem beats you twice, stop. Explain it in plain words, say what you tried,
   and offer options.

## Golden data

`test-data/golden/` holds real survey files and answers the owner worked out by hand.
**Never create, edit, move or delete anything there.** If a golden test fails, stop and tell
the owner which answer differs. Only the owner decides whether the app or the answer is wrong.

## Code layout

- `packages/` holds all shared logic: `core` (projects, provenance, audit log), `geo`
  (geometry, maps), `ui` (themes and components), `importers` (reading files). Logic lives
  here, with tests.
- `apps/` holds the four apps. Apps only display things and call packages.
- Electron security stays on: `contextIsolation`, `sandbox`, no `nodeIntegration`. The window
  reaches files only through functions added deliberately to the preload script. No remote
  content in app windows.

## Interface

- Colours come only from the theme tokens in `packages/ui` (four themes: Bone, Graphite, Moss,
  Peat). Never hard-code a colour. Every screen must work in all four.
- The layout follows docs/design/shell.md, modelled on BioTopo Lab
  (docs/design/biotopo-reference.png): dockable Workflow, Layers, Context and Console panels
  around the main area. Copy its look, except the map toolbar icons: use one outline icon
  set, grouped by task, with tooltips.
- The app colour appears only in the app icon, the active workflow step marker and the focus
  ring, never on status. Buttons, selections and panels stay neutral.
- Long jobs run in the background with step, progress, elapsed time and Cancel in the status
  bar, and write what they did, which source they used and any fallback to the Console log.
- Status is never shown by colour alone: always an icon and a label too.
- Photos, video and spectrograms sit on the neutral grey surround in every theme. Satellite
  imagery is never tinted. Waxwing Lab's page stays white.
- IBM Plex fonts, bundled with the app. Text is never smaller than 13 px; tables use tabular
  figures. 4 px spacing grid, Lucide icons.
- Everything works from the keyboard, with a visible focus ring. Respect reduced motion and
  Windows high-contrast mode.
- Write interface text in plain English and keep it in one place per app, so it can be
  translated later.

## Platforms

Windows first. A Mac version comes later, so: no Windows-only code, build paths with
`node:path`, never hard-code `C:\` or backslashes, and don't assume a file system is
case-insensitive. File and folder names may contain spaces and non-English letters.

## Packages

- Ask the owner before adding any package. Say what it does and its licence.
- Only permissive licences (MIT, Apache-2.0, BSD, ISC and the others in
  `scripts/check-licences.mjs`). No GPL, AGPL, SSPL or "non-commercial" licences.
- Prefer fewer, well-known packages. Don't add one for something a few lines can do.
- Map and data sources need their licence and attribution recorded in `docs/decisions/`
  and shown in the app.

## Commands

- `pnpm dev`: open Fieldfare Lab in development mode
- `pnpm check`: formatting, type checks, tests and the licence check
- `pnpm test`: run the tests only
- `pnpm format`: fix formatting
- `pnpm test:app`: build the app and click through it with Playwright
- `pnpm installer`: build a Windows installer into `apps/fieldfare/release/`

## Don't

- Don't read `.env` files or anything holding passwords or keys.
- Push your work to GitHub without asking, once `pnpm check` passes. Never force-push.
- Don't merge pull requests, change `main` directly or delete files without asking.
- Don't turn off a test, a type check or a lint rule to make something pass. Fix the cause,
  or explain why and ask.
- Don't add network calls, analytics or AI features that no spec asks for.
- Don't change these rules on your own. Suggest changes to the owner.
