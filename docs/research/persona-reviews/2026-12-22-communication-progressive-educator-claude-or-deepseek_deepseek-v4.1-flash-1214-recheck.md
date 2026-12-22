# Ines Okafor (progressive-educator) on communication

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: ef593304

## Findings re-checked
- **I1 — not resolved (declined); I accept.** The five pages still carry no Ask line (`req3/index.md:13-17`, `req4/index.md:13-17`, `req5/index.md:13-17`, `req7/index.md:13-26`, `req8/index.md:13-20`), and `_index.md:63` now says "an **Ask** line appears only where the requirement calls for a conversation with you." The verbs there are *write*, *give*, *interview*, *deliver*, *show*, *attend*, *share a report* and *lead*; an Ask would imply a talk the text doesn't ask for, and the Situations rows already carry real questions when a gap shows (`req5/index.md:57-60`, `req3/index.md:41-43`). I accept the authoring rule and the overview note.
- **I2 — not resolved (declined); I accept.** Each Ask now asks two questions (`req1/index.md:18` "What surprised you when you added it up? What would you try differently tomorrow?", `req2/index.md:24`, `req6/index.md:20`, `req9/index.md:18`), so the second one does the follow-up's work, and the Situations rows give a way back in for a thin answer (`req1/index.md:48`, `req2/index.md:56`, `req6/index.md:46`, `req9/index.md:41`). Doubling every Ask would make the block harder to scan; this is enough. (The new listening question at `req4/index.md:21` is the exception; it is Finding 2.)
- **I3 — resolved.** `_index.md:55` now opens the first session: "Open with \"When did you last get through to someone? When didn't you?\"" before choosing options and approving. The row title still says "Choose and approve", but the cell now starts from the Scout's own experience, which was the point of the finding.
- **I4 — not resolved (declined); I accept.** Differentiation stays in one place, `_index.md:100-106`, the same spot in every guide, and the overview is in the sidebar on every requirement page as "Overview". I withdraw the request for a line on each page.
- **I5 — resolved.** `req1/index.md:18` now asks "What would you try differently tomorrow?", so the Scout's own ways to improve are talked through rather than only counted in the 1a bullet.
- **I6 — resolved.** `_index.md:58` now ends the last session with "A good last question: \"What can you do now that you couldn't when you started?\"" — the program is still reviewed, and then the meeting turns to what the Scout can now do.
- **I7 — resolved, with one wording slip.** `req3/index.md:33` now asks "What did you most want them to remember? What would help them remember it?" before the Scout adds and gives it again, and `req3/index.md:36` walks a Scout with three words on a card up to the opening, points and ending. Who writes it down is unclear there; that is Finding 1.

## Verdict
Yes, I would still use this guide and hand it to the volunteers I train: the first session now opens with the Scout's own conversations, the last closes on what they can do, and a short speech gets a coaching question instead of a bare verdict. The two slips left are small — "then write down" leaves the writer of the speech unclear, and the new listening question has no way back in if the Scout's answer is short. Fix those and I would recommend it without a caveat.

## Findings
### 1. "Then write down" leaves the writer unclear · minor
- Where: `hugo/content/merit-badges/communication/counselor/req3/index.md:36` "If it's three words, not met yet: have the Scout tell you the speech, then write down the opening, the points and the ending."
- Ines: "then write down" can read as the counselor's own note-taking, which would leave the speech written by you while `req3/index.md:14` says "Written by the Scout". The tell-it-first scaffold is right; the Scout has to hold the pencil.
- Change: "If it's three words, not met yet: have the Scout tell you the speech, then have the Scout write down the opening, the points and the ending."

### 2. The new listening question has no way back in · minor
- Where: `hugo/content/merit-badges/communication/counselor/req4/index.md:21` "You weren't there, so chat about how it went: \"What did they say that made you ask another question?\" The introduction doesn't have to prove it."
- Ines: This is the right question — open, and about the Scout's own interview — but a Scout who answers "nothing" or "they didn't say much" leaves a new counselor with nothing. It is a new prompt with no fallback and no Situations row, while the other questions have a row to fall back on.
- Change: Add to "The interview" Situations: "They can't name a moment they followed up | Ask \"When did you want to ask more? What did you do?\" or \"What did you do while they talked?\""

## What worked
- `hugo/content/merit-badges/communication/counselor/_index.md:55` "Open with \"When did you last get through to someone? When didn't you?\"" — the first meeting now starts from what the Scout already knows about communicating.
- `hugo/content/merit-badges/communication/counselor/_index.md:58` "A good last question: \"What can you do now that you couldn't when you started?\"" — the last meeting ends on what the Scout can now do.
- `hugo/content/merit-badges/communication/counselor/req3/index.md:33` "Ask \"What did you most want them to remember? What would help them remember it?\" They add that and give it again." — a two-minute speech becomes a coaching moment instead of a verdict.

## Blind spot, set aside
- Her wish for an Ask line in every expect block — an Ask on 3, 4, 5, 7 and 8 could imply a discussion the text doesn't ask for; the authoring rule and `_index.md:63` keep the bar honest.
- `hugo/content/merit-badges/communication/counselor/req3/index.md:35` "They made it up on the spot | Not met. The requirement says to write it first." — she would count a strong impromptu speech as visible communication, but the requirement's verb is *write*, and the guide is right to hold the line.

## Still unanswered
- When a Scout's work meets the requirement but sounds rote — a fair report in 5 or a sales talk in 2b that covers the points with little understanding — what should the feedback conversation look like if it can't affect sign-off? The new prompt (`_index.md:105` "What did you change when you saw the audience drifting?") is about a speech's delivery, not understanding in those.
- How should a counselor adapt the public-facing requirements (3, 5, 8) for a Scout with attention or sensory needs, beyond the notes, delivery and daily-life communication aids named on `_index.md:103-106`?
