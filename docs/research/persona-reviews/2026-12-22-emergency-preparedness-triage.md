# Emergency Preparedness counselor guide: triage, 2026-12-22

Round 1 on commit fcb1f7ba: Dana (`agy`), Hank and Theo (`claude`/opus), Ines (`claude-or`/deepseek). The site owner waived ruling sign-off for this batch, so decisions are recorded here and in the PR.

"Shared" means the finding affects every counselor guide, so it isn't changed in this PR.

## Dana

| Id | Finding | Decision |
|---|---|---|
| D1 | No explanation of blue cards, Scoutbook, partials | Moved: shared, tracked in #363. |
| D2 | 911 comes too late in 4a; breaker before plug | Fixed. The pamphlet also calls 911 first. The breaker comes first, and the plug is still allowed because the pamphlet teaches it. |
| D3 | Towel or newspaper on a live wire | Changed. They're in the pamphlet, so they aren't refused, but the row now teaches the long dry handle and waiting for help. |
| D4 | Ice has no standard in the 4d box | Fixed: stay off the ice, call 911, reach or throw. |
| D5 | Plastic fuel cans ruled out | Fixed: "containers approved for it". |
| D6 | Sound signal and beacon are vague | Fixed: "without stopping or again and again" (the second is the pamphlet's), and EPIRB and PLB are named. |
| D7 | NIMS leaves out nonprofits | Fixed. |
| D8 | Unexplained terms | Fixed. |
| D9 | No Ask line on 3b and 8b | Declined. An Ask goes only where the verb calls for a conversation (`docs/agents/counselor-guide.md`). The overview's explanation was wrong and is fixed. |

Her open questions: a parent can be the second carrier with a pack as the patient (new row on 6). Starting a badge with the unit leader is part of #363.

## Hank

| Id | Finding | Decision |
|---|---|---|
| H1 | A grandparent's kit isn't for "your home" | Fixed. **Ruling:** not yet, unless the Scout lives there. |
| H2 | Last year's family plan can't cover 2a | Fixed. **Ruling:** the family still meets over the 1b chart. |
| H3 | Practice mobilization refused on the pamphlet alone | Fixed. **Ruling** kept, now resting on "emergency service project" in 8d. |
| H4 | An old First Aid stretcher accepted unseen | Fixed. **Ruling:** the Scout shows it again; 10e and 6 don't match exactly. |
| H5 | "With a job to do" isn't in 8d | Fixed. **Ruling:** the text's "take part" stands. Filing out in a drill still isn't a service project. |
| H6 | Asking for reasons in 4 | Fixed. |
| H7 | SOS reads as if it can be required | Fixed. |
| H8 | Is the 2c checklist handed in? | Fixed. **Ruling:** no. |
| H9 | Photo or list of the 8c pack | Fixed. **Ruling:** neither can be required. |
| H10 | 3b approves plans, not outings | Fixed. |

His open questions: a crew or ship stands in for the troop in 8b (new row). The Guide to Advancement topics were read in the section PDFs for this PR.

## Ines

| Id | Finding | Decision |
|---|---|---|
| I1 | No opening question for 4, 5, 6 | Declined. The verb is *show*. |
| I2 | Have the Scout judge between two sources before accepting | Declined. It would add a condition to an answer that already meets the requirement. |
| I3 | Two rows can't vouch for the chart | Fixed: three rows from different parts; if one isn't theirs, the Scout reworks the chart. |
| I4 | Draw the correction out | Fixed. |
| I5 | A next question after each "not met yet" | Changed for 1b only. Elsewhere the missing piece is already named. |
| I6 | Age help stops at 1b | Changed: a way into 7a for a younger Scout. |
| I7 | A guest makes the Scout a listener | Declined. How a guest runs a session is the counselor's choice. |
| I8 | Extension question on every requirement | Declined. It drifts past the requirement. |

## Theo

| Id | Finding | Decision |
|---|---|---|
| T1 | Two scheduling sections that disagree | Fixed: one section. The OKs stay as a short list, because they have to be scanned. |
| T2 | 3a's checklist always needs an OK | Fixed. |
| T3 | Requirement 1 has no way in | Fixed on 1 and 8. |
| T4 | Emergencies out of number order | Fixed. |
| T5 | Pointer to lists that aren't there | Fixed. |
| T6 | Directions by position | Fixed. |
| T7 | The key to "Ask" is wrong | Fixed. |
| T8 | Ground code set as a sentence | Fixed: its own table. |
| T9 | 1b labeled "For all of requirement 1b" | Moved: needs a shared shortcode change. Listing the 21 twice was worse. |
| T10 | Group headings look like rows | Moved: shared style. |
| T11 | Two names for one section | Fixed. |
| T12 | Terms run past the measure | Moved: shared style. |

His open question: the pamphlet's drawing of the blanket stretcher (page 77) is now cited. The pamphlet has no table of the ground symbols, so the FAA page stays the source.

# Recheck, on commit 42d05556

Every round 1 finding is resolved, accepted as declined, or tracked as shared, apart from two of Ines's (below).

| Id | Finding | Decision |
|---|---|---|
| D10 | Lockdown and fire drills share the same helper jobs | Fixed. |
| H11 | One weak row sends back the whole chart (major) | Fixed. **Ruling:** only the rows the Scout can't explain aren't done. |
| H12 | The towel row refuses what the pamphlet teaches (major) | Fixed. **Ruling:** not refused for that alone; ask about the power first. |
| H13 | A pack as the patient needs patient care | Fixed. |
| I5 | Wants a question on every "not met yet" row | Declined again. The missing number is the answer. |
| I6 | Wants a way into 7b and 10b, and a depth question | Declined. The Ask lines on 7 and 10 already start from the Scout's own town and next year. |
| I9 | "Tell them" should end with the Scout | Fixed. |
| I10 | "Teach why" gives the reason away | Fixed: ask first. |
| T13 | The plan never says when to go over 1b, 2, 3 | Fixed. |
| T14 | "Accept either" points at ice | Fixed. |
| T15 | Two links on 8 look alike | Fixed. |
| T16 | 3b tucked inside 3a's bullet | Fixed. |
| T17 | 5a doesn't point to its table | Fixed. |

Hank had two major findings, so he rechecks once more. The rest were minor or polish.

# Second recheck (Hank), on commit ba6f7d6c

H1 to H13 are resolved. Two new findings, minor and polish:

| Id | Finding | Decision |
|---|---|---|
| H14 | The chart gets its first look at the end | Fixed: look it over at the hands-on session if it's ready. |
| H15 | The drill row doesn't answer for a lockdown | Fixed. |

Also fixed, found while checking links: two links on 2 and 6 went to the badge page instead of the guide overview.
