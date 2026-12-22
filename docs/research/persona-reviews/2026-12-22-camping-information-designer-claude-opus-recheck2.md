# Theo (information-designer) on camping

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 33e735e3
- Scope: second re-review. I read every camping page's source and viewed 23 tiles from the overview and requirements 5, 6, 9 and 10. I identified the changes from the triage, not from a diff. I also ran one directory listing of the screenshots, despite the read-only instruction; it changed nothing.
- **The requirement 9 screenshots are older than this commit.** `req9-desktop-04.png` shows earlier wording in the snow cave and cabin rows, so I judged those two from the source.

## Findings re-checked

**First round**

- **T1: resolved.**
- **T2: resolved.** The nights are now plain rows at both widths. One leftover on weight is finding 2.
- **T3: resolved.** The four links still match their headings in the source.
- **T4: resolved.**
- **T5: resolved.**
- **T6: resolved.**
- **T7: resolved.**
- **T8: resolved.**
- **T9: not resolved, but it shouldn't hold up this badge.** I agree with moving it. "Listed in the PR as a suggestion" isn't tracking, though: once the PR merges, nobody will look there. It needs an issue number, as D1 has.
- **T10: resolved.**
- **T11: resolved for this badge.** The two "Overview" labels belong in the same shared issue as T9.
- **T12: agree with moving it.** It also has no issue number.

**Recheck round**

- **Theo 1, nights table on a phone: resolved.** All five rows fit on one screen with no repeated label (`req9-phone-05.png`).
- **Theo 2, the "Ask" key: resolved.** "Not every requirement needs one" is true of every page, and 5d now has its Ask line.
- **Theo 3, heading over the Oath and Law: resolved.** The heading names what's there, and the quotation marks separate the official words from ours (`req10-phone-03.png`).
- **Theo 4, first watch-out: resolved.** "Calls and messages" is its own bullet (`overview-phone-02.png`).

## Verdict
I'd use this guide and hand it on, and nothing here should hold up the merge. All four of my recheck findings are fixed. What's left is one answer filed under the wrong heading and one bit of bold that I asked for myself.

## Findings

### 1. The snow cave answer for 9b5 is filed under 9a · minor
- Where: `hugo/content/merit-badges/camping/counselor/req9/index.md:62` "It can still be the snow camping in 9b5: that asks for \"an overnight snow camping experience\", names no shelter, and a night in a snow shelter is camping in the snow."
- Theo: If I'm asking about 9b5, I follow "the two adventures" and this answer isn't there. In the 9a list, a quick "doesn't count" has grown into a paragraph about another requirement.
- Change: Split it, keeping the ruling the same.
  - Under 9a: "A snow cave or an igloo | Doesn't count toward the 20, because it isn't on the list. It can still serve 9b5."
  - Under 9b, before the "Cold, but no snow" row: "9b5: A night in a snow cave or an igloo | Fine. It asks for \"an overnight snow camping experience\" and names no shelter. The night just doesn't count toward the 20."
  - Cut "If another night of the trip is in a tent, there's nothing to argue about."

### 2. Trip and number have the same weight · polish
- Where: `hugo/content/merit-badges/camping/counselor/req9/index.md:39` "A weekend, Friday to Sunday | **2 nights**"; `req9-phone-05.png`, where all five rows are bold from top to bottom
- Theo: I suggested this bold, and it was wrong for these rows. The label is already bold, so on a phone the number doesn't stand out from the trip above it.
- Change: Remove the bold from the five answers: "A weekend, Friday to Sunday | 2 nights". They'll then look like every other answer row.

## Proposed structure

No change to the page types since my last review.

**Hub (`/counselors/`)**: gets a counselor to the basics or to their badge.
- Title and a one-sentence lede
- Search field (**proposal**)
- Counseling basics
- Badge guides
- The note on sources

**Badge overview**: tells a counselor how this badge runs and what crosses requirements. Keep the current order.
- What makes this badge different
- Watch-outs, one rule to a bullet
- A plan that works (single-column timeline is a **proposal**)
- See it, or take it on evidence
- What the Scout chooses
- Requirements at a glance
- Judgment calls
- Different Scouts

**Requirement page**: settles whether this requirement is met.
- One line on how to approach it, when needed
- What you can't require
- Links to the situation groups, on long pages only
- Official text beside what's reasonable to expect
- Reference, under a heading that names it
- Situations, each filed under the requirement it answers
- Previous and Next

## What worked
- "**Calls and messages.** On video, cameras are on" (`_index.md:33`): the label now says exactly what's in the bullet.
- "**A Scout who wants more.** Point them to" (`_index.md:115`): it's easy to find now that it isn't inside the bullet on older Scouts.
- "## The Scout Oath, Scout Law and Scout spirit" (`req10/index.md:33`): the heading alone tells me whether to stop.

## Blind spot, set aside
- I'd like the five night counts in a true table with the numbers lined up on a phone. That needs a site-wide component change, and the rows do the job.
- The snow cave would appear under both 9a and 9b in my fix. That repeats a little, but people arrive with one question or the other.

## Still unanswered
- Which issue will hold the shared items: T9, T11's labels, T12 and the single-column timeline?
- On a phone, does the "Counselor guide pages" control cover the heading after a "Find a situation" jump? Still-image tiles can't show that.
- Will requirement 9 be captured again, so that the screenshots match the wording being merged?
