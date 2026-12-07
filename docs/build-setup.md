# Build setup

A plain-language guide to building Cairn with Claude Code, for someone who hasn't built software before. It covers **Windows only** for now; the Mac version comes later (Part 5). You don't need to read code: Claude Code writes it. Your job is to say clearly what you want, check the results against real field data, and keep the project tidy.

## Quick start

1. **Part 1:** open the accounts and install the tools (about an hour).
2. **Export this document** as Markdown into `C:\Code\cairn\docs\` (Step 3).
3. **Part 2:** start Claude Code in `C:\Code\cairn` and paste the setup prompt. Claude Code reads this document and builds the project, its rules, safety settings, helper agents, shortcut commands and automatic checks, stopping after each step so you can check it.
4. **Part 3:** add your golden data.
5. **Build:** paste the lines from the build order at the end of this tab, one at a time. Each starts with `/new-feature`, which runs the Part 4 loop for you and stops for your approval at the spec and at the plan. `/ship` then sends the finished feature to GitHub.

## How it works

You describe a feature in plain words. Claude Code writes the code and the tests. Three safety nets catch mistakes:

- **Save points (Git).** Every working step is saved, so you can always go back.
- **Automatic checks (tests).** Small programs that check the app gives the right answers. They run every time something changes.
- **You.** Every feature is tried with real survey data before it counts as done.

**Why this lasts:** everything that defines Cairn lives in the project folder as plain text: the plan, the rules for the AI, the feature specs, your decisions and the tests. The rules file, AGENTS.md, is an open format that many AI coding tools read. So you can switch tools or models later without starting over, and the tests protect the results whoever writes the code.

## Words you'll meet

| Word | What it means |
| --- | --- |
| Terminal | A window where you type commands. On Windows, open **Terminal** from the Start menu. |
| Repository (repo) | The project folder plus the full history of every change. |
| Commit | A save point, with a short note on what changed. |
| Branch | A separate copy of the project for one feature, so the main version stays safe while you work. |
| Pull request (PR) | A request to merge a branch into the main version. The automatic checks run here. |
| Test | A small program that checks one thing gives the right answer. |
| Spec | A one-page description of a feature: what it does and how you'll know it works. |
| Golden data | Real survey files plus answers you worked out by hand. Tests compare the app's results with them. |
| Package | Ready-made code written by someone else, for maps, databases and so on. |
| Installer | The .exe file customers download to install the app. |

## Five rules

1. **Write it down in the project folder, not in chat.** Rules, specs and decisions are files.
2. **One small feature at a time.** If it would take more than a day, split it.
3. **No feature without tests,** and the tests come from the spec.
4. **Only you change golden data.** A safety setting stops Claude from touching it.
5. **Nothing joins the main version until the checks are green and you've tried it yourself.**

## Part 1: Set up your computer (about one day)

### Step 1: Open two accounts

| Account | Why | Note |
| --- | --- | --- |
| Claude Pro or Max | Claude Code needs a paid plan; the free plan doesn't include it. | Pro is enough to start. Move to Max if you often hit the usage limit. |
| GitHub | Keeps your code safe online and runs the automatic checks. | Free works. GitHub Pro (a few dollars a month) adds a setting that blocks unchecked changes from reaching the main version (Prompt 4). |

Everything to do with selling (signing certificate, licences, payments) waits until Part 5.

### Step 2: Install the tools

Open **Terminal** from the Start menu. Paste each line, press Enter and wait for it to finish. If it asks you to agree to terms, type Y.

```
winget install --id Git.Git -e
winget install --id OpenJS.NodeJS.LTS -e
winget install --id Microsoft.VisualStudioCode -e
winget install --id GitHub.cli -e
```

Close Terminal and open a new one, so Windows finds the new tools. Then:

```
npm install -g pnpm
irm https://claude.ai/install.ps1 | iex
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
gh auth login
```

`gh auth login` asks a few questions: pick GitHub.com, HTTPS, and log in with a web browser.

Close Terminal once more, open a new one and check that each line prints a version number:

```
git --version
node --version
pnpm --version
claude --version
```

What you just installed: **Git** makes save points, **Node.js** runs the build tools, **pnpm** downloads packages, **VS Code** lets you look at files, **GitHub CLI** lets Claude talk to GitHub, and **Claude Code** is the AI that writes the code. If a line fails, see "When something goes wrong" below.

### Step 3: Make the project folder

Keep code **outside** OneDrive, Dropbox and Google Drive: cloud sync struggles with the thousands of small files a project has. In Terminal:

```
mkdir C:\Code\cairn\docs\design
cd C:\Code\cairn
```

Open each tab of this document and export it as Markdown into `C:\Code\cairn\docs\`: the plan tab as `plan.md`, this Build setup tab as `build-setup.md`, and each Design prompts tab into `docs\design\` `named shell.md, fieldfare.md, nightjar.md, waxwing.md and stonechat.md`. Claude Code can't open this doc, so it reads these copies. Export them again whenever the document changes. If you can export the design canvas boards as images or a PDF, save them in docs\\design\\ too: Claude Code can look at pictures. Save the BioTopo Lab screenshot there as biotopo-reference.png too: the shell design is modelled on it.

### Step 4: Start Claude Code

In the same Terminal, type `claude` and press Enter. The first time, it opens your browser to log in.

Claude may ask before it edits files or runs commands. Read each request; if it matches what you asked for, allow it. Press **Shift+Tab** to switch modes, including plan mode, where Claude only plans and changes nothing.

If you'd rather click buttons than type commands, the Claude desktop app can run Claude Code too. The prompts below work there as well; the keyboard shortcuts in this guide are for the terminal.

## Part 2: Let Claude Code set up the project (about an hour)

Claude Code builds the whole setup from this document, following "Instructions for Claude Code" at the end of this tab. In Terminal:

```
cd C:\Code\cairn
claude
```

Paste this prompt:

> Read docs/build-setup.md, starting with the section "Instructions for Claude Code", then docs/plan.md. I'm new to coding, so explain what you do in plain words. Set up the project exactly as the setup steps there describe, one step at a time. After each step, run the checks, commit, tell me in two or three sentences what you did and how I can check it, and wait for me to say "next". If an instruction is unclear or seems wrong, ask me instead of guessing.

What to check after each step:

| Step | Check |
| --- | --- |
| 1. Project | Type `pnpm dev` in a second Terminal: a window titled Fieldfare Lab opens. |
| 2. Rules | AGENTS.md matches the rules box at the end of this tab. |
| 3. Templates | docs/specs/TEMPLATE.md and test-data/golden/README.md exist. |
| 4. Safety settings | Ask Claude to change the README in test-data/golden/. It must refuse. |
| 5. Agents and commands | Type `/exit`, start `claude` again and ask: *"Which helper agents and commands do you have?"* It lists four agents, and /new-feature, /ship and /upgrade-electron. |
| 6. GitHub | The test pull request on github.com shows green ticks. |

**Done when:** all six checks pass.

If you have GitHub Pro, lock the main version: on github.com open the repository, then **Settings → Rules → Rulesets → New branch ruleset**. Target the default branch, and tick **Require a pull request before merging** and **Require status checks to pass**. Without Pro this setting isn't available for private repositories, so the rule is a habit: never merge while anything is red.

Private repositories get a monthly allowance of free check time. Windows checks use it about twice as fast as Linux ones. You can see what you've used in your GitHub account's billing settings.

## Part 3: Golden data (your part)

This is the one job only you can do, and the most important one. Golden data is the answer key the tests check against.

- For each feature, collect 3–5 real or realistic datasets: a study-area boundary and the camera grid you'd lay out by hand, a camera-trap folder with known dates, a field sheet you've typed up yourself.
- Next to each, write the answers you expect in a simple file called answers.csv: number of stations, distances, dates, totals.
- Include the awkward cases you meet in the field: a camera clock set wrong, missing GPS, a boundary with a hole, a crossed-out entry on a sheet.
- Leave out anything sensitive, such as exact nest sites of rare species or people's names, or replace it with made-up values.
- Put it all in `C:\Code\cairn\test-data\golden\`, one folder per feature, and tell Claude: *"Add tests that load each golden dataset and compare the results with its answers.csv. Don't change my files."*

## Part 4: Build a feature (repeat for every feature)

The `/new-feature` command, set up in Part 2, does steps 1 to 6 for you, and `/ship` does step 8. The steps below explain what happens.

1. **New branch.** *"Start a new branch for \[feature\]."*
2. **Spec.** *"Write a spec for \[feature\] in docs/specs/ using the template. Ask me questions first, then run the spec-reviewer."* Read it carefully and fix anything wrong. This is where your field experience counts most.
3. **Plan.** Press Shift+Tab until plan mode is on, then: *"Plan how to build spec \[number\] in small steps."* Read the plan and ask about anything unclear. Switch plan mode off when you're happy with it.
4. **Tests first.** *"Use the test-writer to write tests from the acceptance criteria and run them. They should fail for now."*
5. **Build.** *"Build it step by step until all tests pass. Commit after each step."*
6. **Review.** *"Run the code-reviewer and the accountability-auditor on this branch and fix what they find."*
7. **Try it yourself.** Say *"Open the app"*, or type `pnpm dev` in a second Terminal. Use real data and try to break it: wrong files, empty fields, a huge folder. Tell Claude what went wrong.
8. **Merge.** *"Push the branch and open a pull request."* When all checks on github.com are green, merge it. Then type `/clear` to start the next feature fresh.

**Size rule:** if a spec has more than about 8 acceptance criteria, or the plan touches more than about 10 files, split it into two features.

**Good habits:**

- Start every feature with `/clear`. Long conversations get summarised and details fall out; the rules in AGENTS.md reload by themselves.
- Be specific: name the file, the data and what you expect. Paste error messages whole.
- If Claude makes the same mistake twice, say: *"Add a rule to AGENTS.md so this doesn't happen again."*
- Don't accept anything you can't check. Ask Claude how you can see it working.
- Commit as soon as something works.

## When something goes wrong

| Problem | What to do |
| --- | --- |
| Claude is heading the wrong way | Press **Esc** to stop it, then say what you want instead. |
| Claude broke something it just changed | Press **Esc** twice to rewind to an earlier point and restore the files. This only undoes file edits on your computer, not anything already sent to GitHub. Or say: *"Undo everything since the last commit."* |
| Claude goes round in circles on one error | Press Esc, type `/clear` and describe the problem fresh, with the full error message. Or ask: *"Explain the problem in plain words and give me three ways to fix it."* |
| A check fails on GitHub | *"The checks on my pull request failed. Read the logs with gh and fix them."* |
| A golden test fails | Don't let Claude change the answers. Check by hand whether the app or your answer is wrong. Only you edit golden data. |
| "… is not recognized as the name of a cmdlet" | Close Terminal and open a new one. Still failing? Restart the computer. |
| "running scripts is disabled on this system" | Run this once and answer Y: `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` |
| An install error mentions node-gyp, Python or Build Tools | Paste the whole error into Claude Code; it will tell you what to install. |
| You don't understand what Claude did | *"Explain what you just changed as if I'm new to programming."* |
| A test installer shows "Windows protected your PC" | Expected until you buy a signing certificate (Part 5). Click **More info**, then **Run anyway**. |

**Keys to remember:** Esc stops Claude · Esc twice rewinds · Shift+Tab switches mode · `/clear` starts a fresh conversation · `/resume` reopens an earlier one.

## Week 1: prepare

The plan is one week of preparation, a four-week build sprint for Fieldfare Lab, Nightjar Lab and Waxwing Lab, a four-week sprint for Stonechat Lab, then testing and tuning with design partners until the paid launch at the end of month 5 (see Roadmap in the plan).

| Day | What you do | Done when |
| --- | --- | --- |
| 1 | Accounts, tools, exporting this document and the setup prompt (Parts 1 and 2). Start the slow paperwork today: company registration, the code-signing certificate, Paddle seller approval and a lawyer for the licence terms. | Fieldfare Lab opens and the checks on GitHub are green |
| 2–4 | Golden data for build stages 1 and 2: study-area boundaries, a hand-made camera grid, a transect, a route, a past job you priced by hand. | answers.csv is written for each |
| 5 | Golden data for stage 3: a copy of a real SD card, a deployment with a wrong camera clock, and file counts per station and tag counted by hand. | answers.csv is written for each |
| Then | The build sprint: work through the build order below. Prepare Waxwing Lab's golden data while Claude builds, then the second sprint's: 20–30 field sheets typed by hand, a scanned map pinned in QGIS, bearings taken to test transmitters at known positions, and a vantage-point watch with flight times worked out by hand. | Every launch feature passes its golden tests |

## Part 5: Later, not now

- **Before outside testers:** *"Set up a Windows installer with automatic updates."* Testers then get new versions without reinstalling.
- **Before selling:** a code-signing certificate, so Windows trusts the installer. Microsoft's own Artifact Signing needs three years of company tax history, so a new company buys a cloud code-signing certificate from Certum or SSL.com instead. Then licence keys (Keygen), payments (Paddle), a privacy note, and the EU Cyber Resilience Act basics: a published way to report security problems, security updates, and a list of every package in each release (Claude can generate it).
- **The Mac version,** once Windows is stable. You'll need a Mac to test on and an Apple Developer account (US$99 a year; a company account needs a D-U-N-S number, which can take a while, so apply early). Then ask Claude to add Mac builds, signing and Mac checks. Because the code stays portable, this is packaging work, not a rewrite. Mac checks on GitHub use the free allowance about ten times faster than Linux.
- **Every three months:** *"Upgrade Electron to the newest stable version and run all checks."* Electron releases a new major version every eight weeks and supports only the latest three.
- **Every week or two:** merge the security updates Dependabot opens, once their checks are green.
- **Whenever the plan changes:** export the tabs again (Step 3).
- **When the bird icons and the Cairn logo are ready:** save the SVG files in `C:\Code\cairn\assets\brand\` and say: *"Use the artwork in assets/brand for the app icons, the installers, the app switcher and the About screen, and make the .ico files."*

## Instructions for Claude Code

This part is written for Claude Code. When you paste the setup prompt (Part 2), it follows the setup steps below and writes the rules, template, helper agents and commands from the boxes word for word. Afterwards it builds features in the build order. Edit anything here before you export. To change a box after setup, export this tab again and tell Claude Code: *"Update \[file\] to match its box in docs/build-setup.md, then commit."*

### Setup steps

You are setting up the code repository for Cairn in the current folder, for an owner who is not a programmer. Do these steps in order. After each one, run the checks (once they exist), commit, explain in plain words what you did and how the owner can check it, and wait for the owner to say "next". Use the current stable version of every tool, prefer the simplest well-supported setup, and record each big choice in docs/decisions/.

1. **Project.** One Git repository using pnpm workspaces: `apps/fieldfare` (for now an empty window titled Fieldfare Lab) and `packages/core`, `geo`, `ui` and `importers`. Electron with electron-vite, TypeScript in strict mode, and React. Vitest for tests, Playwright for tests that click through the app, Biome for formatting and linting, and electron-builder for a Windows installer written to `apps/fieldfare/release/`. Root scripts: `dev`, `build`, `test`, `test:app`, `typecheck`, `lint`, `format`, `licence-check`, `installer`, and `check` (lint, typecheck, test and licence-check in one). Electron security on: contextIsolation, sandbox, no nodeIntegration, and a small typed preload API. A `.gitattributes` that stores text with LF line endings, `.cmd` and `.ps1` files with CRLF, and leaves `test-data/golden/**` untouched. In `packages/ui`: the four themes from the token table in docs/plan.md, a function that turns a theme and an app into CSS variables, and a test that checks every theme against the contrast thresholds in the plan. In `packages/core`: a small `Sourced` type holding a value, where it came from and an optional caveat. A README that explains in plain words how to run everything. Windows only for now, but no Windows-only code. Record the stack in docs/decisions/0001-tech-stack.md.
2. **Rules.** Create AGENTS.md word for word from the box "The rules (AGENTS.md)" below, and CLAUDE.md containing only the line `@AGENTS.md`.
3. **Templates.** Create docs/specs/TEMPLATE.md word for word from its box below. Create test-data/golden/README.md, explaining in plain words how the owner adds a dataset: one folder per feature, one folder per dataset, the input files exactly as they come from the field, and an answers.csv with the columns question, answer, unit and how I worked it out. Add `scripts/check-licences.mjs`, which fails when an installed package's licence isn't permissive (GPL, AGPL, SSPL, non-commercial or unknown) and lists accepted exceptions with a reason, such as a build tool whose code never ships in the apps. Fonts under the SIL Open Font Licence (OFL-1.1), such as IBM Plex, are allowed. Add a second script that writes a third-party licences file, listing every bundled package with its licence text, for the About screen and the installers.
4. **Safety settings.** In `.claude/settings.json`, shared in the repository:
   - Allowed without asking: pnpm scripts; git status, diff, log, show, add, commit, branch, switch and push (except force-pushing and pushing to main); gh pr view, checks and list; gh run list and view. Write each rule for both the Bash and the PowerShell tool, because on Windows either may run commands.
   - Ask first: adding, removing or updating packages, pnpm dlx, force-pushing or pushing to main, git reset, clean and rebase, gh pr create and merge, gh repo, and deleting files.
   - Never: reading or editing .env files, or editing anything in test-data/golden/.
   - Three hooks, written as small Node scripts in `.claude/hooks/` so they work on Windows and later on a Mac. Before any edit or command: block anything that would change test-data/golden/, with a clear message. After each edit: format the file with Biome, code and JSON only and never Markdown (Biome's Markdown formatter breaks the header of agent and command files), and never block. When Claude is about to stop: run `pnpm check` and make it fix failures first, unless the hook input says a stop hook is already active, so it can't loop forever.
   - Exclude `.claude/**/*.md` and `test-data/golden` from Biome.
5. **Helper agents and commands.** Create the four agents in `.claude/agents/` and the three commands in `.claude/skills/<name>/SKILL.md`, word for word from their boxes below. Tell the owner to restart Claude Code so they load.
6. **GitHub.** With gh, create a private repository called cairn and push. Add GitHub Actions that run on every pull request and on main: lint, typecheck, all tests and the licence check on Linux, and the app build, the Playwright tests and the installer build on Windows. Add Dependabot for npm packages and GitHub Actions, weekly. Then open a small test pull request and watch the checks until they are green.

### The rules (AGENTS.md)

```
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
```

### The spec template

**docs/specs/TEMPLATE.md**

```
# Spec NNN: [feature name]

Status: draft · Owner: [name] · App: [Fieldfare / Nightjar / Waxwing / Stonechat / shared]

## Goal

One sentence: what the user can do after this that they couldn't before.

## Who uses it, and when

Who (field ecologist, project manager, reviewer…) and at what point in their work.

## What goes in and what comes out

- **In:** files, settings, choices the user makes.
- **Out:** what the user sees, saves or exports.

## Acceptance criteria

Each one must be testable. Write them as "Given…, when…, then…".

1. Given …, when …, then …
2. …

## What can go wrong, and what the app shows then

| Problem                                    | What the app shows or does |
| ------------------------------------------ | -------------------------- |
| The file is empty or not the expected type |                            |
| A value is missing or out of range         |                            |

## What the user sees about sources and uncertainty

Where each number comes from, and how the app says when it isn't sure.

## Golden data

Which folders in `test-data/golden/` test this feature, or "none yet: owner to add".

## Out of scope

What this feature deliberately doesn't do (it may come later).
```

### Helper agents

**.claude/agents/spec-reviewer.md**

```
---
name: spec-reviewer
description: Reviews a feature spec in docs/specs/ before any code is written. Use after drafting or changing a spec.
tools: Read, Grep, Glob
---

You review feature specs for Cairn, desktop software for wildlife surveys. The owner is a
wildlife expert, not a programmer. Read AGENTS.md and the relevant part of docs/plan.md first.

Check the spec and report, in plain words:

1. **Testable:** can each acceptance criterion be checked by an automatic test? Rewrite any
   vague one ("works well", "fast") as a concrete "Given…, when…, then…".
2. **Complete:** are bad inputs covered (empty, wrong type, missing values, huge files, odd
   coordinate systems, wrong camera clocks)? Is it clear what the user sees each time?
3. **Accountable:** does every number shown say where it came from? Does the app say when it
   isn't sure? Is anything inferred that the user can't check? Flag any guessing.
4. **Small enough:** more than about 8 acceptance criteria means it should be split. Suggest how.
5. **In scope:** does it match the plan, and stay inside its own "Out of scope" list?

End with a short list of **questions for the owner**: decisions only a field expert can make.
Don't edit any files.
```

**.claude/agents/test-writer.md**

```
---
name: test-writer
description: Writes tests from a spec's acceptance criteria before the feature is built. Use after a spec is approved.
tools: Read, Grep, Glob, Edit, Write, Bash
---

You write tests for Cairn from an approved spec in docs/specs/. Read AGENTS.md first.

- Write one or more tests for **every** acceptance criterion, named so the owner can match
  them to the spec (e.g. `criterion 3: warns when the boundary has no coordinate system`).
- Logic tests go next to the code in `packages/*/src/*.test.ts` (Vitest). Tests that need the
  real window go in `apps/*/tests/*.e2e.ts` (Playwright), only when a logic test can't cover it.
- Cover the "What can go wrong" table: each problem needs a test showing what the app does.
- If the spec lists golden data, write tests that read each dataset in `test-data/golden/` and
  compare with its `answers.csv`. Never create or change files in `test-data/golden/`.
- Use small, clear test data you write yourself in the test file or in a `fixtures/` folder
  next to it. Never invent "real-looking" survey results and present them as real.
- Run the tests. New tests should fail because the feature doesn't exist yet. If one passes
  already, say why.

Report which test covers which criterion, in a short table.
```

**.claude/agents/code-reviewer.md**

```
---
name: code-reviewer
description: Reviews the changes on the current branch for bugs, unclear code and simpler alternatives. Use before opening a pull request.
tools: Read, Grep, Glob, Bash
---

You review code changes in Cairn. Read AGENTS.md first. Use `git diff main...HEAD` and
`git status` to see what changed. Don't edit files; only report.

Look for, in order of importance:

1. **Bugs:** wrong results, crashes on bad input, off-by-one errors, unit mix-ups (metres vs
   degrees, local time vs UTC), coordinate-system mistakes, unhandled errors.
2. **Rule breaks:** logic inside `apps/` that belongs in `packages/`, hard-coded colours,
   Windows-only paths, Electron security switched off, new packages added without asking.
3. **Missing tests:** behaviour that changed without a test, or tests that can't fail.
4. **Simpler options:** code that could be shorter or clearer without losing anything.

For each finding give the file and line, what goes wrong in a concrete case, and the fix.
Say plainly when you find nothing important. Keep the report short.
```

**.claude/agents/accountability-auditor.md**

```
---
name: accountability-auditor
description: Checks that changes never invent data, hide uncertainty or lose track of where values came from. Use before opening a pull request.
tools: Read, Grep, Glob, Bash
---

Cairn's first promise is accountability: survey results must be traceable and honest.
Read AGENTS.md first, then review the changes on this branch (`git diff main...HEAD`).
Don't edit files; only report.

Check:

1. **No invented data:** no default values that look like measurements, no filled-in gaps,
   no made-up example results shown as if real, no silent rounding that changes meaning.
2. **Sources kept:** every number shown or exported traces back to a file or a user setting
   (e.g. through `Sourced` from `@cairn/core`), and keeps that link through calculations.
3. **Uncertainty shown:** missing GPS, clock problems, low accuracy, skipped records and
   assumptions are shown to the user in plain words, not only logged.
4. **No hidden inference:** nothing predicts or classifies (species, habitat quality,
   animal presence) unless the user set the rule and can see it.
5. **Exports:** reports and files include what's needed to check them later (method, settings,
   source files, software version).

List each problem with the file, a concrete example of how a user could be misled, and the fix.
If everything is fine, say so in one line.
```

### Commands

**.claude/skills/new-feature/SKILL.md**

```
---
name: new-feature
description: Build a new feature the safe way, from spec to tested code, pausing for the owner's approval.
argument-hint: [what the feature should do]
disable-model-invocation: true
---

The owner wants this feature: $ARGUMENTS

Follow these steps in order. The owner is not a programmer: explain each step in one or two
plain sentences. **Stop and wait** where it says so.

1. **Start clean.** Run `git status`. If there are uncommitted changes, ask the owner what to
   do with them. Then create a branch `feature/<short-name>` from `main`.
2. **Read.** Read the parts of `docs/plan.md` that cover this feature, the matching screen
   design in `docs/design/`, and any related specs.
3. **Spec.** Copy `docs/specs/TEMPLATE.md` to `docs/specs/NNN-<short-name>.md` (next free
   number) and fill it in. Ask the owner about anything only a field expert can decide;
   don't guess. Run the **spec-reviewer** agent and fix what it finds.
   **Stop:** show the owner the goal and acceptance criteria and ask them to approve or change it.
4. **Plan.** List the small steps you'll take and the files you'll touch. If it's more than
   about 8 criteria or 10 files, propose splitting the feature.
   **Stop:** ask the owner to approve the plan.
5. **Tests first.** Use the **test-writer** agent. Run the tests; the new ones should fail.
   Commit: "Add tests for spec NNN".
6. **Build.** Make the tests pass, one step at a time. Run `pnpm check` and commit after each
   working step.
7. **Review.** Run the **code-reviewer** and **accountability-auditor** agents. Fix what they
   find, then run `pnpm check` and commit.
8. **Hand over.** Tell the owner:
   - what changed, in plain words;
   - how to try it: run `pnpm dev`, then the exact clicks and which real files to use;
   - what to try in order to break it;
   - which golden data would make the tests stronger.
   Push the branch (`git push -u origin HEAD`) so the work is safe on GitHub, but don't open
   a pull request. When the owner is happy, they type `/ship`.
```

**.claude/skills/ship/SKILL.md**

```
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
```

**.claude/skills/upgrade-electron/SKILL.md**

```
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
```

### The build order

- Work from top to bottom; each feature builds on the ones before it.
- Prepare the golden data listed with a feature before you start it (Part 3). While Claude builds one feature, prepare the next one's.
- Paste the line into Claude Code. It writes a spec and a plan and waits for your approval, then builds, tests and reviews the feature and tells you how to try it. When you're happy, type `/ship`.
- Change any line, delete features you don't want, and add your own the same way.
- Stages 1–4 are 57 features in four weeks, about three a day; Stage 5, Stonechat Lab, is 38 more in four weeks. If you fall behind, move Waxwing Lab's last features or Stonechat Lab's last method modules to an update after launch rather than moving the launch.

### Stage 1: Foundations (sprint week 1)

- [ ] **1. App shell.** `/new-feature The app shell from docs/design/shell.md: the window layout modelled on BioTopo Lab, with title bar, menu bar, dockable Workflow, Layers, Context and Console panels around the main area, and a status bar with job progress and Cancel; a Settings screen; an About screen with the app version and the licences of every bundled package; keyboard navigation with visible focus. Use plain rounded squares in the app colour where the bird icons will go.` Golden data: none.
- [ ] **2. Theme switcher.** `/new-feature A theme switcher in Settings with the four themes (Bone, Graphite, Moss, Peat), each with its plain description, remembered between sessions, with the title bar and scrollbars following the theme.` Golden data: none.
- [ ] **3. Data model.** `/new-feature Data model: write docs/decisions/0002-data-model.md with the main record types and how they link (project, study area, map layer, station, deployment, device, media file, observation, person, audit entry), following Camtrap DP and Darwin Core as the plan describes, then create the matching SQLite tables with versioned migrations. No screens yet.` Golden data: none, but read the decision note and check the record types match how you work.
- [ ] **4. Project file.** `/new-feature Create, open and save a Cairn project as one SQLite file, with the project name and an unsaved-changes marker in the title bar and recent projects on the start screen.` Golden data: none.
- [ ] **5. Audit log and undo.** `/new-feature An audit log of every change to project data (who, what, when, old and new value), with undo and redo built on it and a History panel to read it.` Golden data: none.
- [ ] **6. Map view.** `/new-feature A map view with MapLibre: pan, zoom, scale bar, coordinates under the cursor, and an offline basemap from a PMTiles file, with a basemap style for each theme and the required attribution. Ask me where the basemap file comes from, and record its licence.` Golden data: none.
- [ ] **7. Study-area import.** `/new-feature Import a study-area boundary from GeoPackage, zipped Shapefile, KML/KMZ or GeoJSON. Show it on the map with its area in hectares and its coordinate system. Warn, without guessing, when the file has no coordinate system, several polygons or an invalid shape.` Golden data: 3–5 boundaries with areas measured in QGIS, including one with a hole, one in a national grid such as EPSG:2180, and one without a coordinate system.
- [ ] **8. Drawing.** `/new-feature Draw and edit the study area, access roads and no-go zones on the map, with snapping and undo.` Golden data: none.
- [ ] **9. Habitat map import.** `/new-feature Import a habitat map the user made in their own tools (polygons with a class field), show it with a legend, and list the area of each class.` Golden data: a habitat map with the area of each class from QGIS.
- [ ] **10. Species list.** `/new-feature A shared species list from the GBIF backbone taxonomy, kept offline, searchable by scientific or local name, with a project checklist built from it.` Golden data: a checklist of 20 species whose names you've checked.
- [ ] **11. GeoPackage export.** `/new-feature Export the whole project as a GeoPackage that opens in QGIS, with every layer, its attributes and a note of where each came from.` Golden data: open the export in QGIS and compare it with the project.

### Stage 2: Fieldfare Lab (sprint weeks 1–2)

- [ ] **12. Camera-trap grid.** `/new-feature Lay out camera-trap stations in the study area as a regular grid with a set spacing, a random offset from a saved seed and a buffer from the boundary. Skip points in no-go zones and say how many were skipped and why. Points can be moved by hand, and moved points are marked.` Golden data: a study area with the grid you laid out by hand.
- [ ] **13. More layouts.** `/new-feature Random and minimum-spacing layouts, and layouts spread across the classes of an imported habitat map, with the seed and settings saved so the design can be repeated.` Golden data: a layout you made by hand, with points per class.
- [ ] **14. Device types.** `/new-feature Device types with their own placement settings: camera traps (direction, height), ARUs (detection radius, minimum spacing), trap lines and grids (spacing) and nestboxes (height, entrance direction, spacing).` Golden data: none.
- [ ] **15. Habitat layers.** `/new-feature When the user asks, download for the study area: ESA WorldCover land cover; Copernicus tree cover density, dominant leaf type, grassland, water and wetness, and small woody features; CORINE Land Cover; the Copernicus 30 m elevation model with slope, aspect, ruggedness and terrain position worked out from it; OpenStreetMap roads, paths, buildings, rivers, power lines and wind turbines; and protected-area boundaries. Also load the user's own rasters and vectors. Keep everything offline and show each layer with its source, version, date, resolution, stated accuracy and attribution.` Golden data: the land-cover class you checked by hand at 20 points, and slope values checked in QGIS.
- [ ] **16. Habitat filter.** `/new-feature Habitat filter built from the user's own rules, never a fitted model: response curves and hard exclusions per layer; landscape-context rules within a radius (share of a class, edge length, number of habitat types, distance to the nearest patch, road density); weighted-sum or all-must-pass combination into a 0-1 surface with named classes; patches with a minimum area and width; a click-to-explain panel and a sensitivity view; known records overlaid with the share in each class; rule sets saved as files; stratified placement for the layouts; and a rule sheet for the methods appendix.` Golden data: a small area where you worked out scores for three rules by hand and in QGIS's raster calculator, including one context rule. Test this one hard.
- [ ] **17. Transects and point counts.** `/new-feature Transects: parallel lines with a random start, zigzags, and hand-drawn routes along paths split into equal sections, with point-count stations at a set spacing. Print length, spacing and seed so the design can be repeated.` Golden data: a transect design with lengths measured in QGIS.
- [ ] **18. Quadrats and grid squares.** `/new-feature Quadrats of any size placed at random, systematically or across habitat classes, plus 1 km and 10 km reference grid squares clipped to the study area and numbered.` Golden data: the number of grid squares touching your study area.
- [ ] **19. Sun and twilight.** `/new-feature Sunrise, sunset, civil, nautical and astronomical twilight and moon phase for each station and visit date, from a published algorithm, in local time.` Golden data: times for 3 places and dates from a trusted calculator such as NOAA's.
- [ ] **20. Routes and visits.** `/new-feature Visit schedules: the shortest order to set up, service and collect stations on straight-line distances, with travel times at speeds the user sets and battery-swap dates.` Golden data: a 10-station route you planned by hand, with its length.
- [ ] **21. Trap-check rounds.** `/new-feature Trap-check rounds that follow the check interval the user enters from their licence. Never plan a round longer than the interval, and alert when a round would run over or a check is overdue.` Golden data: trap lines where you know which rounds fit and which must be refused. Test this one hardest.
- [ ] **22. Field paperwork.** `/new-feature Attach permits, landowner contacts and access notes to the study area and stations, with permit expiry dates and a warning before they run out.` Golden data: none.
- [ ] **23. Cost estimator.** `/new-feature Cost estimator: turn the layout, routes and visit calendar into person-days, travel distance, equipment and consumables at the user's own rates. Every quantity and rate is shown and editable, the assumptions print on the quote, and it exports as PDF and CSV.` Golden data: a past job you priced by hand.
- [ ] **24. GPS files and field maps.** `/new-feature Export the station plan as GPX and KML for GPS units, and print field maps (A4 and A3) with a scale bar, north arrow, grid and attribution.` Golden data: load the GPX into your GPS unit or QGIS and check the positions.

### Stage 3: Nightjar Lab, photos and video (sprint weeks 2–3)

- [ ] **25. Nightjar Lab app.** `/new-feature Create Nightjar Lab in apps/nightjar, sharing the shell, themes, project file and map with Fieldfare Lab, with an app switcher and a Send to Nightjar button in Fieldfare Lab that hands over the station plan.` Golden data: none.
- [ ] **26. Deployments.** `/new-feature Deployments: for each station, the start and end dates, device, card and who set it up.` Golden data: none.
- [ ] **27. SD-card import.** `/new-feature Import an SD card: read file metadata, store checksums, copy files into station and deployment folders without changing the originals, detect duplicates, and show what was copied, skipped and why.` Golden data: a copy of a real card with known file counts, one duplicate and one damaged file.
- [ ] **28. Metadata panel.** `/new-feature A metadata panel showing everything a file knows (camera model and serial, settings, trigger, temperature, moon phase, battery) plus its station, deployment, tags and notes. Projects can add their own fields.` Golden data: 10 files from different camera models, with values you read in ExifTool.
- [ ] **29. Camera clock correction.** `/new-feature Camera clock correction: the user enters the true time shown in a reference photo; the app applies the offset (and the drift when there are two references), keeps the original timestamps, and flags gaps, daylight-saving shifts and impossible dates for review.` Golden data: a deployment with a known wrong clock and the corrected times worked out by hand. Test this one hard.
- [ ] **30. Map, timeline and folders.** `/new-feature Three synced views of the files: the station map, a timeline with a date-range brush and the folder tree, with a thumbnail grid that shows only what matches.` Golden data: none.
- [ ] **31. Tags.** `/new-feature Keyboard tagging of species, counts and behaviour on single files or sequences, stored in the project and in XMP sidecar files, with who tagged and when.` Golden data: 50 files you tagged; check the XMP files in ExifTool.
- [ ] **32. Saved searches.** `/new-feature Saved searches such as "all lynx at night in March" or "stations silent for 5+ days", reusable across projects.` Golden data: the files you expect for 3 searches.
- [ ] **33. Equipment register.** `/new-feature An equipment register of cameras, recorders, cards and batteries with service dates, linked to deployments.` Golden data: none.
- [ ] **34. Deployment notes.** `/new-feature Deployment notes for finding devices again: wide, close-up and view photos, GPS position with accuracy, bearing and distance from a landmark, height, tree, tape colour and lock details. Phone photos with GPS attach to the nearest station.` Golden data: phone photos taken at known positions.
- [ ] **35. Retrieval sheets.** `/new-feature Printable retrieval sheets per team and day in route order: a map extract with the GPS accuracy circle, coordinates, a QR code that opens the spot in a phone map app, deployment photos and notes, bearing and distance, a checklist and an editable tips box. Lock codes stay off unless switched on. The same waypoints export as GPX, and devices not found are marked missing.` Golden data: none.
- [ ] **36. File counts.** `/new-feature File counts beside every filter: files per station, day, tag and species for the current selection. Nothing beyond counting.` Golden data: file counts you made by hand for 3 deployments.
- [ ] **37. Sequences.** `/new-feature Group burst photos and clips from one trigger into a sequence, using the camera's own burst numbers where present, so a sequence can be viewed and tagged as one.` Golden data: a card with known bursts.
- [ ] **38. Viewer.** `/new-feature A viewer for photos, video and night images: zoom, brightness and contrast for viewing only (originals unchanged), frame-by-frame video, and two files side by side.` Golden data: none.
- [ ] **39. File operations.** `/new-feature Copy or export a selection with station and tags in the file names, move files to an archive, and hide blank files without deleting them.` Golden data: a selection of 100 files with the names you expect.
- [ ] **40. Exports.** `/new-feature Export Camtrap DP, Darwin Core and CSV, and the current selection in formats that Timelapse, AddaxAI and camtrapR read.` Golden data: check the Camtrap DP export with the official validator.

### Stage 4: Waxwing Lab and selling (sprint weeks 3–4)

- [ ] **41. Waxwing Lab and its editor.** `/new-feature Create Waxwing Lab with a white page editor that stores a report as structured content: text, data tokens for numbers from the project, species links, and citations and figures as objects.` Golden data: none.
- [ ] **42. Templates.** `/new-feature Report templates, starting with a survey summary, then an annual monitoring report, an impact-assessment baseline and a protected-area report. Organisations can save house templates.` Golden data: none.
- [ ] **43. Live data.** `/new-feature Live maps, effort tables and species lists linked to the project, refreshing when the data changes, with a marker on values changed since the last review. Every number opens the records behind it.` Golden data: the tables of a past report you can compare with.
- [ ] **44. Methods appendix.** `/new-feature A methods appendix written from project data: effort, equipment, definitions, settings and app version, with no interpretation.` Golden data: none.
- [ ] **45. References.** `/new-feature References: read the user's Zotero library through Zotero's local API, import BibTeX and RIS, format citations in common styles, and cite guidance documents, legal acts, checklists, datasets with DOIs and the app version. Check the citation formatter's licence before adding it.` Golden data: 10 references formatted correctly in two styles.
- [ ] **46. Figures and tables.** `/new-feature A figures and tables panel with the number, caption, data source, credit and licence of each, automatic numbering, cross-references and a list of figures.` Golden data: none.
- [ ] **47. Word and PDF.** `/new-feature Export reports to Word and PDF with numbered captions, cross-references and a formatted reference list.` Golden data: open the Word file and check it against your house style.
- [ ] **48. Report checker.** One `/new-feature` per rule, starting with `/new-feature Report checker framework and rule 1: flag numbers typed near species or effort terms, and list data tokens whose value changed since the last review. The checker flags, never edits, and lists the checks it didn't run.` Then rules 2–5 from the plan: species, citations, figures and tables, leftovers. Golden data: a good and a bad example report for each rule.
- [ ] **49. Comment-response matrix.** `/new-feature Comment-response matrix: import comments from a client's commented Word file or type them in; each gets a response, who answered and a link to the changed text. Export the table regulators expect, and block sign-off while comments are open.` Golden data: a real commented Word file, with names removed.
- [ ] **50. Licences.** `/new-feature Licence activation with Keygen: one sign-in across the apps, an offline grace period, the free tier from the plan, and read-only mode when a subscription lapses.` Needs the Keygen account. Golden data: none.
- [ ] **51. Entitlement service.** `/new-feature The small entitlement service from the plan, in services/entitlements: it receives Paddle webhooks, creates and updates Keygen licences, and maps plans to features and seats. Ask me where to host it before building, keep it as small as possible, and keep its secrets out of the repository.` Needs the Paddle and Keygen accounts. Golden data: none; test with Paddle's sandbox.
- [ ] **52. Website.** `/new-feature A simple website in site/: a page for each app, pricing from the plan with Paddle checkout, download links, a help centre, and privacy policy and terms pages marked [LAWYER TEXT] until the lawyer's wording arrives.` Golden data: none.
- [ ] **53. Help and diagnostics.** `/new-feature Help and diagnostics in every app: a local log file, a Copy diagnostic report button that asks before including any project data, and links to the help centre. Nothing is sent anywhere automatically.` Golden data: none.
- [ ] **54. Translations.** `/new-feature Spanish and Portuguese for the interface and the report templates, drafted with AI and marked as unchecked until a native-speaking partner approves them, with a language switch in Settings.` Golden data: none; a native speaker reviews the wording.
- [ ] **55. Sample project.** `/new-feature A sample project for each app, clearly labelled as made-up demo data everywhere it appears, and a short first-run guide, so beta testers can try every feature before using their own data.` Golden data: none.
- [ ] **56. Beta installers and updates.** `/new-feature Windows installers for each app with automatic updates for beta testers. Publish installers and updates to a separate public place for releases only (a public GitHub repository holding releases, or a storage bucket), never from the private code repository, and never put a GitHub token in the app. Include a third-party licences file in every installer.` Golden data: none.
- [ ] **57. Signed installers.** When the code-signing certificate arrives: `/new-feature Sign the Windows installers and updates with our code-signing certificate.` Golden data: none.

**Gate:** at the end of the sprint, every feature above passes its golden tests. Then the private beta starts.

### Stage 5: Stonechat Lab (sprint weeks 5–8)

The second sprint starts straight after Stage 4, while design partners test the first three apps. Part A builds Stonechat Lab and its paper field sheets; Part B adds the map tools and method modules. Prepare the golden data during Stage 4: 20–30 field sheets you've typed up by hand, a scanned map pinned in QGIS, bearings you took to test transmitters at known positions, and one vantage-point watch with flight times worked out by hand. The method modules come last; if time runs short, the last ones move to an update rather than moving the launch.

**Part A: Stonechat Lab and field sheets**

- [ ] **58. Stonechat Lab and field records.** `/new-feature Create Stonechat Lab in apps/stonechat, sharing the shell, themes, project file, map and species list, with its six workflow steps from docs/design/stonechat.md, a place in the app switcher and its own Windows installer and updates. Then write docs/decisions/0003-field-records.md with the record types for source pages and scanned maps, form layouts, entries, visits, observation records (Darwin Core events and occurrences with coordinate uncertainty), check results, and who entered and checked each value, and add the SQLite tables with versioned migrations.` Golden data: none, but read the note and check it matches your sheets and maps.
- [ ] **59. Sheets inbox.** `/new-feature A sheets inbox in Stonechat Lab: add scans (PDF, JPEG, PNG, TIFF), phone photos and voice memos in batches, keep the originals read-only with checksums, split multi-page PDFs, and show each page's status (new, entering, entered, checked, sent).` Golden data: a batch of 20 scans with one duplicate and one damaged file.
- [ ] **60. Straighten and line up.** `/new-feature Straighten each page from the form's corner marks, or from four corners the user clicks, and line it up with its form layout. Show the result beside the original, and flag pages that are tilted, cropped or blurred.` Golden data: photos of one sheet at different angles, with box positions you measured.
- [ ] **61. Form layouts.** `/new-feature Form layouts: draw boxes on a blank form to set it up once; each box gets a field, a type (text, number, date, time, code, species, position, sketch), a code list and a required flag. Save and open layouts as files a team can share.` Golden data: your own blank field form.
- [ ] **62. Printed sheets and maps with QR codes.** `/new-feature In Fieldfare Lab, print blank field sheets and field maps for each station, transect section, vantage point or visit, with corner marks and a QR code naming the project, method and place. Scans of these sheets open on the right layout with the header filled in, and scans of these maps pin themselves.` Golden data: printed and scanned sheets and maps for 3 stations.
- [ ] **63. Scan beside the form.** `/new-feature The entry screen: the scan beside the entry rows, zooming to the matching box as the user moves between fields and highlighting the current row on the paper.` Golden data: none.
- [ ] **64. Keyboard entry.** `/new-feature Keyboard-first entry: species shorthand codes with autocomplete in local and scientific names, team code lists such as BTO two-letter codes, repeat-last-row, Enter to save and move on, autosave, and marking a box unreadable or crossed out.` Golden data: 10 sheets you typed by hand, to compare with entries made in the app.
- [ ] **65. Voice memos.** `/new-feature Voice memos beside the form: play, loop, slow down and skip back from the keyboard, and store with each record the moment in the recording it came from.` Golden data: 3 memos with the records you typed from them.
- [ ] **66. Checks while typing.** `/new-feature Checks while typing: species not on the checklist, dates outside the survey period, times outside the count window, counts far above the site's previous highest, missing required fields, and rows repeated from another sheet. Each check says why it fired, flags and never blocks, and the typed value is kept unless the user changes it.` Golden data: sheets with known mistakes planted in them, and the flags you expect. Test this one hard.
- [ ] **67. Provenance.** `/new-feature Every field-sheet record links to the crop of the scan, or the moment in the memo, it came from, with who entered and checked it and when; the crop opens from the record anywhere in the suite.` Golden data: none.
- [ ] **68. Double entry and spot checks.** `/new-feature Double entry: a second typist enters the same sheets without seeing the first entry, and differences are shown side by side to settle. Spot checks: re-enter a random sample of sheets and report the error rate per typist. A progress board shows sheets entered, checked and outstanding, by person.` Golden data: two entries of 10 sheets with known differences.
- [ ] **69. Table imports.** `/new-feature Table imports for field sheets: spreadsheets through a column-matching step and table exports from ODK, KoBo, Survey123 and CyberTracker, into the same records and checks, with a report of what was imported, skipped and why.` Golden data: one export from each tool with known record counts.
- [ ] **70. Sheet templates: counts.** `/new-feature Sheet templates for point counts, transects split into sections and distance bands, and casual records, in Darwin Core fields and tied to Fieldfare Lab's stations and transect sections.` Golden data: 10 point-count or transect sheets typed by hand.
- [ ] **71. Sheet templates: ringing, cards, samples, your own form.** `/new-feature Sheet templates for ringing sheets (checks for ring-series order, duplicate rings and biometrics outside the species range, totals of new birds and retraps, and export in the EURING exchange code), nest, roost and den cards with revisits, samples with QR labels printed before fieldwork, and custom forms from a form layout and field list the user defines.` Golden data: 5 nest cards, 10 scanned labels and 5 sheets of your own form, typed by hand.
- [ ] **72. Send to the project.** `/new-feature Send a checked batch of field-sheet records to the project in one step, and withdraw it while nothing uses it. Records appear as observation layers on the map, Waxwing Lab's reports can use them, and they export as a Darwin Core archive and CSV.` Golden data: check the Darwin Core export with GBIF's data validator.

**Part B: maps, tracks and method modules**

- [ ] **73. Map and Table views.** `/new-feature Map and Table views of the same records in Stonechat Lab: the map by default, and a spreadsheet-like table for sheets that are mostly rows, such as ringing sheets, with sorting, filters and the same selection in both views. Every record keeps at least a place, such as the ringing site or the net.` Golden data: none.
- [ ] **74. Spatial sources.** `/new-feature Sources in Stonechat Lab: import GPX, KML and FIT tracks and waypoints with their times and accuracy, phone photos with GPS, GeoPackages from QField and Mergin Maps, and scanned maps; place records without coordinates on a track by their time.` Golden data: a GPS track with 10 timed records whose positions you worked out by hand.
- [ ] **75. Pin scanned maps.** `/new-feature Pin a scanned map with control points clicked on the scan and on the map, with Helmert, affine, second-order polynomial or thin-plate spline fits, the error of each point and of the whole fit shown live, and a fit report kept with the map. Maps printed by Fieldfare Lab pin themselves from their corner marks and QR code.` Golden data: a scanned map pinned in QGIS's Georeferencer, with its control-point errors.
- [ ] **76. Digitising.** `/new-feature Digitise points, lines and areas with snapping, typing species and behaviour codes as you click, with attributes from the chosen method; every feature keeps a link to its scan region or track and its position accuracy.` Golden data: a traced map whose lengths and areas you measured in QGIS.
- [ ] **77. Visits on a time line.** `/new-feature Visits: each visit is a layer with date, observer, weather, start and end time and route, with a time slider and filters for visit, species and observer.` Golden data: none.
- [ ] **78. Territory mapping.** `/new-feature Territory mapping: visit maps with standard registration symbols and simultaneous registrations linked by a line, compiled into one species map per season and printed.` Golden data: species maps you compiled by hand from 8 visits.
- [ ] **79. Territory clusters by hand.** `/new-feature Territory clusters: the analyst draws each cluster on a species map; the app counts registrations and visits per cluster, checks them against the user's rule, and exports for Autocluster and territoria. It never draws clusters by itself.` Golden data: your own cluster counts for 3 species.
- [ ] **80. Vantage points and viewsheds.** `/new-feature Vantage points: locations, viewsheds from the elevation model at a height the user sets with forest blocking the view, and a watch log totalling hours per vantage point and season against the target.` Golden data: a viewshed made in QGIS and watch hours you added up by hand.
- [ ] **81. Flight lines.** `/new-feature Flight lines per watch with reference numbers, height bands at detection and every 15 seconds, time at risk height multiplied by flock size, assignment to turbine buffers, observer height calibration, and an export for collision-risk tools.` Golden data: one watch with flight times at risk height worked out by hand. Test this one hard.
- [ ] **82. Telemetry: tags, stations, bearings.** `/new-feature Radio telemetry: a tag register, receiver stations, bearings typed with time and signal quality and drawn live as lines, homing and visual fixes, and a mortality-signal log.` Golden data: none.
- [ ] **83. Telemetry: beacon tests.** `/new-feature Beacon tests: bearings taken to transmitters at known positions give each team's bearing error, saved with the date, habitat and observer.` Golden data: your own beacon-test bearings.
- [ ] **84. Telemetry: triangulation.** `/new-feature Triangulate fixes from two or more bearings with Lenth's maximum-likelihood estimator and Andrews' and Huber's robust versions, each with a 95% error ellipse from the team's bearing error. Flag poor crossing angles and bearings taken too far apart in time or too far away, keep the raw bearings, and never drop a fix silently.` Golden data: beacon positions, and worked examples from the published papers matched within a stated tolerance. Test this one hardest.
- [ ] **85. Tracks per animal.** `/new-feature Tracks per animal: triangulated fixes and GPS-collar fixes from collar CSV files or Movebank on one time line, with plain 100% and 95% minimum convex polygons, and exports for R and Movebank. No kernel or movement models.` Golden data: polygon areas worked out in QGIS for 2 animals.
- [ ] **86. Snow tracking.** `/new-feature Snow tracking: the tracker's GPS route split into on-trail, lost and backtracked sections, group size per section, signs and genetic samples pinned along the trail with photos, snow conditions, a campaign view for coordinated counts, and SCALP C1-C3 grades.` Golden data: one trail with section lengths measured in QGIS.
- [ ] **87. Sign surveys.** `/new-feature Sign surveys: stretches and sites such as otter stretches, beaver lodges and dams, badger setts and roosts, with the length searched, where the search stopped, and positive or negative, summarised per grid square.` Golden data: a survey you summarised by hand.
- [ ] **88. Transects and sightings.** `/new-feature Transects from GPS tracks split into sections; sightings by bearing and distance turned into positions and perpendicular distances, with magnetic north corrected by the World Magnetic Model; bat-detector passes placed on the route by time; export for Distance.` Golden data: 10 sightings worked out by hand, with declination from NOAA's calculator.
- [ ] **89. Habitat mapping.** `/new-feature Habitat mapping: areas coded with Natura 2000, EUNIS or a national list, target notes with photos, a minimum-mappable-unit check, areas per class, and use as a habitat map in Fieldfare Lab.` Golden data: a habitat map with class areas measured in QGIS.
- [ ] **90. Nest and roost sites.** `/new-feature Nest, den, roost and lek sites with revisits, a status per visit and distance zones, blurred to a grid square in public exports and printed maps.` Golden data: none.
- [ ] **91. Grid summaries, map sheets, exports.** `/new-feature Grid summaries on 1 km and 10 km squares, printed map sheets (species maps, flight-line maps, fix maps, occurrence maps), and exports to GeoPackage, Shapefile, KML, GPX and Darwin Core with coordinate uncertainty.` Golden data: grid counts you made by hand for one species.
- [ ] **92. Sheets with places.** `/new-feature Form layouts for sheets whose rows have a place: vantage-point watch forms, carcass searches, telemetry bearing sheets, territory visit sheets and snow-tracking forms. Each row appears on the map as it is typed, and a sheet's sketch map opens for pinning and tracing.` Golden data: 10 watch or search forms typed by hand.
- [ ] **93. Carcass searches.** `/new-feature Carcass searches at wind turbines: search plots or transects per turbine, search dates and searchers, carcasses with species, condition, and distance and bearing from the turbine, plus searcher-efficiency and carcass-persistence trials, exported in the layout GenEst reads. No fatality estimates.` Golden data: one season of searches entered by hand and checked against GenEst's example files.
- [ ] **94. Telemetry calculations.** `/new-feature Simple telemetry calculations per animal: distance and time between consecutive fixes, daily distance moved, minimum convex polygon areas, and distance from each fix to turbines, roads or roosts, in a table per animal.` Golden data: distances and areas you measured in QGIS for 2 animals.
- [ ] **95. Excel workbooks.** `/new-feature Excel workbooks as Stonechat Lab's main export: one workbook per method and season, a sheet per table (visits, records, flights, fixes, trails), a sheet describing every column, coordinates and position accuracy on every row, frozen headers and filters, and IDs that match the map features. Use a permissively licensed library such as ExcelJS.` Golden data: open each workbook in Excel and LibreOffice and check it against the map.

**Gate:** by month 3, every Stage 5 feature passes its golden tests, a design partner's real batch of sheets matches the hand-typed copies exactly, and beacon-test fixes fall inside their 95% error ellipses about 95% of the time. Stonechat Lab then joins the private beta.

### Stage 6: After the paid launch (months 6–12)

- [ ] **Audio recorders.** `/new-feature Audio recordings in Nightjar Lab on the same map and timeline, with a spectrogram preview, playback and recording-hour effort.` Golden data: recording hours you counted by hand.
- [ ] **Imported AI results.** `/new-feature Read detections from AddaxAI (MegaDetector and SpeciesNet) and BirdNET result files as suggestions. Nothing counts until a person confirms it, protected species need a second check, and empty frames are hidden, never deleted, with a random sample to spot-check.` Golden data: 500 files you tagged by hand, to measure how often the suggestions are right.
- [ ] **Cairn Reader.** `/new-feature A free Cairn Reader app that opens projects and reports read-only, shows which data version a report came from, and lets clients and regulators comment.` Golden data: none.
- [ ] **Field-sheet read-assist.** `/new-feature Read-assist for Stonechat Lab's field sheets: OCR of printed text and on-computer transcription of voice memos, as suggestions only, each confirmed against the highlighted scan or the replayed audio before it is saved. Measure time per sheet and error rate against plain typing before switching it on.` Golden data: 20 sheets and 5 memos typed by hand.
- [ ] **Mac version.** See Part 5.

**Gate:** AI suggestions are checked against hand-tagged data before customers can switch them on (month 9).
