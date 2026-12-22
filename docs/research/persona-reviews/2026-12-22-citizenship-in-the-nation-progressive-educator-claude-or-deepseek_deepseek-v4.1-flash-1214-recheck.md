# Ines Okafor (progressive-educator) on citizenship-in-the-nation

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: feffba3d

## Findings re-checked
- **I1 — not resolved (declined); I disagree.** Every expect block still puts the answers before the Ask: `req1/index.md:14-19` lists "What it is", "What it does", "What principles it reflects" and "Why it's important" before `**Ask:** "What might go wrong in a country with no constitution?"` (line 19). A shared block order is a reason the component won't move; it isn't a reason the guide couldn't head the bullets "What to listen for" or give the question its own lead-in before the box.
- **I2 — resolved.** `_index.md:82` now says "**A Scout who already knows this.** The bar to sign off is the same at any age. The conversation can go further: \"If you could add one amendment, what would it be?\" ... Don't make the sign-off depend on it." The extension is no longer filed under "older Scout"; I accept dropping the per-page prompts.
- **I3 — not resolved on the page, declined; I accept the reason.** The first-session plan now asks "what they'd most like to tell Congress" (`_index.md:49`), which is the opening question I wanted, but `req8/index.md:13-17` still goes from the names and letter form straight to Situations with no Ask. I accept the authoring rule that *name*, *write* and *show* take no Ask.
- **I4 — resolved.** `_index.md:81` now says "Ask one question at a time, then wait. \"I don't know yet\" is an honest answer: come back to it." Wait time is on the page; its length and reach are Finding 3.
- **I5 — resolved.** `req3/index.md:66` adds "3c: The Scout knows only the veto | A good start, and one of six. Have them draw a triangle with a branch at each corner, and take one side at a time: \"What can Congress do back?\"" The scaffold is concrete; I accept that the rail already links the overview.
- **I6 — not resolved (declined); I agree it doesn't belong here, but the gap is still open.** A worked exchange isn't specific to this badge; the Evaluating Requirements page (`hugo/content/counselors/evaluating-requirements/index.md`) still offers a flow and a "Met when" checklist, but no Scout-counselor exchange showing a follow-up at work.
- **IA — resolved.** `_index.md:67` now says "Teaching the group is fine: sort powers into the three branches, or have pairs explain a check to each other. ... With a big group, spread those talks out, or record a partial." The personal talk at an event has a shape and an out.
- **IB — resolved.** `_index.md:83` now says "A Scout who uses a screen reader, text-to-speech or voice-to-text in daily life can use it here too: for the news, the speech and the letter (10.1.2.1)."
- **IC — resolved.** `req4/index.md:36` now ends the "In God We Trust" row with "Ask \"What does 'out of many, one' say about this country?\""
- **I (open), follow-ups before "not met yet" — declined; I accept it.** A fixed number would be a rule the Guide doesn't have, and the Situations rows already model one follow-up per case. The question stays open, but I wouldn't invent a count.
- **I (open), wrong facts in the letter — resolved.** `req8/index.md:50` now says "Before it goes, ask \"Where did you find that?\" and let the Scout check. The requirement asks for their views, so a mistake doesn't undo a letter already sent." That keeps the Scout's view as the thing that counts.

## Verdict
Yes, I would still use this guide and hand it to the volunteers I train: the wait advice, the group-teaching method, the 3c triangle scaffold and the any-age extension question all make the teaching more deliberate than the first draft. I would still put the opening question before the expected answers, and I would settle whether a written explanation can satisfy *tell* and give wait time a length a new counselor can use. With those wording fixes, this is a guide I would trust a new counselor to teach from.

## Findings
### 1. The worksheet row contradicts *tell* in writing · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:73` "Fine for what's listed (the six purposes, the three branches), and for an explanation written in the Scout's own words." … "It never replaces *discuss* or *tell*, and you can't require one (7.0.4.8)."
- Ines: The same row invites an explanation written in the Scout's own words and then says it never replaces *tell*, while Evaluating Requirements tells the counselor that *tell* can be "Their own words, spoken or written" (`hugo/content/counselors/evaluating-requirements/index.md:40`). A Scout who writes out what they learned for 7a gets one answer from the verb table and another from this row.
- Change: "A filled-in worksheet never replaces *discuss*, and you can't require one (7.0.4.8). For *tell*, a Scout's own explanation can be spoken or written, as on Evaluating Requirements."

### 2. The 3c triangle reads against the page's "drawn chart" bar · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req3/index.md:66` "3c: The Scout knows only the veto | A good start, and one of six. Have them draw a triangle with a branch at each corner, and take one side at a time: \"What can Congress do back?\""; `req3/index.md:9` "**You can't ask for:** ... or a drawn chart."
- Ines: The scaffold is the right move, but it says "Have them draw" on a page whose first block bars a drawn chart, and whose Situations table says "Boxes and arrows alone don't explain anything" (`req3/index.md:70`). A cautious counselor may skip the triangle or treat the finished drawing as the answer.
- Change: "With the Scout, sketch a triangle on scratch paper, a branch at each corner, and take one side at a time: 'What can Congress do back?' The sketch is a thinking aid, not a chart they hand in."

### 3. "Then wait" gives no length and never reaches a Situations table · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:81` "Ask one question at a time, then wait. \"I don't know yet\" is an honest answer: come back to it."
- Ines: The wait is on the overview now, which is progress, but "wait" gives a new counselor no sense of how long, and no requirement page's Situations table has a row for a Scout who goes quiet. Mid-conversation is exactly when a counselor reads those tables, and that is where the silence gets filled.
- Change: "Ask one question at a time, then count to five before you rephrase or answer for them. 'I don't know yet' is an honest answer: come back to it." Add one row, e.g. to `req4`'s Situations: "The Scout goes quiet | Wait. Then ask 'What part of that is clear so far?'"

## What worked
- `_index.md:67` "Teaching the group is fine: sort powers into the three branches, or have pairs explain a check to each other." — the group-instruction row now has a teaching method, not only the rule that each Scout answers personally.
- `_index.md:82` "The conversation can go further: \"If you could add one amendment, what would it be?\" ... Don't make the sign-off depend on it." — the extension is for any age and clearly outside the bar.
- `req4/index.md:36` "Ask \"What does 'out of many, one' say about this country?\"" — the "In God We Trust" row now ends in an open question rather than a fact to accept.

## Blind spot, set aside
- Letting a Scout use a podcast for requirement 5 or hand in an essay for requirement 4 — the requirement's verbs are fixed ("Watch … or read", "Discuss"), and access needs now route through the special-needs note (`_index.md:83`).
- Wanting a "Go further" prompt on every requirement page — the Different Scouts row now gives one for any age and keeps it off sign-off (`_index.md:82`), enough to show the counselor the move.

## Still unanswered
- In a mixed-age group at a merit badge university, what does a counselor do when an 11-year-old and a 17-year-old are working on requirement 3 together? The Different Scouts notes now cover both ages, but still one at a time.
- When a wrong fact is caught before the letter goes, does the Scout's view still go as written if they stand by it? The new row addresses only a letter already sent (`req8/index.md:50`).
