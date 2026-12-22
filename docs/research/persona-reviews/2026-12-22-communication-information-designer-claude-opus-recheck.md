# Theo (information-designer) on communication

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: ef593304
- Basis: the source of every page in the guide, plus 56 of the 109 screenshot tiles, chosen from what changed. I couldn't run a diff, so I took "what changed" from the triage.

## Findings re-checked

- **T1**: resolved. The "with you" row now names the introduction **and** the phone call for 4, and the report for 5. The talk after the sales talk in 2b dropped out (finding 2).
- **T2**: resolved. The line is in the opening paragraph on both pages (`req4-phone-01`, `req6-phone-01`).
- **T3**: resolved for the rows that have one verdict. Three rows where the verdict depends on something still open with an instruction (finding 3).
- **T4**: resolved. "Fair:" and "Not fair:" do the work on a phone too (`req5-phone-03`).
- **T5**: resolved. One bullet now clashes with the box above it (finding 4).
- **T6**: resolved. Both labels say what's behind them.
- **T7**: resolved. The two lists are one, and each requirement appears once in it. "Requirements at a glance" didn't move up on a phone: it starts at the top of `overview-phone-06`.
- **T8**: resolved. Three bullets, each with one subject (`overview-phone-02`).
- **T9**: resolved.
- **T10**: not resolved. I accept leaving the Ask lines off, but the sentence explaining it isn't accurate (finding 1).
- **T11**: not resolved here, and I agree with the decision. It belongs in the shared theme.
- **T12**: disagree with the reason. The rule is in this repo, at `hugo/layouts/partials/mbc/style.html:73`, not in the shared theme. It does affect every counselor guide, so a separate change is fair, but it needs an issue or it will be lost.

## Verdict
I'd use this guide and hand it on as it is. The overview now has one list of what to start first, and most Situations rows can be read by their first two words. What's left is small, and most of it comes from sentences added in this round.

## Findings

### 1. The note about "Ask" says something the pages don't · minor
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:63` "an **Ask** line appears only where the requirement calls for a conversation with you. Where there isn't one, the Scout's work is what counts."
- Theo: 1c is a report to the counselor and has no Ask line, and page 4 tells me to "chat about how it went" without one. The note also sits under "A plan that works", where nobody would look for how the requirement pages work.
- Change: Move it under "Requirements at a glance", above the list, and say: "On these pages, an **Ask** line gives you a question to open a discussion. Where there isn't one, the Scout may still have to present, report or show something to you."

### 2. The event rows leave out two things · minor
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:83` "The story group or the list in 1, and 2, 3, 6 and 9, can be done in a day"; `:84` "the presentation or sales talk for 2"
- Theo: The one-day row places every requirement except 7, so an event planner can't tell if it was forgotten. The next row lists what must happen with the counselor, but not the discussion that 2b requires after the sales talk.
- Change:
  - Line 83, last sentence: "The Scout brings the interview for 4 and the finished piece for 7."
  - Line 84: "the presentation for 2a, or the sales talk **and** the discussion after it for 2b".

### 3. Three "it depends" rows don't say so · minor
- Where: `hugo/content/merit-badges/communication/counselor/req3/index.md:32` "Look at what they wrote."; `req3/index.md:36` "Read them."; `req2/index.md:56` "Ask "What points did you plan to make, and why those?""
- Theo: On `req3-phone-03`, the rows around these open with "Close enough", "Not met yet" and "Still met". These open with a task, and the ruling is in the middle of the paragraph.
- Change: Give conditional rulings their own opener.
  - `req3:32`: "Depends on what they wrote. If it reads aloud at about five…"
  - `req3:36`: "Depends on the card. If you can follow the whole speech from it, it counts…"
  - `req2:56`: "Depends on whether there was a plan. Ask…"

### 4. The order of events is both expected and optional · minor
- Where: `hugo/content/merit-badges/communication/counselor/req8/index.md:18` "the program prepared: who does what, and when"; `:24` "you can't require them:"; `:26` "the order of events"
- Theo: "Who does what, and when" is an order of events. The box says to expect it, and the list just below says I can't require it. I suggested that list, so this one is partly mine.
- Change: Line 26: "the order of events on paper (the Scout can also just tell you who did what, and when)".

### 5. The first bullet on 3 carries an argument · minor
- Where: `hugo/content/merit-badges/communication/counselor/req3/index.md:14` "The pamphlet, explaining this requirement, tells Scouts to use cards and not to write it out word for word."
- Theo: The bullet runs five lines beside a two-line requirement (`req3-desktop-01`). The first thing to check is buried under the reason for it.
- Change: End the bullet at "every point and the ending." Move the pamphlet sentence to the end of the "Only bullet points on a card" row, where the question comes up.

### 6. "Above" points into a section marked 7b · polish
- Where: `hugo/content/merit-badges/communication/counselor/req7/index.md:75` "The rules on whose work it is, above, apply here too."
- Theo: Those rules are under "Before you say yes to posting (7b)". A counselor with a 7c flyer skipped that section because its heading told them to.
- Change: "Fine for the requirement. It needs the owner's permission or a license that allows it, as in "Whose work is it?" under 7b."

### 7. A definition inside a bold row label · polish
- Where: `hugo/content/merit-badges/communication/counselor/req6/index.md:44` "They taught it for a rank, or as a den chief (a Scout who helps lead Cub Scouts)"
- Theo: The label runs three bold lines on desktop and phone (`req6-desktop-02`, `req6-phone-04`), longer than the answer beside it. Labels are what I scan, so the definition belongs in the answer.
- Change: Label: "They taught it for a rank, or as a den chief". Answer: "One lesson can serve both, if it does everything this requirement asks (4.2.3.6). Go through the list above with them. A den chief is a Scout who helps lead Cub Scouts."

## Proposed structure

**Hub.** Its job: get a counselor to the right badge guide. Keep it. This badge's tile note now fits on two lines (`counselors-desktop-01`).
1. Title and lede
2. Counseling basics
3. Eagle-required guides with the count, then other badges
4. Source note

**Overview.** Its job: plan the badge and settle questions that cross requirements. The order is right.
1. Intro and reference links
2. Watch-outs, one subject each
3. Start these first
4. A plan that works
5. Requirements at a glance, with the note about "Ask" above the list
6. Judgment calls in three groups
7. Different Scouts

**Requirement page.** Its job: answer "is this met?" for one requirement.
1. What it is, with any approval or safety line
2. You can't ask for
3. Official text beside "Reasonable to expect", with the reasons kept for Situations
4. At most two helper sections
5. Situations, verdict first, with "Depends on…" as the opener for conditional ones

**Proposal** (shared style, every counselor guide): add `max-inline-size:var(--measure)` to `.mbc-terms dd`. `req6-desktop-02` still shows a line running nearly the full tile.

## What worked
- "Start these first" is one list with one reason: "These depend on other people's calendars, or on your approval." The bold "**your approval**" picks out the two that wait on me (`overview-desktop-02`).
- "Not fair: judges them" sits right under "Fair: says who said what", with the same shop owners in both. That's a real comparison without a new box.
- "The Scout teaches someone one small thing, then works out with you whether they learned it." Page 6 now opens with what's happening before what I can't ask for.

## Blind spot, set aside
- The rule about a parent being there for 4 and 6 is now on the overview and on both pages — a counselor who lands on 4 from a search needs it there.
- I'd like the note about "Ask" on every requirement page — the label explains itself where it appears, so once on the overview is enough.
- I'd still like colored verdict tags — they need a new component, and the words now do the job.

## Still unanswered
- Is there a difference between "Not met", "Not met as written" (7a, 8) and "Not as written" (8, 9)? If not, one phrase would do.
- About how long is each session in "A plan that works"? "Next two or three" gives a count but no length.
