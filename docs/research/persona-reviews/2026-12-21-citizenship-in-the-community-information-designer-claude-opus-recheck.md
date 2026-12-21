# Theo (information-designer) on citizenship-in-the-community

- Model: claude-opus-5-6, Harness: claude
- Commit: 57fb183c

## Verdict
Yes, I'd use this, and I'd hand it on now: the safety instruction is where my eye goes, and nothing left would stop a counselor doing the job. The new sub-headings are the right idea, but they're drawn the same size as the heading above them, so they don't yet read as groups. The rest is small.

## Findings re-checked
- **T1**: resolved. "If a Scout may not be safe." is the third Watch-out, with a label I'd stop on (`overview-phone-02.png`).
- **T2**: not resolved, in part. The split is there, but the sub-headings look like main headings, every row keeps its prefix, and 7c is still a run of 12. See findings 1 and 2.
- **T3**: resolved. I accept the owner's order, and "every place the requirement lists" no longer points at something I haven't read.
- **T4**: resolved. The reference lists on 2 and 6 no longer look like rulings (`req2-desktop-02.png`, `req6-desktop-01.png`).
- **T5**: resolved. The approvals list stays in two columns at 390px (`overview-phone-03.png`), and the 3a row explains itself. The same undefined "list" survives in another row: finding 4.
- **T6**: resolved as declined. The owner chose this label, and one label across all the guides matters more than my preference.
- **T7**: resolved as declined. The wording is the same in every guide, so a counselor learns it once.
- **T8**: resolved. It's the first Situations row, with a label that names the moment (`req5-desktop-01.png`).
- **T9**: not resolved, in part. The renamed groups are fine and I accept keeping them, but "Getting Started" is still in title case. See finding 6.
- **T10**: not resolved, in part. The plan boxes and gray boxes now end evenly. The "Requirements at a glance" rows still don't: finding 5.

## Findings
### 1. The new sub-headings are the same size as "Situations" · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req7/index.md:32` "### 7a and 7b: The organization"; also `req3/index.md:31`
- Theo: "Situations" and "7a and 7b: The organization" are the same size and weight, one right under the other (`req7-desktop-02.png`, `req3-phone-03.png`). It reads as an empty section followed by a new one, not a group inside Situations.
- Change: Use the design system's Subtitle size, which it assigns to sub-headings in an article. In `mbc/style.html`: `.theme-v2 .req-page--counselor .req-content>h3{font-size:1.25rem;line-height:1.625rem}`. Check it on a rendered page, because the theme's own heading rule may be more specific.

### 2. The headings carry the number, and so does every row · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req7/index.md:46` "7c: Eight hours in total, over several days"
- Theo: Under a heading that says 7c, twelve labels in a row start with "7c:", so the first thing I scan on each line tells me nothing. Twelve is also still a long run on a phone (`req7-phone-05.png` to `req7-phone-07.png`).
- Change: Drop the prefix under "3a: The meeting", "3b: The disagreement" and the 7c headings. Keep it under "7a and 7b", where it does sort the rows. Split 7c in two:
  - "7c: Finding a place": the organization can't take the Scout, contacted before approval, no charity takes 11-year-olds
  - "7c: Which hours count": the other nine rows

### 3. The merit badge university row buries its answer · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:65` "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Theo: This is the first and longest judgment call, six lines on desktop and split across two phone tiles, and the outcome comes last. Most other rows give me the verdict first.
- Change: Same rulings, new order: "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3): the meeting (3a), the interview (4b) and the eight hours (7c) happen outside a classroom. 4b, 5 and 7c need your approval, so send families your answers before the event if you can. Still hold 3b, 4c and 7c's discussion with each Scout." Then move the evidence sentences to their own row: "The event lists prerequisites | Don't assume they were done without some evidence (7.0.3.2). A photo, a note from a leader or a signed partial works, but don't insist on any one kind."

### 4. "The list" is still undefined in one row · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:67` "a 3a meeting that isn't on the list needed your approval in advance"
- Theo: The approvals row was fixed, but this one still sends me looking for a list this page never names as one.
- Change: "a 3a meeting other than a council, a school board or a local court session needed your approval in advance".

### 5. "At a glance" rows still sit unevenly · polish
- Where: `overview-desktop-03.png`, rows 2 to 7 of "Requirements at a glance"
- Theo: There's slightly more space under each description than above each title, except in the last row, which is even. It's small, but it repeats seven times.
- Change: The likely cause is a theme margin between list items, which the timeline already cancels with its own `li+li` rule. Add the same for this list: `.theme-v2 .req-page--guide .req-content .mbc-glance>li+li{margin:0}`.

### 6. One group title is still in title case · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:6` "group_title: "Getting Started""
- Theo: It sits directly above "Your community" and "Local government" in the same list (`overview-desktop-01.png`). The design rules name rail group titles as sentence case.
- Change: `group_title: "Getting started"`, and the same in any other counselor guide that uses it.

## Proposed structure
- **Hub** (`/counselors/`): gets a counselor to the basics or to their badge. No change from my first review.
  - Title and lede
  - Counseling basics
  - Eagle-required guides, with the count
  - Other badge guides
  - The policy-source note
  - **Proposal**: a search or filter field once the list outgrows a screen
- **Overview**: helps a counselor plan the badge, and holds what applies to more than one requirement. The current order is right.
  - What makes this badge hard to schedule
  - Watch-outs
  - What needs your approval
  - A plan that works
  - Requirements at a glance
  - Judgment calls, each leading with its answer
  - Different Scouts
- **Requirement page**: answers "is this met?" for one requirement.
  - An opening line on planning, only where it's needed
  - You can't ask for
  - Official text beside what's reasonable to expect
  - Reference content, in `terms`
  - Situations, with smaller sub-headings once there are more than about ten rows
  - Previous and Next

## What worked
- The safety instruction now has a label that says what it's for: "**If a Scout may not be safe.** Don't probe, and don't promise to keep it secret." (`_index.md:34`).
- The approvals list can be read on its own, and its one bold word is the one that matters: "Approve it **before** the Scout goes." (`_index.md:41`).
- Three late-approval rows open with the same two words, "Your call." (`req4/index.md:43`, `req5/index.md:23`, `req7/index.md:51`), so the same kind of answer looks the same on each page.

## Blind spot, set aside
- I'd still move "You can't ask for" below the official text. The owner approved the order, and the lines now make sense where they are.
- "Your call" is explained almost word for word on both 4 and 7. A counselor who lands on one page from a search needs the reason there.
- I'd like the safety Watch-out in the red safety callout. It would change how Watch-outs look in every guide, so it's a **proposal**, and the bold label already does the job.

## Still unanswered
- Where does a counselor see everything a Scout should bring to the next session, without opening several pages?
- Is there a set row count at which Situations gets sub-headings? Requirement 4 has ten rows and none, and the next guide's author will need to know.

