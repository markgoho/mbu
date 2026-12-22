# Theo (information-designer) on camping

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 3878630e
- Scope: re-review. I read every camping page's source. I viewed a selection of the new screenshots, mostly overview and requirement 9, plus at least one from every page except 2. I didn't view the hub's tiles.

## Findings re-checked

- **T1: resolved.** The rows name things first and give the code after. 7b now says the same on the overview and on `req7/index.md:38`.
- **T2: resolved on desktop, not on a phone.** In `req9-desktop-02.png` the numbers line up in their own column. At 390px the table breaks into five boxes (finding 1).
- **T3: resolved.** "Find a situation" is on the first phone screen (`req9-phone-01.png`), and its labels match the headings. I agree requirement 8 can do without it. I checked the links against the headings in the source, not by clicking.
- **T4: resolved.** The definition opens "How the nights add up", right before the table that depends on it.
- **T5: resolved.** 4a, 4b and 7a each have a place in the plan.
- **T6: resolved.** There's one section, and its four stages sit in one row (`overview-desktop-02.png`). Leaving the single-column timeline as shared work is fair.
- **T7: resolved.** Requirement 10's subjects now look like reference. I accept keeping requirement 1's list to match the First Aid guide.
- **T8: resolved.** Requirement 8's stove rows carry their codes, and the groups on 6, 8 and 9 follow one rule.
- **T9: disagree with the decision.** "Shared label" is a good reason not to change it in this PR, but not to decline it. Move it to an issue covering every guide.
- **T10: resolved.** The safety duty is second, and the 9b bullet is gone.
- **T11: resolved for this badge.** The rail has four groups, and all ten requirements fit on the first desktop screen of the overview. The two "Overview" labels remain and belong in the same shared issue as T9.
- **T12: agree with the decision.** The hub is a shared page. The search field should be tracked somewhere before the list grows.

## Verdict
I'd use this guide and hand it on. The overview now reads as a plan, and requirement 9 tells me where to go from its first screen. One fix came out worse on a phone than on a desktop: the nights table.

## Findings

### 1. The nights table becomes five boxes on a phone · major
- Where: `hugo/content/merit-badges/camping/counselor/req9/index.md:38` "| The trip | Nights that count |"; `req9-phone-05.png` shows four full boxes and the start of a fifth, each repeating "Nights that count" beside one digit
- Theo: I came to compare 6 with 2, and now they're a thumb-scroll apart. Five short facts take about a full screen, and the label is said five times.
- Change: Use `mbc/qa`, which stacks as plain rows on a phone: "A weekend, Friday to Sunday | **2 nights**", "First summer camp, six nights | **6 nights**", and so on. It needs no new component. **Proposal:** let two-column tables with short values stay as tables at 390px, across the site.

### 2. The key to "Ask" doesn't match the pages · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:75` "Where the Scout makes, shows or does something, there isn't an Ask line."
- Theo: The first page I open breaks this rule: 1c says "Show that you know" and has an Ask line at `req1/index.md:35`. So do 6a, 6b and 6e, where something gets pitched, demonstrated or made, while 5d says "explain" and has none.
- Change: Replace both sentences with "An **Ask** line gives you a question to open the conversation. Not every requirement has one."

### 3. The heading over the Oath and Law doesn't say what's there · polish
- Where: `hugo/content/merit-badges/camping/counselor/req10/index.md:33` "## The words to have in front of you"; `req10-desktop-02.png`
- Theo: Scanning headings, I can't tell this is the Oath and the Law. The official words also look just like our own definition of Scout spirit below them.
- Change: Rename it "The Scout Oath, Scout Law and Scout spirit". Put quotation marks around the Oath and the Law, and leave the Scout spirit line without them.

### 4. The first watch-out carries four rules · polish
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:32` "you aren't one of those two: you need two **others**"; `overview-phone-02.png`, where the bullet runs 12 lines
- Theo: The new sentence is worth having, but it's in the middle of a paragraph that also covers one Scout, video and messages. The bold label promises one rule.
- Change: End the bullet after the Guide to Safe Scouting link. Start a second one: "**Calls and messages.** On video, cameras are on (7.0.4.12). Copy an adult on every message (7.0.3.1)."

## Proposed structure

**Hub (`/counselors/`)**: gets a counselor to the basics or to their badge. No change from my first review.
- Title and a one-sentence lede
- Search field (**proposal**)
- Counseling basics
- Badge guides
- The note on sources

**Badge overview**: tells a counselor how this badge runs and what crosses requirements. The current order is right.
- What makes this badge different
- Watch-outs, one rule to a bullet
- A plan that works (single-column timeline is a **proposal**)
- See it, or take it on evidence
- What the Scout chooses
- Requirements at a glance, with a key that's true of every page
- Judgment calls
- Different Scouts

**Requirement page**: settles whether this requirement is met.
- One line on how to approach it, when needed
- What you can't require
- Links to the situation groups, on long pages only
- Official text beside what's reasonable to expect
- Reference, under a heading that names it, with lookups as rows
- Situations
- Previous and Next

## What worked
- "**Find a situation:**" (`req9/index.md:13`) is one plain line that does the wayfinding for the longest page, with no new component.
- "Two things set the pace: the **20 nights** (9), and **one patrol campout**" (`_index.md:40`) replaces a whole section with one sentence.
- "**Your call.**" (`req9/index.md:70`) puts the answer to the four-night trip first and the sources after it.

## Blind spot, set aside
- The six-and-two cap appears in the official text, the expectation, the table and the situations — each does a different job, and people will land on any of them.
- I'd like the official Oath and Law in the gray box — that box is for the requirement, so quotation marks are enough.

## Still unanswered
- Where are the shared findings (T9, T11's labels, T12 and the single-column timeline) being tracked? The triage gives an issue number only for D1.
- On a phone, does the sticky "Counselor guide pages" control cover the heading when a "Find a situation" link jumps to it? The tiles can't show that.
