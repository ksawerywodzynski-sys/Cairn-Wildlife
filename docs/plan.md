# Wildlife Monitoring Software Suite — Development, Branding & Subscription Plan

Nov 26, 2026 · @ksawery

## Executive summary

Build **Cairn** (registered as Cairn Wildlife), a suite of four desktop apps that takes a wildlife survey from plan to finished report without doing the modelling for you. **Fieldfare Lab** plans camera-trap, ARU, trap and nestbox layouts, transects, point counts and quadrats, scores candidate spots with a rule-based habitat filter on satellite, terrain and OpenStreetMap layers, and works out routes and survey costs. **Nightjar Lab** turns SD cards from camera traps and ARUs into a file browser laid out on a map and a timeline, where every file carries its metadata and tags. **Stonechat Lab** is where field data comes back in: it types up paper field sheets beside their scans, pins scanned field maps, digitises territory visits, vantage-point flight lines, snow-tracking trails and habitat maps, and triangulates radio-telemetry bearings, with every point carrying how sure its position is. **Waxwing Lab** turns confirmed records into factual reports that update when the data changes, with references, figures and review comments managed in one place.

- **Who pays:** environmental consultancies doing impact-assessment baselines, government wildlife and protected-area agencies, university labs, and conservation NGOs.
- **Why it wins:** today's tools each cover one step and most live in the browser. None links field planning, cameras and audio, and reporting in one offline desktop workflow.
- **Accountability first:** the apps measure, organize and plan routes, and pick candidate spots only by habitat rules the user sets. Fitted habitat models and population statistics stay in the expert's own tools, and no AI identification reaches a report until a person confirms it.
- **How it gets built:** vibe-coded by one person, a domain expert, with Claude Code in a single language (TypeScript), with no hires. AI review agents check every change and hand-checked surveys test every result; outside help is limited to a lawyer and an optional security review. Fieldfare Lab, Nightjar Lab and Waxwing Lab are built in a one-month sprint and Stonechat Lab in a four-week sprint straight after; all four are tested with design partners until the paid launch at the end of month 5, with Fieldfare Lab as a free public beta from month 2.
- **Business model:** Adobe-style plans (free, single app, all apps, team, enterprise) with academic, NGO and purchasing-power discounts. A lapsed account goes read-only, so no one is ever locked out of their data.
- **Subscription stack:** a merchant-of-record billing provider that handles global sales tax, plus a licensing service that issues signed offline licenses for field stations without internet.

## Accountability and the vibe-coding build plan

Build software that measures, organizes and routes, and leave the inferences to experts. The suite never fits a model and never puts an AI identification in a report until a person has confirmed it. That keeps costly mistakes rare and makes the remaining ones easy to catch.

### What the software does itself

| Function | What can go wrong | Risk | Decision |
| --- | --- | --- | --- |
| Route planning and visit schedules | A longer route than needed | Low | Build |
| Trap-check rounds | A late check harms trapped animals and breaks licence conditions | High | Build; the user enters the check interval from their licence, rounds are never planned longer, and overdue checks raise an alert |
| Station, transect, point-count and quadrat layouts in a study area | Points misplaced if map projections are mishandled | Low | Build; every point shown on the map for review |
| Habitat filter on satellite land cover | Land-cover maps are wrong in places (WorldCover's stated overall accuracy is about 77%), so a good spot is missed or a poor one picked | Medium | Build as rules the user sets, never a fitted model; show each layer's source, date and accuracy, explain every cell's score, overlay known records, and check every spot on imagery and on the ground |
| Cost estimates and quotes | An underpriced bid | Low–medium | Build; every quantity and rate shown and editable, with the assumptions printed on the quote |
| SD-card import, renaming, duplicate checks | Lost or mislabelled files | Medium | Build with guardrails: originals untouched, checksums, undo |
| Timestamps and camera clock correction | Wrong times silently corrupt activity patterns and independent-event counts | Medium | Build; flag gaps, daylight-saving shifts and impossible dates for review |
| Effort and counts (deployment days, watch hours, file counts) | Results change with the definitions chosen | Medium | Build; the user sets every definition and the report prints it |
| Report checker | A clean result taken as proof the report is right | Medium | Build; it flags and never edits, and lists the checks it did not run |
| Field-sheet read-assist in Stonechat Lab (OCR and voice memos) | A misread value enters the data unnoticed | Medium | Suggestions only; every value is confirmed against the scan or recording, and double entry is available |
| Pinning scanned maps to coordinates | A badly pinned map shifts every point traced on it | Medium | Build; show the fit error, flag points traced on poorly fitted maps, and keep the control points with the records |
| Positions from bearing and distance | A wrong magnetic correction or a swapped bearing moves every sighting | Medium | Build; show the declination used, keep the observer position and the raw bearing with each record, and test against examples worked by hand |
| Radio-telemetry triangulation | A fix lands in the wrong habitat or home range when bearings are poor | Medium–high | Build; name the estimator, use each team's bearing error from beacon tests (or flag the default), draw a 95% error ellipse on every fix, flag poor crossing angles and bearings taken too far apart in time, keep the raw bearings, and never drop a fix without saying so |
| Checks while typing field sheets | A real but unusual value gets "corrected" to look normal | Medium | Build; checks flag and never change a value, say why they fired, and the typed value is kept unless the person changes it |
| AI empty-frame filter | Missed animals become false absences | Medium–high | Hide, never delete; a random sample of "empties" is always spot-checked |
| AI species suggestions | A wrong species, maybe a protected one, ends up in a report | High | Suggestions only; nothing counts until a person confirms it, and protected species get a second check |
| Habitat suitability models | Wrong maps steer a whole survey or impact assessment | High | Don't build fitted models; the habitat filter applies only the user's own rules, and expert model maps can still be imported to place stations |
| Occupancy, density and trend models | Wrong population estimates | High | Don't build; export analysis-ready files for R |
| AI-written report text | Invented claims in a signed report | High | Don't build; templates fill in only numbers traceable to data, and people write the prose |

### Guardrails in every app

- **Suggest, never decide.** Each record stores who confirmed it and when; reports use confirmed records only.
- **Every number opens its evidence.** Click a count in a report to see the photos or recordings behind it.
- **Definitions on the page.** The independence interval, thresholds, model versions and app version appear in each report's methods appendix.
- **Nothing destructive.** Originals stay read-only, every operation can be undone, and an audit log records who changed what.
- **Imported, not invented.** Habitat maps, species lists and legal statuses come from named, dated sources, shown wherever they are used.

### Legal exposure

I'm not a lawyer, so have one draft the license terms. The broad picture for selling in the EU:

- **Product liability.** The new EU Product Liability Directive treats software as a product and applies to products placed on the market after 9 December 2026. It [does not cover pure economic loss](https://gibsondunn.com/eu-product-liability-directive-responding-to-software-ai-and-complex-supply-chains), or damage to property used only for professional purposes. A flawed survey that costs a client money is therefore mainly a matter for your contract terms.
- **License terms and insurance.** Describe the apps as decision support, state that professional judgment stays with the user, cap liability, and carry professional indemnity insurance.
- **Cyber Resilience Act.** [Reporting of actively exploited vulnerabilities applies from 11 September 2026](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_en), and the main security obligations from 11 December 2027. Because the apps connect for licensing and sync, plan for security updates, a vulnerability-handling process and a list of dependencies from day one.

### Vibe-coding plan

Vibe-coding works here if the stack stays in one language (see Architecture below), you write the expected answers yourself, and automated tests catch the bugs you can't see in the code.

**How to work**

1. Write a one-page spec per feature: inputs, outputs, definitions and edge cases (midnight, daylight-saving changes, a camera with a dead clock, duplicate files).
2. Build golden datasets: 3–5 real surveys where you have hand-checked the answers (file counts, tags, timestamps). Every change is tested against them automatically.
3. Write the expected values yourself and let the AI write the test code. You are the oracle; the AI is the typist.
4. Keep all calculations in a small core of plain functions with full test coverage. The interface can be looser.
5. Work in small steps in git, with automatic builds and tests on Windows for every change. macOS comes later.
6. No hires: Claude Code's review agents (code review and an accountability audit) check every change, and you test every feature with real data. Before selling, run a dedicated security pass on file handling, updates and licensing, and buy an outside security review if the budget allows: it is the one check an AI shouldn't be trusted to do alone.
7. Ship signed installers with automatic updates and a dependency list, which the Cyber Resilience Act will expect.

Step-by-step setup of the coding environment, from accounts to the first merged feature: Build setup

## Market and competitive landscape

The field is full of free tools that each cover one step, and has almost no paid, integrated ones. The suite has to win on workflow and reports, not on AI alone, because the core AI models are already free.

| Tool | Step it covers | Delivery and price | Gap the suite fills |
| --- | --- | --- | --- |
| [Wildlife Insights](https://wildlabs.net/en/article/software-camera-trap-data-processing) | Camera-trap storage, AI species ID, sharing | Cloud platform | Needs large uploads; no ARU audio, planning or reports |
| [SPARROW Studio](https://www.sparrowstudio.azure.com/about) | Camera-trap and audio ingest, AI, review, one-click PDF reports | Free cloud platform on Azure, from the MegaDetector team | Closest overall rival; cloud only, fixed reports, no planning |
| [AddaxAI](https://github.com/PetervanLunteren/AddaxAI) | Runs MegaDetector and regional species classifiers | Free desktop app, MIT license, offline | AI front end only; review happens in another tool such as Timelapse |
| [wildtag.ai](https://ecoevorxiv.org/repository/view/14737/) | End-to-end camera-trap projects | Free, offline desktop app (2026 preprint) | Closest rival on cameras offline; no audio, planning or reports |
| Camelot, TRAPPER, Agouti | Camera-trap data management | Open source or web; [Camtrap DP](https://camtrap-dp.tdwg.org/) export | Separate tools; no path from AI to report |
| [Kaleidoscope Pro](https://www.wildlifeacoustics.com/account/cloud/pricing) | ARU audio analysis | $399 per user per year, 2 computers | Audio only; drops to the Lite version when the subscription ends |
| [Raven Pro](https://www.birds.cornell.edu/brp/raven-pro) | Sound visualization and measurement | $50–$500 by license type; free in low- and middle-income countries | Analysis tool, not a data manager |
| [Arbimon](https://www.wildlabs.net/inventory/products/arbimon) | Cloud acoustic analysis | Free, nonprofit-funded | Large audio uploads; no cameras or planning |
| [AMMonitor](https://usgs.gov/software/ammonitor-remote-monitoring-biodiversity-adaptive-framework-version-21) | Monitoring data plus distribution models | Free USGS R package | Needs R skills; no point-and-click interface |
| Wallace, biomod2, MaxEnt | Species distribution modelling | Free, R or Java | Code-heavy; no survey design or handoff to the field |
| Word plus R or Quarto | Reports | Manual | Figures pasted by hand; nothing updates when data changes |

Three lessons follow. Free tools set the floor, so the free tier must be useful on its own. Large backers (Google's Wildlife Insights, Microsoft's SPARROW) give cloud tools away, so compete where they don't go: offline desktop work, survey planning, and reports agencies accept. And Kaleidoscope's $399 annual subscription shows professionals already pay yearly for desktop software that saves them time.

## The suite: four apps on one platform

Each app owns one step of the survey cycle, and none makes an inference you can't check. All four share one project file, one species list and one map, so data moves between them without exports.

### Fieldfare Lab — plan surveys, routes and costs

For survey leads, field coordinators and students planning fieldwork, and for consultants pricing it.

- **Study area:** draw or import the boundary, access roads and no-go zones, plus habitat maps the expert made in their own tools.
- **Habitat filter:** scores the whole study area with rules the user builds from satellite, terrain and OpenStreetMap layers, from simple pass/fail rules up to response curves, weights and landscape context, and turns the result into candidate zones for the layouts. It is never a fitted model: it shows where the user's criteria are met, not where animals are. How it works is below.
- **Device layouts:** camera-trap grids, ARU arrays, trap lines and grids (live traps, pitfalls, hair tubes) and nestbox schemes (bird and bat boxes), placed as regular grids, random or minimum-spacing points, across the classes of an imported habitat map, or inside the habitat filter's candidate zones. Each device type has placement settings the user controls: camera direction and height, ARU detection radius and minimum spacing, trap spacing, and nestbox height, entrance direction and distance between boxes. Every point is shown for review and can be moved by hand.
- **Transects and point counts:** parallel line transects with a random start, zigzag transects, or routes drawn by hand along paths and split into equal sections, with point-count stations at a set spacing. Covers breeding-bird, butterfly, distance-sampling and bat-walk designs. Length, spacing and random seed are printed so the design can be repeated next year.
- **Quadrats and grid squares:** sampling plots of any size placed at random, systematically or across habitat classes, plus standard reference grids (for example 1 km and 10 km squares) clipped to the study area, numbered and ready to print or load into a GPS.
- **Routes and visit schedules:** the shortest order to set up, service and collect stations along roads and paths from OpenStreetMap (through a routing engine, not OpenStreetMap's editing API), with travel times and battery-swap dates. Trap rounds follow the check interval the user enters from their licence and are never planned longer, with an alert when a round would run over; nestbox inspection rounds follow the season the user sets.
- **Sun and twilight times:** sunrise, sunset, civil, nautical and astronomical twilight, and moon phase for every station and visit date, calculated from coordinates with a published astronomical algorithm, so dusk bat surveys and dawn bird counts sit in the same calendar.
- **Field paperwork:** permits, landowner contacts and access notes attached to each station.
- **Cost estimator:** turns the layout, routes and visit calendar into person-days, travel distance, equipment and consumables, priced at the user's own day rates, and exports a quote or bid table. Every quantity and rate is shown and can be edited. It estimates effort; it never judges whether a survey is enough.
- **Output:** a station plan sent to Nightjar Lab, GPX and KML for GPS units, printable field maps, and blank field sheets for each station and visit with corner marks and a QR code, so Stonechat Lab reads the filled-in scans straight back in.

**How the habitat filter works.** It stays a set of rules the user writes, but the rules can be as rich as an expert's own GIS workflow, and every number can be traced:

- **Many layers, downloaded once per study area and then offline:** land cover from [ESA WorldCover](https://worldcover2021.esa.int/download) (10 m, worldwide); tree cover density, dominant leaf type, grassland, water and wetness and small woody features such as hedgerows from the [Copernicus Land Monitoring Service](https://land.copernicus.eu/en/faq/data-use-terms-and-conditions) (Europe), with CORINE Land Cover for finer classes; slope, aspect, ruggedness and ridge-or-valley position from the [Copernicus elevation model](https://dataspace.copernicus.eu/explore-data/data-collections/copernicus-contributing-missions/collections-description/COP-DEM) (30 m); roads, paths, buildings, rivers, power lines and wind turbines from OpenStreetMap; protected-area boundaries such as Natura 2000; and the user's own rasters and vectors, including expert habitat maps and fitted model maps made elsewhere.
- **Scores, not just pass or fail:** each layer gets a response curve the user draws, such as "best 50–200 m from a forest edge, falling to zero at 1 km", or a score per land-cover class. Hard rules still exclude areas outright, such as no-go zones, buildings and open water.
- **Landscape context:** rules can look around each cell, not only at it: forest share within 500 m, edge length per hectare, the number of habitat types nearby, distance to the nearest patch of a type, or road density within 1 km.
- **Combining rules:** a weighted sum, all-must-pass (the lowest score wins) or a mix of both, with weights on sliders. The result is a suitability surface from 0 to 1, split into classes the user names, such as core, fair and poor.
- **Patches, not pixels:** candidate zones are cleaned into patches with a minimum area and width, and each patch lists its area, edge length and distance to the next patch.
- **Explain any spot:** clicking a cell shows every layer value, its score and weight, and which rule held it down; two spots can be compared side by side.
- **Sensitivity at a glance:** nudging a weight or a curve shows how much area moves into or out of the top class, so fragile rules show up before fieldwork.
- **Checked against known records:** records from Stonechat Lab, Nightjar Lab, the user's files or a GBIF download are overlaid, with the share of records falling in each class. It is a sanity check on the rules, not a model fit.
- **Rule sets as files:** saved per species, device and region with the reasoning and references the user typed, and shared across projects and teams. Cairn ships a few clearly labelled starting examples, never applied by default.
- **Feeding the layouts:** stations can be spread across suitability classes in proportions the user sets, kept to the top classes, or both, and routes and costs update with them.
- **A rule sheet for the report:** every layer with its source, version, date and stated accuracy, and every curve, weight and threshold, printed on the candidate-zone map and exported for Waxwing Lab's methods appendix. All layers are free for commercial use with attribution, which the app prints on maps and in reports.

### Nightjar Lab — browse camera-trap and ARU files on a map and timeline

For field teams, data managers and protected-area staff.

Think of it as a file manager that sorts by place and time instead of by folder. Every photo, video and recording is a point at its station and a tick on the timeline, and it carries its own metadata. Nightjar Lab finds, checks, labels and counts files. Analysis stays in the free, open-source tools experts already trust, which Nightjar Lab feeds rather than competes with.

- **Three views of the same files:** a map of stations, a timeline and a folder tree, kept in sync. Pick a station, drag across a date range or open a folder, and the file grid shows only what matches.
- **Metadata panel:** everything each file knows (camera model and serial, settings, trigger type, temperature, moon phase, battery level), plus its station, deployment, tags and notes. Projects can add their own fields.
- **SD-card import:** reads metadata, checks file hashes and copies files into a tidy station and deployment folder structure. Originals are never changed.
- **Timestamp checks:** corrects camera clock drift and flags gaps, daylight-saving shifts and impossible dates for review.
- **Tags:** keyboard tagging of species, counts and behaviour on single files or sequences, stored in the project and in standard XMP sidecar files that other software can read.
- **Saved searches:** smart folders such as "all lynx at night in March" or "stations silent for 5+ days", reusable across projects.
- **Equipment fleet:** every camera, recorder, card and battery, with its service dates.
- **Deployment notes for finding devices again:** at setup, each camera or recorder gets photos (a wide shot from the path, a close-up of the mount, the view from the device) and notes: GPS position with its accuracy, distance and compass bearing from a landmark or the nearest track point, height, mounting tree, flagging-tape colour and lock details. Phone photos with GPS attach themselves to the nearest station, and the device's own first test image is kept to show what it faces.
- **Retrieval field sheets:** a printable sheet per team and day, in route order. Each device gets a map extract with its GPS accuracy circle, coordinates, a QR code that opens the spot in a phone's map app, the deployment photos and notes, bearing and distance from the access point, and a checklist (card swapped, batteries, still facing the right way, damage). An editable tips box carries the team's own advice, such as "search the whole accuracy circle, not just the pin", "match the view in the photo taken from the path" and "look for the tape at the noted height". Lock codes are left off unless switched on, and the same waypoints export as GPX. Devices not found are marked missing, with their last-known position and the date last seen.
- **Hand-offs, not competition:** export Camtrap DP, Darwin Core and CSV, or the current selection in formats that free tools such as Timelapse, AddaxAI and camtrapR read, and read their results back in. AI detections arrive as suggestions.
- **Audio files:** recordings sit on the same map and timeline with a spectrogram preview and playback. Detailed sound analysis stays in dedicated tools.

**Counts, nothing more.** The only numbers Nightjar Lab shows are counts of files per station, day, tag and species, next to the filters that produce them. Effort, independent events, activity patterns and detection histories are left to camtrapR, Timelapse and other tools, which Nightjar Lab's exports feed.

### Waxwing Lab — write factual reports

For consultants writing impact-assessment baselines, agency staff writing monitoring reports, and researchers writing theses and grant reports.

- **Templates:** impact-assessment baseline, annual monitoring report, protected-area report and survey summary; organizations can save house templates.
- **Live figures:** maps, effort tables and species lists link to the project and refresh when the data changes.
- **Confirmed records only:** every number opens the photos or recordings behind it.
- **Methods appendix written from project data:** effort, equipment, definitions and app version. Interpretation stays with the author.
- **Export:** Word (most agencies require it) and PDF, in English, Spanish or Portuguese.
- **References:** a project library that reads the user's own Zotero library directly or imports BibTeX and RIS, formatted in thousands of journal and agency styles. Waxwing Lab also cites what survey reports rest on without being asked: guidance documents, legal acts, species checklists and Red List versions, datasets with DOIs, and the app version.
- **Figures and tables:** every map, chart, table and photo in one panel with its number, caption, data source, photographer credit and licence. Numbering, cross-references and the list of figures update themselves, and data figures redraw when the data changes.
- **Report checker:** rule-based checks before sign-off (how it works is below).
- **Comment-response matrix:** reviewer and regulator comments, imported from a client's commented Word file or typed in, each with its response, who answered and a link to the changed text. It exports as the table regulators expect and blocks sign-off while comments are open.

**Why customers pick Waxwing Lab over Word and Zotero**

Don't try to beat Word at writing or Zotero at collecting papers. Win on the one thing neither can do, knowing the data behind the report, and never trap anyone: Word and Zotero files come in, Word files go out.

- **Numbers and figures that know their data.** In Word a count is typed and a map is a pasted picture. In Waxwing Lab they are live, open their evidence and update when a record changes, which removes the copy-paste errors behind most correction rounds.
- **References for reports, not just papers.** Zotero holds the papers; Waxwing Lab reads that library and adds the sources a survey report actually rests on, cited automatically where they are used.
- **Review rounds in one place.** The comment-response matrix turns a client's commented Word file into a tracked list that neither Word nor Zotero keeps.
- **Checks Word can't run.** Because Waxwing Lab knows which numbers, species and sources come from data, it can check them.
- **No lock-in.** Zotero stays the library, last year's report imports from Word, and exports are clean, editable Word files with numbered captions and a formatted reference list, so clients who live in Word never notice.
- **Prove it on a real report.** With a design partner, time one report from data freeze to submission and count the correction rounds, once in Word and once in Waxwing Lab. If both don't drop visibly, fix that before selling.

**How the report checker works**

It isn't AI. Waxwing Lab stores a report as structured content: numbers from data are tokens, species link to the project checklist, and citations and figures are objects. Each check is a small rule that walks that structure and returns findings with their place in the text. Each rule is one function tested on a good and a bad example report, which suits vibe-coding: describe the rule, build it, test it, ship it. The checker flags but never edits, and it lists the checks it did not run.

Start with five rules and add more as users ask:

1. **Typed numbers:** numbers typed into the text near a species or effort term are flagged for the author to confirm or replace with a data token, and tokens whose value changed since the last review are listed.
2. **Species:** every species named in the text is on the project checklist and either has records or is marked as not recorded; each species keeps one name throughout, and scientific names are italic.
3. **Citations:** every in-text citation has a reference-list entry and every entry is cited; sources older than a set age are flagged.
4. **Figures and tables:** each one is numbered in order, captioned and mentioned in the text.
5. **Leftovers:** template placeholders, empty required sections and open comments in the matrix.

Later rules: dates outside the survey period, mixed units or decimal separators, coordinates outside the study area, and sensitive-species locations in a public report.

**Build notes.** The Zotero desktop app serves a local copy of its web API on the user's computer, and reads need no authentication, so Waxwing Lab can read the library without the cloud. Citation formatting usually relies on citeproc-js, which is licensed CPAL or AGPL: check those terms before bundling it, or ask Zotero to format citations through the same local API.

### Stonechat Lab — bring field data in: sheets, maps, tracks and telemetry

For ornithologists and ringers, mammal and large-carnivore teams, telemetry projects, wind-farm surveyors and habitat mappers: anyone whose field record is a drawing on a map. Stonechat Lab is map-based from the first click. It types up paper field sheets of every kind, from vantage-point watch forms to ringing sheets, pins scanned field maps and old survey maps to coordinates, digitises what was drawn on them, reads GPS tracks and field-app exports, and turns radio-telemetry bearings into located fixes with their error ellipses. Every point it makes records how sure its position is, so reports and exports carry the uncertainty with them. Its main output is tidy Excel workbooks, one per method, ready for the analyst. It launches with the other three apps, built in a second sprint straight after the first.

**The gap.** Many monitoring methods record on a map, not a form. Territory mapping, the method behind the Common Birds Census, marks every contact on large-scale visit maps and compiles species maps at the end of the season ([ECN protocol](https://ecn.ac.uk/sites/default/files/ECN/Protocols/BC.pdf)). Wind-farm vantage-point watches plot every target flight on a map, one map per watch, with its height at detection and every 15 seconds after ([NatureScot](https://www.nature.scot/recommended-bird-survey-methods-inform-impact-assessment-onshore-windfarms)). Snow tracking, sign surveys and habitat mapping produce points, lines and areas too. Today they are traced by hand into a general GIS, schemes that could afford it built their own tools, such as [Sovon's Autocluster](https://pub.sovon.nl/pub/publicatie/18253), and telemetry bearings go through ageing tools such as [Locate II](https://www.dal.ca/faculty/agriculture/faculty/pfes/vilis-nams/locate-ii.html), a DOS program, or the R package sigloc, last updated in 2014. Stonechat Lab gives these methods one map table with each method's own symbols, rules and checks.

**How it works.** The Workflow panel walks through six steps:

1. **Sources:** paper field sheets and voice memos, scanned field maps and old survey maps, GPS tracks and waypoints, and exports from QField, Mergin Maps and other field apps.
2. **Pin maps:** pin each scan to coordinates; field maps printed by Fieldfare Lab pin themselves.
3. **Digitise:** type sheets beside their scans, trace registrations, flight lines, trails, signs and habitat areas with the method's symbols and codes, or type telemetry bearings.
4. **Compile:** species maps across visits, triangulated fixes, flight time at risk height and grid-square summaries.
5. **Check:** map-fit errors, poor triangulation geometry, watch hours against targets and gaps in effort.
6. **Send to the project:** checked layers join the project for Nightjar Lab's map and Waxwing Lab's reports, or go out as standard files.

**Core map features at launch**

- **Map and Table views:** the main area shows the map by default, or a Table view of the same records for sheets that are mostly rows, such as ringing sheets. The map carries the shared basemaps, orthophotos, the study area, Fieldfare Lab's stations and the user's own layers. Each method draws with its own standard symbols and legend.
- **Pin scanned maps:** control points clicked on the scan and on the map, with a choice of fit (Helmert, affine, second-order polynomial or thin-plate spline, as in QGIS's Georeferencer), the error of each point and of the whole fit shown live, and a fit report kept with the map. Field maps printed by Fieldfare Lab carry corner marks and a QR code, so their scans pin themselves.
- **Digitise by keyboard and click:** points, lines and areas with snapping, typing species and behaviour codes as you click. Attributes come from the method, and every feature keeps a link to the scan region or GPS track it came from.
- **Visits on a time line:** each visit is a layer with its date, observer, weather, start and end time and the route walked. A time slider and filters show one visit, one species or one observer.
- **GPS tracks and field-app data:** GPX, KML and FIT tracks and waypoints, phone photos with GPS, and GeoPackages from QField and Mergin Maps. Records without coordinates are placed on the track by their time.
- **Position accuracy on every point:** each feature carries how sure its position is, from the GPS accuracy, the map fit or the triangulation ellipse, and exports it as Darwin Core's coordinate uncertainty.
- **Sensitive sites:** nests, dens and roosts of sensitive species are blurred to a grid square in any export or printed map meant for the public.
- **Grid summaries:** records summarised on 1 km and 10 km squares of the EEA reference grid or a national grid, as presence and effort per square, with no modelling.
- **Map sheets and exports:** printed species maps, flight-line maps per vantage point and season, fix maps per animal and occurrence maps, plus GeoPackage, Shapefile, KML, GPX and Darwin Core.
- **Excel workbooks:** the main export. One workbook per method and season, with a sheet per table (visits, records, flights, fixes, trails), a sheet describing every column, coordinates and position accuracy on every row, frozen headers and filters, and IDs that match the features on the map. GeoPackage and CSV carry the same data for GIS and R.

**Field sheets: paper to records.** Stonechat Lab types up every paper form that comes back from the field, whether its records have a map position, such as vantage-point watch forms and carcass searches, or are mostly rows, such as ringing sheets, nest cards and sample labels. Row-type sheets are worked in the Table view; every record still keeps a place, even if it is just the ringing site or the net, so it also shows on the map.

- **Sheets inbox:** scans (PDF, JPEG, PNG, TIFF), phone photos and voice memos, grouped by batch and method, with a status for every page: new, entering, entered, checked or sent. Originals stay read-only with checksums, like Nightjar Lab's media.
- **Straighten and line up:** each page is straightened from the corner marks on the form, or from four corners the user clicks, and lined up with its form layout so every box sits where the layout expects it. Tilted, cropped or blurred pages are flagged before anyone types.
- **Form layouts:** each paper form is set up once by drawing boxes on a blank copy. Each box gets a field, a type (text, number, date, time, code, species, position or sketch) and an optional code list, and layouts save as files a team can share.
- **Forms that recognise themselves:** Fieldfare Lab prints blank forms for each station, transect section or visit, with corner marks and a QR code naming the project, method and station. Scans of those forms open on the right layout with the header already filled in.
- **Scan beside the form:** the scan sits beside the entry rows; moving to a field zooms the scan to its box and highlights the current row on the paper.
- **Voice memos beside the form:** a memo plays beside the form with keys to loop, slow down and skip back, and each record keeps the moment in the recording it came from.
- **Keyboard-first entry:** species shorthand codes with autocomplete in local and scientific names, the team's own code lists (such as BTO two-letter codes), repeat-last-row, Enter to save and move on, and no mouse needed. Every field autosaves.
- **Checks while typing:** species not on the project checklist, dates outside the survey period, positions outside the study area, times outside the count window, counts far above anything recorded at the site, missing required fields, and rows that repeat another sheet. Each check says why it fired; it flags and never blocks, and the value typed is the value kept unless the user changes it.
- **Unreadable, not guessed:** a box can be marked unreadable or crossed out on the sheet, and it stays marked in the records and in every export.
- **Double entry and spot checks:** an optional second typist enters the same sheets without seeing the first entry, and differences are shown side by side to settle. A lighter option re-enters a random sample of sheets and reports the error rate per typist. A progress board shows sheets entered, checked and outstanding, by person.
- **Provenance:** every record links to the crop of the scan, or the moment in the memo, that it came from, and stores who entered it, who checked it and when. The crop opens wherever the record appears, in Nightjar Lab and in Waxwing Lab's report check.
- **Imports:** spreadsheets through a column-matching step and table exports from ODK, KoBo, Survey123 and CyberTracker, all mapped to the same records and run through the same checks.
- **Send to the project and export:** a checked batch joins the project in one step and can be withdrawn while nothing uses it yet. Records appear in Stonechat Lab's Map and Table views and as layers in Nightjar Lab, Waxwing Lab's reports use them in data tokens, tables and maps, and they export as a Darwin Core archive, CSV and GeoPackage.

**Sheet templates at launch.** Each turns one paper form into records, without analysing it:

- **Observations and counts:** point counts, transects split into sections and distance bands (such as the 200 m sections and 0–25, 25–100 and over 100 m bands of Poland's common breeding bird monitoring) and casual records in Darwin Core fields, tied to Fieldfare Lab's stations and transect sections, with the count period and weather for each visit.
- **Ringing sheets:** ring number, species, age, sex, biometrics, time and net or trap, with checks for ring-series order, duplicate rings and measurements outside the species' usual range. Totals of new birds and retraps per species and session go straight into reports, and records export in the EURING exchange code.
- **Nests, roosts and dens:** record cards with revisits, contents, counts, stage and photos, one card per site across the season.
- **Samples:** QR labels printed before fieldwork; scanning a label opens its record, and storage, shipment and lab results join back to it.
- **Your own form:** any other sheet, from a form layout and field list the user sets up, with the same entry, checks, provenance and exports.

**Later, behind the guardrails.** Read-assist: printed text read by OCR and voice memos transcribed on the computer arrive as suggestions, and each value is confirmed against the highlighted scan or the replayed audio before it is saved. Handwriting recognition comes only if testing shows it saves time without adding errors.

**Method modules at launch.** Each one follows a published field method and stops where analysis starts. They are built in this order:

- **Territory mapping:** visit maps with standard registration symbols (song, display, pair, nest, disputes, and simultaneous registrations linked by a line), compiled into one species map per season and printed. The analyst draws each territory cluster by hand; the app counts the registrations and visits in it and checks them against the user's rule, such as at least 2 of 8 visits, then exports for Autocluster or INBO's [territoria](https://zenodo.org/records/8160792). It never draws territories by itself.
- **Vantage points and flight lines:** vantage points with viewsheds worked out from the elevation model at a height the user sets, such as the lowest rotor tip, with forest blocking the view. A watch log totals hours per vantage point and season against the target (NatureScot asks for at least 36 hours per season). Flight lines are drawn per watch with reference numbers and height bands at detection and every 15 seconds, giving time at risk height multiplied by flock size. Each flight is assigned to turbine buffers, such as the 500 m buffer per turbine in Poland's draft guidance, observers' height estimates are calibrated against objects of known height, and the totals export for collision-risk tools.
- **Radio telemetry:** a tag register, receiver stations, and bearings typed with their time and signal quality and drawn live. Beacon tests at known positions measure each team's bearing error. Fixes are triangulated with Lenth's maximum-likelihood estimator or Andrews' and Huber's robust versions, each with its 95% error ellipse, and flagged when bearings cross at poor angles, were taken too far apart in time or too far from the animal. Homing and visual fixes stay separate, and a mortality-signal log is kept.
- **Tracks per animal:** triangulated fixes and GPS-collar fixes (from collar CSV files or Movebank) on one time line per animal, with simple calculations: 100% and 95% minimum convex polygons, distance and time between fixes, daily distance moved, and distance from each fix to turbines, roads or roosts. Kernel home ranges and movement models stay in R (adehabitatHR, ctmm, amt) or Movebank, which it exports to.
- **Snow tracking and trails:** the tracker's GPS route split into on-trail, lost and backtracked sections, group size per section, and signs (scats, urine, beds, kills and scent marks) and genetic samples pinned along the trail with photos, plus snow depth and days since snowfall. A campaign view brings together coordinated 2–3 day counts by several teams, and records are graded with the SCALP categories C1–C3 used in large-carnivore monitoring. Minimum counts and pack territories stay the analyst's call.
- **Sign surveys:** stretches and sites such as the 600 m otter survey stretch, beaver lodges and dams, badger setts and bat roosts, with the length searched, where the search stopped, and whether the site was positive; summarised per grid square.
- **Transects and sightings:** walked or driven routes from the GPS track, split into sections. Sightings by bearing and distance become positions and perpendicular distances from the line, with magnetic north corrected, and bat-detector passes are placed on the route by their time stamps. Exports for Distance.
- **Habitat mapping:** areas coded with Natura 2000, EUNIS or a national habitat list, target notes with photos, a minimum-mappable-unit check and areas per class. The map feeds Fieldfare Lab's habitat-based layouts.
- **Nests, dens, roosts and leks:** sites with revisits through the season, a status per visit and distance zones around them, protected as sensitive sites.
- **Carcass searches at wind turbines:** search plots or transects per turbine, search dates and searchers, carcasses with species, condition, and distance and bearing from the turbine, plus searcher-efficiency and carcass-persistence trials, exported in the layout GenEst reads. Fatality estimates stay in GenEst.

**How it fits with the other apps**

- **From Fieldfare Lab:** the study area, stations, transects and vantage points, plus printed field maps that pin themselves.
- **To Nightjar Lab:** mapped records, flight lines, trails and fixes on the same map and timeline as camera and recorder files.
- **With Waxwing Lab:** species maps, flight-line maps, fix maps and grid summaries go into reports as live figures and numbers, each opening the features behind it.

**What it never does.** It never draws territories, counts packs, fits kernel home ranges or movement models, estimates density, fatality rates or collision risk. It compiles, measures and locates, shows the uncertainty, and hands the analysis to the expert's tools.

**Why customers pick it.** One map table for the methods a general GIS makes slow: a season of territory visits compiled in minutes, vantage-point hours and flight times totalled for the report, telemetry fixes with honest error ellipses, and every point traceable to the scan, track or bearings it came from. Design partners can time one season's species maps or one month of telemetry fixes, before and after.

**Build notes.** Use small, permissively licensed parts, each licence checked before adding. Keep the maths in plain, tested functions in the shared core: map fits with residuals, positions from bearing and distance, the triangulation estimators and their error ellipses (written from Lenth's 1981 paper and the published M-estimator methods, not copied from GPL packages such as sigloc), viewsheds on the elevation model and time at risk height, each checked against examples worked by hand or in QGIS and R. Magnetic declination comes from the [World Magnetic Model](https://www.ncei.noaa.gov/products/world-magnetic-model): its source code is in the public domain, WMM2025 is valid to the end of 2029, and NOAA's calculator gives values to test against. Ship the next model's coefficients in an update when it is released.

### The shared platform (Hub)

- One sign-in and one license across all apps.
- One project format: a SQLite file plus references to media files, exportable as GeoPackage.
- A shared species list (GBIF backbone), map engine and design system.
- A small cloud side at first: accounts, licenses and signed updates. Team sync comes later.

Design prompts for the shared shell and each app are in their own tabs: Design prompts

## Architecture and tech stack

Build four thin apps on one shared core, all in TypeScript so one person can vibe-code them: Electron for the desktop shell, React for the interface, and a small, heavily tested core of plain functions for checks and counts. Every layer is permissively licensed, so the product can stay closed-source.

\[embedded content: architecture · 4 apps, a shared core, optional cloud\]

Every app runs offline on the shared core. Modelling happens in the expert's own tools, and the cloud only handles accounts, licenses and updates.

| Layer | Choice | Why |
| --- | --- | --- |
| App shell | Electron, TypeScript and React | The most common desktop stack for AI coding tools; one language end to end |
| Maps and geometry | MapLibre GL and Turf.js, with PMTiles for offline basemaps | Fast maps that work offline; Turf covers grids, buffers and distances |
| Routing | A shortest-order solver on straight-line or road distances | Low risk: the worst error is a longer route |
| Storage | One SQLite file per project, with GeoPackage export | Easy to back up, inspect and open in QGIS |
| Photo metadata | exifr | Reads EXIF and XMP with no native code |
| Checks and counts | A small core of plain TypeScript functions | Fully tested against hand-checked golden datasets |
| AI, later and optional | Import results from AddaxAI and other free tools first; onnxruntime-node with MegaDetector's MIT or Apache weights only if users ask to run models inside Nightjar Lab | Runs inside the same app, as suggestions only |
| Reports | docx for Word; PDF from Electron's built-in print | No second language or service |
| Tests | Vitest for calculations, Playwright for clicking through the app | Run automatically on every change |
| Cloud (Hub) | Paddle and Keygen for billing and licenses, plus a signed update server | No customer data to host at first |

**Why not build on QGIS.** QGIS is licensed GPL v2 or later, and code that imports its modules must be GPL-compatible ([QGIS user list, Dec 2025](https://lists.osgeo.org/pipermail/qgis-user/2025-December/055889.html)). QGIS plugins are treated as derived works that must be GPL ([OSGeo discuss](https://lists.osgeo.org/pipermail/discuss/2021-March/039273.html)). A paid app built on QGIS would have to give every buyer its source and the right to redistribute it. Instead, ship a free GPL plugin that opens Cairn projects in QGIS: users get the bridge, and the apps stay closed.

**Engineering principles**

- **Offline first.** Every task works with no internet; the cloud only checks licenses and delivers updates.
- **Originals are read-only.** Media files are referenced and hashed, never moved or edited.
- **Reproducible by default.** Every report stores the app version, data version and definitions used.
- **Open at the edges.** Publish the project format spec and the QGIS plugin; keep the apps themselves closed.
- **Ready for the expert's tools.** Analysis-ready exports for R, and habitat maps imported from QGIS or anywhere else.

## Data standards and AI models

Speak the community's data standards from day one, and ship only AI models whose licenses allow a paid product. MegaDetector's MIT or Apache variants, SpeciesNet and Perch 2.0 qualify; BirdNET needs a commercial license first.

| Component | Used for | License | Decision |
| --- | --- | --- | --- |
| [Camtrap DP](https://camtrap-dp.tdwg.org/) (TDWG) | Camera-trap exchange: deployments, media, observations | Open standard | Native exchange format for Nightjar Lab; already used by Agouti, TRAPPER, eMammal and Wildlife Insights |
| Darwin Core and GBIF | Publishing occurrence records | Open standard | One-click export to a GBIF-ready archive |
| GBIF backbone taxonomy | One species list across all apps | Open data | Single source of names in all four apps |
| [MegaDetector v6](https://microsoft.github.io/MegaDetector/model_zoo/) | Finding animals, people and vehicles; hiding empty frames | Variants under MIT, Apache-2.0 or AGPL-3.0 | Later, as suggestions only; ship MIT or Apache-2.0 variants (such as MDV6-apa-rtdetr), never the AGPL ones |
| [SpeciesNet](https://github.com/google/cameratrapai) | Species suggestions for nearly 2,500 categories | Apache 2.0 | Later, as suggestions a person must confirm |
| [Perch 2.0](https://github.com/google-research/perch) | Audio species suggestions; [trained on about 14,600 species](https://arxiv.org/html/2512.03219v1) | Apache 2.0 | Later, with audio recorder support |
| [BirdNET v2.4](https://birdnet-team.github.io/birdnet) | Bird audio ID | Code MIT; models CC BY-NC-SA 4.0 (non-commercial) | Only with a commercial license from the BirdNET team |

**Accuracy in the field.** Models score lower on real surveys than on benchmarks, especially for regional fauna ([UK mammals study, 2026](https://arxiv.org/pdf/2606.10940)). Keep a person in the loop, show each project a validation report (precision and recall on a hand-checked sample), and count nothing a person hasn't confirmed. Default the animal threshold to the 0.15–0.3 range the [MegaDetector team recommends](https://microsoft.github.io/MegaDetector/faq/).

**Survey design methods.** Implement spatially balanced (GRTS) and stratified designs from the published methods, rather than wrapping GPL-licensed R code.

## Roadmap

Build Fieldfare Lab, Nightjar Lab and Waxwing Lab in a one-month sprint, then Stonechat Lab in a second, four-week sprint while design partners start testing the first three. Fieldfare Lab opens as a free public beta in month 2, Stonechat Lab joins the private beta by month 3, and all four apps launch paid at the end of month 5. Audio recorders, imported AI results and the free Reader come after launch. This assumes one person working full time with Claude Code on a plan with high usage limits; the feature-by-feature build order is in Build setup.

\[embedded content: roadmap · 5 phases, 5 gates, months from kickoff\]

Each diamond is a go/no-go check: golden datasets ready after week 1; every launch feature passing its golden tests at the end of the sprint; Fieldfare Lab used to plan 3 real surveys, Nightjar Lab's counts matching hand-checked answers exactly on design partners' data, Stonechat Lab's sheet entries matching hand-typed copies exactly and its triangulated fixes and flight-time totals matching beacon tests and hand-worked answers, all by month 3; the security pass done and signing, payments and licence terms ready by month 5; and AI suggestions checked against hand-tagged data by month 9. If a gate is missed, fix that phase before starting the next. If Waxwing Lab or Stonechat Lab isn't ready by month 5, launch the others and ship it in an update rather than moving the launch; for Stonechat Lab, the last method modules move to the update first.

**Where a one-month sprint usually slips.** Waxwing Lab's editor and Word export; lining up badly photographed field sheets; scanned maps with too few clear control points; messy real files, such as camera models that write metadata differently or shapefiles without a coordinate system; usage limits on the AI plan; and paperwork that runs on other people's time: company registration, the code-signing certificate, payment-provider approval and the lawyer. Start the paperwork in week 1 so it's done by month 5.

**First release (end of month 5)**

- **In:** Fieldfare Lab (study area, habitat filter, camera, ARU, trap and nestbox layouts, transects, point counts, quadrats, routes, sun times, cost estimator, GPX, field maps); Nightjar Lab for photos and video (import, timestamp checks, the map, timeline and folder browser with metadata, tags, saved searches, file counts, equipment fleet, Camtrap DP export); Waxwing Lab (factual reports with references, figures and a comment-response matrix, in Word and PDF; the report checker launches with five rules); Stonechat Lab (pinned scanned maps, digitising with each method's symbols, visits on a time line, GPS tracks and field-app data, territory mapping, vantage points with viewsheds and flight lines, radio-telemetry triangulation with error ellipses, GPS-collar fixes, snow tracking, sign surveys, transects and sightings, habitat mapping, nest and roost sites, carcass searches at wind turbines, paper field sheets of every kind with Map and Table views, and Excel workbooks as the main export); accounts, licensing, signed updates and the free tier.
- **Out until later:** audio recorders, AI suggestions, field-sheet read-assist (OCR and transcription), cloud sync, the field phone app, and any modelling.

**Why this order.** The sprint builds Fieldfare Lab first because it is the simplest and safest app, so it is where you learn the stack and build the shared map, project file and installer; its free beta also starts your mailing list. Nightjar Lab carries most of the value and most of the data-handling risk, so it gets the hardest gate. Waxwing Lab comes third because it can only report what the others produce, and it is the one to delay if time runs short. Stonechat Lab gets its own four-week sprint straight after: it reuses the shared map, project file, species list and Fieldfare Lab's stations and printed forms, it can be built while design partners start testing the first three, and partners' paper archives, field maps and telemetry seasons give it plenty of real data to test on.

## Budget and funding: one developer

One developer and no hires: you plan, build, test, support and sell, and Claude Code writes the code. Year-one cash costs are about $6–14k outside your own time, or $11–24k with the recommended outside security review, against about $380k for a conventional 5.5-person team. These are rough planning estimates, not quotes.

| Role | Who | When | Rough cost (USD) |
| --- | --- | --- | --- |
| Product, domain expertise, vibe-coding, testing and support | You | Full time | Your time |
| Coding, code review and tests | Claude Code with its review agents, plus the automatic checks | Every change | In the AI tools line |
| Interface design and icons | You, from the design prompts, with Claude | During the sprint | In the AI tools line |
| AI tools and code hosting | A high-usage Claude plan and GitHub Pro | Ongoing | $2–4k per year |
| Code signing, accounts, hosting | Vendors | Ongoing | $1–2k per year |
| License terms, privacy and company setup | Lawyer | Before the paid launch | $3–8k |
| Security review (recommended) | Specialist freelancer or firm, one-off | Before the paid launch | $5–10k |

**Funding options, in the order to pursue them**

1. **Bootstrap the first year:** the costs above are small enough to self-fund.
2. **Design-partner prepayments:** discounted founder licenses (for example, two years for the price of one) sold to the first 5–8 partners.
3. **Services revenue:** paid data processing and training workshops, which also surface real needs.
4. **Grants for the open parts:** the project format spec, the QGIS plugin and validation studies.

## Branding

Name each app after a bird whose name or habits match its job, with **Lab** at the end: **Fieldfare Lab** plans, **Nightjar Lab** collects, **Stonechat Lab** maps, **Waxwing Lab** reports. The umbrella brand is Cairn, registered as Cairn Wildlife, the way Adobe is the company and Photoshop the product. These are working names until trademark searches clear them.

**Naming rules**

1. A bird, named in plain English, short enough to say in one breath.
2. A true story that matches the app's job, told in one sentence on the splash screen.
3. "Lab" is always part of the product name, so it never reads as a species label in a data table. In conversation people just say "open it in Nightjar".
4. No existing software product or research tool with the same name.

| Job | Name | Bird | Why it fits | Icon | Color |
| --- | --- | --- | --- | --- | --- |
| Plan stations and routes | **Fieldfare Lab** | Fieldfare (Turdus pilaris), a large thrush | The name probably comes from Old English for ["traveller of the fields"](https://woodlandtrust.org.uk/trees-woods-and-wildlife/animals/birds/fieldfare/), which is the planner's whole job | Fieldfare icon, artwork to come | Olive #6E8E03 |
| Manage camera and audio data | **Nightjar Lab** | Nightjars (Caprimulgus) | Rarely seen by day; at night you find them by their churring call and their eyeshine in a torch beam, which is what cameras and recorders capture | Nightjar icon, artwork to come | Twilight violet #7235D0 |
| Write factual reports | **Waxwing Lab** | Waxwings (Bombycilla) | Red wing tips that look like [sealing wax](https://en.wikipedia.com/wiki/Waxwing), the mark that made a document official | Waxwing icon, artwork to come | Wax red #C3184C |
| Map field records and telemetry | **Stonechat Lab** | European stonechat (Saxicola rubicola), a small chat of heaths and gorse | Named for its call, which [sounds like two stones being tapped together](https://www.rspb.org.uk/birds-and-wildlife/stonechat): it watches its patch from the top of a gorse bush, like an observer at a vantage point, and it is a stone for the Cairn | Stonechat icon, artwork to come | Juniper #088B7A |
| Account and sync | Hub | — | A plain name for the plumbing; "Roost" if it should join the theme | Cairn mark, artwork to come | Stone #5E6166 |

Each app gets its own bird icon instead of a letter tile. The artwork is being drawn and will be added here; until then, designs use plain placeholders in the app colour. **Family line to test:** "Birds of the field, the night, the seal and the stone."

**Names considered and dropped**

| Name | Why it was attractive | Why it was dropped |
| --- | --- | --- |
| Columba, Vulpes, Betula | Latin, with accurate stories | Sounded academic, and mixed a bird, a mammal and a tree |
| Tern | Longest migration of any animal | A [registered trademark](https://www.ternbicycles.com/uk/support/asset/2013/tern-tool-manual-v10) of a bicycle maker, plus Tern travel and AI apps |
| Fennec | Huge ears, night hunter | [FENNEC is registered](https://trademarks.justia.com/owners/wily-fox-technologies-3080098) for software that includes statistical analysis |
| Corax (raven) | Messenger bird; namesake of an early teacher of rhetoric | A [cyber-risk software company](https://www.cbinsights.com/company/corax-cyber-security/) uses it, and the ancients tied Corax to [legal quibbling](https://www.britannica.com/print/article/137168) |
| Inkcap | Mushroom ink once [used on important documents to guard against forgery](https://woodlandtrust.org.uk/trees-woods-and-wildlife/fungi-and-lichens/common-inkcap) | Too close to [InkyCap](https://codeberg.org/42willow/inkycap), a desktop writing app released in 2026 |
| Tyto, Castor, Corvus, Quercus, Myotis, Apis, Strix | Strong biology stories | Already used by software or research tools, or read as something else |
| Godwit | Some of the longest nonstop flights of any bird | A wader of estuaries and mudflats, while the other three are land birds; Stonechat also ties the suite to its Cairn of stones |
| Crossbill | Prises seeds out of closed cones, as the app gets data out of closed notebooks | Already the name of Crossbill, research software for light-sheet microscopes, and of the Crossbill Authority and Crossbill Bone business software |
| Treecreeper | Climbs each trunk from the bottom up, checking every crevice, like reading a field sheet line by line | Kept as the runner-up: a good story, but longer to say than Stonechat |

**Positioning.** For wildlife professionals who must turn fieldwork into defensible reports, Fieldfare Lab, Nightjar Lab, Stonechat Lab and Waxwing Lab carry a survey from field plan to signed-off report, offline and on one map. Unlike free single-step tools, they leave no gaps to fill with spreadsheets. In one line each: **Fieldfare Lab** plans where to go, **Nightjar Lab** shows what was there, **Stonechat Lab** maps where animals went, and **Waxwing Lab** seals what it means.

**Taglines to test:** "From habitat to report." · "Mark the trail from plan to publication." · Spanish: "Del hábitat al informe." · Portuguese: "Do habitat ao relatório."

**Visual identity**

- **Logo:** each app has its own bird icon (artwork to come), and Cairn itself, including the Hub, uses the stone mark: three stacked stones beside CAIRN in a heavy geometric sans, with Wildlife beneath in a regular weight. The logo uses no serif type. Still to finish: clear gaps between the stones so the mark stays readable at 16–32 px, and a CAIRN-only version for small spaces where Wildlife would be too small to read. The icons should work as one family: the same line weight and corner style, a silhouette recognisable at 16 px, a single-colour version for documents and dark backgrounds, and a version on the app colour for the dock and taskbar. Deliver them as SVG plus PNG from 16 to 1024 px, with .ico for Windows and .icns for macOS.
- **Palette:** bright brand colours for the bird icons, the website and large graphics: Fieldfare olive #6E8E03 for hedgerows and stubble fields, Nightjar twilight violet #7235D0 for the dusk light when nightjars start churring, Waxwing red #C3184C for sealing wax, and Stonechat juniper #088B7A for the heaths where stonechats live. Neutrals: Stone #5E6166 for the Hub and the Cairn wordmark, Charcoal #1B1D21 and Bone #F4F1EA. A white bird icon on each brand colour has at least 3.8:1 contrast, above the 3:1 WCAG asks for graphics. Inside the apps, each of the four themes uses a version of the same hue that is safe for text; see Interface design and themes.
- **Type:** IBM Plex Sans for the interface, IBM Plex Serif for reports, IBM Plex Mono for data. All three are open-licensed (SIL OFL), so reports can embed them freely. Small IBM Plex Mono labels on hairline leader lines are the brand's annotation style, in the product and in marketing graphics.
- **Interface:** four themes users can pick in every app (Bone, Graphite, Moss and Peat), set out in Interface design and themes below. Color never carries meaning on its own, since some users are colorblind. Olive and red are the closest pair for red-green colorblindness, so app icons rely on their bird shapes, and switchers and menus always show the app name beside the icon.

**Moodboard direction: the field instrument**

The moodboard points to one idea: Cairn should look like a well-made field instrument and a good scientific figure, not like a nature charity. Dark grounds, fine hairlines, exposed workings and real natural texture. This sets the look of the website, start screens, report covers, decks and social posts; the product interface stays as quiet as Interface design and themes describes.

What each part of the moodboard gives the brand:

- **Survey sheets and maps** (grey cartography, lettered insets, figure panels): layouts built like scientific figures, with lettered panels (A, B, C), coordinate ticks, scale bars and a fine grid. This becomes the default Waxwing Lab report cover and the website's section layout.
- **Point clouds and light trails on black:** hero visuals of real data glowing on near-black, such as tree scans, flight paths and a season of detections drawn as light. Marketing screenshots use the Graphite theme.
- **Hairline callouts with small labels:** the brand's annotation style, 1 px leader lines ending in small IBM Plex Mono labels, used on maps, figures and marketing graphics alike.
- **Transparent product design** (exposed internals on a cutting-mat grid): the brand metaphor "nothing hidden". Show the layers (photo, tag, table, report) as an exploded, see-through stack, matching the promise that every number opens its evidence. Take the idea, not the look: no dot-matrix wordmark and no imitation of any existing gadget brand.
- **Feather macro textures** (barred, iridescent, eyespotted): photography of feathers, bark and lichen in muted umber, slate and bone, with the iridescent green and violet sheen that already matches Fieldfare olive and Nightjar violet.
- **Red trajectory lines and markers:** one signal colour, Trace red #E0301E, for paths, pins and highlights in brand graphics only. It never appears in the product interface, where red-orange means error.
- **Night photography** (an owl over dark grass): Nightjar Lab's world of dusk and night images, infrared camera frames and dark skies with one lit subject.

| App | Hero image direction |
| --- | --- |
| Fieldfare Lab | Satellite land-cover texture with a survey grid and a red route trace |
| Nightjar Lab | Night flight and infrared camera frames, with detections drawn as light trails along a timeline |
| Waxwing Lab | A figure-panel report page beside a feather macro with its wax-red tip |
| Cairn | The exploded stack: photo, tag, table and report, layered and see-through |

**Imagery rules**

- Own or commissioned photography and real project scans used with permission; never stock wildlife clichés or cartoon animals. The moodboard images are reference only.
- A desaturated base with one colour allowed to speak: vegetation green in a scan, a red trace or a violet sheen.
- Plenty of near-black or bone space, and one subject per image.
- Motion for marketing only: slow light-trail reveals and turning point clouds. The product itself stays nearly still.

**Voice.** Precise, plain and field-tested. Show numbers instead of adjectives, and never oversell the AI: every accuracy claim comes with its validation data.

**Before spending on the brand.** A quick web search found no software called Fieldfare. Two names are in use nearby: [Waxwing](https://www.crunchbase.com/organization/waxwing-ai) is an AI marketing platform and [Nightjar](https://ZEIT.co/experts/nightjar) is a Sydney digital agency. Neither is a direct rival, and the "Lab" ending helps, but this is not a trademark clearance: run formal searches in classes 9 (software) and 42 (software services) in each launch market and through WIPO, then secure domains and social handles. Renaming later is costly: [AddaxAI had to drop the name EcoAssist](https://github.com/PetervanLunteren/AddaxAI) to avoid legal trouble.

**Umbrella name and domains.** Call the suite Cairn day to day and register the brand as **Cairn Wildlife**: it says who the suite is for and leaves "Lab" to the apps. Plain "Cairn" is crowded in software (for example, [a workplace-safety compliance tool](https://www.capterra.co.uk/software/1103680/Cairn)), and two firms already trade as [Cairn Labs](https://village.ai/company/cairnlabs), so avoid "Cairn Lab" as the company name.

| Domain | Status when checked, 30 November 2026 | Plan |
| --- | --- | --- |
| cairnwildlife.com | No record at the .com registry, so likely free | Register now as the main site |
| cairnecology.com | No record at the .com registry, so likely free | Register now and redirect to the main site |
| cairn.eco, cairn.earth | Not checked; both endings exist | Check at the registrar for a short second address |
| cairnlab.com | Taken since June 2026, through a service that catches expiring domains | Ask the price only if you really want it |
| cairn-lab.com, getcairn.com, cairnsuite.com, cairnfield.com | Taken | None |
| cairn.lab | Not possible: ".lab" is [not a domain ending](https://data.iana.org/TLD/tlds-alpha-by-domain.txt) | None |

## Interface design and themes

Every app offers four themes, picked in Settings or from the command palette. The choice follows the user across all four apps, with an optional override per app. "Clean but professional" here means the interface stays quiet so the data, photos and maps carry the colour, the way a GIS or a code editor does. The model is BioTopo Lab, the owner's earlier proof of concept: a dark, dense GIS workstation that feels professional and is likely to sell better than a softer design. Graphite is the default theme for that reason.

**Layout, taken from BioTopo Lab**

- **Dockable panels around the main area.** A numbered Workflow panel and a Layers panel on the left, the map (or image grid, timeline or report page) in the middle, a Context panel on the right, and Console and Results tabs at the bottom. Every panel can be moved, floated, closed and restored from the View menu, and the layout is saved per user.
- **Guided, never locked.** The Workflow panel lists the job as numbered steps with ticks for the ones done. The Context panel explains the current step in plain words, offers a Quick start (recommended) with only the essential choices, and keeps everything else under More options (open only if you need them). Any step can be opened at any time.
- **Show the work.** The Console logs every action with a timestamp, including which data source was used, any fallback and any warning, and the log is saved with the project. The status bar shows the running job, its step ("step 3 of 7"), progress, elapsed time and a Cancel button. Long jobs never freeze the window.
- **Colour only for data.** The interface is monochrome; the map, layer swatches, photos and charts carry the colour. Buttons and selections stay neutral.
- **Familiar maps.** The map takes most of the window, on a standard light basemap by default, whatever the theme.
- **One fix to BioTopo Lab: the map toolbar.** Its icons at the top left are mixed in style and hard to tell apart. Cairn uses one consistent outline icon set, groups the tools by task with separators, gives every icon a tooltip with its name and shortcut, and lets users switch on text labels under the icons.

\[image: BioTopo Lab: Workflow and Layers panels on the left, the map in the middle, the Context panel on the right, the Console and status bar at the bottom\]

*BioTopo Lab 1.1.0, the reference for Cairn's layout. Keep everything except the map toolbar icons at the top left.*

**Design principles**

- **Neutral chrome.** Colour carries meaning or identity only. The app colour appears in three places only: the app icon, a thin marker on the active workflow step, and the focus ring. Buttons, selected rows and panels stay neutral, light on dark in Graphite.
- **Flat surfaces.** Panels are separated by 1 px borders; shadows appear only on floating menus and dialogs.
- **One type family.** IBM Plex throughout, with tabular figures in tables so columns of numbers line up. Interface text is never smaller than 13 px, and there are two densities, compact and comfortable.
- **A strict grid.** 4 px spacing, 6 px corner radius and one outline icon set (Lucide, ISC licence).
- **Little motion.** Transitions under 150 ms, switched off when the operating system asks for reduced motion.
- **Status never by colour alone.** Every state has an icon, a label and a shape; colour only supports them.

**The four themes**

| Theme | Best for | Character |
| --- | --- | --- |
| Bone (light) | Bright offices and daytime; maps, reports and fine detail | Warm off-white panels and near-black text; the most legible for small text |
| Graphite (dark monochrome) | Long image-review sessions and dim rooms | Neutral greys with no tint, so nothing colours the photos |
| Moss (olive green) | Long sessions when white glares and near-black feels heavy | Deep olive-drab panels with cream text; a softer dark theme |
| Peat (dark sepia) | Evening and night work in field stations | Warm dark brown with cream text, less glare and less blue at night |

The settings menu shows each theme's name with its plain description underneath.

**Colour tokens**

Components never use a hex code directly; they use these tokens, and each theme fills them in.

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

**Contrast checks.** Measured on every background, panel and raised surface: body text is at least 8.3:1 in every theme (the strictest WCAG level asks for 7:1), secondary text at least 5.3:1, app accents and status colours at least 4.7:1, text on accent buttons at least 5.3:1, and strong borders at least 3:1 (WCAG asks 3:1 for interface parts). On Graphite, Moss and Peat, accent buttons use dark text. In Bone, Nightjar and Waxwing use their bright brand colours unchanged, while Fieldfare and Stonechat take deeper versions (#4F6800 and #00796A) so text on them stays readable. In the dark themes the accents are lighter tints set at different lightness, so colour-blind users can still tell the four apps apart. The error colours changed with the bright palette so they stay clear of Waxwing red. The weakest pairs for red-green colour-blind users are warning amber against Fieldfare olive in every theme, and the error colour in Moss, so warnings and errors always carry their icon and label.

**What never changes with the theme**

- **Photos, video and spectrograms** sit on a neutral grey surround in every theme. A tinted surround shifts how coat colours and markings look, which matters when identifying species.
- **Waxwing Lab's page canvas** stays white paper, because it shows what will print. Charts and figures in reports use the print palette.
- **Satellite imagery is never tinted.** The basemap is chosen separately from the theme: the standard light map by default, as in BioTopo Lab, with dark, satellite and plain options. Map symbols use one categorical palette checked in all four themes.

**Eye comfort, said honestly**

Sell Moss and Peat on comfort and low glare, not on eye health. The American Academy of Ophthalmology finds no scientific evidence that light from screens damages the eyes; eye strain comes from blinking less, and frequent breaks help most. Research on display polarity also finds dark text on a light background more legible, especially for small text in bright rooms, while dark themes cut glare in dim ones. Health claims would be hard to defend and could break consumer-protection rules, so the settings screen describes each theme by when to use it. Comfort features that do help:

- **Day and night themes.** The user picks one for each (for example Moss by day and Peat at night), and the app follows the operating system or switches at local sunset, using the same sun calculations as Fieldfare Lab.
- **No pure white on pure black.** The dark themes use off-white text on near-black panels, which reduces the glow around letters.
- **Text size from 90% to 150%,** and Windows high-contrast mode is respected.
- **An optional break reminder,** off by default, for long tagging or writing sessions.

**How to build it**

- The theme tokens live in one file in packages/ui and become CSS variables, so a theme is just a column of values and adding one later is cheap.
- The theme is set as an attribute on the root element. Electron's native theme setting keeps title bars and scrollbars in step, and MapLibre keeps the basemap the user picked.
- The choice is stored in the Hub account so it follows the user between apps and computers.
- Tests: a unit test checks every text-and-surface pair against the thresholds above, Playwright screenshots cover the key screens in all four themes, and a colour-blindness simulation checks status colours against the app accents.
- All four themes ship at launch; because components only read tokens, each extra theme costs testing time, not redesign.

## Subscription plans and pricing

Price All Apps at $540 per user per year, not far above the $399 a single audio tool costs today, and give generous discounts to students, universities, NGOs and lower-income countries. All prices are proposals to test with design partners.

| Plan | For | Includes | Price (USD, billed yearly) |
| --- | --- | --- | --- |
| Free | Students, trials, small projects | Fieldfare Lab in full; Nightjar Lab with 1 active project; Waxwing Lab reports with a watermark | $0 |
| Single App | Individual professionals | Nightjar Lab, Waxwing Lab or Stonechat Lab | $25/month ($300/year) |
| All Apps | Individual professionals | All four apps and priority support | $45/month ($540/year) |
| Team | Consultancies, labs, NGOs | All Apps plus shared licenses, roles and an admin console | $60 per seat per month, 3-seat minimum |
| Enterprise and Government | Agencies, large NGOs, universities | Team plus purchase orders, site licenses and training; single sign-on, a support SLA and team sync only once there's capacity to back them | Custom, usually a site license |

Month-to-month billing costs 20% more than these yearly rates.

**Discounts**

- **Students:** a free Student plan (All Apps, non-commercial use), re-verified each year.
- **Teaching:** free classroom licenses for courses, which seeds the next generation of users.
- **Academic staff and research labs:** 60% off, so All Apps costs $216 per year.
- **Registered nonprofits:** 40% off.
- **Purchasing-power pricing:** 30–80% off by the World Bank income group of the buyer's country. [Raven Pro already gives free licenses](https://www.birds.cornell.edu/brp/raven-pro) to people in low- and middle-income countries, so the market expects this.

**Policies that build trust**

- **Local processing is unlimited** on every paid plan. Everything runs on the user's own computer, so offline field teams are never penalized.
- **No data hostage.** A lapsed account goes read-only, and full export keeps working.
- **Perpetual fallback.** After 12 consecutive months, users keep the version they had, [as JetBrains does](https://sales.jetbrains.com/hc/articles/207240845). This answers the main objection governments and universities raise against subscriptions.
- **Grant-friendly terms:** multi-year prepaid licenses that match grant periods, formal quotes, and invoices against purchase orders.
- **A 30-day full trial** with no card required.

## Subscription and license management

Buy billing and licensing instead of building them: Paddle as merchant of record, Keygen for licenses and offline activation, and one small entitlement service of your own that joins them to your accounts.

\[embedded content: license flow · checkout to offline check\]

Paddle tells your entitlement service about every purchase, renewal or failed payment. Keygen turns that into a signed license, and the app verifies it locally, so field laptops keep working without a connection.

| Component | Choice | Role |
| --- | --- | --- |
| Billing and tax | [Paddle](https://www.paddle.com/vat), merchant of record | Checkout, subscriptions, invoices and sales tax in over 100 jurisdictions. Paddle is the legal seller, so you never register for tax country by country |
| Licensing | [Keygen](https://www.github.com/keygen-sh/keygen-api) | License keys, entitlements, device activation and signed license files for offline use; a self-hosted edition exists |
| Isolated networks | [Keygen Relay](https://keygen.sh/docs/relay/) | Floating licenses inside offline or air-gapped government networks |
| Sign-in | An identity provider with SAML single sign-on (such as WorkOS or Auth0) | Email login for individuals, single sign-on for agencies and universities |
| Entitlement service | Your own small service | Maps plans to features and seats, listens to Paddle webhooks, updates Keygen, runs the admin console |
| Large contracts | Direct agreements | Government tenders and site licenses that must be invoiced locally |

Paddle publishes an all-in fee of [5% + 50¢ per transaction](https://www.paddle.com/resources/paddle-heavy-lifting-finance), covering payments, tax, fraud and billing support. That is worth it until revenue justifies a finance team.

**License rules**

- **Named users:** each seat signs in on up to 2 computers, the same allowance Kaleidoscope Pro gives.
- **Floating seats** for labs and classrooms: a shared pool for concurrent users.
- **Offline lease:** the app checks a signed license file locally and renews it whenever it is online. It keeps working 45 days offline, and field stations can request longer leases.
- **Air-gapped networks:** a yearly license file loaded by hand, or Keygen Relay for floating seats.
- **Failed payment:** 14 days of grace with reminders, then read-only mode. Nothing is ever deleted.
- **Feature flags:** entitlements such as `nightjar.audio`, `fieldfare.routes`, `waxwing.docx` and `nightjar.fleet`, so plans change on the server without shipping a new app.
- **Academic checks:** university email domain first, manual document review as a fallback.

## Go-to-market

Start with consultancies and protected-area agencies in one region where you already have a network. Win them through 5–8 design partners, and earn scientific credibility with a peer-reviewed validation paper.

- **Beachhead:** consultancies writing impact-assessment baselines (they pay, work to deadlines and must deliver reports) and protected-area agencies (long programs, many cameras). Universities follow through free classroom licenses.
- **Region:** pick one where you have contacts. Latin America is a strong candidate: very high biodiversity, heavy camera-trap use, impact studies routinely required for mining, energy and infrastructure, and Spanish and Portuguese support as an edge few tools offer.
- **Design partners:** 2 consultancies, 2 agencies, 2 university labs and 1–2 NGOs. They get free beta use and founder pricing; you get real data, weekly feedback and case studies.
- **Credibility:** publish a validation and methods paper in an ecology methods journal; Camtrap DP itself appeared in [Remote Sensing in Ecology and Conservation](https://doaj.org/article/6c197198f4a745c6846b1fd4684f5199). Open-source the format spec, the Camtrap DP tools and the QGIS plugin.
- **Channels:** the WILDLABS community; conferences such as The Wildlife Society and the Society for Conservation Biology, plus regional mammal and bird congresses; paid workshops with a "Cairn Certified Analyst" credential; field-equipment resellers such as [NHBS, which already sells Kaleidoscope Pro](https://www.nhbs.com/kaleidoscope-pro-one-year-subscription); and bundles with camera and ARU makers.
- **Localization:** English, Spanish and Portuguese at launch, translated with AI and checked by native-speaking design partners; French and Indonesian next.
- **Signature demo:** "SD card to report in one day", run live on a real dataset.
- **Metrics to track:** first project processed (activation), images reviewed per hour, reports exported, free-to-paid conversion and net revenue retention.

## Beyond the four apps

The safe next additions are a phone app for fieldwork, a free Reader for clients and regulators, and data tools that need no modelling. Anything that estimates populations, ranges or fatalities stays an export to the expert's own tools.

\[embedded content: expansion candidates · value × effort\]

The quick wins reuse data the apps already hold. The big bets each need careful testing, and the AI work needs the guardrails in Accountability.

### New apps

| App (candidate name) | What it does | Who pays | Approach |
| --- | --- | --- | --- |
| **Nuthatch Lab**: field app for phones | Deployment checklists, transects, point counts, tracks and signs, incidental sightings, photos and offline maps, synced into the project | Field teams, rangers, volunteers | Build after launch |
| **Cairn Reader** (free) | Opens projects and reports read-only, shows which data version a report came from, and lets clients and regulators comment | Nobody directly; it sells seats to the people who send the files | Build soon after launch: cheap, and it spreads the format |

The nuthatch stashes food in bark and comes back for it, like records saved offline, so the field app keeps the bird theme as Nuthatch Lab; the name still needs screening. Population analysis, movement models and conservation planning are out of scope: they stay in the expert's own tools.

### New functions in the current apps

**Fieldfare Lab (planning)**

- Road and trail routing with travel times.
- Battery-life forecasts that set service visits.
- Printable field packs: a map, station sheet and checklist for each day.

**Nightjar Lab (field data)**

- **Audio recorders:** spectrogram review and recording-hour effort.
- **Imported AI results:** detections from MegaDetector or SpeciesNet run in AddaxAI, or from BirdNET, shown as suggestions behind the guardrails in Accountability.
- **New data types imported as records:** drone images, eDNA results and insect-camera images.
- **Individual ID by hand,** with a link to [Wildbook](https://GitHub.com/WildMeOrg/Wildbook) for automated matching.

**Waxwing Lab (reports)**

- **Species and legal-status library:** Red List and national protection status flagged in species tables, with source and date.
- **Compliance templates:** report formats for the regulations below; official calculations stay in the official tools.
- **Export packs** for R, and carcass-search data formatted for the USGS tool [GenEst](https://www.usgs.gov/centers/fresc/science/a-generalized-estimator-estimating-bird-and-bat-mortality-renewable-energy).
- **Public portal:** results as web pages for communities and funders.

**Platform and business**

- **Academy:** courses, certification and classroom datasets.
- **Connectors** to GBIF, iNaturalist, eBird, Movebank, Wildlife Insights and ArcGIS.
- **Ranger operations:** connect to [SERCA](https://news.mongabay.com/2026/03/flagship-conservation-platforms-smart-and-earthranger-join-forces-in-new-tech-partnership/), the merger of SMART and EarthRanger, instead of building patrol tools.

### Regulations that create demand

| Regulation | What it requires | Where the suite helps |
| --- | --- | --- |
| England's [biodiversity net gain](https://gowlingwlg.com/insights-resources/articles/2026/biodiversity-net-gain-three-key-policy-updates) | At least a 10% biodiversity uplift on most new development, maintained for 30 years. It extends to [major infrastructure from 2 November 2026](https://defraenvironment.blog.gov.uk/2026/08/27/biodiversity-net-gain-for-major-infrastructure-projects-new-guidance/), while [sites of 0.2 ha or less are exempt](https://www.fwi.co.uk/business/payments-schemes/environmental-schemes/bng-update-what-the-latest-rule-changes-mean-for-farmers) from 6 August 2026 | Survey records and 30 years of monitoring reports; the metric itself stays in the official tool |
| EU [Nature Restoration Regulation](https://environment.ec.europa.eu/topics/nature-and-biodiversity/nature-restoration-regulation_en) | Draft national restoration plans were due by 1 September 2026, with finals about a year later; countries must then monitor and report progress | Monitoring station networks and factual progress reports |
| [ISSB nature-related disclosures](https://www.ifrs.org/news-and-events/news/2026/10/issb-consults-on-proposals-nature-related-disclosures/) | Proposals drawing on the TNFD framework, open for comment until 19 February 2027 | Site-level biodiversity records that companies and auditors can trace |

**Suggested order after launch:** the quick wins (Reader, species library, compliance templates, export packs) alongside audio recorder support, then AI suggestions and Nuthatch Lab. Movement data, individual ID and new sensors come through partners.

## Risks and next steps

The biggest risks are free rivals, bugs hidden in vibe-coded data handling, scope creeping back toward modelling, and everything resting on one person. The first 90 days build all four apps, prove them against golden data and put them in design partners' hands.

| Risk | Mitigation |
| --- | --- |
| Free tools are "good enough" | Win on the full workflow and on reports; keep a useful free tier; import data from rival tools |
| Vibe-coded bugs in data handling | Golden datasets, tests on every change, AI review agents on every branch, read-only originals, and an outside security review before selling if the budget allows |
| One person is a single point of failure (illness, burnout, a lost laptop) | Everything lives in the GitHub repository, with the rules, specs and decisions written down; a sustainable pace after the sprint; support hours stated on the website |
| Support load after launch | Clear error messages and in-app help, a knowledge base, email support with a stated response time, and the read-only rule so no one is ever stuck |
| The sprint slips | Waxwing Lab, or Stonechat Lab's last method modules, move to an update after launch, not the launch date; paperwork starts in week 1 |
| AI tools change or usage limits tighten | Rules, specs and tests live in plain files any AI coding tool can read; a high-usage plan during the sprint |
| Scope creeps back toward modelling | The accountability table decides; anything that estimates goes out as an export |
| Model licenses block a paid product | MIT or Apache models only; legal review of every model's weights; BirdNET only with a commercial license |
| AI accuracy drops in new regions | Suggestions only, confirmation required, validation against hand-tagged samples |
| Security incidents and EU rules | Signed updates, a vulnerability process and a dependency list; a dedicated security pass before launch |
| Slow government procurement | Lead with consultancies; support purchase orders and multi-year terms |
| Name conflict | Trademark and domain screening before any brand spend |

**First 90 days**

- [ ] Start the slow paperwork in week 1: company registration, the code-signing certificate, payment-provider approval and a lawyer for the license terms.
- [ ] Build 3–5 golden datasets per app from real surveys in week 1, with hand-checked file counts, tags and timestamps, plus, for the second sprint, 20–30 field sheets typed by hand, a scanned map with control points, beacon-test bearings and a vantage-point watch worked out by hand.
- [ ] Have Claude Code set up the repository from this document (Build setup tab), with automatic tests and a Windows test installer. macOS comes later.
- [ ] Build Fieldfare Lab, Nightjar Lab and Waxwing Lab in the month-1 sprint and Stonechat Lab in the four-week sprint after it, following the build order in the Build setup tab.
- [ ] Interview 30 target users across consultancies, agencies, labs and NGOs, and record the time each workflow step takes them today.
- [ ] Sign 5 design partners with letters of intent, and give them the betas in month 2, adding Stonechat Lab by month 3.
- [ ] Open Fieldfare Lab's free public beta in month 2, and plan 3 real surveys with it by month 3.
- [ ] Register cairnwildlife.com and cairnecology.com, and run trademark searches for Cairn Wildlife, Fieldfare Lab, Nightjar Lab, Waxwing Lab, Stonechat Lab and their alternates.

## Sources

- [Software for camera trap data processing — WILDLABS, Nov 2025](https://wildlabs.net/en/article/software-camera-trap-data-processing)
- [About SPARROW Studio](https://www.sparrowstudio.azure.com/about)
- [AddaxAI on GitHub](https://github.com/PetervanLunteren/AddaxAI)
- [wildtag.ai preprint — EcoEvoRxiv](https://ecoevorxiv.org/repository/view/14737/)
- [Camtrap DP specification](https://camtrap-dp.tdwg.org/) and [Camtrap DP paper](https://doaj.org/article/6c197198f4a745c6846b1fd4684f5199)
- [Kaleidoscope Pro subscriptions — Wildlife Acoustics](https://www.wildlifeacoustics.com/account/cloud/pricing)
- [Raven Pro — Cornell Lab](https://www.birds.cornell.edu/brp/raven-pro)
- [Arbimon — WILDLABS inventory](https://www.wildlabs.net/inventory/products/arbimon)
- [AMMonitor — USGS](https://usgs.gov/software/ammonitor-remote-monitoring-biodiversity-adaptive-framework-version-21)
- [QGIS licensing thread — QGIS user list, Dec 2025](https://lists.osgeo.org/pipermail/qgis-user/2025-December/055889.html) and [OSGeo discuss, 2021](https://lists.osgeo.org/pipermail/discuss/2021-March/039273.html)
- [MegaDetector model zoo](https://microsoft.github.io/MegaDetector/model_zoo/) and [MegaDetector FAQ](https://microsoft.github.io/MegaDetector/faq/)
- [SpeciesNet on GitHub](https://github.com/google/cameratrapai) and [Google Research, Mar 2026](https://research.google/blog/where-wild-things-roam-identifying-wildlife-with-speciesnet/)
- [Perch on GitHub](https://github.com/google-research/perch), [Perch 2.0 paper](https://arxiv.org/abs/2508.04665) and [Perch 2.0 species coverage](https://arxiv.org/html/2512.03219v1)
- [BirdNET documentation and licenses](https://birdnet-team.github.io/birdnet)
- [elapid on PyPI](https://pypi.org/project/elapid/)
- [Open-source UK mammal detector, 2026](https://arxiv.org/pdf/2606.10940)
- [JetBrains perpetual fallback license](https://sales.jetbrains.com/hc/articles/207240845)
- [Paddle tax compliance](https://www.paddle.com/vat) and [Paddle pricing explainer](https://www.paddle.com/resources/paddle-heavy-lifting-finance)
- [Keygen API](https://www.github.com/keygen-sh/keygen-api) and [Keygen Relay](https://keygen.sh/docs/relay/)
- [NHBS Kaleidoscope Pro listing](https://www.nhbs.com/kaleidoscope-pro-one-year-subscription)

* [EU Product Liability Directive and software — Gibson Dunn, Mar 2026](https://gibsondunn.com/eu-product-liability-directive-responding-to-software-ai-and-complex-supply-chains)
* [Cyber Resilience Act timeline — European Commission, Sep 2026](https://commission.europa.eu/news-and-media/news/safer-and-more-secure-digital-products-2026-09-11_en)
* [Biodiversity net gain policy updates — Gowling WLG, 2026](https://gowlingwlg.com/insights-resources/articles/2026/biodiversity-net-gain-three-key-policy-updates)
* [Nature Restoration Regulation — European Commission](https://environment.ec.europa.eu/topics/nature-and-biodiversity/nature-restoration-regulation_en)
* [ISSB consultation on nature-related disclosures — IFRS, Oct 2026](https://www.ifrs.org/news-and-events/news/2026/10/issb-consults-on-proposals-nature-related-disclosures/)
* [Movebank](https://www.movebank.org/cms/movebank-content/about-movebank), [Wildbook](https://GitHub.com/WildMeOrg/Wildbook) and [GenEst](https://www.usgs.gov/centers/fresc/science/a-generalized-estimator-estimating-bird-and-bat-mortality-renewable-energy)

