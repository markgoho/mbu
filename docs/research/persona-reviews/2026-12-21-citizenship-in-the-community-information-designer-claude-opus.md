# Theo (information-designer) on citizenship-in-the-community

- Model: claude-opus-5-6, Harness: claude
- Commit: 4c2c274e

## Verdict
Yes, I'd use it, and I'd hand it on once the first finding is fixed. Each page type has a clear job, and the requirement beside what to expect is a real comparison, so that component earns its place. What's left is mostly weight and labels: the most serious instruction sits in the quietest spot, and different kinds of content look alike.

## Findings
### 1. The abuse-reporting instruction is the last of nine rows · major
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:72` "A conversation turns to a worry at home"
- Theo: The most serious thing on the page gets the same weight as a filled-in worksheet, and on a phone it starts at the bottom of the eighth tile (`overview-phone-08.png`). The label is so soft that my eye wouldn't stop on it.
- Change: Move it to Watch-outs, directly after "Out in the community, too.": "**If a Scout may not be safe.** Don't probe, and don't promise to keep it secret. If what they say suggests abuse or that they aren't safe, follow [Youth Protection](https://www.scouting.org/training/youth-protection/): report it to the local authorities and the Scout executive." Delete the row.

### 2. Requirement 7's situations are one undivided run of 14 rows · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req7/index.md:37` "7c: Eight hours in total, over several days"
- Theo: Ten of the 14 labels start with "7c:", so the prefix stops helping me find anything. On a phone the list runs through three tiles (`req7-phone-04.png` to `req7-phone-06.png`) with no landmark.
- Change: Split it under `###` headings, each with its own `qa` block: "7a and 7b: The organization", "7c: Which hours count", "7c: Finding a place and checking". Drop the prefix where the heading carries it. Requirement 3 (11 rows) could split at 3a and 3b.

### 3. The limits come before the thing they limit · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req1/index.md:11` "an example from all four places"
- Theo: Which four places? The scan path starts with a "can't" that refers to a requirement I haven't read yet, and requirement 2 does it again with "a trip to any of these places" (`req2/index.md:9`).
- Change: Put the "You can't ask for" line directly after the last `expect` block on every requirement page. Keep the one-sentence openers on 1, 3 and 7 at the top.

### 4. Reference tables look exactly like rulings · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req2/index.md:29` "{{< mbc/qa >}}"
- Theo: "Mayor" and "2a: Only driving times are recorded" get the same bold label and hairline row, though one is a fact to look up and the other is a decision (`req2-desktop-02.png`). Requirement 6 has the same problem at line 20, while requirement 1 puts its reference content in `terms`.
- Change: Use `mbc/terms` for "Elected or appointed?" and "Tax-funded or not?". It already exists, and its own style note says "reference, not rulings".

### 5. The approvals list needs a decoder, and falls apart on a phone · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:40` "3a | Only for a meeting that isn't on the list."
- Theo: "The list" hasn't appeared anywhere on this page. At 390px each bare number takes a line of its own (`overview-phone-03.png`), so the compact version isn't compact.
- Change: Replace the row with "3a | A public meeting, unless it's a city, town or county council, a school board or a local court session. Approve it **before** the Scout goes." In `mbc/style.html`, let compact answers shrink: `.mbc-rows--compact .mbc-row dd{flex-basis:12rem}`.

### 6. Two things called "Overview" on one screen · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:8` "nav_title: "Overview""
- Theo: The tab says Overview and means the badge; the page list says Overview and means this guide (`overview-desktop-01.png`). My "you are here" is highlighted in one while the other sits unselected above it.
- Change: `nav_title: "Plan the badge"`. Check that the Previous and "Back to the start" links pick it up, and use the same label in every badge's counselor guide.

### 7. "Ask:" sits under "Reasonable to expect" · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req5/index.md:15` "**Ask:** "What did someone in the movie do for their community?"
- Theo: The label promises what the Scout brings, then the same column hands me a line to say. A bare "Ask:" also reads as an instruction, a few lines below "You can't ask for:".
- Change: Write "**You could ask:**" everywhere it appears in an `expect` block. A separate slot for the question would be a **proposal**.

### 8. The approval advice for the movie has no home · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req5/index.md:18` "When you approve, check only that the movie fits the requirement."
- Theo: This is the first thing the counselor has to do for requirement 5, and it's a loose paragraph between two structured blocks (`req5-desktop-01.png`). Anyone reading headings and rows will skip it.
- Change: Make it the first Situations row: "The Scout brings you a movie to approve | Check only that it fits the requirement. Whether it suits the Scout is the parent's or guardian's call. A drama, a cartoon or a documentary can all work, and so can fiction."

### 9. The page-list groups don't sort anything · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req5/index.md:3` "group_title: "Movies and services""
- Theo: Four headings for eight pages, and this one only reads its two items back to me. "Giving back" also holds the presentation, which isn't giving back.
- Change: Use one group, "Requirements", for all eight pages. Change "Getting Started" on the overview (`_index.md:6`) to "Getting started", because the design rules ask for sentence case.

### 10. Extra space at the bottom of boxes and rows · polish
- Where: `overview-desktop-02.png`, the four plan boxes and the "Requirements at a glance" rows; also the gray 2a box in `req2-desktop-01.png`
- Theo: The space under the text is clearly larger than the space above it, so the boxes look unfinished. On a phone it adds up over four plan boxes and eight rows (`overview-phone-04.png`, `overview-phone-05.png`).
- Change: Check whether the theme's paragraph and list margins are overriding the zero margins in `mbc/style.html`, and raise the specificity of those rules if so.

## Proposed structure
- **Hub** (`/counselors/`): gets a counselor to the basics or to their badge.
  - Title and lede
  - Counseling basics
  - Eagle-required guides, with the "2 of 17 ready" count
  - Other badge guides
  - The policy-source note, as a plain line and not a full-width tile
  - **Proposal**: a search or filter field once the list outgrows a screen. The design rules already call for a search field on index pages.
- **Overview**: helps a counselor plan the badge before the first session, and holds what applies to more than one requirement.
  - What makes this badge hard to schedule
  - Watch-outs, including the safety instruction
  - What needs your approval
  - A plan that works
  - Requirements at a glance
  - Judgment calls that cross requirements
  - Different Scouts
- **Requirement page**: answers "is this met?" for one requirement.
  - One planning sentence, only where there's something to plan
  - Official text beside what's reasonable to expect, with a question you could ask
  - You can't ask for
  - Reference content, in `terms`
  - Situations, under sub-headings when there are more than about ten
  - Previous and Next

## What worked
- The official text and the expectation sit side by side, and the gray box marks whose words are whose: "One meeting, attended in person. These need no approval from you:" (`req3/index.md:14`). On a phone it stacks in the right order and keeps its label.
- Most situation answers lead with the verdict, so I can stop after two words: "Not met. The requirement says in person." (`req3/index.md:32`).
- The plan earns its boxes because it's a real sequence, and it says how binding it is: "This is a suggestion, not a rule." (`_index.md:55`).

## Blind spot, set aside
- "Requirements at a glance" repeats the page list beside it — it adds a line on what each requirement involves, and on a phone the page list is collapsed.
- The approvals are said twice, on the overview and on each requirement page — a counselor who lands on requirement 4 from a search needs them there.
- I'd like met / not met markers on the Situations rows — that needs a new component, and leading with the verdict already does most of the work.

## Still unanswered
- Where does a counselor go to see everything a Scout should bring to the next session, without opening several pages?
- Is this guide meant to be used on a phone during a session, or read beforehand? The order of the requirement page depends on the answer.
- Will the page-list groups be chosen badge by badge, or follow one rule across all the guides?
