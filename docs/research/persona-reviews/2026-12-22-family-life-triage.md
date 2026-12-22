# Triage: Family Life, first round

Reviews at commit 78a9328d (first draft): [Dana](2026-12-22-family-life-new-subject-expert-agy-default.md), [Hank](2026-12-22-family-life-veteran-counselor-claude-opus.md), [Ines](2026-12-22-family-life-progressive-educator-claude-or-deepseek_deepseek-v4.1-flash-1214.md), [Theo](2026-12-22-family-life-information-designer-claude-opus.md).

Guide to Advancement topics were read in the official section PDFs (sections 4, 7, 9 and 10). The merit badge pamphlet (2026 printing) was read as a PDF. "Call or text 988" was read on the National Institute of Mental Health's site.

**Ruling** marks a change to what a counselor may accept. The owner waived sign-off for this batch on 2026-12-22; the rulings are listed in the PR.

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| D1 | A parent in the room when a safety worry is about home; 988 alone isn't enough | Fixed | Don't question or confront the parent, report as soon as the session ends. Stay with a Scout who may hurt themselves |
| D2 | Blue card, Scoutbook and partials unexplained | Moved → #363 | Same as earlier rounds. "Unit leader, such as the Scoutmaster" added |
| D3 | Nothing on what to say before the first session | Fixed | "Before you meet" step. The unit leader's talk comes first: verified in 7.0.0.3 |
| D4, H2 | Camp days added at the end; no line between a gap and lost days | Fixed · **Ruling** | A missed day or a week at camp doesn't extend the 90 days. Weeks of dropped chores are made up, marked as this guide's reading |
| D4 (second part) | Let a new chore take over from a seasonal one | Declined; reason added · **Ruling** | The text says at least five, "and do them for 90 days". Name the duty broadly |
| D5 | Approving a finished project seems to break "as written" | Fixed · **Ruling** | The text doesn't say "in advance". Same ruling as Citizenship in the Nation 6 |
| D6 | "Look ahead" against "don't ask" | Fixed | One open question in the first reply |
| D7 | Another adult as the second adult; a buddy | Declined | 7.0.3.1 names the parent or guardian for one Scout and two registered leaders for two or more. The line says both |
| D8 | "Hardly ever done" has no standard | Fixed · **Ruling** | Compare the record with how often the chore comes up |
| H1 | Two answers on a parent-kept chart | Fixed · **Ruling** | The Scout filled it in or helped keep it |
| H3 | Approval before safety | Fixed · **Ruling** | Safety is the fifth check |
| H4 | The agenda is seen too late | Fixed | Offered at the check-in, not required |
| H5, I2 | The Ask for 5 skips the goal and results | Fixed | |
| H6 | The family talk can happen in the session | Fixed · **Ruling** | |
| H7 | Who finishes a partial after an event | Fixed | |
| H8 | 2 and 7 aren't scheduled | Fixed | |
| H9, T4 | Judgment calls ungrouped | Fixed | Three groups |
| H (open) | The parent disagrees when you hold approval | Declined | The text needs both approvals; the page says to hold until the safety answer is there |
| I1 | No path when the family won't take part in 5 or 6b | Fixed · **Ruling** | Neither is waived. The Scout says who counts as family; a partial meanwhile |
| I3 | The Ask for 6a covers only planning | Fixed | |
| I4 | The check-in is only about the record | Fixed | |
| I5 | Age variants on every page | Declined | The side menu links the overview; same decision as earlier guides |
| T1 | The safety link lands on the wrong bullet | Fixed | Its own heading and anchor |
| T2 | The note in 6 isn't shown | Fixed | Stem block added |
| T3 | "What sets the schedule" as a split | Changed | Section kept (authoring doc), as rows, with a link to the approval checks |
| T5, T12 | Sub-heading size; two house icons | Declined here | Shared files, outside this PR |
| T6, T7 | The 4 and 5 comparison; ungrouped rows on 5 | Fixed | |
| T8 | The three questions sit apart from 6b | Fixed, without an Ask label | 6b has no verb that asks for a talk with the counselor |
| T9, T10, T11 | Bare numbers, "you", group labels | Fixed | |

## Recheck 1 (commit 79899a26)

All four personas, same harness and model as the first round. One major finding (H10); the rest are minor or polish.

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| H10 | The safety check can fail a finished project | Fixed · **Ruling** | Only checks 1 to 3, and the parent's agreement, apply to finished work |
| H11 | Which parts need a parent or guardian, not just any relative | Fixed | Requirements 2, 4 and 6b |
| H12 | "Not 90 in a row" argues against its own answer | Fixed | The 90 days keep running through a short break |
| H13 | The Ask for 5 misses 5b | Fixed | "Who did what?" |
| H14 | The "hardly ever done" row has no next step | Fixed · **Ruling** | Make up the time on that chore; the others stand |
| H15 | "As soon as the session ends" can be read as "finish the session" | Fixed | A calm close, then report right away |
| H (open) | Where a "short break" ends | Left open on purpose | A number would be a rule the text doesn't have |
| D9 | "Rough outline" of what? | Fixed | Named, and optional before the first session |
| I6 (I3) | Who leads and how to finish, in 6a | Fixed | In the follow-up row, so the Ask stays short |
| I7 (I4) | The check-in question stops short | Fixed | "And why?" |
| I8 | What would you change, in 5 | Fixed | A follow-up in the 5c row; it isn't in the requirement, so it's not in the Ask |
| I5 | Link to Different Scouts on every page | Declined again | Same decision as earlier guides |
| T13, T14 | Safety heading has no weight; 911 comes last | Fixed | Its own section, 911 first. The red callout is a shared change |
| T15 | Family won't take part: no row on 5 or 6 | Fixed | |
| T16 (T9) | Bare numbers as nouns | Fixed where they stood alone | |
| T17 | The three questions for 6b are buried | Fixed | Bold label, not Ask |
| T18, T19 | Days 1–90 heading; the fifth check's wording | Fixed | |
| T5, T20 | Sub-heading size; "Use" in bold in the note | Declined here | Shared styles, listed as suggestions in the PR |
| T (open) | 6b5: "the part to be sure of" can't be checked | Fixed | The row now says you don't need to hear the answer |

## Recheck 2 (commit 31109a19)

Hank only, because the one major finding was Hank's. Every earlier finding is resolved. [Three polish findings](2026-12-22-family-life-veteran-counselor-claude-opus-recheck2.md), all fixed: the 5b follow-up, which parts of 6b name a parent, and a repeated question on 6a. These last one-line fixes weren't re-reviewed.
