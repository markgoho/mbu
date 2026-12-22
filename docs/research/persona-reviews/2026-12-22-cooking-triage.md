# Triage: Cooking, first round

Reviews at commit c7374d99 (first draft): [Dana](2026-12-22-cooking-new-subject-expert-agy-default.md), [Hank](2026-12-22-cooking-veteran-counselor-claude-opus.md), [Ines](2026-12-22-cooking-progressive-educator-claude-or-deepseek_deepseek-v4.1-flash-1214.md), [Theo](2026-12-22-cooking-information-designer-claude-opus.md).

Guide to Advancement topics were read in the official section PDFs (4, 7, 9, 10). The note above requirement 1 was read on 2026-12-22 at scouting.org/merit-badges/cooking; our `cooking.json` doesn't carry it. Food safety facts were checked against FoodSafety.gov and USDA FSIS pages (archived 2026 copies), FDA's food allergy page and the *Cooking* pamphlet (2026 printing).

**Ruling** marks a change to what a counselor may accept. The owner waived sign-off for this batch (2026-12-22); the rulings are listed in the PR.

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| D1, H12 | Undercooked meat goes back on the heat | Fixed · **Ruling** | Caught and fixed counts; served unsafe is cooked again |
| D2 | Blue card and sign-off steps unexplained | Moved → #363 | Same as earlier guides; not badge-specific |
| D3 | Cold-water thawing; ground poultry | Fixed | Checked: FSIS says a leak-proof bag, water changed every 30 minutes; ground poultry 165°F |
| D4 | Cheese and grocery labels | Fixed in part · **Ruling** | No official source read for cheese, so the row asks when it'll be eaten and how hot it'll be |
| D5 | Pan frying is not sautéing | Fixed in part | "Enough oil to coat it". The pamphlet defines pan frying as a minimum of oil, so the ruling on sautéed food stands |
| D6 | Eggs and dairy missing from the 1c facts | Fixed | |
| D7 | Are the method rulings official? | Fixed | One line says they're this site's readings |
| D8 | Oils and saturated fat | Fixed | |
| D9 | No talk with the unit leader yet | Fixed | 7.0.3.0: the counselor "must first confirm" it |
| D10 | Props | Fixed | In the plan rows |
| D11 | Fiber and sugars added to total carbohydrate | Fixed | |
| D (open), H7 | Where to write down a fire-ban change; law or preference | Fixed · **Ruling** | Email with adults copied; the note covers rules, not a preference |
| H1 | Two hikers aren't three to five | Fixed · **Ruling** | Agreed: 6a says the meals "are to be consumed by three to five people" |
| H2 | A late evaluation is still "after each meal" | Fixed · **Ruling** | On 4f, 5f |
| H3 | Summer camp's printed menu | Fixed · **Ruling** | |
| H4 | Copied menus | Fixed · **Ruling** | |
| H5 | Four camp meals in one day | Fixed · **Ruling** | Two breakfasts need two mornings. Same reading at home |
| H6 | The note is quoted in pieces | Fixed | Quoted whole, linked from 4 and 5 |
| H8 | Seven allergens or examples | Fixed · **Ruling** | "Such as": more than one, list in hand |
| H9 | Granola bars on the trail | Fixed · **Ruling** | Same as camp |
| H10 | Extra conditions in 7a | Fixed · **Ruling** | |
| H11 | "Mom did the frying" stops short | Fixed · **Ruling** | |
| H (open) | Dessert cost; two Scouts, two breakfasts; a medical diet and MyPlate | Fixed · **Ruling** | |
| I1 | An Ask on 2a | Declined | The verb is *give*. An Ask goes only on *discuss*, *explain*, *describe*, *tell* |
| I2 | Ask before teaching | Fixed | Three rows and the overview |
| I3, I6 | Open with what they cook; close with what's next | Fixed | |
| I4 | Learner advice only in the overview | Fixed in part | A wait-time tip added. Same place in every guide |
| I5 | Fact tables without a probe | Fixed in part | One row on 3a |
| I7 | Diabetes too broad | Fixed another way | Both types matter to a cook. Now "a disease that changes what a person can eat" |
| I (open) | No adult at home; an unfamiliar cuisine | Fixed | "Other responsible adult" is in 4d |
| T1 | "Cook" on the cards | Fixed | "Make and serve"; totals corrected |
| T2, T3, T4, T6, T7, T8, T10 | Labels, headings, links, watch-outs | Fixed | |
| T5 | Facts in `mbc/terms` | Declined | The authoring doc puts "What to listen for" in `mbc/qa` |
| T9 | Repeated rows | Fixed in part | Double-counting row cut. The partial row stays, as in every guide |
| T11 | Menu group names | Fixed in part | "Meals to cook". "Getting Started" is shared |
| T12 | Verb highlighter | Not here | Shared code; reported as a suggestion |

## Recheck 1 (commit d1e7d10a)

[Dana](2026-12-22-cooking-new-subject-expert-agy-default-recheck.md), [Hank](2026-12-22-cooking-veteran-counselor-claude-opus-recheck.md), [Ines](2026-12-22-cooking-progressive-educator-claude-or-deepseek_deepseek-v4.1-flash-1214-recheck.md), [Theo](2026-12-22-cooking-information-designer-claude-opus-recheck.md). All four would hand the guide on. R marks a finding from this recheck.

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| H-R1 | No minimum, or at least two? | Fixed · **Ruling** | "A group of youth" is read as at least two besides the Scout, and the page says that's this guide's reading |
| H-R2 | The next counselor won't see the email | Fixed | The Scout keeps it with the partial |
| H-R3 | Late evaluation missing from requirement 6 | Fixed · **Ruling** | Same as 4f and 5f |
| H-R4 | Undercooked meat caught at the table | Fixed · **Ruling** | |
| H-R5 | Link the note from 6 | Fixed | |
| H-R6 | Which cheese answer passes? | Left open | No official source read that settles it |
| D-R1 | Eggs and dairy: fridge and cooler | Fixed | |
| I-R1 | Old advice gets two verdicts | Fixed · **Ruling** | Rinsing meat isn't a reason to hold 1c, because the official pamphlet does it. An unsafe answer that neither source supports isn't met |
| I1 | An opener for 2a | Fixed another way | A situation row, not an Ask |
| I2 | "Teach five and five" | Fixed | Asks first |
| I4 | Point to Different Scouts on every page | Declined | Same layout in every guide. The choice of two answers was added |
| I (open) | A mixed-age group | Not here | Not badge-specific |
| T-R1, T-R3 to T-R6 | "Cook" in the summary; headings; the plan's first card; "the note" | Fixed | |
| T-R2 | The official note doesn't look official | Fixed in part | "Here it is, word for word". The gray box is shared styling |

## Recheck 2 (commit 361ccc04)

[Hank](2026-12-22-cooking-veteran-counselor-claude-opus-recheck2.md) and [Ines](2026-12-22-cooking-progressive-educator-claude-or-deepseek_deepseek-v4.1-flash-1214-recheck2.md), who had the two major findings. Both majors are resolved, and nothing above minor is left.

- Hank's three (a Scout who rinses meat still explains how to keep the splash off other food; ask why they picked that answer; the overview's group size): fixed. These one-line fixes weren't re-reviewed.
- Hank's open question, meals cooked before the talk with the unit leader: fixed. **Ruling:** the counselor's call, like other prior work (7.0.0.3). The topic doesn't name this case.
- Ines's two (an opener under 2a; a link to Different Scouts on every page): still declined, for the reasons above.

Changed after the last review, from a check against sources and the Scout's guide:

- "Throw out cracked eggs" (D6) was cut, because no source read says it.
- Scout's guide 5a, 5e and 6a: the granola bars in the snack ideas are homemade, to match the ruling. 6b: the count of planned meals is three, not four. Ready-to-eat items such as jerky stay on the idea lists.
