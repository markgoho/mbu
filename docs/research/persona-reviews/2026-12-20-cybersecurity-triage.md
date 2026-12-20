# Triage: Cybersecurity, first round

Reviews at commit 0d1f1d3 (first draft): [Dana](2026-12-20-cybersecurity-new-subject-expert-agy-default.md), [Hank](2026-12-20-cybersecurity-veteran-counselor-claude-opus.md), [Ines](2026-12-20-cybersecurity-progressive-educator-claude-or-deepseek_deepseek-v4.1-flash-1214.md), [Theo](2026-12-20-cybersecurity-information-designer-claude-opus.md).

The owner also found a violation before triage: 1a ("View") asked the Scout to say something about the video. That's fixed, the rule is in the skill, and Hank now checks every line against the verb.

**Ruling** marks a change to what a counselor may accept; the owner signs those off before merge.

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| I1 | 1a recall gate | Fixed · **Ruling** (owner) | Watched with permission; their word. No Ask (the owner rejected Ines's Ask) |
| H1, D1 | 6c4 needs the counselor's key; copying a parent on ciphertext | Fixed · **Ruling** | Counselor needs no key; message to the counselor goes live with a parent, or encrypted to the parent's key too |
| H2 | Special-needs referral on a non-Eagle badge | Fixed | Another badge is the answer |
| H3 | MBU row reads as a mill | Fixed · **Ruling** | Sign off only what each Scout explains and shows personally; research beforehand |
| H4, D11 | 9b video call ruled a visit | Fixed · **Ruling** | "9b says visit"; otherwise 9a |
| H5 | "Shown" on every 5c task | Fixed · **Ruling** | Only 5c2, 5c3, 5c7 (demonstrate) and 5c4 (show results) are shown |
| H6 | Requirements changed mid-badge | Moved → #363 | Needs a verified GTA topic |
| H7 | 4e1 "last year or two" | Fixed · **Ruling** | "Recent"; no cutoff |
| H8, D10 | 8b, 8c: troop and patrol need no approval | Fixed · **Ruling** | Only "another group" needs approval |
| H9 | 3a phone/tablet/laptop ruled one type | Fixed · **Ruling** | Met if each needs protecting for its own reason |
| H10, D9, I4 | 4f "a dozen or more" | Fixed | No set count |
| H11 | Worksheets, prior work | Fixed | Two judgment calls |
| D2 | macOS has no on-demand scan | Fixed | |
| D3 | Blue card, Scoutbook unexplained | Moved → #363 | |
| D4 | 1c leaves out first aid | Fixed | First aid in the bar |
| D5 | In-person Youth Protection unstated | Fixed | "Never one-on-one" watch-out (7.0.3.1) |
| D6 | Chrome has no padlock | Fixed | Site-information icon |
| D7 | MFA vs access controls | Fixed | |
| D8 | Chromebook can do 5c5 | Fixed | Task Manager, Search + Esc |
| D12 | Timeline leaves out 5c | Fixed | |
| I2 | No discussion prompts for 5c | Fixed | One Ask for every task: what it protects and what it doesn't |
| I3 | 2b: when a wrong judgment isn't met | Fixed · **Ruling** | A Scout who still says looking is fine hasn't met 2b |
| I5 | No older Scout | Fixed | |
| I6 | Asks for 4e and 6c | Fixed for 4e; declined for 6c | 6c3 and 6c4 ask for no discussion, so a 6c Ask would add to them |
| I7 | Reflection questions for 8 | Declined | 8b and 8c ask only that it happened (owner's ruling on verbs) |
| I8 | "The Scout wants more" row | Declined | Length; revisit with the skill |
| T1 | Device facts in three places | Fixed | One line in "What the Scout chooses" and in the 5c block |
| T2 | "For all of N" on one-of-three and single-block pages | Fixed | Stem label only when sub-blocks follow (`children="false"`); "For all of requirement N" |
| T3 | Watch-outs last | Fixed | Moved after the intro; skill updated |
| T4 | Choices as a split | Fixed | qa rows |
| T5 | Situations out of order, no ids | Fixed | req4, req5, req6 |
| T6 | 5c restates nine items | Fixed | Only the items that need care |
| T7 | Ask not bold | Fixed | `**Ask:**` everywhere, both guides |
| T8 | "Requirement N of M" twice | Declined | Owner-approved in Personal Management round 3 |
| T9 | Blank band above a first block | Fixed | Specificity bug in the first-child rule |
| T10 | Hub count; search | Moved → #379 | |

## Recheck (commit c321e74b)

Resolved except D3 and H6 (waiting on #363, as decided). New findings, all minor or polish, all fixed:

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| H12, D13 | Watch-out still has 5c1 "shown" | Fixed | 5c2 and 5c3 are shown, with secrets hidden |
| H13, D14 | Buddy online vs the virtual-counseling row | Fixed · **Ruling** | In person: parent, another adult or buddy; online: a parent or another adult on the call |
| H14 | 4e Ask doesn't fit 4e2 | Fixed | One Ask for each option |
| H15 | 5c8 "the Scout's word" vs lists | Fixed · **Ruling** | Look at the 5c8 checklist |
| H16 | 6c4 "if the message comes to you" | Fixed | "If you do make a key…" |
| H17 | Overview 5c row leaves out the Mac | Fixed | |
| I8 | Nobody but the hacker is pointed onward | Changed | "A Scout who wants more" line |
| I9 | 5c discussion reads as optional | Fixed | "The discussion still happens for every task" |
| I10 | 5c5's "what surprises you" | Fixed | 5c5 bullet |
| I11 | 2b drops "personal values" | Fixed | |
| T5 | req6 Situations order | Fixed | |
| T11 | Ids and order on 1, 3, 8, 9 | Fixed | Already a rule in the skill |
| T12 | 6c, 8, 9 restate their menus | Fixed for 6c | 8 keeps its group-approval bullets (rulings); 9 keeps "interest isn't required" |
| T13 | Device line has no lead | Fixed | **Which device:** |
| T14 | Short ids far from answers | Fixed | `mbc/qa compact="true"` |
