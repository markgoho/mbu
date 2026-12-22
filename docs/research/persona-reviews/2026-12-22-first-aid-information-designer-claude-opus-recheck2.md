# Theo (information-designer) on first-aid

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: b794dc99
- Basis: source for the overview and all 15 requirement pages, plus 29 screenshot tiles, mostly from the pages that changed. I did not open every tile. The ones I opened match the current source. I made two shell calls to read pages (one failed) before switching to file reads only; they changed no files.

## Findings re-checked

- **T1 to T4, T6, T8 to T12**: still resolved.
- **T5**: not resolved here. I agree with the decision; it belongs in the shared theme.
- **T7**: still resolved. Page 11 no longer has a "differ" section, and the overview's list of linked pages dropped it too (`overview-desktop-05`).
- **T13**: resolved. The opening says "the first two rows", and each row names its own emergency (`req12-desktop-02`). One gap in the handoff between them is finding 1.
- **T14**: resolved. "They're safe to touch" and "don't touch them until the power is off" now sit in separate rows.
- **T15**: resolved on 7b and 9b.
- **T16, and the earlier h3 size finding**: not resolved. I accept keeping it out of this PR, because the rule affects every guide. But this round added the same small headings to pages 2, 3, 7, 10 and 15, so it matters more now. Open an issue, so it isn't only a line in a triage file.
- **T17**: resolved for the format. My suggested wording left a gap (finding 3).
- **T18**: resolved. Moving shared body heat to Situations was the right call.
- **T19**: resolved. The groups work; their labels don't match each other yet (finding 4).
- **T20**: resolved. Both openings are shorter, and nothing is said twice (`req12-phone-01`, `req15-phone-01`).

## Verdict
I'd use this guide and hand it on as it stands. The urgent rows, the split conditions and the grouped situations all do their jobs, on a phone too. What's left is small, and two of the five findings come from wording I suggested.

## Findings

### 1. "Use the next row" drops the 988 step · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req12/index.md:50` "If telling the parent might put the Scout at risk, use the next row."
- Theo: That was my wording, and it sends a stressed reader away from "Stay with them" and 988. The next row has neither, so it reads as a replacement when it should be an addition.
- Change: "If telling the parent might put the Scout at risk, don't. Stay with them, call or text 988 together, and follow the next row too."

### 2. The hands-only answer is hard to find from page 7 · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req7/index.md:86` "breaths are part of the first aid (see [requirement 6](../req6/))"; `req6/index.md:46` "CPR comes up in several lines"
- Theo: The link lands at the top of page 6, and the answer is most of a page down under a label that doesn't mention hands-only. That row also answers two questions in six sentences.
- Change: Link to `../req6/#situations`, and split line 46:
  - "CPR comes up in several lines | One demonstration on a manikin, here or for 7d, covers them if it includes breaths."
  - "Their class taught hands-only CPR | That meets 7d. A drowned person needs air, so for 6e and 6f the Scout shows breaths on the manikin too. A CPR instructor can teach that part; it doesn't take a whole second class."

### 3. Three of the 8a to 8c rows stop before the first aid · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req8/index.md:49` "*Signs:* sore, stiff, weaker, but it still works."; also `:50` and `:51`
- Theo: I said to leave the third line off these, and I missed that 8b asks for first aid. The other four rows have a third part, so these three look unfinished.
- Change: Add the letter to each label ("Strain (8b)", "Sprain (8c)") and a third line to the 8b rows:
  - Strain: "*First aid:* rest, a wrapped cold pack, compression, and raise it."
  - Muscle tear and tendon rupture: "*First aid:* the same as a strain, plus keep the limb still and get medical care."

### 4. The new group headings follow three patterns · polish
- Where: `hugo/content/merit-badges/first-aid/counselor/req7/index.md:76` "Who taught the CPR (7d)" and `:97` "The rest of 7"; `req10/index.md:50` "Choosing and moving"; compare `req15/index.md:57` "15a. The visit"
- Theo: Pages 2 and 15 put the number first, where the eye scans. Page 7 puts it last, and "The rest of 7" (my label) doesn't say what's behind it.
- Change: On 7, use "7d. Who taught the CPR", "7d. The demonstration" and "7a, 7f and 7g. Heart attack and AED". On 10, use "10a to 10d. Choosing and moving". "Any of the wounds" and "Any option" can stay.

### 5. The plan puts all of 6 before the CPR class · polish
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:53` "breathing and unconsciousness (5, 6)"; `:55` "Do CPR with breaths for 6e and 6f at the same time." (`overview-desktop-02`)
- Theo: Someone reading only the second box will plan to finish 6 there. The exception is two boxes later.
- Change: In line 53, write "breathing and unconsciousness (5, and 6 except the CPR)".

## Proposed structure

**Hub.** Its job: get a counselor to the right badge guide. No change.
1. Title and one-line lede
2. General rules for every badge
3. Badge guide tiles

**Overview.** Its job: plan the badge and settle questions that cross requirements. Keep the current order.
1. Intro and watch-outs
2. What sets the schedule, the plan, what to gather, what the Scout chooses
3. Requirements at a glance
4. Judgment calls in four groups, with a larger h3 (**proposal**: changes the shared counselor style)
5. Different Scouts

**Requirement page.** Its job: decide, with the Scout in front of you, whether this requirement is met.
1. Urgent pointer if there is one, setup, then "You can't ask for:"
2. Official text beside "Reasonable to expect"
3. What to listen for: one row per condition, with a lead-in for every part the requirement asks for
4. Where the pamphlet and current training differ, only on pages that have a real difference
5. Situations: urgent rows first, then groups with the number at the front of the heading when the list is long

## What worked
- "The Scout says someone is hurting them, or you suspect abuse" is now its own row, so the label alone gets you to the right answer.
- "6g. Lightning strike" and "6g. Electric shock" put opposite advice in separate rows, with the warning in bold at the start of each first aid line.
- "15a. The visit", "15b. The interview" and "15c and 15d. The research" let a counselor skip straight to the option their Scout picked.

## Blind spot, set aside
- The hands-only rule appears on the overview, page 6 and page 7. — A counselor may land on any of the three, so the repetition helps.
- I'd like groups on pages 8, 9 and 12 too. — Ten rows with numbered labels can still be scanned, and page 12 needs its urgent rows directly under the heading.

## Still unanswered
- "Plan on several sessions" is how many, and about how long is each one?
- What can I print or carry to a practice station?
- With eight Scouts at stations, how do I track who has shown what?
