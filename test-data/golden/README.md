# Golden data

This folder is the answer key for Cairn's tests. It holds real (or realistic) survey files
and the answers you worked out by hand. The tests load each dataset, run the app's
calculation, and check that the result matches your answer.

**Only you change anything in this folder.** Claude Code is blocked from creating, editing,
moving or deleting files here. If a golden test fails, Claude stops and tells you which answer
differs; you decide whether the app or the answer is wrong.

## How to add a dataset

1. **One folder per feature**, named after the feature, for example `study-area/`,
   `camera-grid/` or `sd-card-import/`. Use the short name from the feature's spec in
   `docs/specs/`.
2. **Inside it, one folder per dataset**, with a name that says what is special about it,
   for example `oak-ridge-boundary-with-hole/` or `camera-clock-one-hour-fast/`.
3. **Put the input files in that folder exactly as they come from the field**: the
   shapefile, the GPX track, the copied SD card, the scanned sheet. Don't rename, re-save
   or tidy them; the app has to cope with them as they are.
4. **Add a file called `answers.csv`** next to them, with these four columns:

   | Column | What goes in it |
   | --- | --- |
   | `question` | What the test should check, in plain words. |
   | `answer` | The answer you worked out by hand, as a plain number, date or word. |
   | `unit` | The unit, such as `m`, `ha`, `stations` or `photos`. Leave empty if there is none. |
   | `how I worked it out` | How you got the answer: the tool, the method, any rounding. |

   Open it in Excel or any spreadsheet program and save it as "CSV UTF-8". The format
   looks like this (the values here only show the layout; they are not real answers):

   ```csv
   question,answer,unit,how I worked it out
   Number of camera stations,24,stations,Laid out by hand on a 500 m grid in QGIS
   Study area,812.4,ha,QGIS field calculator on the boundary in EPSG:27700
   Date of the first photo,2026-04-03,,Read from the camera's own display
   ```

5. Tell Claude: "Add tests that load each golden dataset and compare the results with its
   answers.csv. Don't change my files."

## Include the awkward cases

The datasets that catch real mistakes are the messy ones you meet in the field: a camera clock
set wrong, missing GPS, a boundary with a hole, a shapefile without a coordinate system, a
crossed-out entry on a field sheet. Aim for 3 to 5 datasets per feature, with at least one
awkward one.

## Keep it safe to share

This folder goes to GitHub with the code. Leave out anything sensitive, such as exact nest
or roost sites of rare species, people's names and phone numbers, or lock codes, or replace
it with made-up values and say so in `how I worked it out`.
