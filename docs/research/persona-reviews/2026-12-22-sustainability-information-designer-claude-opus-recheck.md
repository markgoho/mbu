# Theo (information-designer) on sustainability

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: 8ba0ee58
- Scope: I read every page's source. I opened the tiles for the parts that changed, not all of them, and I cite only tiles I opened.

## Findings re-checked

| Id | Status | Why |
|---|---|---|
| T1 | Resolved | "All eight have to be looked at" now comes first (`req8/index.md:36`). |
| T2 | Resolved | Line 37 of `req3/index.md` and the rows at 81–82 now give the same rule. |
| T3 | Resolved | The row rests on *discuss* (`_index.md:78`). I agree the *tell* question belongs to the shared page. |
| T4 | Resolved | There are eight rows, in the requirement's order. The line above them brings a new problem: finding 2. |
| T5 | Resolved | All six links match heading ids in the built page. Their placement is finding 4. |
| T6 | Resolved | There are four cards in one row, and the reading for 7 and 9 is assigned. One card is now heavy: finding 3. |
| T7 | Decision accepted | The page anatomy asks for the choices as rows. Changing that is a proposal for every guide, not a fix here. |
| T8 | Resolved | "Making it" and "Using it" now line up at both widths (`req5-desktop-02.png`, `req5-phone-05.png`). |
| T9 | Resolved | It's second (`overview-desktop-01.png`). |
| T10 | Not resolved | The "three things" row is clear now, but two other lines still state the old rule: finding 1. |
| T11 | Resolved | The label says what's behind it. |
| T12 | Resolved | The tile gives facts (`counselors-desktop-01.png`). |

## Verdict
I'd use this guide and hand it on once finding 1 is fixed. The first round's contradictions are mostly gone, and requirement 7 now has a way through it. What's left is mostly wording that didn't catch up with the new rulings.

## Findings

### 1. The overview still asks for notes on all eight things (T10) · major
- Where: `hugo/content/merit-badges/sustainability/counselor/req8/index.md:6` "Notes on eight things at an outdoor activity"; line 57 "They write that"; line 58 "they can just tell you about the rest"
- Theo: The glance line is what a counselor reads first (`overview-desktop-04.png`), and it sets a higher bar than the page does. Then two neighboring rows disagree about whether "no buildings" has to be written down.
- Change: Line 6: "Notes from an outdoor activity, with eight things observed and shared, a talk about Scouting's ideals in daily life, and five changes the family can make." Line 57: "They say so, and how the group managed without."

### 2. "Other answers are fine" sits over eight required systems (T4) · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req7/index.md:66` "These are examples. Other answers are fine."
- Theo: This is T1 again, and I suggested the line. The eight 7b labels are all required, and only the text under them is an example.
- Change: "For 7b, all eight systems are required. What's under each one, and the lists for 7d–7f, are only examples."

### 3. The deadlines are buried in the longest card (T6, H9) · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:57` "For 5c they try the ideas they can, and for 6a they pass on the extras, before you talk."
- Theo: This card is about twice as long as its neighbors (`overview-desktop-03.png`), and the parts that can hold up a sign-off come last. The counselor has to say them at the first session, so that's where they belong.
- Change: End the "First session" card with: "If they pick 3c, 5c or 6a, tell them there's something to do at home before you talk." Cut the "Between sessions" card to: "Bills, lists and sketches for 2–6. Reading for 7 and 9. Notes at an outdoor Scouting activity (8a). For 3c, the baseline, then two weeks. For 5c, trying the ideas they can. For 6a, passing on the extras."

### 4. The jump links read like part of the advice (T5) · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req7/index.md:9` "Suggest that the Scout look at all six before choosing. Then go straight to the situations for the two they picked"
- Theo: "Then go straight to" could mean the Scout or me. On a phone the links are the tail of a seven-line paragraph (`req7-phone-01.png`), so someone scanning misses them.
- Change: End the first paragraph at "before choosing." Start a new one: "**Situations for the two they picked:**", followed by the same six links.

### 5. The sealed-battery rule is missing where a Scout gets rid of things (D1) · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req6/index.md:47` "Nobody pries a battery out"
- Theo: It's the last entry under "What to listen for in 6c" (`req6-desktop-02.png`). 6a is where a Scout may recycle an old phone, and a counselor on 6a has no reason to read a 6c list.
- Change: Add a 6a row: "An old phone or other electronics | It goes whole to an electronics recycler, with an adult's help. Nobody pries out a sealed battery, and it never goes in the trash or the recycling bin."

### 6. "The official list" has no link (I1) · polish
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:111` "a video from the official list is a good way in"
- Theo: This is the first mention of a list, and nothing says where it is.
- Change: "one of the official videos for 7 is a good way in", linked to the page that lists them.

### 7. "Beside each" is under each (T1) · polish
- Where: `hugo/content/merit-badges/sustainability/counselor/req8/index.md:36` "What's listed beside each"
- Theo: The examples sit below the labels at both widths (`req8-desktop-02.png`, `req8-phone-04.png`).
- Change: "What's listed under each is only an idea for a Scout who's stuck."

## Proposed structure

- **Hub (`/counselors/`)**: get a counselor to the right guide. No change from round 1.
  - **Proposal:** a search field before the list grows toward 140 badges.
- **Overview**: plan the badge and settle what applies to all of it.
  1. What's unusual about this badge
  2. Watch-outs
  3. What the Scout chooses
  4. A four-stage plan, with home deadlines in the first card
  5. Requirements at a glance
  6. Judgment calls
  7. Different Scouts
  - **Proposal, for every guide:** when a badge is mostly choices, let the choice rows link to the requirement pages, so the menu is also the way in.
- **Requirement page**: decide whether this requirement is met.
  1. One line of advice, if there is any
  2. Links to each option's situations, on their own line, on long pages
  3. "You can't ask for"
  4. Official text beside what's reasonable to expect
  5. Reference, with a line saying which parts are required and which are examples
  6. Situations, grouped by option

## What worked
- The eight systems can now be checked one by one: "7b: Soil | Grows food, filters water, stores carbon." (`req7/index.md:69`).
- The class row opens with the decision and then gives a way forward: "It can't. Each Scout chooses. Offer the options that work in a room" (`_index.md:99`).
- The 8b link puts the source where the counselor needs it: "all four on one page" (`req8/index.md:23`).

## Blind spot, set aside
- "7b:" is repeated on eight labels in a row — the prefix tells a counselor who scrolls in partway which option they're reading.
- Different Scouts is now nine bullets, more than two phone screens — each has a bold lead and is looked up, not read through.
- The options still appear twice on the overview — the anatomy asks for it, and a counselor may use either list on its own.

## Still unanswered
- If a Scout changes options partway through, does any work carry over?
- At camp, which options can be finished with no work at home? The camp row still lists only the ones that can't, as bare codes: "2a, 3c, 4c, 5b, 5c, 6a and part of 6c" (`_index.md:101`).
