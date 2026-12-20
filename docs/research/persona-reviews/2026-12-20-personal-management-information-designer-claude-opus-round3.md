# Theo (information-designer) on personal-management

- Model: Claude Opus 5.5 (claude-opus-5-5), Harness: claude
- Commit: 836529d2

## Verdict
The overview does its job well. The new requirement-beside-expectation block is the right idea, but it is used on every sub-requirement, and on pages 3–9 it turns into a stack of 6–9 boxes that look the same. I'd hand this guide on, and before it's copied to 16 more badges I'd hand over the five changes at the top of this list.

## Findings
### 1. The pair box repeats the one recorded nested-box exception 5–9 times a page · major
- Where: `hugo/layouts/partials/mbc/style.html:47-48` ".mbc-pair{…border:1px solid var(--outline-variant)…}" ".mbc-pair__req{…background:var(--surface)}"; tiles `req3-desktop-01.png` and `req3-desktop-02.png` show nine bordered boxes with gray halves inside the white article tile.
- Theo: DESIGN.md allows one gray official box inside the article tile, as "the recorded exception to the ban on nested cards". This page type now holds nine of them, so the boxes stop marking anything as different and become the page.
- Change: **proposal**. Either record the pair in DESIGN.md as a second approved exception, or drop the outer border and separate pairs with a hairline (`border-block-start`), as the `qa` rows do. That keeps the gray official half as the only tint.

### 2. The expectation half says the same thing as the official half · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req9/index.md:24-26` "A description of the project." beside "Describe your project."; `req9/index.md:32-34` "A budget." beside "Develop a budget for your project."; `req1/index.md:19-21` "**1b1** discussed with you / **1b2** discussed with the family".
- Theo: Each row gives the eye two columns to compare, and the comparison shows nothing new. The rows that add something (9b "not just a start and end date", 9d "how each one helps") are lost among them.
- Change: In req9, use one stem pair with children shown (drop `children="false"`). Put the expectation in it: "A written plan with all five parts, then a conversation with you. 9b needs the steps, not just a start and end date. 9d says how each resource helps." Delete the 9a–9e blocks. Apply the same rule to every guide: give a sub-requirement its own block only when its expectation adds something.

### 3. Lists of named items get a full split box each · minor
- Where: `req5/index.md:16-38` and `req6/index.md:16-30`; tiles `req5-desktop-01.png` and `req6-desktop-01.png` show "5a. Common stocks" and "6b. Health" each filling a gray half of about 100px with one line of text.
- Theo: When the official text is one to three words, the split is mostly empty gray. The definitions are what the counselor checks, and they read better as a list.
- Change: Show the stem pair with its children. Then add one `mbc/qa` block under a heading such as "What each one is", with rows like "5a. Common stocks | A small share of ownership…". It is an existing component, so this is a fix and not a proposal.

### 4. The lede sentence and the stem's expectation say the same thing · minor
- Where: `req5/index.md:8` "the Scout says **what it is** and **how it works**" and `:11` "what it is and how it makes or keeps money"; `req6/index.md:8` and `:11`; `req4/index.md:8` and `:11`; `req8/index.md:8` and `:13`.
- Theo: The same sentence appears twice, 40px apart, at the top of the page.
- Change: Keep the lede only when it says something the block doesn't. In req5, cut line 8, or change it to "Both halves matter: a name with no 'how it works' isn't met."

### 5. The stem's rule looks the same as each item · minor
- Where: `req4/index.md:10-12` "Each of the five in the Scout's own words…" renders in the same block as `req4/index.md:32-34` 4e; tile `req4-desktop-01.png`.
- Theo: The stem's expectation is the rule for the whole requirement. It gets the same box, size and weight as a single sub-item, so the scan path doesn't tell it apart.
- Change: Render the stem with `mbc/req` and put its expectation in a tip callout or a bold-lead paragraph above the sub-items ("**Met when:** each of the five in the Scout's own words…"). The pairs then hold only the sub-items.

### 6. On a phone, only the first block says which half is which · minor
- Where: `style.html:56` ".mbc-pair+.mbc-pair .mbc-pair__label{display:none}"; tile `req1-phone-02.png`, where the 1b expectation list follows the official text with no label.
- Theo: On a desktop the column carries the label down the page. Stacked at 390px there's no column, and the change from gray to white is the only cue, five screens below the one label.
- Change: Hide the repeated label only when the pair is side by side, for example inside `@container (inline-size >= 40rem)`. Or keep it on every block: it's one 0.875rem line.

### 7. On a phone, the official text keeps its hanging indent · minor
- Where: `style.html:48` ".mbc-pair__req{display:grid;grid-template-columns:auto minmax(0,1fr)…}"; tile `req8-phone-02.png`, where 8b runs 11 lines in a column about 230px wide.
- Theo: DESIGN.md says that on a phone "the number sits beside the heading and the text runs the full tile width". The pair bends that rule, and the official text takes up most of each phone screen.
- Change: Below a container width of about 30rem, put the number inline (`display:block` on `.mbc-pair__req`, with the number as an inline run-in) so the text uses the full width.

### 8. A requirement page doesn't say which requirement it is · minor
- Where: `req1/index.md:2` title "A major family purchase"; tile `req1-phone-01.png` shows the title, then the collapsed "Counselor guide pages". "Requirement 1 of 10" appears only at the foot (`req1-phone-04.png`).
- Theo: A counselor who arrives from search sees no requirement number until the first block. On req1, req2 and req10 that block is a sub-item ("1a."), so the page never says "Requirement 1".
- Change: Put the number in the page title ("1. A major family purchase"), as the rail and the overview list already do. Or move "Requirement 1 of 10" up to sit under the title.

### 9. Four kinds of content share one row style · minor
- Where: `_index.md:53` (links to pages), `_index.md:68` (judgment calls), `req6/index.md:36` (a glossary) and every "Situations" block all use `mbc/qa`; tiles `overview-desktop-02.png` and `req6-desktop-02.png`.
- Theo: In req6, "Premium | What you pay…" looks exactly like a ruling. "Requirements at a glance" is navigation dressed as Q&A: the 16rem label column suits a situation, not a link.
- Change: Render the at-a-glance list with the existing `req-preview-list` rows used on the badge overview. Render the glossary as a plain `<dl>` (no `mbc-rows` class) so it reads as a reference and not as a set of rulings.

### 10. The overview has three names · minor
- Where: `counselor/_index.md:2` "Personal Management counselor guide", `:8` "Counselor guide" (crumb), `:9` "Planning the badge" (rail and Previous/Next).
- Theo: The breadcrumb, rail and Previous button each name the same page differently. "Back to the start: Planning the badge" (`req10-desktop-02.png`) doesn't tell you it's the overview.
- Change: Use one label in the rail and Previous/Next: "Overview: planning the badge". Keep the crumb as is.

### 11. The req2 photo costs a screen and does nothing for the counselor · polish
- Where: `req2/index.md:33` `{{< mbc/image src="budget-tracking" … >}}`; tile `req2-desktop-02.png`, where the photo is about 560px tall between 2d and "Situations".
- Theo: It's the only image in the counselor guide, and it pushes the "Situations" rows off the first two screens of the page that is "most often signed off too early".
- Change: Cut it, or move it below Situations at half width.

### 12. "Ask:" prompts appear in two forms · polish
- Where: `req1/index.md:14` "…all work. Ask "Would your family call this a big expense?"" and `req9/index.md:29` "…reach the goal. Ask "What does this one do for you?"", while `req3/index.md:18` and the other pages give the prompt its own paragraph starting "Ask:".
- Theo: The prompt is the most usable line in each block. It's easy to scan for when it always starts its own line, and easy to miss when it sits at the end of a sentence.
- Change: Give every prompt its own paragraph: `Ask: "Would your family call this a big expense?"`.

## Proposed structure
- **Hub** (`/counselors/`): the job is to find the basics or one badge's guide fast.
  - Title, lede, and a search field (DESIGN's index-page pattern, so not a proposal)
  - "Counseling basics" link tiles
  - "Badge guides" link tiles, with the ready count next to the heading rather than at the far right (`counselors-desktop-01.png`)
  - Policy note as plain muted text under the lists, not in a full-width tile
- **Badge overview**: the job is to plan the sessions and see every requirement's bar on one screen.
  - One-paragraph lede
  - The two clocks (the split earns its place)
  - Session timeline
  - Requirements at a glance as preview rows (finding 9)
  - Judgment calls (qa)
  - Different Scouts
  - Watch-outs
  - Way on
- **Requirement page**: the job is to decide "met or not yet" for one requirement.
  - Numbered title (finding 8)
  - One-line lede, only if it adds something (finding 4)
  - "You can't ask for:"
  - Stem: official text with its children, plus the stem's rule (findings 2 and 5)
  - Pairs only for sub-items whose expectation adds something; named-item lists as qa rows (finding 3)
  - Situations
  - Position and way on
  - **Proposal**: the pair without an outer border (finding 1), recorded in DESIGN.md either way

## What worked
- The two-clocks split is a real comparison of two durations, and it's the first thing the eye hits: "13 weeks: requirement 2" / "7 days: requirement 8" (`_index.md:33-37`).
- Where both halves have substance, the pair does what it promises. The 7c block, with its three bold leads "Differences:", "Costs and pitfalls:" and "Minimum payment:" (`req7/index.md:25-29`, `req7-desktop-01.png`), is the best block in the guide.
- Wayfinding at the end works: "Requirement 10 of 10", then "Back to the start" (`req10-desktop-02.png`), and the gold rail tells an adult page from the Scout's guide without a second accent.

## Blind spot, set aside
- Cut the official half and link to the Requirements tab instead: it's the same text twice. — It doesn't stand: a counselor who lands mid-guide from search needs the wording on the page, and DESIGN.md says an audience guide "quotes each requirement inline instead".
- Build a new "definition list pair" component for req5/6. — That's a redesign; the existing `qa` rows do the job (finding 3).

## Still unanswered
- With 140 badges, does the hub group guides only by Eagle-required, or does it need search or A–Z once non-Eagle guides arrive?
- Should "You can't ask for:" (req1, req2, req8 only) be a standard slot on every requirement page, and get more weight than a bold-lead paragraph?
