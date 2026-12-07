# Waxwing Lab: design prompt

*Paste after the Cairn shell prompt. Ticked features go into this round.*

## Brief

Design **Waxwing Lab**, the report app of the Cairn suite, using the Cairn design system (app colour wax red #C3184C, waxwing icon, artwork to come). It builds factual survey reports from confirmed project data: templates, live maps and tables, numbers that link to their evidence, a methods appendix written from project data, a reference and figure manager, a rule-based report checker, a comment-response matrix for review rounds, and Word and PDF export. The author writes all interpretation; the app never writes prose. Writing must feel as easy as in Word, and the app reads the user's Zotero library rather than replacing it. Design only the features ticked in the list below.

**Layout:** follow the shell prompt and the BioTopo Lab reference. Workflow steps: 1 Template · 2 Data and figures · 3 Write · 4 References · 5 Check · 6 Review comments · 7 Export. The white page fills the main area; the Layers panel becomes the report outline; the Context panel shows checker results, or the source of the selected number, figure or citation. The interface around the page stays dark in Graphite while the page stays white.

## Users and moments

- A consultant finishing a mammal baseline for an environmental impact assessment due on Friday.
- An agency officer writing a protected area's annual monitoring report, reusing last year's structure.
- A PhD student turning a season of camera data into a thesis chapter.
- A senior reviewer who signs reports off and needs to see where every number came from.

## Sample data for the designs

"Oakridge Wind Farm: Mammal Baseline 2026", built from the Nightjar Lab project: 40 stations, 3,960 trap-days, 23 species including 2 protected ones, and 4,210 sequences still unconfirmed and therefore excluded. Template: impact-assessment baseline. The species table carries Red List and national protection status, each with its source and date. The reference library holds 42 items from the author's Zotero, and the client's first review came back as a Word file with 17 comments.

## Screens

1. **Reports home:** a list of reports with status (Draft, In review, Signed), and a new report from a template: impact-assessment baseline, annual monitoring report, protected-area report, survey summary, or a house template.
2. **Editor:** an outline on the left; a true A4 page canvas in the centre, set in IBM Plex Serif with real pagination; a data panel on the right for inserting maps, effort tables, species lists, detection timelines and single numbers.
3. **Number tokens:** numbers inserted from data look different from typed text (a dotted underline, say), show their source on hover, open their evidence on click, and can't be typed over. When the data changes they update and carry a "changed since last review" marker until the author accepts the change.
4. **Figures and tables:** one panel listing every map, chart, table and photo with its number, caption, data source, credit and licence. Map figures get a scale bar, north arrow, legend and basemap attribution. Numbering, cross-references and the list of figures update themselves; drag to reorder.
5. **References:** a side panel with the project library: search the user's Zotero library (connected, with a status light), import BibTeX or RIS, insert citations while typing, and pick a citation style. Sources Waxwing Lab cites by itself (guidance documents, legal acts, Red List version, datasets, app version) carry an "auto" badge.
6. **Species and legal status:** species tables whose status columns carry their source and date (e.g. "IUCN Red List 2025-2, accessed 12 Nov 2026"), with a warning when a source is older than a set age.
7. **Methods appendix:** generated from project data: effort, equipment, definitions, data-quality checks, and app and model versions. The author can write around it, but the generated numbers stay locked.
8. **Comment-response matrix:** a table of comments, imported from a client's commented Word file or typed in, with columns for reviewer, comment, location, response, status and who answered. Clicking a row jumps to the text; the table exports to Word.
9. **Report checker and sign-off:** the checker panel lists findings by rule (typed numbers, species, citations, figures and tables, leftovers), each linked to its place in the text, and names the checks it did not run. Then a named signature with date, a version stamp and a locked PDF.
10. **Export:** Word and PDF previews with house styles; template text in English, Spanish or Portuguese.

## States to design

A new report from a template, with the prose placeholders clearly marked "Author writes this"; data changed after review; a number whose evidence was later rejected; an export attempted with unresolved comments; a signed, locked report; a citation whose Zotero item was deleted; a checker finding on a typed number; an imported Word comment pointing at text that no longer exists.

## Features for this round

- [x] Templates and house templates
- [x] Page editor with outline and data panel
- [x] Live maps, effort tables and species lists
- [x] Number tokens linked to their evidence
- [x] Methods appendix from project data
- [x] Word and PDF export
- [x] Template text in English, Spanish and Portuguese
- [x] Reference manager reading Zotero, BibTeX and RIS
- [x] Figures and tables manager
- [x] Report checker with five starting rules
- [x] Comment-response matrix with Word comment import
- [x] Review comments and sign-off
- [ ] Species and legal-status library with dated sources
- [ ] Compliance templates for specific regulations
- [ ] Export packs for R and GenEst
- [ ] Public results portal

## Your additions

- [ ] Add your feature here

## Out of scope

AI-written text of any kind (no "generate summary" or "write discussion" buttons), statistical models, and any number that can't be traced to confirmed records.

## Deliverables

Clickable screens 2, 3, 4, 5, 8 and 9 with the sample data in Bone, since reports end up on paper, plus the data-changed state and one export preview.

