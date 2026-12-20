# Triage: Personal Management, Theo's first review

Review at commit 3aea1eda: [Theo, Claude Opus 5.5](2026-12-20-personal-management-information-designer-claude-opus-5.5.md)

mbu fixes in 45ed79e8 (PR #383). The theme fixes are in uni-theme#55, which mbu picks up through a bump. **Ruling** marks a change to what a counselor may accept, which the owner signs off.

| # | Finding | Decision | Why / how |
| --- | --- | --- | --- |
| T1 | "Met when" numbered 1–n, not by sub-requirement | Fixed | Bullets led by the sub-requirement where items map to one (1b, 1c, 2b, 4, 7, 8, 9, 10). Plain bullets elsewhere. req9's discussion is a sentence under the card |
| T2 | One row component, five jobs; openers in three formats | Fixed, in part | Openers are bullets under a heading on every page (req3 lettered; req2 and req8 under "### Questions…"). Sample answers and the glossary stay rows, as Theo allowed. The overview's glance list stays until #379 settles the rail |
| T3 | "Page 3 of 11" on requirement 2 | Fixed | "Requirement 2 of 10" on counselor pages. The Scout guide keeps "Page N of M" |
| T4 | Two "Overview"s; "Counselor guide" four times | Fixed | Rail item "Planning the badge" (`nav_title`); no flag on the overview |
| T5 | Page order differs on req1, req2, req8 | Fixed | Official text (or the first sub-requirement) first on every page; req2's photo moved after 2c |
| T6 | Required/Not required split; meaningless icons | Fixed · **Ruling** (8d) | "You can't ask for:" line; "Required" deleted; no icons on in-article cards, the overview's two clocks included. Deleting "Required" left 8d without a bar, so 8d has a "Met when" taken from its text: reviewed the list, schedule and diary with you, and discussed what to do differently |
| T7 | On a phone the current tab is clipped | Fixed (theme) | page-head scrolls the tab row so the current tab shows |
| T8 | Hub won't scale | Fixed, in part | Tiles get a muted line; the explanation moves into the lede. Search → #379 |
| T9 | Text touches the card above | Fixed | `.req-content>.mbc-block{margin-block:1.5rem}` |
| T10 | No way on; cramped Previous/Next | Fixed (mbu and theme) | Last page: "Back to the start · Planning the badge". Previous/Next are two equal grid columns |
| T11 | No rule for the dropped sticky panel | Fixed (theme) | DESIGN.md: an audience guide quotes each requirement inline and may drop the panel |
| T12 | Stacked row labels wrap at 16rem | Fixed | Container query: below 37.5rem the label takes the whole line |
| Proposal | Glance summaries as a rail description line | Deferred → #379 | A new rail-row variant in the theme |
| Proposal | Hub search past ~20 guides | Deferred → #379 | One guide today |
