# Nightjar Lab: design prompt

*Paste after the Cairn shell prompt. Ticked features go into this round.*

## Brief

Design **Nightjar Lab**, the field-data app of the Cairn suite, using the Cairn design system (app colour twilight violet #7235D0, nightjar icon, artwork to come). It is a file manager for camera-trap and acoustic-recorder (ARU) data that sorts by place and time instead of by folder: every photo, video and recording is a point on a station map and a tick on a timeline, with its metadata one click away. Think Adobe Bridge or Windows File Explorer, laid over a map and a clock. It imports SD cards, checks timestamps, lets people tag and search files, runs a few simple counts, and keeps the photos and notes that help teams find each device again. Real analysis stays in free tools such as camtrapR, Timelapse, AddaxAI and BirdNET, which Nightjar Lab feeds and reads results back from. Design only the features ticked in the list below.

**Layout:** follow the shell prompt and the BioTopo Lab reference. Workflow steps: 1 Deployments · 2 Find devices (retrieval sheets) · 3 Import cards · 4 Check times · 5 Browse and tag · 6 Export. The main area holds the station map, the timeline and the thumbnail grid as a split view; the Layers panel becomes stations, folders and saved searches; the Context panel shows the metadata of the selected file.

## Users and moments

- A field technician back from a collection run with 30 SD cards and two hours of daylight left.
- A data manager hunting for cameras that stopped early, had clock errors or lost cards.
- An ecologist pulling out "every lynx at night in March" to send to a colleague or into camtrapR.
- A protected-area officer who needs every lynx photo from one site, by date, for a meeting.
- A seasonal assistant sent to collect 12 recorders someone else deployed, with only a printed retrieval sheet.

## Sample data for the designs

Oakridge Forest 2026: the 40 camera stations from the Fieldfare plan, 2 deployments each, 186,400 images and 1,200 videos, about 70% of them empty. 23 species tagged so far, among them red deer, roe deer, wild boar, red fox, badger and pine marten, plus two protected species, European wildcat and Eurasian lynx. One camera's clock reset to 1 January 2001, one missed a daylight-saving change, and one camera was stolen. 12 acoustic recorders logged 4,300 recording hours. MegaDetector results for half the images were imported from AddaxAI. The independence interval is 30 minutes, set by the user. Every deployment has three setup photos and notes, and one recorder's GPS fix was only accurate to 35 m.

## The main window

Propose a layout where the map, the timeline and the file grid are visible at once, with a way to enlarge any one of them.

- **Folder tree (left):** project, station, deployment and card, with saved searches underneath.
- **Station map:** file counts as labels and symbol size; selected stations highlight.
- **Timeline:** one row per station, with bars for active periods, gaps and malfunctions and ticks for files. Drag to select a time range; zoom from a whole season down to minutes.
- **File grid:** thumbnails or a list, filtered by whatever is selected on the map, timeline, folder tree or search bar. All views stay in sync.
- **Metadata inspector (right):** file name and path, size, hash, camera model and serial, settings, trigger type, temperature, moon phase, battery, station, deployment, tags, notes and custom fields. Selecting several files edits their tags together.
- **Search bar:** filter chips for species, station, date, time of day, tag status, file type and "has AI suggestion", and a button that saves the search.

## Screens

1. **Main window,** as above.
2. **Import:** drop in SD cards or folders. Each card is matched to a station and deployment, suggested from the camera serial or card label and confirmed by the user. Show hash checks, duplicates and skipped files, and a summary before anything is written. Say plainly that originals are never moved or changed.
3. **Timestamp check:** per camera, the first and last files against the deployment dates; clock drift worked out from a reference photo of a GPS or phone clock; flags for daylight-saving shifts, gaps and impossible dates. Fixes are offsets with a before-and-after preview, logged and undoable.
4. **Viewer:** a large image, video or spectrogram with playback; zoom, brightness and contrast for night infrared shots; a filmstrip of the sequence; keyboard tagging (number keys for a species shortlist, E for empty, Space for next). Each tag shows who added it and when.
5. **Viewer and file tools:** a large viewer with zoom, brightness and contrast for night images (originals unchanged), frame-by-frame video and two files side by side; burst sequences viewed and tagged as one; file counts per station, day, tag and species beside every filter; copy or export a selection with station and tags in the file names. No effort tables, events, activity charts or detection histories: the exports feed the tools that do those.
6. **Equipment:** cameras, recorders, cards and batteries with status (in field, at base, in repair, lost), location and service history.
7. **Deployment record:** per device, the setup photos (a wide shot from the path, a close-up of the mount, the view from the device), the device's own first test image, GPS position with its accuracy, distance and compass bearing from a landmark or the nearest track point, height, mounting tree, flagging-tape colour and lock details. Phone photos with GPS attach themselves to the nearest station.
8. **Retrieval field sheet (a key screen):** a print preview with one sheet per team and day, in route order. Each device gets a map extract with its GPS accuracy circle, coordinates, a QR code that opens the spot in a phone's map app, the deployment photos and notes, bearing and distance from the access point, an editable tips box and a checklist (card swapped, batteries, still facing the right way, damage). Lock codes are hidden unless switched on. The same waypoints export as GPX.
9. **Hand-offs:** export Camtrap DP, Darwin Core and CSV, or the current selection for Timelapse, AddaxAI or camtrapR, and import their results (tags, AI detections) with a preview of what will change.

## Imported AI results

Nightjar Lab doesn't run AI models in this round; it imports results from tools the user runs. They appear in the Suggested state with the tool, model, version and confidence (e.g. "Suggested: red fox · SpeciesNet via AddaxAI · 0.87"), can be filtered, never overwrite a person's tag, and never count in file counts until a person confirms them.

## How it should feel

Like a fast native file browser: thumbnails scroll smoothly through 200,000 files, selections on the map or timeline filter instantly, background jobs never block the interface, and imports show progress and time remaining.

## States to design

The first import into an empty project; a card that matches no station; a camera whose clock reset; a duplicate card; a saved search with no results; an AI import that would overwrite human tags (it must not); a file count that excludes unconfirmed tags and says how many; a device whose GPS fix was poor, shown with a 35 m accuracy circle; a device marked missing, with its last-known position and the date last seen.

## Features for this round

- [x] Map, timeline and folder views in sync with a file grid
- [x] Metadata inspector with custom fields and bulk tag editing
- [x] SD-card import with hash checks and station matching
- [x] Timestamp checks and clock-drift correction
- [x] Viewer with keyboard tagging
- [x] Search bar, filter chips and saved searches
- [x] Viewer, burst sequences, file counts and file tools
- [x] Camtrap DP, Darwin Core and CSV export
- [x] Equipment fleet and service history
- [x] Deployment photos and notes
- [x] Retrieval field sheets with GPX waypoints
- [ ] Hand-offs to and from Timelapse, AddaxAI and camtrapR
- [ ] Imported AI results as suggestions
- [ ] Audio files with spectrogram preview
- [ ] Tags written to XMP sidecar files
- [ ] Individual ID by hand, linked to Wildbook

## Your additions

- [ ] Add your feature here

## Out of scope

Effort tables, independent events, activity charts, detection histories, and occupancy, density, abundance and activity-overlap models; running AI models inside the app; detailed sound analysis; anything that counts a tag no person has confirmed.

## Deliverables

Clickable screens 1, 2, 4, 5 and 8 with the sample data in Graphite, since sessions with images run long, with screen 1 also in Bone. Show one file with an imported AI suggestion next to a confirmed tag.

