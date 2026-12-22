# Ines Okafor (progressive-educator) on camping

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 3878630e

## Findings re-checked

- **I1 — resolved (declined; I accept).** The overview now states the convention at `hugo/content/merit-badges/camping/counselor/_index.md:75` — "an **Ask** line gives you a question to open a conversation, where the requirement asks for one" — which matches the shared anatomy. Requirements 3, 4, 7 and 9 use make, help, prepare, show and do, so adding an Ask there would imply more than the text asks.
- **I2 — resolved (declined; I accept).** Different learners are shared-page guidance, and repeating age and ability rows on every requirement page would bulk out the fast reference a counselor reads the night before. The overview is the right home for that section.
- **I3 — resolved (declined; I accept).** The 6d bullets at `req6/index.md:38` ("**Internal:** hugs the back, so it's steadier on rough ground") are what a counselor who doesn't know packs needs in order to judge an answer. The Ask line beneath them ("Which would you want for a rocky trail? For a hot, flat one?") still asks the Scout to reason, so the points can sit in the Expect block without turning the conversation into recitation.
- **I4 — resolved.** `req1/index.md:68` now reads "Ask for something that makes a hazard less serious when it does happen, like a helmet in a fall. That's mitigating. Then let them try again." The Scout reaches the concept first; the counselor names it after.
- **I5 — resolved (declined; I accept).** Pressing every short answer would drift toward a longer bar; the general page says "Correct but short? | Yes. Short isn't the same as incomplete." (`hugo/content/counselors/evaluating-requirements/index.md:75`), and Situations already carry follow-ups where something is actually missing, e.g. `req1/index.md:73` "Ask \"How would you keep that from happening?\"" and `req10/index.md:44` "Ask \"When? What happened?\""
- **I6 — resolved.** `_index.md:113` now adds "If they want more, there's [Backpacking](/merit-badges/backpacking/), [Hiking](/merit-badges/hiking/) or [Wilderness Survival](/merit-badges/wilderness-survival/)" without making sign-off depend on it. Its placement under older Scouts is a small polish point below.

## Verdict
I'd use this guide and hand it on to the volunteers I train. The round-one fixes mostly strengthen the teaching: 1a now draws "mitigate" out of the Scout, 5a asks the Scout to reason about a damp cotton shirt, and the older Scout gets a way onward without making sign-off depend on it. What remains in the changed pages is small: the new Ask convention is looser than the pages it describes, and 5d has no Ask line where the text asks the Scout to explain.

## Findings

### 1. The new Ask rule clashes with 5d and the mixed-verb pages · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:75` "Where the Scout makes, shows or does something, there isn't an Ask line."; `hugo/content/merit-badges/camping/counselor/req1/index.md:35` "**Ask:** \"Your buddy is shivering and has stopped making sense. Show me what you'd do.\""; `hugo/content/merit-badges/camping/counselor/req5/index.md:34` "The list below, and a reason for each. One sentence each is enough."
- Ines: Read literally, the new rule is false for 1c, whose verb is show, and 6a, where the Scout pitches a tent, because both carry Ask lines. Meanwhile 5d asks the Scout to "explain why each item is needed" and has no Ask line, leaving the counselor with the reasons table at `req5/index.md:47-56` and no question to draw the Scout's own reasons out.
- Change: Reword the overview to "An **Ask** line gives you a question to open a conversation where the requirement asks the Scout to explain, describe, discuss or tell. Where it is only to make, show or do something, there isn't one." Add to 5d after line 35: **Ask:** "Which of these did you actually use on a campout, and what would have gone wrong without it?"

### 2. "If they want more" is tucked under older Scouts · polish
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:113` "Don't make the sign-off depend on it. If they want more, there's [Backpacking](/merit-badges/backpacking/), [Hiking](/merit-badges/hiking/) or [Wilderness Survival](/merit-badges/wilderness-survival/)."
- Ines: The onward pointer now exists, but its "they" is an older or experienced Scout; the 11-year-old who lights up at the conservation project or snow camping won't see the pointer as theirs.
- Change: Move the last sentence to its own bullet under Different Scouts: "- **A Scout who wants more.** Point them to Backpacking, Hiking or Wilderness Survival. Sign-off never depends on it."

## What worked
- `hugo/content/merit-badges/camping/counselor/req1/index.md:68` — "Ask for something that makes a hazard less serious when it does happen, like a helmet in a fall. That's mitigating. Then let them try again." The Scout supplies the example; the counselor only names the idea.
- `hugo/content/merit-badges/camping/counselor/req5/index.md:63` — "Ask what happens when it gets damp, from sweat or from rain. Wool or synthetic is the better answer in the cold. If they can say why, one shirt on the list doesn't sink it." A question grounded in the Scout's own list, with reasoning deciding the case rather than a rule.
- `hugo/content/merit-badges/camping/counselor/req3/index.md:34` — "The text doesn't name it, so don't hold the badge for it. Teach it, above all where it's large." Teaching the extra understanding without turning it into a gate.

## Blind spot, set aside
- Wanting a written reflection accepted for requirement 10 — the guide's `req10/index.md:46` "A written answer | Good notes. It says discuss, so talk about it" is right: the requirement's verb is fixed, and a quiet Scout still has to talk it through with the counselor.

## Still unanswered
- When a counselor has to say "not yet" on one of 9a's edge cases now written up on the page (a cabin night, a snow cave, or a four-night trip the counselor counts as long-term), what should the written feedback say so the Scout knows what will count next time? The general page sets the rule, but the camping pages still don't show that conversation.
