# Stonechat Lab: design prompt

*Paste after the Cairn shell prompt. Ticked features go into this round.*

## Brief

Design **Stonechat Lab**, the map app of the Cairn suite, using the Cairn design system (app colour juniper #088B7A, stonechat icon, artwork to come). It is map-based from the first click: it pins scanned field maps and old survey maps to coordinates, digitises what observers drew on them, reads GPS tracks, field-app exports and map-based paper sheets such as vantage-point watch forms and carcass searches, compiles species maps across visits, totals vantage-point hours and flight time at risk height, and triangulates radio-telemetry bearings into fixes with 95% error ellipses. Every point shows how sure its position is, and the main output is Excel workbooks, one per method. It never draws territories, counts packs, fits kernel home ranges or calculates collision risk. Design only the features ticked in the list below.

**Layout:** follow the shell prompt and the BioTopo Lab reference. Workflow steps: 1 Sources (sheets, scans, tracks) · 2 Pin maps · 3 Digitise (type sheets, trace maps) · 4 Compile · 5 Check · 6 Send to the project. The main area shows the map by default, with a time slider along its foot, and a Map/Table switch at the top right swaps it for a table of the same records; the Layers panel lists visits, methods and animals; the Context panel holds the current method's tool (registration codes, a flight's height bands, a fix's bearings and ellipse); the Console logs fits, compiles and flags. Tools sit in the top toolbar as labelled outline icons in groups: navigate · pin · draw point, line and area · method tools (registration, flight line, bearing, trail section, sign) · measure · print and export.

## Users and moments

- A breeding-bird surveyor digitising eight territory-mapping visits and printing species maps for the analyst.
- A wind-farm ornithologist entering the day's vantage-point flight lines and checking hours against the seasonal target.
- A telemetry assistant typing a night's bearings for six tagged bats and checking which fixes have poor geometry.
- A large-carnivore team merging a snow-tracking campaign from five teams.
- A habitat mapper tracing Natura 2000 habitat areas on an orthophoto, with target notes.
- An agency archivist pinning 30 years of hand-drawn territory maps.

## Sample data for the designs

Oakridge 2026: 8 territory-mapping visits with about 600 registrations of 31 species; 3 vantage points with 108 watch hours and 214 target flights of red kite, white-tailed eagle and common crane; 6 radio-tagged bats with 140 bearings from 3 receiver stations and a beacon test of 40 bearings; 3 snow-tracking days with GPS routes, 2 wolf trails and 22 scats; one scanned 1994 territory map; a habitat map of 46 areas.

## Screens

1. **Map table (the key screen):** the map with layers by visit and method, the time slider, the method tools in the toolbar, and the Context panel holding the current tool.
2. **Pin a scanned map:** the scan beside the map, control points as numbered pairs, the fit type (Helmert, affine, polynomial, thin-plate spline), the error per point and overall updating live, and a "pinned automatically" state for maps printed by Fieldfare Lab.
3. **Territory mapping:** a visit map with standard registration symbols typed by code as you click, then the species map compiled across visits, with the analyst's hand-drawn clusters and the registrations and visits counted in each.
4. **Vantage points and flight lines:** viewshed shading from a vantage point at rotor-tip height, flight lines numbered per watch with height bands marked every 15 seconds along the line, turbine buffers, and the watch log with hours against the target per season.
5. **Telemetry:** receiver stations, bearings drawn as lines while typing, the triangulated fix with its 95% error ellipse, the estimator used, the team's bearing error from the beacon test, and flags for poor angles or time gaps; a track per animal with minimum convex polygons.
6. **Snow tracking:** the tracker's route split into on-trail, lost and backtracked sections, group size along the trail, signs and samples as points with photos, and SCALP grades.
7. **Habitat and signs:** habitat areas with codes and target notes; sign-survey stretches marked positive or negative.
8. **Check and send:** fit errors, flagged fixes, watch hours below target and gaps in effort, then send to the project and print map sheets.

## Field sheets

Stonechat Lab types up every paper form that comes back from the field. Sheets with places (vantage-point watches, carcass searches, bearing sheets) put each row on the map as it is typed; sheets that are mostly rows (ringing sheets, nest cards, sample labels) are worked in the Table view, and every record still keeps a place such as the ringing site or net.

1. **Sheets inbox:** scans, phone photos and voice memos waiting to be entered, grouped by method and person, with progress: to enter, entered, checked, sent.
2. **Sheet entry (key screen):** the scan on one side, the entry rows on the other, and a small map showing where each row lands. Moving to a field zooms the scan to its box and highlights the current row on the paper; Enter saves and moves on. Species shorthand with autocomplete, repeat last row, checks shown inline without blocking, and a way to mark a value unreadable. A voice memo can take the scan's place, with keys to loop, slow down and skip back.
3. **Form layout builder:** draw boxes on a blank sheet once and link each to a field, starting from a sheet template (ringing sheet, point count, transect with sections and distance bands, vantage-point watch, carcass search, nest card, sample label) or from scratch. Sheets printed by Fieldfare Lab carry corner marks and a QR code, so their scans open on the right layout with the header filled in.
4. **Check and compare:** double-entry differences side by side, spot-check error rates per typist, flagged values, and a "sheet done" sign-off. Every record links to the crop of the scan it came from.

States: a skewed phone photo being straightened; a ring number out of series; a duplicate ring; a count far above the site's previous highest, flagged but kept as typed; two typists disagreeing on a wing length; a value marked unreadable rather than guessed.

- [x] Map and Table views of the same records
- [x] Sheets inbox, scan-beside-form entry and voice memos
- [x] Form layout builder and sheet templates, including ringing sheets
- [x] Printed sheets from Fieldfare Lab, recognised by their QR code
- [x] Inline checks that flag and never block
- [x] Double entry, spot checks and provenance
- [x] Table imports from spreadsheets, ODK, KoBo, Survey123 and CyberTracker
- [ ] Read-assist: OCR and voice-memo transcription (later round)

## How it should feel

Like a field GIS built for one method at a time: the map is always big, the current method's tools are one key away, and any point can be clicked to see where it came from and how sure its position is. Comfortable for long sessions in Graphite; printed map sheets use the light basemap.

## States to design

A scanned map with a poor fit and one control point far off; a map printed by Fieldfare Lab pinned automatically; a fix from two bearings crossing at 20°, flagged; a fix with a huge ellipse because its bearings were taken 40 minutes apart; a vantage point 6 hours short of its seasonal target; a registration of a species not on the checklist; a nest blurred to a grid square in a public export.

## Features for this round

- [x] Map table with visits, methods and a time slider
- [x] Pin scanned maps with live fit errors
- [x] Field maps printed by Fieldfare Lab that pin themselves
- [x] Digitising with method symbols and code-as-you-click
- [x] GPS tracks, waypoints and QField or Mergin Maps data
- [x] Territory mapping: visit maps, species maps, hand-drawn clusters
- [x] Vantage points: viewsheds, watch log, flight lines with timed height bands
- [x] Radio telemetry: bearings, beacon tests, triangulation with error ellipses
- [x] Tracks per animal, GPS collars and minimum convex polygons
- [x] Snow tracking with trail sections, signs and samples
- [x] Sign surveys, nest, den and roost sites, and carcass searches at wind turbines
- [x] Habitat mapping with codes and target notes
- [x] Transects and bearing-and-distance sightings
- [x] Position accuracy on every point; sensitive sites blurred
- [x] Grid summaries, printed map sheets, and Excel workbooks as the main export

## Your additions

- [ ] Add your feature here

## Out of scope

Any analysis: drawing territories automatically, pack or population counts, kernel home ranges and movement models, density estimates and collision-risk calculations. Guessing positions that were never recorded.

## Deliverables

Clickable screens 1, 2, 3, 4 and 5 with the sample data in Graphite, plus screen 1 as a printed map sheet on the light basemap.

