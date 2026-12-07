# Cairn shell and design system: design prompt

*Paste this first. Every app inherits the look it sets.*

## Brief

You are a senior product designer for professional desktop software. Design the shared shell and design system for **Cairn**, a suite of four desktop apps for wildlife surveys (Windows first, macOS later; built with Electron and React):

- **Fieldfare Lab** plans survey stations, routes and visit schedules.
- **Nightjar Lab** manages camera-trap and acoustic-recorder (ARU) data on a map and a timeline.
- **Waxwing Lab** builds factual survey reports from confirmed data.
- **Stonechat Lab** brings field data in, with Map and Table views and Excel workbooks out: paper field sheets, scanned field maps, territory visits, vantage-point flight lines, snow tracks, habitat maps and radio-telemetry triangulation (the fourth app, launching with the other three).

The apps share one project file, one species list and one map engine. A user can jump between apps on the same project, the way Adobe apps hand work to each other.

## Who uses it

Ecological consultants, government monitoring staff, protected-area rangers, university researchers and students. They know their species and methods well but are not GIS or software specialists. They work long sessions on anything from a 1366×768 laptop to a 27-inch monitor, often offline in field stations and sometimes in dim light. They sign reports with their own names, so they need to trust every number on screen.

## Brand

- **Wordmark:** "Cairn" in IBM Plex Sans, Stone #5E6166. The umbrella brand stays quiet so the four apps lead.
- **App colours:** Fieldfare olive #6E8E03, Nightjar twilight violet #7235D0, Waxwing red #C3184C, Stonechat juniper #088B7A. These bright brand colours are for icons and large graphics; a white bird icon on each has at least 3.8:1 contrast. Each of the four themes below adjusts them for contrast.
- **Neutrals:** Charcoal #1B1D21, Stone #5E6166, Bone #F4F1EA.
- **Type:** IBM Plex Sans for the interface, IBM Plex Serif for report pages, IBM Plex Mono for coordinates, timestamps, file names and IDs.
- **App icons:** one bird icon per app (fieldfare, nightjar, waxwing, stonechat) and a Cairn mark for the Hub. The artwork will be supplied; until then, use plain rounded squares in the app colour as placeholders, sized for icons at 16, 24 and 32 px. Switchers and menus always show the app name beside its icon.
- **Where app colour goes:** the app icon, a thin marker on the active workflow step, and the focus ring. Buttons, selected rows and panels stay neutral (light on dark in Graphite), as in BioTopo Lab. Never on data or status.
- **Voice:** precise and plain. "3 stations have no access route", never "Oops! Something went wrong."

## Four themes

Every app offers four themes, picked in Settings or from the command palette: Bone (light), Graphite (dark monochrome), Moss (olive green) and Peat (dark sepia). The look must stay clean and professional in all four: neutral chrome, flat panels separated by 1 px borders, shadows only on floating menus and dialogs. Graphite is the default theme, matching the dark workstation look of BioTopo Lab (see the reference below). Components use these tokens, never raw hex values.

| Token | Bone | Graphite | Moss | Peat |
| --- | --- | --- | --- | --- |
| Background | #F4F1EA | #141517 | #2F3520 | #1C1712 |
| Panels | #FBFAF7 | #1C1D20 | #373E26 | #241E17 |
| Raised and inputs | #FFFFFF | #25272B | #40482C | #2E261D |
| Border | #D8D4CB | #34363B | #545C3E | #463B2E |
| Strong border | #8A877F | #777A80 | #8C9473 | #85765F |
| Text | #1B1D21 | #E6E6E4 | #EEF0E2 | #EBDFC9 |
| Secondary text | #55585D | #A5A8AD | #BFC4AA | #B9A88C |
| Fieldfare accent | #4F6800 | #A1C160 | #C8E886 | #A2C15F |
| Nightjar accent | #7235D0 | #9B83DC | #BFA9FF | #9B83DC |
| Waxwing accent | #C3184C | #D97180 | #FF98A5 | #DA7281 |
| Stonechat accent | #00796A | #53BDAB | #86EEDB | #53BEAC |
| Text on accent buttons | #FFFFFF | #141517 | #2F3520 | #1C1712 |
| Warning | #7A4A00 | #E0A64A | #F0C060 | #E3AA55 |
| Error | #7C2526 | #FD5B0B | #FEA57A | #FD5B0B |
| Info and Suggested | #1F5A96 | #7DB0E8 | #A6CCF2 | #8DB8E0 |

- **Theme character:** Bone is warm off-white for daytime and fine detail; Graphite is untinted grey for long image review; Moss is deep olive-drab with cream text, a softer dark theme for long sessions; Peat is warm dark brown with cream text for evening work.
- **Never themed:** photo, video and spectrogram viewers sit on a neutral grey surround in every theme; Waxwing Lab's page canvas stays white paper; satellite imagery is never tinted. The basemap is chosen separately from the theme: the standard light map by default, as in BioTopo Lab, plus dark, satellite and plain options.
- **Theme picker:** a Settings panel with a live preview of each theme, plus a day theme and a night theme that switch with the operating system or at local sunset.
- **Describe themes by use, not health:** label them "for bright rooms", "for long image review", "for lower glare" and "for evening work".

## Reference: BioTopo Lab

The owner's earlier app, BioTopo Lab, is the model for the whole suite. Attach its screenshot (docs/design/biotopo-reference.png) when you use this prompt. It feels like a professional GIS workstation, and that is the look to keep:

\[image: BioTopo Lab reference screen\]

- a near-black, monochrome interface where only the data has colour;
- the map takes most of the window, on a familiar light basemap;
- every panel is a dockable window that can be moved, floated, closed and brought back from the View menu;
- a numbered Workflow panel guides the job step by step, and a Context panel explains each step in plain words;
- a Console shows exactly what the app did, which data source it used, and any fallbacks or warnings;
- the status bar shows the running job, its step, progress, elapsed time and a Cancel button.

Change one thing: the toolbar icons at the top left of the map. In BioTopo Lab they are mixed in style and hard to tell apart. Use one consistent outline icon set, group the tools by task with separators, give every icon a tooltip with its name and shortcut, and let users switch on text labels under the icons.

## Shell layout, shared by all four apps

- **Title bar:** project file name with an unsaved-changes marker (*), the app name and version, and the job in progress (for example "Working… oakridge.cairn* – Fieldfare Lab 1.0").
- **Menu bar:** File, Edit, View, Tools and Help. View lists every panel and has Reset layout.
- **App switcher:** at the right end of the menu bar, the four app icons with their names; it opens the same project in another app.
- **Workflow panel (top left):** the app's job as numbered steps, each ticked when done, with the current one highlighted. Steps guide but never lock: any step can be opened at any time.
- **Layers panel (below Workflow):** layers grouped by kind with counts, each with a visibility tick and a colour swatch; Up, Down, Remove and Use as… buttons; Group by kind, Show the legend and an opacity slider. In apps without a map, this panel becomes the app's outline or file tree.
- **Main area:** the map with its toolbar along the top, zoom and drawing tools on the map, cursor coordinates and a scale bar; or an image grid, timeline or report page, depending on the app.
- **Context panel (right):** what this step is for in two plain sentences, its current state ("Imagery is ready.") with a Next button, a Quick start (recommended) box with only the essential choices and one clear button, and More options (open only if you need them) as collapsed sections. When something is selected, the panel shows its properties instead.
- **Console and Results (bottom, as tabs):** a timestamped log of every action, data source, fallback and warning, which the user can copy or save with the project; Results lists the outputs made in this session.
- **Status bar:** the running job with "step 3 of 7", a progress bar, what it is doing now, elapsed time and Cancel; cursor coordinates and coordinate system when idle. Long jobs never freeze the window.
- **Command palette** on Ctrl+K, and a keyboard shortcut map on ?.
- **Start screen:** recent projects with thumbnails, new project, open, a sample project, and licence status.

The panel layout is saved per user and per app, and the default layout fits a 1366×768 laptop.

## Components

Dense sortable tables with sticky headers that stay fast at 100,000 rows; form controls; map controls (zoom, layers, measure, scale bar, north arrow); a timeline track; chips and tags; status badges; toasts; dialogs; empty states; progress for long jobs; an undo history panel; audit-log entries ("Anna K. confirmed 214 records · 12 Nov 2026, 14:02").

## Record status language

Every record in the suite is in one of these states. Each needs an icon, a label and a shape, not just a colour.

- **Suggested:** from AI or an import. Dashed outline and a question-mark icon.
- **Unreviewed:** nobody has looked yet.
- **Confirmed:** solid, with a check icon and the reviewer's initials and date.
- **Needs second check:** a protected species or a disagreement. Shield icon.
- **Flagged:** something is wrong, such as an impossible timestamp or a station outside the study area. Warning icon.

Pick status hues that can't be confused with the four app colours, and check them under red-green and blue-yellow colour blindness.

## Guardrails the interface must show

- Suggestions never look like facts until a person confirms them.
- Every count and total can be clicked to open the photos, recordings or stations behind it.
- Nothing is destructive: originals are read-only, every action can be undone, and deletes go to a restorable bin.
- Imported layers, species lists and legal statuses show their source and date wherever they appear.
- No button fits a model or writes report prose.

## Accessibility

WCAG 2.2 AA throughout. Everything reachable by keyboard with a visible focus ring; usable at 200% zoom; respects reduced motion; colour never carries meaning alone; compact and comfortable density modes; interface text no smaller than 13 px.

## Deliverables

1. A design-system page: colours with hex values in all four themes, type scale, a 4 px spacing grid, and every component above in each theme, side by side.
2. The start screen.
3. The empty shell of each app, with its icon placeholder, Workflow steps, Layers, Context, Console and status bar, and the app switcher, matching the BioTopo Lab reference.
4. Settings: account, offline licence (seats, expiry, offline grace period), units, default coordinate system, theme and keyboard shortcuts.

Use desktop frames at 1440×900, with one check at 1366×768.

## Avoid

Glassmorphism, gradients on data, decorative wildlife stock photos, emoji, gamification, and dashboards of vanity charts. This is a professional instrument, closer to a GIS or a code editor than to a consumer app.

## Your additions

- [ ] Add your own requirement here

