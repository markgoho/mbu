# Ines Okafor (progressive-educator) on lifesaving

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 4604706d

## Findings re-checked

- **I1 — No Ask line on shown-only requirements: Disagree with the decision.** The authoring rule against Ask lines on show/demonstrate verbs is real, but the new overview sentence itself calls a question after a try "good coaching," so a post-try prompt outside the expectation would not add to the text. The performance pages still leave the counselor to invent that question.
- **I2 — Myth rows lecture: Resolved.** The heatstroke row now asks "What would make you call 911?" before confirming the sign, and the jellyfish row asks what else they could try before giving the treatment; keeping the paper-bag row as a direct safety correction is a fair exception.
- **I3 — Boat-rescue question only after watching: Resolved.** `req6/index.md:20` now sets the look-for question before the video, and the after-viewing Ask stays for the follow-up.
- **I4 — Peer observer only says what went well: Resolved.** The observer's job now includes "one thing to try next."
- **I5 — Age left out of the talking: Resolved.** `_index.md:140` starts the younger Scout's talks from familiar water, and `:144` gives the older Scout an extra why question while keeping the bar the same.
- **I6 — Escape's why told, not asked: Resolved.** `req12/index.md:38` now asks "Where does a drowning person never want to go?" and leaves the Scout to answer "Down."

## Verdict

I would use this guide and hand it to the volunteers I train: the fixes now ask before correcting on the myths, give the peer observer a next step, and give younger and older Scouts different ways into the talk. The performance pages still leave the follow-up question to the counselor's invention, and the new overview sentence says shown-only requirements ask for no talk when several of them require the Scout to speak to the subject. Fix those two small things and I would recommend it without caveats.

## Findings

### 1. The post-try question lives only in the overview · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:92` "A question after a try, such as "Why did you stop there?", is still good coaching."
- Ines: The overview now names a post-try question, but six of the seven demonstration pages I flagged (2, 4, 5, 8, 11, 13) still model none; only 12 gained one. A counselor on the requirement page has to invent the follow-up, so the performance half still tends toward box-ticking.
- Change: Keep Ask lines for talking verbs, but add one short post-try prompt to each demonstration page, outside the expectation block and not a sign-off condition. For example: req 8, "After the try, ask: 'Why did you stop where they couldn't reach you?'"; req 11, "After the try, ask: 'Why does the hold start from behind?'"; req 13, "After the try, ask: 'What are you checking when you splash?'"

### 2. "Only shown" pages do not all "ask for no talk" · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:92` "Requirements that are only shown don't have one, because the text asks for no talk."
- Ines: Requirements 8, 11 and 13 each say "Speak to the subject," so what they lack is a conversation with you, not talk itself. Saying they ask for no talk hides that speaking is part of what the Scout is demonstrating.
- Change: "Requirements whose verb is only *show* or *demonstrate* don't get an Ask line, because the text asks for no conversation with you. Some still have the Scout speak to the person; those pages say so. A question after a try, such as 'Why did you stop there?', is still good coaching."

### 3. The peer observer's next step has no model · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:123` "one watches and says one thing that went well and one thing to try next."
- Ines: Giving the observer a next step is the right scaffold, but a Scout giving peer feedback for the first time still needs to hear what "help, not criticism" sounds like. Left unmodeled, "one thing to try next" can land as "you did it wrong."
- Change: Add one line after the row: "Before the first round, model the next step: 'Next time, say "I'm here to help" before you reach for them.'"

## What worked

- A myth now starts with a question before the correction: `hugo/content/merit-badges/lifesaving/counselor/req17/index.md:47` "A myth. Ask what else they could try, then give them vinegar or hot water."
- The third Scout gets formative feedback to give: `hugo/content/merit-badges/lifesaving/counselor/_index.md:123` "one thing that went well and one thing to try next."
- The Scout now supplies the reason for going under: `hugo/content/merit-badges/lifesaving/counselor/req12/index.md:38` "Ask "Where does a drowning person never want to go?""

## Blind spot, set aside

- I would accept a Scout's clear explanation in place of the physical demonstration on pages 8, 11 and 13 — that is my documented blind spot; the requirement verbs are fixed, and the guide is right to hold to them.
- The "You can't ask for" lines and the glance table still read to me like compliance checklists — the Guide's "as written, no more and no less" makes them a protection for Scouts, not a barrier to questions.

## Still unanswered

- What should a counselor do when a Scout answers an open question with "I don't know" or a one-word answer, and no Situations row matches? The guide gives follow-ups for named short answers, and now for a try, but not a general way to wait, prompt, or move on.
- The age bullets now say where to start, but still do not show what a good answer sounds like from an 11-year-old beside a 17-year-old.
