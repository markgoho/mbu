# Sustainability counselor guide: triage, 2026-12-22

Round 1 on commit 0eb2c0e0: Dana (`agy`), Hank and Theo (`claude`/opus), Ines (`claude-or`/deepseek). Ines's first run was cut off at the start, so it was run again on the same commit; ids are from the second run. The site owner waived ruling sign-off for this batch, so decisions are recorded here and in the PR.

"Shared" means the finding affects every counselor guide, so it isn't changed in this PR.

## Dana

| Id | Finding | Decision |
|---|---|---|
| D1 | "Batteries come out" is unsafe advice | Fixed, with EPA's battery page as the source. |
| D2 | Plants don't take carbon from the soil | Fixed. |
| D3 | Blue cards, Scoutbook and partials aren't explained | Moved: shared, tracked in #363. |
| D4 | 8b doesn't give the texts | Fixed: a link to the Scout's page that has all four, and the Outdoor Code in full in its row. |
| D5 | "14 days in a row" against "add days at the end" | Fixed. **Ruling:** 14 days; missed days are added at the end. |
| D6 | No water or wastewater plant in the 2b terms | Fixed: two rows. |
| D7 | "Can't ask for the UN definition" beside text that echoes it | Fixed: "a memorized definition". |
| D8 | "Germs" in a water heater | Fixed: *Legionella* is named. No temperature is given, because no source for one could be opened. |

## Hank

| Id | Finding | Decision |
|---|---|---|
| H1 | Three greenhouse gases refused as three factors | Fixed. **Ruling:** they count as three. |
| H2 | "Plant or animal" became both | Fixed. **Ruling:** either. |
| H3 | "More than one reason" for water | Fixed. **Ruling:** no number. |
| H4 | Two rules about memory in 8a | Fixed. **Ruling:** notes are on the practices; all eight things are observed and shared, and the rest can be told. |
| H5 | A class picks the options for the room | Fixed: new row. |
| H6 | 14 days in a row | Fixed with D5. |
| H7 | Two weeks of records thrown away | Fixed. **Ruling:** if nothing had changed yet, those records are the baseline. |
| H8 | "And why" in 4b and 4c isn't in the text | Fixed: moved to the Ask lines. |
| H9 | No warning to do 5c and 6a in time | Fixed in the plan. |
| H10 | Worksheet row leaves out 8 and 9 | Fixed. |
| H11 | 1 has no "discuss" | Fixed. |
| H12 | "Demonstrate" in 7c | Fixed. **Ruling:** walking through the five stages does it, labeled as this guide's reading. |

His open questions: two Scouts from one household (new row), work from Environmental Science (new row), and selling in 6a (now labeled as this guide's reading). The Guide to Advancement topics and the pamphlet were read for this PR. The two-others rule comes from the merged Emergency Preparedness guide, because scouting.org returned 403.

## Ines

| Id | Finding | Decision |
|---|---|---|
| I1 | Reading level and attention missing from Different Scouts | Fixed: two bullets. |
| I2 | Last session is too full | Changed with T6: four stages, with 2–6 spread over middle sessions. |
| I3 | Three rows answer for the Scout | Changed for the footprint and climate rows. Declined for the business life cycle: the Scout has the wrong topic, and needs to be shown the right one. |
| I4 | A "Go further" prompt in every block | Declined. It drifts past the requirement. |
| I5 | 7d's Ask can be answered in two words | Fixed: it now asks why. |

Her open question about borrowed answers has a new row on 7b.

## Theo

| Id | Finding | Decision |
|---|---|---|
| T1 | "None of these has to be in the notes" reads as none of the eight | Fixed. |
| T2 | 14 days in a row | Fixed with D5. |
| T3 | *Tell* on a worksheet against Evaluating Requirements | Changed: the row now rests on *discuss*. The disagreement about *tell* is shared. |
| T4 | Eight systems in four lumps | Fixed: eight rows, and a line saying they're examples. |
| T5 | No way to jump to two of six topics | Fixed: links at the top of 7. |
| T6 | Reading for 7 and 9 is never assigned; five cards | Fixed: four stages. |
| T7 | Options listed twice on the overview | Declined. The anatomy in `docs/agents/counselor-guide.md` asks for the choices as rows, and at the first session they are the menu. |
| T8 | Energy sources as sentences | Changed: "Using it" starts on its own line. A three-column table is tight at 390px. |
| T9 | The most serious watch-out is last | Fixed: second. |
| T10 | Memory in 8a | Fixed with H4. |
| T11 | "Two big questions" | Fixed: "Two topics about the planet". |
| T12 | The hub tile sells | Fixed. |
