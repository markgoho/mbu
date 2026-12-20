# Theo (information-designer) on personal-management

- Model: Claude Opus 5.5 (claude-opus-5-5), Harness: claude
- Commit: 3aea1eda

## Verdict
The bones are right: one overview that plans the badge, and one page per requirement with a steady order (official text, then "Met when", then openers, then situations). A counselor who lands mid-guide from a search will know where they are. I'd hand it on after one pass on consistency. The row component does five different jobs, the "Met when" numbers fight the requirement numbers, and the page order changes on three pages. None of that is a redesign.

## Findings

### 1. "Met when" lists are numbered 1–n, not by sub-requirement · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:16` "3. charge, debit and credit cards, their costs and pitfalls, and why minimum payments are unwise" (rendered in `req7-desktop-01.png`)
- Theo: On a page where "3" already means requirement 3, and the footer says "Page 8 of 11", item 3 here is really 7c, and the eye has to work that out. On req9 the numbering also mixes two kinds of thing. Items 1–5 are parts of the plan, but item 6 is "and the Scout has discussed it with you" (`req9/index.md:19`).
- Change: Where items map one-to-one to sub-requirements, use an unordered list led by the sub-requirement: "**7a** a loan, interest, and how APR shows the true cost" … "**7c** charge, debit and credit cards…". On req9, move the discussion out of the list: "Met when the written plan has… (9a–9e)", then one sentence below: "Then the Scout discusses it with you." On req3, the card holds a single item (`req3/index.md:14`), so drop the number.

### 2. One row component, five jobs; conversation openers in two formats · major
- Where: `req3/index.md:21-22` "3a. Receiving money | "How did you feel…"" versus `req5/index.md:18-20` "## Questions that get the conversation going" followed by bullets. The same `mbc/qa` rows are also the guide's table of contents (`_index.md:51`), its sample answers (`req4/index.md:25`) and its glossary (`req6/index.md:27`).
- Theo: A bold term on the left with text on the right means "situation → ruling" on most pages. Here it also means "topic → question", "concept → sample answer" and "term → definition", and the scan path can't tell them apart. Openers are bullets on six pages, qa rows on req3, and a bare paragraph label on req2 and req8 (`req2/index.md:80` "Questions that get the conversation going:").
- Change: Keep `qa` rows for **Situations** only. Make openers bullets under an H2 on every page. On req2 and req8, put them under "### Questions that get the conversation going" inside 2d and 8d. On req3, use bullets led by the sub-requirement: "- **3a** "How did you feel the last time…"". Sample answers and the glossary can stay as rows, because they are term pairs. But the overview's table of contents should become the rail's own row style (see proposal below).

### 3. "Page 3 of 11" sits on requirement 2 · minor
- Where: `req2-desktop-04.png`, which shows "Page 3 of 11" beside Previous "A major family purchase"
- Theo: The overview counts as page 1, so every page number is one off from the requirement number on the same screen. That breaks the "you are here" signal right where the eye checks it.
- Change: Replace it with "Requirement 2 of 10", and show nothing on the overview. Or drop the count, since the rail already shows position.

### 4. Two "Overview"s, and "Counselor guide" four times in one view · minor
- Where: `overview-desktop-01.png`. The tab row has "Overview", the rail has "Introduction & Overview", and the title, flag, rail header and current tab are "Counselor guide", "For counselors", "Counselor guide / For merit badge counselors" and "Counselor guide".
- Theo: The "Overview" tab is the badge's overview, while the "Introduction & Overview" rail item is the guide's own front page. Two labels say the same word about different pages. The counselor identity is stated four times above the fold, so the same thing is said four times.
- Change: Rename the rail item to "Planning the badge", which says what's behind it. Drop the "For counselors" flag on the overview only, because its title already says "Counselor guide". Keep the flag on requirement pages, where the title doesn't say it.

### 5. Page order changes on req1, req2 and req8 · minor
- Where: `req2/index.md:11-29` (photo, then the Required/Not required split, then `## 2a` and the official box), `req1/index.md:11-27` and `req8/index.md:11-25`. Other pages open with the official box (`req3/index.md:11`).
- Theo: On seven pages the official text is the first box. On three pages it comes after two summary cards, and on req2 also after a photo. On a phone, the first counselor-specific content on req2 starts at the bottom of the first screen (`req2-phone-01.png`).
- Change: Use one order on every requirement page: lede, official box (or sub-requirement sections), then "Met when". Move the photo on req2 after the 2d section or cut it. It doesn't help a counselor decide anything.

### 6. The Required / Not required split is two lists, and its icons carry no meaning · minor
- Where: `req2/index.md:14` `title="Required" icon="list-checks"`, `:19` `title="Not required" icon="scroll"`, `:31` `title="Met when the budget…" icon="list-checks"`
- Theo: Side by side, the two cards invite a row-by-row comparison, but "A budget for 13 consecutive weeks" has nothing to do with "Receipts or bank statements". The same list-checks glyph marks both "Required" and every "Met when", and the scroll means nothing. On a phone the split becomes two boxes stacked before the official text (`req1-phone-01.png`, `req1-phone-02.png`).
- Change: Keep "Not required" because it's useful. Make it one plain section under the official box: "**You can't ask for:** receipts or bank statements, a particular form or app, a minimum income, a budget that came out right." Delete the "Required" card: the "Met when" cards already say it, so it's the same thing said twice. Drop icons from in-article cards, or keep one icon used only for "Met when".

### 7. On a phone, the current tab is the one that's cut off · minor
- Where: `overview-phone-01.png`, where the tab row reads "Overview  Requirements  Guide  Cou"
- Theo: The underlined tab that says "you are here" is clipped at the screen edge on every counselor page at 390px.
- Change: Scroll the current tab into view on load, which is what the tab partial in uni-theme should do. Or shorten the tab label to "Counselors" so all four fit.

### 8. The hub won't hold 17 guides, let alone 140 · minor
- Where: `counselors-desktop-01.png`. "Badge guides: Eagle-required" shows "1 of 17 ready". The "Evaluating Requirements" tile has no icon and no muted line, and the only explanation of what a badge guide is sits in a separate tile below the links.
- Theo: The explanation of what's behind the links comes after them, and the two tiles don't match each other or the link-tile spec in DESIGN.md ("one muted line"). A grid of 17, and later 140, tiles with no search will need a different way in.
- Change: Give every tile its muted line, for example "Personal Management: 10 requirements · 13-week budget". Move the paragraph "A badge guide goes requirement by requirement…" into the page head's lede. **Proposal:** once there are more than about 20 guides, add the index-page search field from DESIGN.md ("Index pages: … a search field") filtered to badges that have a counselor guide.

### 9. Text runs straight into the bottom edge of the card above it · polish
- Where: `req7-desktop-01.png` "7c is easy to under-answer" touching the "Met when" card; the same on `req6-desktop-01.png` ("For 6d…"), `req3-desktop-01.png` ("Two of the topics…") and `req2-desktop-04.png` ("Questions that get the conversation going:")
- Theo: The card and the next paragraph read as one unit, so the note looks like part of the checklist.
- Change: In `hugo/layouts/partials/mbc/style.html:13`, add `margin-block:1.5rem` to `.mbc-block` (the same as `.mbc-split`).

### 10. No "way on" at the end; Previous/Next boxes are cramped · polish
- Where: `req2-desktop-04.png` (Previous "A major / family / purchase" wraps to three lines in a ~160px box) and `req10-desktop-02.png` ("Page 11 of 11" with only Previous)
- Theo: DESIGN.md asks for "a hairline, a sentence, one primary link, then Previous and Next". The last page just stops. Narrow boxes wrap a three-word title into a column.
- Change: Let the Previous and Next boxes share the row equally (`1fr 1fr`). On the last page add: "That's every requirement. Back to [Planning the badge](../) for the session plan and judgment calls."

### 11. The counselor layout drops the wide-screen requirement panel without a recorded rule · polish
- Where: `hugo/layouts/partials/mbc/style.html:48` `.req-page--counselor .req-body-grid{grid-template-columns:minmax(0,1fr)}`; DESIGN.md says "**Do** keep the sticky current-requirement panel on the guide at wide widths."
- Theo: Dropping it is the right call, because the official box is already inline on every counselor page. But the design system doesn't say so, so the next person will "fix" it.
- Change: Add one line under Guide article tile in DESIGN.md: "A guide written for adults quotes each requirement inline and has no sticky panel."

### 12. Situation labels wrap early on a phone · polish
- Where: `req1-phone-05.png`, which shows "Both prices come from one / store" and "Quality comes from online / reviews"
- Theo: When the row stacks, the label keeps its 16rem flex-basis, so short labels break with half the line empty.
- Change: In `style.html:35`, change it to `.mbc-row dt{flex:1 0 16rem}`. Once the row stacks, the label then fills the line.

## Proposed structure
- **Hub (/counselors/).** Its job is to get a counselor to the basics or to one badge's guide.
  1. Page head with a lede that says what a badge guide is.
  2. "Counseling basics" link tiles.
  3. "Badge guides" link tiles, each with a muted line.
  4. **Proposal:** a search field once there are more than about 20 guides.
  5. The Guide to Advancement note as a closing line, not a tile.
- **Overview ("Planning the badge").** Its job is to plan the sessions and settle the calls that cut across requirements.
  1. Lede: what's conversation and what runs on a clock.
  2. The two clocks (a true comparison; keep the split).
  3. Session plan (timeline).
  4. Judgment calls (qa rows).
  5. Different Scouts.
  6. Watch-outs.
  7. A way on to requirement 1.
  - The "Requirements at a glance" summaries move into the rail, as a muted second line under each item. **Proposal:** a rail-row variant with a description line. On a phone, the "Counselor guide pages" control then carries them.
- **Requirement page.** Its job is to decide met or not met for one requirement.
  1. Lede (one sentence).
  2. Official box.
  3. "You can't ask for" (plain list, when there is one).
  4. Per sub-requirement where needed: an H2, then "Met when" (bullets led by the sub-requirement letter), then situations for that part.
  5. "Questions that get the conversation going" (bullets, always an H2).
  6. "What understanding sounds like" (rows, when present).
  7. Situations (rows).
  8. The way on.

## What worked
- "The two clocks" (`_index.md:28-37`). It's the one split that is really a comparison: 13 weeks against 7 days, the same shape on both sides. It earns its place.
- The gold-tint page list with groups ("Money", "Investing, insurance and credit", "Time and projects"; `overview-desktop-01.png`). It tells an adult page apart from the Scout guide without a second accent, and the groups break ten items into scannable chunks.
- Situation rows ("The budget was written after the tracking | Not met…", `req2/index.md:38`). The label is the counselor's own problem, phrased the way they'd describe it, and the answer leads with the ruling. That's the best scan path in the guide.

## Blind spot, set aside
- The numbered H2 repeats the number in the official box ("2a. The budget" over "2a. Prepare a budget…", `req2/index.md:27-29`). The H2 is the anchor and the label for someone landing from a search, and the box is official text. Different jobs, so it stays.
- "Met when…" heads every section on req2. The same heading every time is what lets a counselor find the bar on any page without reading, so the repetition helps.
- I'd like to fold the overview's sections into tabs or accordions. That would be a new component, and the long page prints and searches better as it is.

## Still unanswered
- Will the guide be printed? Print was "checked on screen only" (DESIGN.md Open Items), and a counselor may well want req2's "Met when" cards on paper at a session.
- Should a requirement page link to the same requirement on the Requirements tab, or is the inline official box enough to keep a counselor on one page?
- At 140 badges, does the hub group guides by Eagle-required versus the rest, or by category like the badge index?
