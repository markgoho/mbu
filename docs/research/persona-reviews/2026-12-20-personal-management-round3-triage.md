# Triage: Personal Management, third round (paired layout)

Fresh reviews (not rechecks) at commit 836529d2, after every requirement page moved to the official-text-beside-expectation layout (`mbc/expect`):
- [Dana, Gemini via agy](2026-12-20-personal-management-new-subject-expert-agy-default-round3.md)
- [Hank, Claude Opus 5.5](2026-12-20-personal-management-veteran-counselor-claude-opus-round3.md)
- [Ines, DeepSeek via claude-or](2026-12-20-personal-management-progressive-educator-claude-or-deepseek_deepseek-v4.1-flash-1214-round3.md)
- [Theo, Claude Opus 5.5](2026-12-20-personal-management-information-designer-claude-opus-round3.md)

**Ruling** marks a change to what a counselor may accept. The owner signed off this round's rulings and the layout changes on 2026-12-20.

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| D1 | Blue card, Scoutbook, partials unexplained | Moved → #363 | Same as round 1 D1: a badge-agnostic page |
| D2 | 6d skips why people buy life insurance | Fixed | Replacing income for dependents; pays the named beneficiary |
| D3 | 9c, 9e restate the requirement | Fixed · **Ruling** | One stem block for 9; 9e: expected costs and a total, rough estimates fine |
| D4 | Missing week: fix not stated | Fixed · **Ruling** | Budget and track a new 13 weeks; merged with H10 |
| D5 | 7a doesn't define interest; APR oversimplified | Fixed | Interest defined; credit-card APR excludes annual and late fees |
| D6 | 6a implies auto insurance fixes your own car | Fixed | Liability vs collision and comprehensive |
| D7 | 5f says what, not how | Fixed | Bought from the Treasury, earns while held, first-year lock, five-year penalty |
| D8 | 6c "either one" reads as official | Declined | Already a round-1 ruling (H4); the block states it plainly |
| D9 | Charge card sounds like it isn't borrowing | Fixed | |
| D10 | 7e reads as a fixed checklist | Fixed · **Ruling** | "Two or more real ways"; merged with H5 |
| D11 | Few Ask lines on 1 and 4–7 | Fixed | 1b, 4b, 4d, 7b, 7e |
| H1 | 2a "written before" is stricter than the text | Fixed · **Ruling** | Planned ahead as expected figures; before week 1 is best, not required |
| H2 | 7b adds "how their costs differ" | Fixed · **Ruling** | Removed; costs are conversation, not 7b |
| H3 | Eagle-required never said | Fixed | Overview lede and the age-18 row; no extension claims |
| H4 | MBU row misses 1b2 and the prerequisite trap | Fixed · **Ruling** | Counselor sees 2c records and holds 2d, 8d personally |
| H5 | 7e checklist; avalanche reads as advice | Fixed | See D10 |
| H6 | Eagle proposal or real campout plan as 9 | Fixed · **Ruling** | Counts only with every part of 9; GTA topic left out (unverified) |
| H7 | "Online reviews" dodges star ratings | Fixed · **Ruling** | Retailer or independent star ratings count |
| H8 | Prior-work row implies redoing 2b | Fixed | |
| H9 | Requirements change mid-badge | Deferred | Needs a verified GTA topic; belongs on a #363 page |
| H10 | Odd 7.0.0.3 cite | Fixed | Cite removed from the row |
| H11 | $0 project budget | Fixed · **Ruling** | Donated or $0 lines are still a budget |
| I1 | Req 1 has no Ask | Fixed | 1a, 1b |
| I2 | 5 and 6 read as an answer key | Fixed | "Recites a definition" and "names only the disaster" rows |
| I3 | One Ask for 4–5 sub-parts | Fixed | See D11 |
| I4 | Group teaching: only what not to do | Fixed | Group's own examples, explain to a partner |
| I5 | Req 9 thin-plan situations | Fixed | Two dates; description restates the goal |
| I6 | No "go further" questions | Declined for now | Adds length to every page; revisit when the authoring skill is written |
| I7 | A personal disclosure in req3 | Fixed · **Ruling** | Don't probe; report suspected abuse per Youth Protection |
| T1 | Nine nested boxes a page | Fixed (owner approved) | No outer border; pairs between hairlines; the gray official half is the only tint |
| T2 | Expectation repeats the official text | Fixed (owner approved) | 8 and 9 are one stem block each, children shown, bullets for the sub-items that add something |
| T3 | One-word items each get a split box | Fixed (owner approved) | 5, 6: stem with children, then "What to listen for" rows |
| T4 | Lede repeats the stem | Fixed | 5, 6 ledes removed (the stem carries them); 4 and 8 differ |
| T5 | Stem looks like a sub-item | Fixed (owner approved) | Stem label reads "For all of N" and restarts the label run |
| T6 | Phone: label only on the first block | Fixed | Repeated label hidden only side by side (container query) |
| T7 | Phone: hanging indent | Fixed | Number runs in below 30rem |
| T8 | Page never says "Requirement 1" | Fixed (owner approved) | "Requirement N of 10" under the title (page-head meta), so rail numbers aren't doubled |
| T9 | qa rows for glossary and navigation | Fixed | `mbc/glance` lists pages from front matter; `mbc/terms` is a plain glossary |
| T10 | Overview has three names | Fixed | Rail and way on say "Overview" |
| T11 | req2 photo costs a screen | Fixed | Moved below Situations |
| T12 | Ask prompts in two forms | Fixed | Always its own paragraph |

## Recheck (commit cdcb4449)

All four rechecked their findings. Resolved except: D1 and H9 (waiting on #363, as decided), I6 (declined), I3 (partly), T2 on 1b and 8, D8 (wording). New findings, all minor or polish:

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| I3 | Asks missing on 4a, 4e, 7a, 7c, 7d, 1c | Fixed | Ask added to each |
| I8 | 1a Ask is yes/no | Fixed | Open question |
| I9 | 5 recitation follow-up fits stocks only | Fixed | "Where have you seen this work?" |
| T2 | 1b and 8 still restate the official text | Fixed | 1b one sentence; 8a and 8b bullets cut |
| T13 | Stem block on a phone: two screens of gray | Fixed by T2 | `<details>` proposal not taken |
| T14 | Gray half stretches to the row height | Fixed | `align-self:start` |
| T15 | DESIGN.md doesn't record the pair | Moved → authoring skill | DESIGN.md lives in uni-theme; the pair is an mbu shortcode, so record it with the counselor-guide authoring rules |
| T16 | Glance rows show the meta description | Fixed | `glance` front matter, old row text restored |
| T17 | Double hairline before a heading | Fixed | Bottom rule only when the pair ends the content |
| D8 | "Either one meets it" reads as official | Fixed | "Because of the slash, either one meets it." |
| D12 | 2a contradicts itself | Fixed · **Ruling** (refines H1) | "Showing it to you before week 1 is best, not required" |
| D13 | 5c says "your family" | Fixed | Named beneficiary, as in 6d |
| D14, H13 | Real-project row starts a contrast and drops it | Fixed · **Ruling** (refines H6) | "On paper" means it needn't happen, not that it mustn't have |
| H12 | Age-18 row advice is too late | Fixed · **Ruling** | Fewer than 13 weeks left: requirement 2 can't be finished, say so now |
| H14 | "Written after the tracking" reads as after week 1 | Fixed | "Copied from the records" |
| H15 | Youth Protection row: no "don't promise secrecy", no link | Fixed | Both added; link to scouting.org Youth Protection |
