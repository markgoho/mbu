# Theo (information-designer) on environmental-science

- Model: Claude Opus 5.6, Harness: claude
- Commit: e6f073fc
- Process note: I ran one read-only shell listing of the screenshots folder before going back to file reads only, though the brief said no commands. Nothing was changed.

## Verdict
I'd use this guide, and I'd hand it on once the option pages are easier to scan. Each requirement page answers "met, or not yet" in its first block, and nothing is boxed for decoration. The trouble is with the six pick-one requirements: the overview uses option codes it never defines, and four of those pages end in a long, undivided list.

## Findings

### 1. The overview speaks in option codes it never defines · major
- Where: `hugo/content/merit-badges/environmental-science/counselor/_index.md:113` "Steer them toward options they can see and touch: 3a, 5b, 7a, 8b."; `_index.md:54` "3: Air | Particulates and an experiment, transportation, or the Clean Air Act"
- Theo: The one table that lists the options drops their letters, so I can't decode 5b without leaving the page. The same choices then come round again in "Requirements at a glance" (`overview-phone-04.png` to `-08.png`), so it's the same thing said twice and neither version gives me the key.
- Change: Make the choices table the key, and let it say what each option costs in time, which the glance list doesn't:
  - `3: Air | **3a** particulates, with an experiment that may need a few days. **3b** transportation. **3c** the Clean Air Act.`
  - `4: Water | **4a** local water and its report. **4b** floods and droughts. **4c** the Clean Water Act.`
  - `5: Land | **5a** yard and farm chemicals, in an area you approve. **5b** erosion. **5c** a Superfund site.`
  - `6: Species | **6a** an endangered species. **6b** a recovered one. **6c** a visit to a habitat project you approve. **All three end with the patrol or troop.**`
  - `7: Waste | **7a** two ways to conserve, for a week. **7b** ten items for the three R's. **7c** five hazardous items at home.`
  - `8: Pollination | **8a** five pollinators. **8b** an hour of watching, in bloom season. **8c** pollination on farms.`

### 2. Four Situations lists run past ten rows with no sub-headings · major
- Where: `req7/index.md:64` "7a: They already did these at home" starts a run of 14 rows; also `req5/index.md:75` (13 rows), `req3/index.md:69` (11) and `req8/index.md:64` (11). See `req7-phone-06.png` to `-08.png`.
- Theo: My Scout picked one option, so most of the list isn't for me, and only a two-character prefix tells me where my part starts. Requirement 2 already splits its rows under headings, so the same kind of content looks different from page to page.
- Change: Follow the authoring doc's own rule (`docs/agents/counselor-guide.md:84`, "Past ten rows, split them under `###` headings"). For requirement 7: `### 7a: The week of conserving`, `### 7b: The ten items`, `### 7c: Hazardous items`, with the ids dropped from the rows. Do the same on 3, 5 and 8. On 6, split "6a and 6b: The species" into `### 6a: The species` and `### 6b: The species`.

### 3. The most time-sensitive check on requirement 6 isn't in the plan · major
- Where: `req6/index.md:9` "Check the species before the Scout writes anything."; `_index.md:67` "Go through the choices in 3 to 8, give the approvals, and ask when their next troop meeting is."
- Theo: The requirement page says this is the most common trouble, but the plan sends the Scout off to write the report without mentioning it. Someone who plans from the overview finds out after the report is done.
- Change: Add to the First session card: "If they've picked 6a or 6b, check that the species fits before they write." Add the same for 5c, whose page says to check the site's name before the research starts.

### 4. "What to listen for" is two different things under one heading · minor
- Where: `req2/index.md:31` "## What to listen for" opens ruled rows (`req2-desktop-02.png`); `req3/index.md:36` "## What to listen for" opens a stacked glossary (`req3-desktop-02.png`)
- Theo: On 1, 2 and 10 the heading leads to a two-column table, and on 3, 4, 5, 7 and 8 it leads to a page of background facts. I can't learn what the heading means, and "listen for" makes the facts look like a checklist the Scout has to hit.
- Change: Keep "What to listen for" on 1, 2 and 10. On 3, 4, 5, 7 and 8, use "Facts to check against".

### 5. In the fact lists, the option heading and the term under it look the same · minor
- Where: `req7/index.md:42` "### 7b: Resource recovery", then `:45` "Resource recovery" (`req7-desktop-02.png`); `req5/index.md:64` "### 5c: Superfund", then `:67` "Superfund" (`req5-desktop-03.png`)
- Theo: Both are bold, near-black and the same size, so the scan path is one flat column of bold lines. In these two places the same words appear twice in a row.
- Change: Rename the first terms to "What it means" (7b) and "The program" (5c). **Proposal**, shared styling: give the glossary terms less weight than an h3, or set them beside their definitions on desktop.

### 6. "1972." renders as a list number · minor
- Where: `req4/index.md:58` "When | 1972. It rebuilt a 1948 law, the Federal Water Pollution Control Act." In `req4-desktop-03.png` and `req4-phone-05.png`, "1972." hangs outside the left edge of the text.
- Theo: The answer to "when was it passed" looks like item 1,972 of a list. On a phone it pokes into the tile's padding and the rest of the line is indented.
- Change: `When | Passed in 1972. It rebuilt a 1948 law, the Federal Water Pollution Control Act.`

### 7. The hub tile promises six places · minor
- Where: `_index.md:9` "two days outdoors, and six places to choose" (`counselors-desktop-01.png`, `counselors-phone-02.png`)
- Theo: Right after "two days outdoors", "six places" reads as six locations to visit. The label should say what's behind it, and what's behind it is six pick-one requirements.
- Change: `tile_note: "two days outdoors, six pick-one choices and a troop report"`

### 8. The condor row buries its answer · minor
- Where: `req6/index.md:62` "A hard one, because the videos on the official requirements page are called" (six lines in `req6-desktop-03.png`, eleven or more across `req6-phone-06.png` and `-07.png`)
- Theo: Nearly every other row opens with the call: "Fine", "Not met", "It fits". This is the row a counselor will be most stressed about, and it opens with the backstory.
- Change: Same ruling, call first, in two rows:
  - `6b: The California condor or the whooping crane | Not recovered yet. The Fish and Wildlife Service still calls both endangered, and the text says "has now recovered". Catch it early: the official page's videos are called "Condor Saved!" and "Whooping Cranes Saved!"`
  - `6b: The condor or crane report is already done | See whether it fits 6a. If the bird is found in their state, they add the habitat and how many are in the wild.`

### 9. Requirement 6 sends you to a list and doesn't link it · minor
- Where: `req6/index.md:49` "The U.S. Fish and Wildlife Service lists species by state."
- Theo: Requirements 5 and 9 link their lookup pages (`req5/index.md:68`, `req9/index.md:32`). The page that depends most on a lookup leaves me to search for it.
- Change: Link those words to the Service's species-by-state page, after checking the address.

### 10. The 3a question mentions a card nobody has introduced · minor
- Where: `req3/index.md:19` "What landed on your card, and what do you think got past it?"
- Theo: The sticky card first appears in Situations, several phone screens further down. Read top to bottom, the question makes no sense, and it doesn't fit a Scout who used a sensor.
- Change: `**Ask:** "What did your test pick up, and what do you think it missed?"`

### 11. Two labels don't say what's behind them · minor
- Where: `req10/index.md:2` "Before you build"; `req2/index.md:3` "The big picture"
- Theo: In the side menu, "Before you build" could be a shop-safety page. "The big picture" is the group name over the requirement about watching one small place.
- Change: Title requirement 10 "A building project's impact". Rename the group over 1 and 2 to "Start here".

### 12. Fact-list lines run past the site's reading width · polish
- Where: `hugo/layouts/partials/mbc/style.html:73` ".mbc-terms dd{margin:0 0 .75rem}"; in `req3-desktop-02.png` the "How it gets there" line runs the full width of the tile
- Theo: Paragraphs and situation answers stop at the measure, and these don't. That quietly bends the One Measure Rule in DESIGN.md.
- Change: Add `max-inline-size:var(--measure)` to `.mbc-terms dd`. It's shared CSS, so it touches every guide and may belong in its own change.

## Proposed structure

**Hub (`/counselors/`)**: gets a counselor to the right badge.
1. Title and one-sentence lede
2. Counseling basics
3. Badge guides, Eagle-required first, each with a note on what shapes the badge
4. Other badges
5. Source note

Keep it as is and fix this badge's note.

**Overview**: lets a counselor plan the first session.
1. What shapes this badge
2. Watch-outs
3. What needs your yes
4. What the Scout chooses, with option letters and time costs
5. A plan that works, with the species and site checks in the first session
6. Requirements at a glance, as the links
7. Judgment calls
8. Different Scouts

**Requirement page**: settles met or not yet.
1. Lede, only if it adds something
2. You can't ask for
3. Official text beside what's reasonable to expect, with the Ask
4. What to listen for, or Facts to check against
5. Situations, under option headings once past ten rows

**Proposal**, for pick-one pages only: group everything by option, so 3b's text, facts and situations sit together. On a phone, one option's material is now in three separate bands across eight to ten tiles. A smaller version is a row of jump links to 3a, 3b and 3c. Either one changes the shared page anatomy.

## What worked
- The official text beside the expectation is a real comparison, and it survives the phone because the label repeats under each gray box: "Reasonable to expect" (`req3-phone-02.png`).
- "What needs your yes" (`_index.md:38`) puts four approvals from four different pages in one short table, right where the first session gets planned.
- Restraint: no icons in the article, no decorative cards, and the only boxed set is the session plan, which is a sequence. "You can't ask for:" sits first or second on every requirement page and earns that spot.

## Blind spot, set aside
- "One option, start to finish, and a conversation with you about it" is identical on 3, 4, 5, 7 and 8 — a counselor who lands on one page from a search needs it there.
- "Requirement N of 11" appears at the top and bottom of each page — it's cheap wayfinding on a long phone page.
- I'd like tabs or collapsible panels for the three options — that's a new component, and sub-headings fix most of the problem.

## Still unanswered
- Will counselors open an option page knowing which option the Scout picked, or use it to help the Scout choose? The by-option layout only pays off for the first group.
- Should a guide with six pick-one requirements have its own page pattern, or stay with the shared one for consistency across 140 badges?
