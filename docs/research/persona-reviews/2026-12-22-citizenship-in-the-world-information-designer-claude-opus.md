# Theo Park (information-designer) on citizenship-in-the-world

- Model: Claude Opus 5.6, Harness: claude
- Commit: 3fa2db9e

## Verdict
I'd use this guide and hand it on: the requirement pages do one job, and the official text beside "Reasonable to expect" is a side-by-side that really is a comparison. The trouble is distance. On the two "pick two" pages the answer sits screens away from the question with no way to jump, and the overview uses requirement numbers before it says what they are.

## Findings
### 1. No way to jump to one option on the two longest pages · major
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req7/index.md:9` "**7a** and **7b** can be done at home." and `req7-phone-04.png` (7d's box) against `req7-phone-10.png` (7d's situations)
- Theo: A counselor here needs two options of five, but has to thumb past all of them, twice. The only control on the phone lists pages, not sections, and requirement 4 has the same gap (4c's box is in `req4-phone-04.png`, its situations in `req4-phone-10.png`).
- Change: Add one line of ordinary links to the existing headings after "You can't ask for" on 4 and 7: "**Jump to situations:** 7a website · 7b news story · 7c visit · 7d Scout event · 7e local event". On 4, also link "4b: The five terms" and "4c: What each organization does". No new component is needed.

### 2. Situation group headings look like the rows under them · major
- Where: `hugo/layouts/partials/mbc/style.html:84` "font-size:1.125rem;line-height:1.5rem", seen in `req3-desktop-02.png`, where "3a: The world event" and "Is it current?" look the same size and weight
- Theo: Reading headings only, I can't tell where 3a stops and 3b starts. The one thing that divides a long list is dressed as another item in it.
- Change: Remove the override so these headings use the system's Subtitle size (1.25rem/1.625rem), which DESIGN.md already assigns to "sub-headings in an article". This is shared CSS, so check it on the other counselor guides.

### 3. The overview uses numbers before it names them, and lists the choices twice · major
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:54` "The conversations for 2, 3 and 4." and `_index.md:43` "4: Two of three", repeated at `req4/index.md:6` "Do **two** of three"
- Theo: The plan only makes sense once I know what 2, 3 and 4 are, and that key comes after it. "What the Scout chooses" and "Requirements at a glance" then say the same thing twice for 4 and 7, and only the second one links anywhere.
- Change: Put "Requirements at a glance" right after "Watch-outs". Cut the "What the Scout chooses" rows and keep its closing paragraph under the glance list: "None of these choices needs your approval…". Name things in the plan: "The conversations on two other countries (2), the world event and foreign country (3), and two of law, trade and organizations (4)."

### 4. Thirteen judgment calls in one flat list · minor
- Where: `_index.md:64` "## Judgment calls", running from `overview-phone-07.png` to `overview-phone-10.png`
- Theo: Every multi-part requirement page groups its situations, but this list, longer than any single group on those pages, has no groups. I'd have to read thirteen labels to learn whether mine is there.
- Change: Add three sub-headings. **Groups and events**: prerequisites, one-day university, group instruction, same country. **Work from somewhere else**: before they met you, another counselor's partial, school, one activity for two, worksheet. **Rules and timing**: requirements changed, pamphlet out of date, not a U.S. citizen, close to 18. **Proposal**: move rows that name nothing from this badge, such as "A partial from another counselor", to a general counseling page so 140 guides don't each carry a copy.

### 5. The verdict isn't always the first word · minor
- Where: `req7/index.md:118` "A family meal isn't an event in the area.", `req7/index.md:113` "Not an event.", `req4/index.md:90` "Not finished.", `req2/index.md:49` "Ask "What about someone who moves here as an adult?""
- Theo: Most rows teach me to read the first word: "Counts", "Fine", "Not met yet". Then some rows drop it or invent a new one, and I have to work out the ruling myself.
- Change: Where a row carries a ruling, open with one of a small set: "Counts", "Fine", "Not met yet", "Not met". For example: "Not met. A family meal isn't an event in the area. The community's celebration of the same holiday would count." For the requirement 2 rows, the author should confirm the ruling before adding it.

### 6. Reference sections don't say which part they serve · minor
- Where: `req5/index.md:27` "## Types and where to find them" and `req3/index.md:29` "## Words that come up", against `req6/index.md:33` "## 6b: The four roles"
- Theo: Same kind of content, same component, but only some headings carry the requirement number. On a phone the number is how I know where I am.
- Change: "5b and 5c: Types and where to find them" and "3a and 3b: Words that come up". Requirement 2 has no lettered parts, so leave its headings alone.

### 7. Glossary lines run past the reading measure · minor
- Where: `hugo/layouts/partials/mbc/style.html:73` ".mbc-terms dd{margin:0 0 .75rem}", seen in `req2-desktop-02.png` and `req4-desktop-03.png`
- Theo: The definitions run the full width of the tile while every paragraph around them stops well short. That breaks the site's One Measure Rule in the densest text on the page.
- Change: `.mbc-terms dd{margin:0 0 .75rem;max-inline-size:var(--measure)}`

### 8. The two safety rules are split up · minor
- Where: `_index.md:35` "**If a Scout may not be safe.**", the last of four bullets
- Theo: It's the most serious item in the list and it sits last, after politics and privacy. On a phone it runs across two screens (`overview-phone-02.png` and `overview-phone-03.png`).
- Change: Move it to second, directly after "Never one-on-one", so the two safety rules sit together. Then politics, then privacy.

### 9. The UN and UNICEF rule is said three times · minor
- Where: `req4/index.md:35` "listed together, so they're one choice", `req4/index.md:90` "They're one item on the list." and `req4/index.md:91` "That's one choice."
- Theo: Two neighboring rows and the expectation box all explain the same rule. This is already one of the longest pages in the guide.
- Change: Merge the rows: "The UN without UNICEF, or the two counted as both choices | Not met yet. They're one item on the list: the Scout describes both, then picks one more."

### 10. The opening summary contradicts itself · minor
- Where: `_index.md:26` "Nearly all of it is conversation (1–6)… Two things aren't: **a world map** (5c)" and `_index.md:4` "three sets of choices"
- Theo: 5c is inside 1–6, so the first numbers a counselor reads don't add up. The description promises three sets of choices, and the section on choices has five rows.
- Change: "Citizenship in the World is required for Eagle. Requirements 1 to 6 are mostly conversation, and the Scout prepares by looking things up. Two parts need more: **a world map** (5c) and **two of five ways to meet the world** (7), done with a parent's or guardian's permission." Description: "How to plan around the Scout's choices, what to look for in each requirement, and the judgment calls that come up."

### 11. The hub tile note lists contents, not the workload · polish
- Where: `_index.md:9` "a world event, two other countries, a map of governments and two ways to meet the world", seen in `counselors-desktop-01.png`
- Theo: It's the longest note in the row at four lines, and it stretches its neighbors. Personal Management's "a 13-week budget and a 7-day diary" tells me what I'm in for; this one recites a table of contents.
- Change: `tile_note: "mostly conversation, a world map and two ways to meet the world"`

### 12. The hub's intro sits on the header line · polish
- Where: `counselors-desktop-01.png` and `counselors-phone-01.png`, "the Counselor guide tab." just above the hairline
- Theo: The page head has no space under it when there are no tabs. It looks like something was cut off.
- Change: Add bottom padding to the page head when it has no tabs. This is a shared theme fix, not a change to this guide.

## Proposed structure
- **Hub** (job: get a counselor to the right guide)
  1. Title and intro, with space below
  2. Counseling basics
  3. Eagle-required guides, with the "4 of 17 ready" count
  4. Other guides
  5. The note on sources
  - **Proposal**: a search or filter field once the list no longer fits on one screen.
- **Overview** (job: plan the badge and settle questions that cross requirements)
  1. Two-sentence summary
  2. Watch-outs, safety rules first
  3. Requirements at a glance, then the paragraph on choices
  4. A plan that works, with requirements named
  5. Judgment calls in three groups
  6. Different Scouts
  - **Proposal**: move the rows that apply to any badge to a general page.
- **Requirement page** (job: decide whether this requirement is met)
  1. One line of orientation
  2. "You can't ask for"
  3. Jump links, on pages with options (4 and 7)
  4. Official text beside what's reasonable to expect
  5. Reference facts, with the requirement number in the heading
  6. Situations, grouped under headings that look like headings, verdict first

## What worked
- The pairing of official text and expectation earns its place, and it survives the phone: each block keeps its own "Reasonable to expect" label when stacked (`req5-phone-02.png`).
- "**You can't ask for:** definitions of the five types, a colored map or a legend" (`req5/index.md:11`) sits in the same spot on every requirement page, so I learn where to look once.
- Wayfinding holds up: "Requirement 7 of 7", the highlighted page in the gold list, and "Back to the start" on the last page (`req7-desktop-01.png`, `req7-desktop-06.png`).

## Blind spot, set aside
- I'd fold each option's situations into expandable panels. — That needs a new component and hides text from someone searching the page; jump links solve most of it.
- I'd stop repeating the official requirement, since the Requirements tab has it. — A counselor who lands mid-guide from a search needs it there, and the comparison depends on it.
- I'd drop the repeated "Reasonable to expect" label on the phone. — Once the blocks stack, it's the only thing marking where the official text ends.

## Still unanswered
- Which judgment calls belong to this badge, and which are the same in every guide?
- When a counselor opens this mid-session on a phone, do they arrive at the overview or straight at a requirement page? That decides how much the overview's order matters.
