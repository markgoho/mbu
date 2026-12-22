# Theo (information-designer) on sustainability

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: 0bb76975
- Scope: I read the source of the overview and 2, 3, 6, 7 and 8, and only searched 1, 4, 5 and 9. I opened the tiles for the parts that changed, not all of them, and I cite only tiles I opened. I also checked links against the built pages in `hugo/public/`.

## Findings re-checked

| Id | Status | Why |
|---|---|---|
| T1–T6, T8, T9, T11, T12 | Resolved | Closed in recheck 1. T1 and T4–T6 led to T13–T15 and T18, below. |
| T7 | Decision accepted | As in recheck 1: the anatomy asks for the choices as rows. |
| T10 | Resolved | The glance line now says "Notes from an outdoor activity and eight things observed there" (`req8/index.md:6`, `overview-desktop-04.png`). The rows at 57 and 58 agree that the rest can be told. |
| T13 | Resolved | "For 7b, all eight systems are required" comes before the list (`req7/index.md:68`, `req7-desktop-03.png`). |
| T14 | Resolved | 3c, 5c and 6a are named in the first card (`_index.md:56`, `overview-phone-05.png`). |
| T15 | Resolved | The links have their own line and a bold label (`req7-phone-01.png`), and all six match heading ids in the built page. |
| T16 | Resolved | 6a has its own row (`req6-desktop-03.png`). The wording I suggested is too broad: finding 2. |
| T17 | Not resolved | There's a link now, but the page it opens doesn't list any videos: finding 1. |
| T18 | Resolved | "What's listed under each" (`req8/index.md:36`, `req8-phone-04.png`). |

## Verdict
I'd use this guide and hand it on. No blocker or major finding is left, and the 8a rule now reads the same everywhere I looked. Fix the videos link first, because it sends a counselor to a page that doesn't have what the sentence promises.

## Findings

### 1. The videos link goes to a page with no videos (T17) · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:111` "the videos listed under it on the [requirements page]"; `hugo/content/merit-badges/sustainability/counselor/req7/index.md:135` "The official resources link one that runs from 1880 to 2022."
- Theo: The requirements page hides its resources (`hugo/layouts/partials/merit-badges/requirement-nodes.html:23` sets `"hide_resources" true`), and the built page has no video links. The 7f row names a video too, and gives no link at all.
- Change: The Scout's guide has a video on each of its six pages for 7, so link there.
  - Line 111: "7 has the most reading. Each of its six topics has a video in the Scout's guide, [starting with 7a](/merit-badges/sustainability/guide/req7a/), and that's a good way in."
  - Line 135: "The Scout's guide has [one that runs from 1880 to 2022](/merit-badges/sustainability/guide/req7f/)."

### 2. The new 6a row sends every device to the recycler (T16) · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req6/index.md:60` "It goes whole to an electronics recycler, with an adult's help."
- Theo: I suggested this wording, and it's too broad. A phone that still works can be donated under 6a, and line 47 says a battery that comes out easily is recycled on its own.
- Change: "If it works, it can be donated. If not, it goes to an electronics recycler, with an adult's help. A battery that comes out easily is recycled on its own. Nobody pries out a sealed one, and neither goes in the trash or the recycling bin."

### 3. The shared 3c log is only on the overview · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:88` "one household can have one plan and one log, if each Scout helps make the plan and does part of the tracking"
- Theo: A counselor looking at two identical logs will be on the 3c page, and its Situations have no row for that. The overview row also says each Scout makes their own plan, then makes an exception two sentences later.
- Change: Add a 3c row: "Two Scouts from one household, one log | This guide's reading: fine, if each one helped make the plan and did part of the tracking. Each still talks with you." On the overview, start the last sentence with "The exception is 3c. This guide's reading:".

## Proposed structure

- **Hub (`/counselors/`)**: get a counselor to the right guide. No change.
  - **Proposal:** a search field before the list grows toward 140 badges.
- **Overview**: plan the badge and settle what applies to all of it. Keep the current order:
  1. What's unusual about this badge
  2. Watch-outs
  3. What the Scout chooses
  4. A four-stage plan
  5. Requirements at a glance
  6. Judgment calls. A ruling about one option also goes on that option's page.
  7. Different Scouts
  - **Proposal, for every guide:** let the choice rows link to the requirement pages.
- **Requirement page**: decide whether this requirement is met. Keep the current order:
  1. One line of advice, if there is any
  2. Links to each option's situations, on long pages
  3. "You can't ask for"
  4. Official text beside what's reasonable to expect
  5. Reference, saying what's required and what's only an example
  6. Situations, grouped by option

## What worked
- The jump line now reads as wayfinding: "**Situations for the two they picked:**" (`req7/index.md:11`).
- The first card gives the warning while there's still time to act on it: "tell them there's something to do at home before you talk" (`_index.md:56`).
- The "no buildings" row settles it in one line: "Seven observed and one "none here" is complete." (`req8/index.md:57`).

## Blind spot, set aside
- The battery rule is now in three places (`_index.md:37`, `req6/index.md:47` and `:60`) — it's a safety rule, and a counselor may land on any one of them.
- The first two plan cards are much longer than the last two (`overview-desktop-03.png`) — that's where the work gets assigned, and evening them out would only be for looks.

## Still unanswered
- If a Scout changes options partway through, does any work carry over?
- At camp, which options can be finished with no work at home? The camp row still lists only the ones that can't, as bare codes: "2a, 3c, 4c, 5b, 5c, 6a and part of 6c" (`_index.md:101`).
