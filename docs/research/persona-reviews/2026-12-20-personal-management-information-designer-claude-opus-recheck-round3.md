# Theo (information-designer) on personal-management, round 3 re-review

- Model: Claude Opus 5.5 (claude-opus-5-5), Harness: claude
- Commit: cdcb4449
- Screenshots: `raw/shots/personal-management/` (captured 15:24–15:25, the minute before the commit). I didn't run any commands to recapture them.

## Findings re-checked

- **T1 Nine nested boxes a page**: resolved on the page. `req3`/`req4-desktop-01.png` now show pairs between hairlines, with no outer border, and the gray official half is the only tint. The DESIGN.md record I asked for "either way" is still missing (new finding 3).
- **T2 Expectation repeats the official text**: resolved for 9, not resolved for 8 or 1b.
  - Req 9 is fixed: `req9/index.md:13-15` keeps only 9b, 9d and 9e, which is exactly the rule.
  - Req 8 lists all four sub-items. `req8/index.md:15-16`, "**8a** a list for the coming week, ranked by what matters to the Scout" and "**8b** the set activities, and when each task will happen between them", say the official 8a and 8b again in shorter words. "Your own order of importance" is already on line 10 under "You can't ask for".
  - Req 1b is unchanged from the quote in my original finding: `req1/index.md:21-22` "**1b1** discussed with you / **1b2** discussed with the family" (`req1-desktop-01.png`).
  - The triage says "bullets for the sub-items that add something", and 8 and 1b don't follow it yet.
- **T3 One-word items get a split box each**: resolved. `req5-desktop-01.png` shows the stem with its children, then "What to listen for" rows.
- **T4 Lede repeats the stem**: resolved. The req5 and req6 ledes are gone. The req4 lede ("checking understanding, not testing vocabulary") and the req8 lede ("the second clock") each say something the block doesn't.
- **T5 Stem looks like a sub-item**: resolved, though more lightly than I proposed. "For all of 4" (`req4-desktop-01.png`) now tells the stem apart, but only through a 0.875rem muted label. I'd accept that over adding another treatment.
- **T6 Phone label only on the first block**: resolved. `req1-phone-02.png` shows "Reasonable to expect" on 1b.
- **T7 Phone hanging indent**: resolved. In `req8-phone-02.png` the text runs the full tile width.
- **T8 Page never says "Requirement 1"**: resolved. "Requirement 1 of 10" sits under the title on desktop and phone (`req1-desktop-01.png`, `req1-phone-01.png`).
- **T9 qa rows for glossary and navigation**: resolved. `overview-desktop-02.png` shows a link list, and in `req6-desktop-02.png` the glossary reads as reference, not rulings. The glance list's text has a new problem (new finding 4).
- **T10 Overview has three names**: resolved. In `req10-desktop-02.png` the way on reads "Back to the start / Overview", the same as the rail.
- **T11 req2 photo costs a screen**: resolved. It's below Situations now (`req2-desktop-03.png`). It's still full width, but it's out of the scan path, so I'd leave it.
- **T12 Ask prompts in two forms**: resolved. Every Ask now starts its own paragraph (`req1/index.md:16`, `req9/index.md:17`).

## Verdict
This round fixed what mattered. The requirement pages now read as one tile with a gray column of official text and a white column of expectations, and the overview's glance list finally looks like what it is: navigation. What's left is small: two pages still say the official text twice, the gray boxes stretch to empty height, and the design system doesn't yet record what the pages now do. I'd hand this on as the model for the next 16 guides once T2 is finished on 1b and 8.

## Findings
### 1. On a phone, a stem block puts two screens of official text between the Scout's task and its bar · minor
- Where: `req8/index.md:12-21` (the stem block with children shown); tiles `req8-phone-01.png` to `req8-phone-03.png`. The official 8, 8a–8d runs about two phone screens of gray, and only then does "For all of 8" appear, followed by the 8a–8d bullets.
- Theo: On a desktop, the stem block works because the bar sits beside the text. Stacked at 390px, the counselor reads 8c in gray, scrolls a screen and a half, then reads "8c an entry for each of the seven days" with no official text in view. Merging into one stem block was right, but on a phone it costs more for every bullet that only restates.
- Change: Finish T2 on req8. Cut the 8a and 8b bullets so the expectation reads "A real week, kept day by day, then reviewed with you", followed by the 8c and 8d bullets and the Ask. The stacked expectation is then short enough to read as one unit. **Proposal**, only if it still feels long: when a stem block is stacked, show its children in a closed `<details>` ("Show 8a–8d").

### 2. The gray official half stretches to the height of its row and shows as empty gray · minor
- Where: `hugo/layouts/partials/mbc/style.html:52` `.mbc-pair__req{display:grid;…background:var(--surface);border-radius:var(--radius-md)}`, with no `align-self`. Tiles:
  - `req4-desktop-01.png`: the stem "4. Explain the following to your counselor:" is one line in a gray box about 145px tall.
  - `req1-desktop-01.png`: 1a is two lines of text in a box about 190px tall.
  - `req4-desktop-01.png`: 4a and 4b have the same problem.
- Theo: Inside the old bordered pair, a stretched half was a column. With no outer border, it's a standalone gray box with nothing in its bottom third, so the box says "something is here" when nothing is.
- Change: Add `align-self:start` to `.mbc-pair__req`, so the gray box fits its text and the expectation column runs on beside it.

### 3. DESIGN.md still describes the old official box · minor
- Where: `docs/research/persona-reviews/raw/shots/DESIGN.md:372`: "a gray box with a hairline and 8px corners … It is the only gray box in the tile, and the recorded exception to the ban on nested cards." Also `:412`. Meanwhile `req4-desktop-01.png` shows six gray boxes with no hairline in one tile.
- Theo: The page now quietly bends the written rule. The T1 decision was "recorded in DESIGN.md either way", and the next guide's author will read the rule, not this page.
- Change: **proposal** (a design-system change). Add to the audience-guide section: "On counselor requirement pages, each requirement-and-expectation pair sits between hairlines with no outer box. The gray official half (no hairline, 8px corners) is the only tint, once per pair. A stem with children is one pair."

### 4. The glance list shows each page's meta description, not the requirement's bar · minor
- Where: `hugo/layouts/shortcodes/mbc/glance.html:5` `<p>{{ .Description }}</p>`. Examples:
  - `req2/index.md:5`: "What a Scout has to show for the budget, the records and the comparison, and what you can't add."
  - `req4/index.md:5`: "Five concepts the Scout explains in their own words…"
  - Tile `overview-desktop-02.png`.
- Theo: The overview's job is to show every requirement's bar on one screen. Req2's row now describes the page ("what a Scout has to show") instead of the bar. The old row said it: "A budget, 13 weeks of records, and a talk about what worked." One field is serving two jobs, a search snippet and a summary of the bar, and for 140 badges that pressure only grows.
- Change: Add an optional front-matter field, such as `glance: "A budget, 13 weeks of records, and a talk about what worked."`, and render `{{ .Params.glance | default .Description }}`. Bring back the old row text for 1–10.

### 5. A double hairline around the heading after the last pair · polish
- Where: `style.html:49` `.mbc-pair:not(:has(+.mbc-pair)){border-block-end:1px solid …}`. In tile `req5-desktop-01.png` there's a rule at about y=638, then "What to listen for", then the qa rows' own top rule at about y=733. The same happens above "Situations" in `req9-desktop-01.png`.
- Theo: Two rules about 95px apart frame an empty band around the heading. The heading already marks the break.
- Change: Keep the bottom border only when the pair is the last thing in the content. Otherwise drop it and keep the `margin-block-end`.

## Proposed structure
Unchanged from round 3, with one change:
- **Requirement page**:
  - Numbered title, now done through the page-head meta
  - Lede, only if it adds something
  - "You can't ask for:"
  - Stem block, with children shown when the sub-items are short or only listed
  - Pairs for sub-items whose expectation adds something
  - "What to listen for" rows for named lists
  - Glossary, if any
  - Situations
  - Way on
  - The **proposal** is now finding 3 (record the pair in DESIGN.md), plus the optional `<details>` in finding 1.
- **Overview**: same outline. The glance rows show the bar (finding 4).
- **Hub**: not reviewed this round. Nothing in this commit changed it.

## What worked
- Req 9 is the pattern done right. There's one stem block, and its expectation carries only "**9b** the steps in between, not just a start and end date", 9d and 9e (`req9/index.md:13-15`, `req9-desktop-01.png`). The eye goes straight to the three things a counselor actually checks.
- "Requirement 5 of 10" under the title (`req5-desktop-01.png`) answers "you are here" for a counselor who arrives from search, without doubling the rail's numbers.
- The req6 glossary as a `<dl>` (`req6-desktop-02.png`) now looks different from the rulings next to it, which was the whole point.

## Blind spot, set aside
- On req5 and req6, the item names appear twice: once in the stem's children ("5a. Common stocks") and again as the row labels under "What to listen for". This was my own round-3 suggestion. — It doesn't stand. The stem has to quote the requirement whole, and the row labels are the keys a counselor scans by. That's short repetition, and it does a job.

## Still unanswered
- When a requirement gets one stem block and when it gets pairs is now a rule in a shortcode comment (`expect.html:1-5`), not in the authoring docs. Where will the next guide's author learn it?
- Does the "What to listen for" heading become a standard slot for named lists in every guide, and should it then look different from Situations, given that both use the same `qa` rows back to back (`req5-desktop-02.png`)?
