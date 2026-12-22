# Hiking counselor guide: triage, 2026-12-22

Round 1 on commit 29e68419: Dana (`agy`), Hank and Theo (`claude`/opus), Ines (`claude-or`/deepseek). The site owner waived ruling sign-off for this batch, so decisions are recorded here and in the PR.

"Shared" means the finding affects every counselor guide, so it isn't changed in this PR.

## Dana

| Id | Finding | Decision |
|---|---|---|
| D1 | Blue cards, Scoutbook and partials aren't explained | Moved: shared, tracked in #363. |
| D2 | Walking time ignores climbing | Fixed. |
| D3 | The 10 percent rule is wrong for a beginner, and no standard is given | Fixed with Scouting America's sample plan. **Ruling:** any plan with real steps in it is enough. |
| D4 | "Isn't ready" adds a standard | Fixed. **Ruling:** hold approval only for a specific safety problem. |
| D5 | "Show me on my ankle" | Fixed: the Scout's own ankle. |
| D6 | Wrap starts at the base of the toes; "possible break" | Fixed. |
| D7 | Tick myths | Fixed. |
| D8 | No Ask on 4 and 5 | Changed. Neither verb asks for a conversation, so no Ask line in the block. 4 has an opener before the checklist; 5 has questions in its first row. |
| D9 | A short hike's replacement needs its own report | Fixed. |
| D10 | Frostbite and direct heat | Fixed. |

Her question about who checks for two leaders is answered on the overview: the trip leader.

## Hank

| Id | Finding | Decision |
|---|---|---|
| H1 | Enforces a note that isn't in the current requirements | Fixed. **Ruling:** the note is quoted as older. Separate hikes are suggested, but a hike already done for both isn't refused on the note alone. |
| H2 | Two definitions of designee | Fixed. Changed again before the merge, see the end. |
| H3 | The two-meal row has no ruling | Fixed. **Ruling:** a second long meal stop means the hike doesn't count. Food at a short rest is fine. |
| H4 | "The 20 as two 10s" reads two ways | Fixed: two rows. |
| H5 | The trek plan leaves out the gear list | Fixed. |
| H6 | "In person" | Fixed: "personally". |
| H7 | The changed-requirements row | Fixed: the sentence is cut. |
| H8 | Grounds for holding approval | Fixed with D4. |

The Guide to Advancement topics he lists were all read in the section PDFs. Repeating each line is labeled as this guide's reading of "recite".

## Ines

| Id | Finding | Decision |
|---|---|---|
| I1 | The plan talk is an inspection | Changed with D8: an open question comes first, the checklist after. |
| I2 | The report talk is filling in blanks | Fixed in the row. No Ask line: the verb is *share*. |
| I3 | First plan goes home untaught | Fixed: they start it together. |
| I4 | No Ask on 2c | Fixed. |
| I5 | Heatstroke row corrects instead of asking | Fixed. |
| I6 | Different Scouts isn't linked from requirement pages | Declined. No other guide does it, and the side menu is there. |
| I7 | Nothing carries curiosity on | Changed: the last session asks where they want to hike next. |

## Theo

| Id | Finding | Decision |
|---|---|---|
| T1 | Requirement 4 rulings are on the overview | Fixed: moved, with one pointer left. |
| T2 | The jump line skips the checklist | Fixed. |
| T3 | The plan uses bare numbers before the list | Changed: requirements are named at first use. The section order is the same in every guide. |
| T4 | Five plan cards wrap four and one | Changed: four stages. The component is shared. |
| T5 | h3 looks the same as a row label | Shared; reported. |
| T6 | "Accept either" styled as a glossary | Fixed. |
| T7 | Trail courtesy under the wrong heading | Fixed. |
| T8 | The Outdoor Code isn't shown in lines | Fixed. |
| T9 | Ten ungrouped judgment calls | Fixed: three groups. |
| T10 | Undersold link | Fixed. |
| T11, T12 | Hub icons and search | Shared; reported. |

## Recheck, on commit 91884acc

Same personas and models. Only minor and polish findings, so there was no second recheck.

| Id | Finding | Decision |
|---|---|---|
| D1 | Still not explained here | Open, in #363. |
| D11, H9 | "Only if one of those is missing" is narrower than the checklist | Fixed. |
| H10 | "Your call" gives no help with earlier hikes | Fixed. **Ruling:** the guide suggests accepting them if a leader or parent approved a written plan before the start and the Scout had no counselor yet. |
| H11 | The opener doesn't fit a plan sent by email | Fixed: a plan that covers the checklist can be approved without a call. |
| I6 | Age guidance on requirement pages | Changed: one line for a younger Scout in the requirement 4 checklist. |
| T13 | The "does a hike count?" pointer lands too high | Fixed: three links. |
| T14 | The page ends on the old rule | Fixed: labeled as no longer in the requirements. |
| T15 | Opening question is buried | Fixed. |
| T16 | An "accept either" ruling inside a glossary entry | Fixed. |
| T17 | Two rows don't stand alone | Fixed. |
| T18 | The Outdoor Code's lines blur on a phone | Fixed: a list. |
| T5, T11, T12 | Shared heading size, hub icons, hub search | Open, reported to the coordinator. |

## After the recheck

H2 is decided more narrowly than Hank suggested. **Ruling:** a designee is an adult the counselor names. An OK from anyone else counts only for hikes from before the Scout had a counselor, as earlier work. Counting any parent's or leader's OK would let it replace a counselor who had been asked, and "designee" means someone designated. This also matches the Environmental Science guide (6c) and the Scout's Hiking guide.
