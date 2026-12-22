# Theo (information-designer) on camping

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: dc807c77

## Verdict
I'd use this guide and hand it on: the requirement pages do one job, and the official text beside what's reasonable to expect is the right component for it. The trouble is at the two ends. The overview sorts the badge by codes I'd have to decode, and requirement 9, the page people will open most, hides its best answers in a long stack.

## Findings

### 1. The evidence table is a string of codes, and two entries don't match the pages · major
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:68` "1a, 1b, 2, 5b to 5d, 6c, 6d, 8a, 8b, 10, and the *discuss*, *describe* and *explain* parts of 1c, 5a, 6 and 8c."
- Theo: I can't scan this unless I already know the badge by number. 1c has no "discuss", "describe" or "explain" in it, only "Show", and line 67 lists 7b as "You see it" while `req7/index.md:38` takes the Scoutmaster's word or a photo once the campout is over.
- Change: Name things, as the other rows do: "Hazards and weather (1a, 1b), the first aid in 1c that's mostly rest or getting help, Leave No Trace (2), clothing and gear (5a to 5d), tents, sanitation, campsites, packs and bags (6), stoves (8a, 8b), the menu (8c), looking back (10)." In the evidence row, add "and the pack in 7b if the campout is already over".

### 2. The nights count is laid out as a glossary · major
- Where: `hugo/content/merit-badges/camping/counselor/req9/index.md:34` "{{< mbc/terms >}}" and `req9-desktop-02.png`, where "Second summer camp, six nights" is bold and "2 nights" sits under it in plain text
- Theo: This is a lookup table, and the number is what I came for, but the number has the least weight. It also mixes what one trip is worth with whole routes to 20, in one undivided list of seven.
- Change: Use `mbc/qa` so the numbers line up in their own column on desktop, and bold them. Split it under two h3s: "What one trip gives" (the first five rows) and "Two ways to reach 20" (the last two).

### 3. No way to jump to the right situation on requirement 9 · major
- Where: `req9-phone-05.png` (Situations starts at the bottom), `req9-phone-08.png` (9b starts), `req9-phone-10.png` (9c starts), out of 12 tiles
- Theo: The page says "most of the hard questions about this badge are here", then makes me thumb past all of them to reach a conservation question. The h3 groups are good signposts, but nothing at the top points to them.
- Change: Add one plain line of links after "You can't ask for": "**Situations:** [which nights count](#9a-which-nights-count) · [long-term camps](#9a-long-term-camps) · [the two adventures](#9b-the-two-adventures) · [the project](#9c-the-conservation-project)". Check the generated heading ids. Do the same on requirement 8.

### 4. "Long-term" is used in the count and defined much later · minor
- Where: `hugo/content/merit-badges/camping/counselor/req9/index.md:65` "What "long-term" means | The requirement doesn't say. A weekend, even a three-night one, isn't long-term. Five nights or more is."
- Theo: The cap at line 19 and the whole count depend on this word. The meaning turns up only after nine other situations.
- Change: Move the definition to a sentence under "How the nights add up": "The requirement doesn't define long-term. A weekend isn't, and five nights or more is. Four nights is your call: see Long-term camps below." Then delete the row at line 65.

### 5. The session plan drops three requirements · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:54` "The Leave No Trace plans (2), the trek plan and map (3), the menu, recipes and food list (8c), stove safety (8a), and a look at the packed pack (7b)."
- Theo: A plan gets used as a checklist. 4a, 4b and 7a come up in the first session as things to choose, and no later stage says when they get done.
- Change: In "Before the campout", add "the duty roster (4a)" and "the gear checklist (7a)". In "Between campouts", add "The Scout helps the other group get ready (4b)."

### 6. Two sections do the scheduling job, and the split isn't a comparison · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:43` "so add them up at the first session" and `:53` "Add up the nights so far (9a)."; also `overview-desktop-02.png`, seven boxes in a row of two, a row of four and one left over
- Theo: Side-by-side cards tell me to compare, but these are two separate planning notes. The timeline right below says much of it again, and its fifth card wraps onto a line alone, so the sequence breaks.
- Change: Cut the split and the heading "What sets the schedule". Open "A plan that works" with: "Two things set the pace: the 20 nights (9), and one patrol campout that can serve 2, 4a, 7 and 8d." **Proposal:** make the timeline a single column of rows at every width, so five stages still read as a sequence.

### 7. Reference and rulings swap costumes · minor
- Where: `hugo/content/merit-badges/camping/counselor/req1/index.md:57` "Accept either." followed by `mbc/terms`, and `req10/index.md:25`, where "Where the five subjects come from" uses `mbc/qa`
- Theo: The stylesheet calls the terms list "reference, not rulings". Here a ruling wears the reference look, and on requirement 10 a reference list looks exactly like the Situations rows below it.
- Change: Move the lightning and stinger rows into Situations as "1b: Spreading out in lightning" and "1c: Scraping or plucking a stinger", each starting "Accept either." Put requirement 10's five subjects in `mbc/terms`. Leave the 1c first aid list as rows, because it's long and gets scanned by name.

### 8. Situations are labeled three different ways · minor
- Where: `hugo/content/merit-badges/camping/counselor/req6/index.md:85` "### 6c to 6e: Sites, packs and bags" with `:88` "6d: Nobody has an external-frame pack"; `req5/index.md:62` "5a: One list for both seasons" with no groups; `req8/index.md:52` "### 8a and 8b: Stoves" with no row prefixes
- Theo: I learn one pattern on requirement 5, another on 8, and get both on 6. The code in front of the row is what my eye looks for, so it should follow one rule.
- Change: One rule for every page: up to about ten rows, prefix each row and use no groups. Over that, group by h3, and prefix a row only when its group covers more than one requirement. Requirement 8's stove rows then need "8a:" or "8b:".

### 9. "You can't ask for" and "Ask" pull against each other · minor
- Where: `hugo/content/merit-badges/camping/counselor/req5/index.md:9` "**You can't ask for:**" and `:15` "**Ask:**"; the key is at `_index.md:86` "an **Ask** line gives you a question to open a conversation"
- Theo: One verb means "demand" at the top of the page and "say this" further down. The key that explains it sits on another page, under a heading about something else.
- Change: Rename the first label "**You can't require:**" on all ten pages. Delete the sentence at `_index.md:86`, because a quoted question after "Ask:" explains itself.

### 10. The most serious watch-out comes last · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:37` "**If a Scout may not be safe.**", sixth of six; `:35` "The trip leaders follow them, not you."
- Theo: People read the first two bullets of a list like this. The reporting duty is at the bottom, below a watch-out that tells me there's nothing for me to watch.
- Change: Order them: never one-on-one, if a Scout may not be safe, health is private, you don't go along, stoves and fuel. Cut the 9b bullet, since `req9/index.md:99` already says it where it's needed.

### 11. Two "Overview" links on one screen, and groups of one · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:8` "nav_title: "Overview"" and `:6` "group_title: "Getting Started""; `overview-desktop-01.png` shows an Overview tab and an Overview page in the rail
- Theo: The tab goes to the badge and the rail item goes to this guide, under the same label. Four of the rail's six groups hold a single page, "Looking back" is both a group and its only page, and the extra headings help push requirement 10 below the first screen.
- Change: Set `nav_title: "Start here"` and `group_title: "Getting started"` (DESIGN.md asks for sentence case in rail groups). Put requirement 8 in "Gear and food" with 5 to 7, and 9 and 10 in "Camping and looking back". If the first two labels are shared by every guide, change them everywhere.

### 12. The hub has no search field, and its intro sits on the line · polish
- Where: `counselors-desktop-01.png` and `counselors-phone-01.png`: "the Counselor guide tab." nearly touches the hairline under the page head, and there is no search field
- Theo: Eight guides scan fine as tiles. DESIGN.md gives index pages a one-sentence lede and a search field, and at 140 badges this page will need both.
- Change: Trim the lede to "Start with the basics, which apply to any badge, then open the guide for yours." **Proposal:** add bottom padding to a page head that has no tabs, and add the search field before the list gets much longer.

## Proposed structure

**Hub (`/counselors/`)**: gets a counselor to the basics or to their badge.
- Title and a one-sentence lede
- Search field (**proposal**)
- Counseling basics
- Badge guides: Eagle-required, then other badges
- The note on sources

**Badge overview**: tells a counselor how this badge runs and what crosses requirements.
- What makes this badge different, and where the general rules are
- Watch-outs, most serious first
- A plan that works, with the two pacing facts as its opening (single-column timeline is a **proposal**)
- See it, or take it on evidence, in names with codes
- What the Scout chooses
- Requirements at a glance
- Judgment calls
- Different Scouts

**Requirement page**: settles whether this requirement is met.
- One line on how to approach it, when there's something to say
- You can't require
- Links to the situation groups, on long pages only
- Official text beside what's reasonable to expect
- Reference the counselor needs, in the terms style, or as rows when it's a lookup
- Situations, labeled by one rule
- Previous and Next

## What worked
- The pair earns its place. In `req7-desktop-01.png` the official text for 7b sits in the gray box and "Quick to reach", "Comfort" and "Weight and balance" answer it alongside. It's a real comparison, and it stacks cleanly in `req7-phone-02.png`.
- Situation labels are written as what the counselor sees: "7b: Everything's in there, but the rain gear is at the bottom" (`req7/index.md:35`). I can find my problem without reading an answer.
- Many answers lead with the ruling: "Not met. It says **actual**." (`req4/index.md:33`). The first words settle it, and the reason follows.

## Blind spot, set aside
- The official text is repeated in full on every page, even the long 9a — a counselor who lands from a search needs it there, and it's the one gray box the design system allows.
- "Never one-on-one" and the worksheet and partial rules also appear in the general material or other guides — a counselor may read only this guide.
- The Cooking meals rule is on both the overview and requirement 8 — people will meet it from either direction.
- I'd like a night calculator on requirement 9 — that's a new component, and a well-set table does the job.

## Still unanswered
- Do counselor pages come up in the site search, and are they marked "For counselors" there?
- On a phone, does the "Counselor guide pages" control show which page you're on once it's open? The tiles show it only closed.
- Do the gold rail and the gray official box still read as different things in the dark theme? The tiles are light only.
