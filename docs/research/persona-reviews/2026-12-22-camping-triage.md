# Camping counselor guide: triage, 2026-12-22

Round 1 on commit dc807c77: Dana (`agy`), Hank and Theo (`claude`/opus), Ines (`claude-or`/deepseek). The site owner waived ruling sign-off for this batch, so decisions are recorded here and in the PR.

"Shared" means the finding affects every counselor guide, so it isn't changed in this PR.

## Dana

| Id | Finding | Decision |
|---|---|---|
| D1 | No explanation of blue cards, Scoutbook, partials | Moved: shared, tracked in #363. |
| D2 | Two-deep wording confuses a counselor-only adult | Fixed. The Guide to Safe Scouting (read) says counselor-only registration doesn't satisfy two-deep leadership anywhere, not only on outings. The bullet now says "you need two others". |
| D3 | Cotton sleep shirt in the cold | Changed. The line that excused it is gone; wool or synthetic is named as the better answer. One shirt on a list still isn't grounds to refuse 5a. |
| D4 | Liquid fuel hazards missing | Changed: filling, storing, flare, never hot. Dana's air-space and spill advice isn't in the pamphlet or the Guide to Safe Scouting, so the line points to the stove's own instructions. |
| D5 | Is declination required? | Fixed. **Ruling:** the text doesn't name it, so it can't hold up the badge. |
| D6 | What to bring to the first session | Fixed, in the plan's opening. |
| D7 | Unexplained jargon | Fixed: Webelos, camporee, Order of the Arrow. |
| D8 | Oath, Law and Scout spirit not printed on req 10 | Fixed. |
| D9 | No cues for food protection (8c) | Fixed. |
| D10 | Requirements 3, 4, 7 and 9 have no Ask line | Declined. An Ask goes only where the verb calls for a conversation (`docs/agents/counselor-guide.md`). The overview now says so. |

## Hank

| Id | Finding | Decision |
|---|---|---|
| H1 | 4b leaves out "in your area" | Changed. The full phrase is quoted, another group is named as the better choice, and the lede no longer argues with the row. **Ruling** kept: the text doesn't say "another", so help for the Scout's own patrol isn't refused if all five parts are there. |
| H2 | 7b says show, then takes a leader's word | Fixed. **Ruling:** the Scout shows the counselor the pack; after the campout they pack the same gear again. |
| H3 | Trek plan gained required contents | Fixed. **Ruling:** the text lists no contents; where, when and the route are what's reasonable. |
| H4 | One-day event list too generous | Fixed with Hank's wording, shortened. |
| H5 | Leaving camp after four nights ruled flatly | Fixed: the reason and source are given. |
| H6 | "They count" and "your call" mixed | Fixed. |
| H7 | Snow cave needs its reasoning | Fixed. |
| H8 | One hike for two adventures has no citation | Fixed (4.2.3.6). |
| H9 | Old 9a has no date | Changed: linked to a 2015 post that quotes the old wording. The date of the change wasn't found, so it's open in the PR. |
| H10 | Living room ground bed gets no ruling | Fixed. **Ruling:** not yet. |
| H11 | "Any order" against "save this for last" | Fixed. |

Hank's open questions: camp staff who watched 6b now have a row; a cabin weekend for 9b now has a ruling (not met, because "these camping experiences" are the ones in 9a); the two plans in 2 cover the principles between them, which the page already says.

## Ines

| Id | Finding | Decision |
|---|---|---|
| I1 | Four pages have no Ask line | Declined, as D10. |
| I2 | Different Scouts lives only on the overview | Declined. It's the shared page anatomy, and the rows would repeat. |
| I3 | Expect blocks hand over the answer list | Declined. A counselor who doesn't know packs needs the points to judge by. |
| I4 | Let the Scout reach "mitigate" | Fixed. |
| I5 | A follow-up after each Ask | Declined. Pressing a right but short answer drifts past the requirement. |
| I6 | Nothing for the Scout who wants more | Fixed: one line with three badges. |

## Theo

| Id | Finding | Decision |
|---|---|---|
| T1 | Evidence table is codes, two mismatches | Fixed. |
| T2 | Nights count laid out as a glossary | Fixed: a table, with the numbers bold. |
| T3 | No way to jump to a situation on req 9 | Fixed on req 9. Req 8 is short enough without. |
| T4 | "Long-term" defined too late | Fixed. |
| T5 | Plan drops 4a, 4b, 7a | Fixed. |
| T6 | Two scheduling sections, orphaned fifth card | Fixed: one section, four stages. A single-column timeline is shared. |
| T7 | Reference and rulings swap looks | Fixed on req 10. The "sources differ" list on req 1 follows the First Aid guide. |
| T8 | Situations labeled three ways | Fixed: req 8's stove rows carry ids. |
| T9 | "You can't ask for" against "Ask" | Moved: a label shared by every guide, listed in the PR as a suggestion. |
| T10 | Most serious watch-out last | Fixed. The 9b bullet is cut; req 9 has it. |
| T11 | Two "Overview" labels, groups of one | Changed: fewer groups. The labels are shared. |
| T12 | Hub has no search field | Moved: shared page. |

## Recheck, on commit 3878630e

Same four harnesses. All four would use the guide and hand it on. Hank and Theo each had one major finding, so those two did a second recheck after the fixes.

| Finding | Decision |
|---|---|
| Hank 1: the new cabin row contradicts the snow cave row | Fixed. **Ruling:** 9b needs a Scouting campout, not a night that counts toward the 20. A weekend in a cabin isn't a campout. A night in a snow shelter is one, so it can serve 9b5 though it doesn't count for 9a. |
| Hank 2: can a Scout mix old and new requirements? | Fixed (no ruling made) after rereading 7.0.4.3: it offers finishing under the old or switching to the new, and doesn't mention mixing. |
| Hank 3: camp staff watching isn't signing | Fixed. **Ruling:** accept 6b if a Camping counselor signed it off; otherwise the Scout shows it. |
| Hank 4: the cotton row adds a condition | Fixed. **Ruling:** one cotton shirt on the cold-weather list isn't a reason to refuse 5a. |
| Hank 5: the one-day event row leaves out 9b and 9c | Fixed. |
| Hank, open: the 4a roster for 4b | **Ruling:** it can be one of the five kinds of help. |
| Dana 1: "another group" on the overview and req 10 | Fixed. |
| Ines 1, Theo 2: the "Ask" key doesn't match the pages | Fixed. 5d says explain, so it now has an Ask line. |
| Ines 2: "wants more" sits under older Scouts | Fixed: its own bullet. |
| Theo 1: the nights table breaks into boxes on a phone | Fixed: `mbc/qa` rows. |
| Theo 3: heading over the Oath and Law | Fixed, with quotation marks around the official words. |
| Theo 4: the first watch-out carries four rules | Fixed: split in two. |

## Scout's guide

Edited where it contradicted a ruling: req 3 (listed "essential" plan contents), req 7 (offered the Scoutmaster in place of the counselor for the pack), req 8d (put the trail meal away from camp) and req 9a (capped every multi-night trip at two nights). After the second recheck: 9a and 9b on snow shelters, 9a on which camp gets the six, and the 8d list of what the counselor wants to see, which added to the requirement.

## Second recheck, on commit 33e735e3 (Hank and Theo)

No major findings. Both say nothing should hold up the merge.

| Finding | Decision |
|---|---|
| Hank 1: the Scout isn't told a snow shelter night doesn't count | Fixed in the Scout's guide. |
| Hank 2: the six nights are tied to the first camp | Fixed in the Scout's guide. |
| Hank 3: the 8d list adds tests | Fixed: the section is now habits, and says what the requirement asks. |
| Hank 4: a project on a cabin weekend | Fixed. **Ruling:** not met, as in 9b. |
| Hank 5: mixing old and new has no next step | Fixed: ask the council advancement committee. |
| Theo 1: the snow cave answer for 9b5 sits under 9a | Fixed: a row in each. |
| Theo 2: trip and number have the same weight | Fixed: bold removed. |
| Theo, open: shared items need tracking | Listed in the PR body for the site owner. |
