# Triage: First Aid, first round

Reviews at commit 72671d65 (first draft): [Dana](2026-12-22-first-aid-new-subject-expert-agy-default.md), [Hank](2026-12-22-first-aid-veteran-counselor-claude-opus.md), [Ines](2026-12-22-first-aid-progressive-educator-claude-or-deepseek_deepseek-v4.1-flash-1214.md), [Theo](2026-12-22-first-aid-information-designer-claude-opus.md).

Guide to Advancement topics marked "verified" were read in the official section PDFs (sections 4, 7, 9 and 10). First aid facts were checked against the *First Aid* pamphlet (2026 printing), the 2024 American Heart Association and Red Cross first aid guideline highlights, and the Red Cross how-to pages.

**Ruling** marks a change to what a counselor may accept. The owner waived sign-off for this batch (2026-12-22); the rulings are listed in the PR.

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| D1 | Blue card and sign-off steps unexplained | Moved → #363 | Same as earlier guides; not badge-specific |
| D2 | 11e: inhaler for chest pain | Fixed | Own inhaler for asthma with wheezing; chest pain or pressure is treated as a heart attack |
| D3 | "The pamphlet" never named or linked | Fixed | Linked in the overview |
| D4 | Shoe stays on, but check circulation | Fixed | Loosen the laces, ask them to wiggle their toes |
| D5 | "Look, listen and feel" is older teaching | Fixed · **Ruling** | Either way of checking is accepted; the pamphlet still teaches it |
| D6, H5 | 4a to 4c leave out signs or prevention | Fixed | Infection signs moved to "worth teaching": 4b doesn't name them |
| D7 | Scouting terms | Fixed in part | Scout executive and unit leader explained; ranks are named, which is enough to look up |
| D8, I5 | No Ask on 10a, 10b | Fixed | 10a is *describe*, 10b *tell*. 10c to 10e are *demonstrate* and take none |
| D9 | Aspirin: chewing, allergies | Fixed | |
| D10 | Clothing stuck to a burn | Fixed | |
| D (open) | Paramedic with a provider card; checking an instructor | Fixed · **Ruling** | Verified: 7.0.1.1 says "currently trained as CPR instructors". A provider card isn't that. The Scout's answer about who taught it is enough |
| H1 | 11e counts a 7b demonstration that doesn't exist | Fixed · **Ruling** | 7b is *describe*; 11 is *show* |
| H2 | Hands-only CPR counted for drowning | Fixed · **Ruling** | Hands-only meets 7d. 6e and 6f need breaths shown on a manikin |
| H3 | A step that differs is only told | Fixed · **Ruling** | Shared first aid is shown once; any different step is shown too |
| H4 | 12c turns "or" into "and" | Fixed · **Ruling** | One is enough to sign off, teach both |
| H6, T4 | Plan: first session "discusses" demonstrations; kit has no slot | Fixed | |
| H7 | Out of date but harmless | Fixed · **Ruling** | New overview row; applied to 5a (abdominal thrusts only) |
| H8 | Six Scouts, one stretcher | Fixed · **Ruling** | Each improvises it, then leads |
| H9 | "Four splints" is five | Fixed | |
| H10 | ER nurse | Fixed · **Ruling** | Counts; the badge's official resources for 15b list an ER nurse video |
| H11 | Rank overlap wording | Fixed | Verified: 4.2.3.6 says "match up exactly" and, for first aid, "satisfied the Scout remembers". Both now there |
| H (open) | Recording part of requirement 3 | Fixed | Note the letters, copy to the Scout |
| H (open) | CPR taught two years ago | Fixed · **Ruling** | The text gives no time limit |
| H (open) | How many Scouts per counselor | Left open | No source gives a number |
| I1 | Memorized answers | Fixed | One "why" question suggested; not made a condition |
| I2 | One Ask for many conditions | Fixed in part | Better Asks on 5 and 6. One per condition would be 40 prompts to read past |
| I3 | Start from the Scout's experience | Fixed on 3 | Declined on 5, 6, 12, 13: that invites private health stories |
| I4 | "Correct it, and move on" | Fixed | |
| I6 | Guide step | Fixed | |
| I7 | Differentiation on every page | Declined | Same place in every guide |
| T1 | Urgent row on 12 is near the end | Fixed | First rows, and linked from the top |
| T2 | 12 and 15 lose their opening line | Fixed | |
| T3 | Signs, first aid, prevention run together | Fixed | Each part on its own line, same lead-in; 3g, 11a and 11b split into rows |
| T5 | Bold in the official text | Not here | Shared theme; reported as a suggestion |
| T6 | Sixteen judgment calls in one list | Fixed | Four groups |
| T7 | Pamphlet differences have no fixed home | Fixed | Same heading on 3, 4, 6, 7, 11 and 13, linked from the overview |
| T8 | "The right-hand side" | Fixed | |
| T9, T10, T12 | Choices, supplies and "any time" in the wrong place | Fixed | |
| T11 | 8e list in a different format | Fixed | |
| T (h3 size) | Larger counselor h3 | Not here | Shared style; reported as a suggestion |

## Recheck (commit 36733bd8)

All four rechecked. Resolved except as below. New and surviving findings:

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| H12, D11 | Breaths needed in 6e and 6f, but a hands-only class doesn't teach them | Fixed · **Ruling** | The overview says to choose a class with breaths. If theirs left breaths out, a CPR instructor teaches that part; no second full class. The pamphlet says a submersion victim "must receive rescue breathing" |
| H13 | Plan runs 6 before the CPR class | Fixed | CPR with breaths for 6e and 6f moved after the class |
| H14, D12 | Instructor check reads as proof needed | Fixed · **Ruling** | The Scout's answer is enough |
| H15, I8 | "Why not ice?" could become a test, and fits only burns | Fixed | Second example; "don't hold the badge on the answer" |
| H16 | Nurse video called an interview | Fixed | |
| H17 | Where finished letters are written | Fixed | With the partial |
| D1 | Sign-off steps | Still #363 | |
| D13 | Wiggling toes checks movement, not feeling | Fixed | Asks both |
| I7 | Pointer to Different Scouts on each page | Declined | Fifteen copies of one line; the menu has the overview |
| T13 | Link for "being hurt" lands on a row that doesn't name it | Fixed | Split into two rows |
| T14 | Two conditions share a row on 6 | Fixed | 6f and 6g split; 6d kept, as Theo suggests |
| T15 | Lead-ins bold on 7b and 9b | Fixed | |
| T16 | Larger counselor h3 | Not here | `hugo/layouts/partials/mbc/style.html` affects every guide; reported as a suggestion |
| T17 | 8a to 8c rows | Fixed | |
| T18 | "Differ" entries on 11 and 13 | Fixed | The pamphlet doesn't teach shared body heat, so that moved to Situations and 11 has no "differ" section |
| T19 | Eleven 7d rows | Fixed | Sub-headings on 7, and on 2, 3, 10 and 15, which were also past ten rows |
| T20 | Doubled openings on 12 and 15 | Fixed | |

## Second recheck (commit b794dc99)

Hank and Theo only, the last recheck the procedure allows. Both would hand the guide on as it stands. The fixes below weren't re-reviewed.

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| H18, T21 | The plan moves only some of the CPR to after the class | Fixed | All CPR in 5 and 6 waits for it |
| H19 | "Done with the partial" | Fixed | Reworded |
| H20, T22 | Hands-only answer is a page away | Fixed | Said on 7, own row on 6 |
| T23 | "Use the next row" drops 988 | Fixed | The next row adds to it |
| T24 | 8b rows leave out first aid | Fixed | |
| T25 | Group headings follow three patterns | Fixed | Number first |
| T16 | Larger counselor h3 | Not here | Shared style, outside this PR |

Also fixed in the Scout's guide: 7d now says CPR is learned from an instructor (7.0.1.1), and the Annual Health and Medical Record parts, 2b, 4d, 7g, 10d and 14 match what the requirements ask.
