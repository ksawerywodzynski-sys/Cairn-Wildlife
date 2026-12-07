# Fieldfare Lab: design prompt

*Paste after the Cairn shell prompt. Ticked features go into this round.*

## Brief

Design **Fieldfare Lab**, the planning app of the Cairn suite, using the Cairn design system (app colour olive #6E8E03, fieldfare icon, artwork to come). It turns a study area into camera-trap, ARU, trap and nestbox layouts, transects, point counts and quadrats, guided by a rule-based habitat filter on satellite, terrain and OpenStreetMap layers, plus routes, visit schedules with sun and twilight times, cost estimates and printable field maps, then hands the plan to Nightjar Lab. It plans; it never predicts where animals are or tells the user how many stations they need, and its habitat filter only applies rules the user sets. Design only the features ticked in the list below.

**Layout:** follow the shell prompt and the BioTopo Lab reference, the app this one grows from. Workflow steps: 1 Area · 2 Data · 3 Habitat · 4 Survey design (device layouts, transects, point counts, quadrats) · 5 Fieldwork (routes, visits, sun times, trap checks, paperwork) · 6 Costs · 7 Export. The map fills the main area, the Layers panel lists the study area, data, habitat and design layers, and each step's Context panel has a Quick start and More options.

## Users and moments

- A survey lead planning a 40-camera grid across a forest before the season.
- A field coordinator scheduling deployment, battery swaps and collection for three two-person teams.
- An MSc student placing 12 acoustic recorders across four habitat types for a thesis.
- A consultant pricing a breeding-bird and bat survey before the client signs.
- A botanist placing 30 vegetation quadrats and printing the 1 km grid squares they fall in.
- An ornithologist planning 40 nestboxes and their inspection rounds.
- A small-mammal team setting trap lines that must be checked every 4 hours.

They plan at a desk, then work from paper maps, a GPS unit or a phone in the field, often without signal.

## Sample data for the designs

Oakridge Forest pilot: a 48 km² study area with 3 access roads and a network of forest tracks; 2 no-go zones (a reserve core and a private estate); a habitat map imported from the expert's own GIS with 4 classes (conifer, broadleaf, wetland, clearing), its source and date shown; 40 camera stations on a 1 km grid with a 250 m offset and random seed 4821; 3 teams; a season from 1 March to 31 May; batteries rated at 6 weeks; 6 breeding-bird transects of 2 km with point counts every 250 m; 30 vegetation quadrats of 10 × 10 m; day rates of €350 per person and €0.40 per km travelled. Habitat rules for the lynx cameras: tree cover above 60%, coniferous or mixed forest, within 200 m of a forest track. 20 tit nestboxes in broadleaf woodland, 2.5–4 m high, entrances facing north to east, at least 50 m apart. 4 small-mammal trap lines of 10 traps, 10 m apart, checked every 4 hours under the project licence.

## Screens

1. **New project:** name, location, coordinate reference system (suggested from the location, always shown and changeable), units, season dates and teams.
2. **Study area:** a map with drawing tools and import (Shapefile, GeoPackage, KML, GeoJSON). A layers panel tags every layer with its source and date. No-go zones are hatched. Importing a layer in a different coordinate system raises a warning.
3. **Habitat filter (a key screen):** pick a device type or open a saved rule set, then build rules from layer chips (land cover, tree cover, leaf type, wetness, hedgerows, slope, aspect, terrain position, OpenStreetMap features, protected areas, the user's own layers). Each chip opens a small response curve to drag, or a score per class, or a hard exclusion; context rules look within a radius (forest share within 500 m, edge length, road density). Weights sit on sliders, and the suitability surface and its named classes update live on the map. Clicking a cell opens an explain panel with every value, score and weight and the rule that held it down; a sensitivity strip shows how much area moves when a weight changes; known records sit on top with the share in each class. Each layer shows its source, date and published accuracy, and a banner states that the map shows where the user's criteria are met, not where animals are.
4. **Layout designer:** pick a device type (camera trap, ARU, trap or nestbox) and its placement settings (camera direction and height, ARU detection radius, trap spacing, nestbox height, entrance direction and spacing), then a method: regular grid, random, random with minimum spacing, across the classes of an imported habitat map, or inside the habitat filter's candidate zones. A parameters panel (spacing, number of points, seed, buffers from edges, roads and no-go zones) drives a live preview, with a summary table of stations per habitat class. Every point can be dragged; hand-moved points are marked and listed. A methods sentence updates as parameters change, e.g. "40 stations on a regular 1 km grid, offset 250 m, seed 4821; 3 moved by hand." It is built from the parameters, not written by AI.
5. **Transects and point counts (a key screen):** draw a line or pick a design: parallel transects with a random start, zigzag transects, or a route drawn along paths and split into equal sections. Point-count stations drop at a set spacing along it. A side panel shows total length, sections, points, spacing and seed; lines can snap to tracks; every section and point is numbered for the field sheet.
6. **Quadrats and grids:** choose plot size and shape, then random, systematic or habitat-stratified placement with a minimum gap between plots. Toggle a reference grid (1 km or 10 km squares) clipped to the study area, with square IDs shown and exportable.
7. **Stations:** a table plus inspector with ID, coordinates, habitat class, access notes, landowner, permit status, equipment assigned and photos of the spot. Warnings for a station inside a no-go zone, too close to a road, or further than a set walk from access.
8. **Routes and schedule:** choose the visit type (deploy, service, collect), teams, working hours and start point. The map shows numbered stops and travel times. Below it, a calendar of visits per team with battery-swap dates and sunrise, sunset and twilight times for each visit, so dusk and dawn surveys land in the right window. Trap rounds follow the licence check interval and turn red if a round would run over; nestbox inspections sit in their season. Reorder stops by hand and watch the totals recalculate; compare with the previous plan.
9. **Cost estimate:** a table built from the plan (person-days by task, kilometres, equipment and consumables) times the user's own rates, with totals, a contingency line and export to a quote or bid table. Any quantity can be overridden, and overridden cells are marked.
10. **Field maps and export:** print preview per team per day: an A4 map with numbered stations, plus station sheets, checklists and QR codes when full field packs are ticked. Export GPX, KML and CSV, and Send to Nightjar Lab.

## States to design

An empty project; an import with a coordinate-system mismatch; a station that falls inside a no-go zone; a long route calculation in progress; no offline basemap downloaded; a plan changed after its field maps were printed; a transect that crosses a no-go zone; a cost line overridden by hand; habitat rules that leave no candidate zones; one rule holding most cells down, shown in the explain panel; a weight change that moves a third of the top class; satellite layers not yet downloaded for offline use; a trap round that would run past the licence check interval.

## Features for this round

- [x] Study area drawing and import
- [x] Regular grid, random and minimum-spacing layouts
- [x] Placement across classes of an imported habitat map
- [x] Station table, inspector and warnings
- [x] Shortest visit order with travel times
- [x] Visit calendar with battery-swap dates
- [x] Permits, landowners and access notes per station
- [x] Printable field maps
- [x] GPX, KML and CSV export, and Send to Nightjar Lab
- [x] Transect and point-count designs
- [x] Quadrats and reference grid squares
- [x] Sun and twilight times in the visit calendar
- [x] Cost estimator with quote export
- [x] Device types: camera traps, ARUs, traps and nestboxes
- [x] Habitat filter: response curves, context rules, weights, explain panel, sensitivity view and records check
- [x] Trap-check and nestbox-inspection rounds
- [ ] Road and trail routing with real travel times
- [ ] Battery-life forecasts that set service visits
- [ ] Full field packs: station sheets, checklists and QR codes
- [ ] Offline basemap download for the study area

## Your additions

- [ ] Add your feature here

## Out of scope

Fitted habitat suitability models (the habitat filter only applies the user's own rules), sample-size or power calculations, any prediction of where animals are likely to be, and AI-written text.

## Deliverables

Clickable screens 2, 3, 4, 5, 8, 9 and 10 in Bone with the sample data, screens 3 (habitat filter) and 5 (transects) also in Graphite, and the states listed above.

