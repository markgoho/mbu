# Theo (information-designer) on environmental-science

- Model: Claude Opus 5.6, Harness: claude
- Commit: 03b63a77
- Scope note: re-review. I read all twelve guide pages in source. I looked at 38 of the screenshot tiles, chosen to cover what changed, and not every tile in the folder.

## Findings re-checked

- **T1** (option codes): resolved. The choices table is now the key, with the time costs in it (`overview-desktop-02.png`). See finding 4 for how it reads on a phone.
- **T2** (long Situations lists): resolved on 3, 5, 6, 7 and 8. That leaves requirement 4 as the odd one out, see finding 3.
- **T3** (species and site checks): resolved. Both are in the First session card.
- **T4** (two meanings of "What to listen for"): resolved. "Facts to check against" says what's behind it.
- **T5** (heading and first term alike): resolved for the repeated words. The equal weight remains (`req7-desktop-02.png`), and I agree it belongs in a shared styling change.
- **T6** ("1972." as a list number): resolved (`req4-desktop-03.png`, `req4-phone-05.png`).
- **T7** (six places): resolved (`counselors-desktop-01.png`).
- **T8** (condor row): resolved. Both rows open with the call or the next step (`req6-desktop-03.png`).
- **T9** (species list link): resolved. The link is there (`req6-desktop-02.png`). I didn't open it.
- **T10** ("your card"): resolved.
- **T11** (two labels): resolved for requirement 10. Not resolved for the group name: "Start here" was my suggestion and it was a poor one, see finding 1.
- **T12** (fact lines past the measure): not resolved, still visible in `req3-desktop-02.png`. I agree with leaving shared CSS out of this PR.

## Verdict
I'd use this guide and hand it on as it stands. The overview now decodes itself, and on the longest pages I can jump to my Scout's option by its heading. What's left is small, and one piece of it is my own bad advice.

## Findings

### 1. The side menu says "Getting Started", then "Start here" · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/req1/index.md:3` and `req2/index.md:3` "Start here"; `_index.md:6` "Getting Started" (`overview-desktop-01.png`)
- Theo: Two group labels in a row now mean the same thing, so neither tells me what's behind it. I suggested "Start here" without checking what sat above it.
- Change: `group_title: "Science and observation"` on requirements 1 and 2. Leave "Getting Started" alone, because every badge guide uses it.

### 2. "They went before asking you" buries its answer · minor
- Where: `req6/index.md:92` "The text puts approval first:" (ten lines in `req6-phone-10.png`)
- Theo: This is the old condor problem in a new row: the reasoning comes first and "it isn't met by that trip" arrives near the end. The counselor reading it has a Scout who has already made the trip.
- Change: Same ruling, call first: `They went before asking you | Not met by that trip, with one exception. If the parent approved it beforehand and the Scout had no counselor yet, accepting it as earlier work is your call (7.0.0.3), as long as a professional was part of it. Otherwise, approve the project now and they go again, or they pick 6a or 6b. The text puts approval first: "With your parent or guardian and counselor's approval, work with…"`

### 3. Requirement 4 is now the only pick-one page without option headings in Situations · minor
- Where: `req4/index.md:69` "4a: The family has its own well" (`req4-desktop-03.png`, `req4-desktop-04.png`)
- Theo: At ten rows it's inside the authoring rule, so this is about consistency. A counselor coming from 3 or going on to 5 finds the same content in a different shape.
- Change: Add `### 4a: Local water`, `### 4b: Floods and droughts` and `### 4c: The Clean Water Act`, and drop the prefixes from the rows.

### 4. On a phone, option codes get stranded at the end of a line · polish
- Where: `_index.md:54` "**3b** transportation."; in `overview-phone-04.png`, "3b", "4b" and "5b" each end a line with their meaning on the next
- Theo: Bold codes are what the eye hits first, and here it lands on a code with nothing beside it. It's still readable, but this table is the key to the whole page.
- Change: Put a non-breaking space after each code: `**3b**&nbsp;transportation`. Check that the shortcode renders it.

### 5. One fact heading on requirement 8 has no option letter · polish
- Where: `req8/index.md:41` "### Pollination and pollinators" (`req8-desktop-02.png`)
- Theo: Every other heading under "Facts to check against" starts with its option. This one leaves me guessing whether it's for 8a, 8b or everybody.
- Change: `### 8a and 8b: Pollination and pollinators`

### 6. The new title has a straight apostrophe · polish
- Where: `req10/index.md:2` "A building project's impact" (`req10-desktop-01.png`)
- Theo: The body text uses curly apostrophes, and this straight one is set at the largest size on the page. It repeats in the breadcrumb, the side menu and the glance list.
- Change: `title: "A building project’s impact"`

## Proposed structure

**Hub (`/counselors/`)**: gets a counselor to the right badge. No change.
1. Title and lede
2. Counseling basics
3. Eagle-required guides, each with a note on what shapes the badge
4. Other badges

**Overview**: lets a counselor plan the first session. The order works now; keep it.
1. What shapes this badge
2. Watch-outs
3. What needs your yes
4. What the Scout chooses, as the key to the option codes
5. A plan that works
6. Requirements at a glance
7. Judgment calls
8. Different Scouts

**Requirement page**: settles met or not yet.
1. Lede, only if it adds something
2. You can't ask for
3. Official text beside what's reasonable to expect, with the Ask
4. What to listen for, or Facts to check against
5. Situations, under option headings on every pick-one page

**Proposal**, shared styling: give fact terms less weight than the option headings, and hold their definitions to the measure (T5 and T12 together).

**Proposal**, still open from last round: jump links to each option at the top of pick-one pages. The new headings make this less urgent.

## What worked
- The choices table does two jobs in six rows: it decodes the letters and shows what takes time, as in "**7a** at least a week of conserving" (`_index.md:58`).
- Option headings in Situations: "7c: Hazardous items" (`req7-phone-07.png`) is a landing spot I can find while scrolling.
- The condor rows: "Not recovered yet." (`req6/index.md:67`) answers in three words, then explains.

## Blind spot, set aside
- The choices table and "Requirements at a glance" still list the same options twice — one is the key and the other is the set of links, so each has its own job.
- "The choice is still theirs" appears twice on the overview — the two rows are far apart, and a counselor may read only one.

## Still unanswered
- Will counselors open an option page already knowing which option the Scout picked, or use it to help them choose? That decides whether jump links are worth building.
