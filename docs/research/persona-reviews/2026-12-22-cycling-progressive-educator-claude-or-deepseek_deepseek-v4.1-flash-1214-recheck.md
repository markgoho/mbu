# Ines Okafor (progressive-educator) on cycling

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: f2221ca5

## Findings re-checked

- **I1 — Resolved.** The new coaching questions on 4 (`req4/index.md:9`), 5 (`req5/index.md:9`) and 6a1 (`req6/index.md:44`) are open, grounded in the Scout's own ride, and clearly marked as coaching rather than sign-off.
- **I2 — Not resolved (in part); disagree with the decision on 4c.** Req5 now has the adaptive-cycle exception (`req5/index.md:42`), which answers the riding case. But `req4/index.md:84` still says "Borrow one" for a bike with no derailleur and gives no exception; working on a borrowed bike rather than riding it lowers the risk, but does not remove the case where an adaptive-cycle rider cannot borrow one. The new 6b1b row repeats the same gap (Finding 1).
- **I3 — Not resolved (in part).** The older-Scout bullet is there (`_index.md:127`), and it answers that half. But the Scout who reads slowly or loses focus still has no bullet; `req6/index.md:32` only lets the ride report be told, and the new pair routine (`_index.md:113`) assumes one Scout can read the checklist. I disagree that "Telling the report aloud is already on 6" settles the finding: it covers one output, not reading or attention during the sessions.
- **I4 — Not resolved (in part).** On 5, "Which one would you do again differently?" (`req5/index.md:9`) puts the Scout's judgment before yours. On 6a1, the new question (`req6/index.md:44`) is before the ride, not after; the only post-ride prompt is when they missed something (`req6/index.md:139`). A Scout who passes the road test is still never asked what they would keep or change.
- **I5 — Resolved.** The new "A Scout who wants more" bullet (`_index.md:129`) gives three concrete threads and keeps them outside the badge.
- **I (open) — Resolved.** The watching Scout now has a job: "says one thing they noticed" (`_index.md:113`).

## Verdict
I'd use this guide and hand it on: the questions now sit where the Scout's own experience can shape the session, and the waiting Scout has a real job. I'd still want the adaptive-cycle route on 4c and 6b1b, and the Scout's own judgment after the road test. Those are small fixes, not reasons to hold it back.

## Findings

### 1. The adaptive-cycle exception stops at requirement 5 · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:155` "6b1b: The bike has one gear | They need one with gears to show shifting. Borrow one."
- Ines: The new trail situations tell a Scout with one gear to borrow a bike, but the exception you just added on 5 is missing here. A Scout on an adaptive cycle may not be able to borrow a standard geared bike, and the counselor gets no route.
- Change: Add the same sentence from `req5/index.md:42`: "If a Scout with a disability can't ride one with gears, don't press it: ask the council advancement committee."

### 2. "Not every requirement needs one" · minor
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:91` "On these pages, an **Ask** line gives you a question to open the conversation. Not every requirement needs one."
- Ines: You have just put coaching questions in the running text on 4, 5 and 6a1, so telling counselors that not every requirement needs a question works against the model. It also leaves them unsure where the question is on a show page.
- Change: "An **Ask** line opens the conversation on the explain, describe, discuss and tell requirements. On the show and demonstrate pages, the coaching question is in the opening paragraph."

## What worked
- `hugo/content/merit-badges/cycling/counselor/req5/index.md:9` — "Afterward, before you say how it went, ask "Which one would you do again differently?" Both are coaching, not part of the sign-off." It puts the Scout's own feedback before the counselor's verdict.
- `hugo/content/merit-badges/cycling/counselor/req6/index.md:65` — "For the hills, they also tell you **when** they'd sit, crouch or stand." The Scout has to make their reasoning visible, not just perform the move.
- `hugo/content/merit-badges/cycling/counselor/_index.md:113` — "Pair Scouts up: one works on the bike, the other reads the checklist and says one thing they noticed, then they swap." The waiting Scout now has a job that makes their noticing visible.

## Blind spot, set aside
- I'd accept a Scout walking the rocks in 6b2c and explaining the line. — Set aside: 6b2c is a riding test; walking is allowed in 6b2b, not here, and the guide offers an easier patch as the scaffold (`req6/index.md:160`).
- The "coaching, not part of the sign-off" lines read as if the Scout's answers don't inform the decision. — Set aside: they keep counselors from adding requirements; the answers can still shape what the counselor watches for.

## Still unanswered
- After the watching Scout says "one thing they noticed" (`_index.md:113`), what should the pair do with it—should the working Scout respond, or should the watcher ask a follow-up question?
