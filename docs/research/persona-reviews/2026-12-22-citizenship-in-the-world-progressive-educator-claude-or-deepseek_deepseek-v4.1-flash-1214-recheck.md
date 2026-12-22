# Ines Okafor (progressive-educator) on citizenship-in-the-world

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 777ff936

## Findings re-checked

- **I1 — Declined (telling understanding from recitation) — Disagree with the decision.** I accept that the general rule belongs on Evaluating Requirements and that a new-case task cannot be something a counselor requires for *explain*. But the reason given — that checking for recitation is "more than *explain* asks" — does not hold for a follow-up: the shared page already bars "Textbook wording" for *explain* (`hugo/content/counselors/evaluating-requirements/index.md:40`) and says "Ask a follow-up question." (`:56`). The guide's only cues are still `_index.md:82` "If the answers are copied or one word long, ask about them." and `req1/index.md:25` "Which part of that do you really believe?", so a fluent memorised answer passes. If the cue belongs on Evaluating Requirements, it should go to an issue for that page rather than be declined.
- **I2 (with H1) — Fixed (new Ask; label split declined) — Resolved.** `req1/index.md:17` now asks "When somebody says 'citizen of the world', what does that mean to you?", which asks for the Scout's own meaning and no longer invites what the page bars. I accept the declined split: "**You can't ask for:**" is shared with the citizenship-in-the-nation, citizenship-in-the-community, cybersecurity and personal-management guides.
- **I3 — Fixed on most (stacked Asks) — Not resolved.** 1, 2, 4b, 6 and 7d are single questions now, but `req3/index.md:18` still asks two in one breath: "What does it want, and who else has a say in whether it gets it?" — against the overview's own `_index.md:97` "Ask one question at a time". Split it: "**Ask:** "Pick one country in this story. What does it want?" **Then:** "Who else has a say in whether it gets it?""
- **I4 — Changed (7c preparation) — Resolved.** The new row at `req7/index.md:96` "Suggest they bring a question on each of the four, and something to share about their own life." gives the Scout a way to prepare, and `req7/index.md:38` "What did they tell you that you'd like to try, or see?" gives the conversation somewhere to go afterward.
- **I5 — Declined (stretch question on every page) — Resolved (decision accepted).** The overview keeps its extension question at `_index.md:100` "If you wrote one rule every country had to follow, what would it be?", and 5b and 5c do have questions in their Situations rows (`req5/index.md:57`, `req5/index.md:72`). Keeping optional prompts off requirement pages keeps the bar clean.
- **I6 — Fixed (4b and younger Scouts) — Resolved.** `req4/index.md:9` now says "follow one product, such as a pair of shoes, through the five terms together first.", which addresses understanding rather than whether the paragraph was read.
- **I7 — Fixed (reading or sitting still hard) — Resolved.** `_index.md:98` now reads "Split the talks up. Start from a map or a news photo, read the requirement aloud, and let them point while they explain."
- **I8 — Fixed (examples all differences) — Resolved.** The new `req2/index.md:38` row "Canada | Similar: citizens vote, serve on juries and pay taxes, and a charter of rights protects speech and religion. Different: Canada has no military draft registration." models both halves.
- **I9 — Declined (ask before telling "accredited") — Resolved (finding withdrawn).** My premise was wrong: requirement 6a says "accredited", not "credentials" (`hugo/data/merit-badges/citizenship-in-the-world.json:347`), so there is no clue in the requirement to point to. `req6/index.md:48` giving the word's meaning and then asking the Scout to explain how it happens is fine.

## Verdict
I would still use this guide and hand it to new volunteers: the new Asks start from what the Scout thinks, and the reading-and-attention bullet and the 7c preparation row are real teaching moves. Recitation is still the gap I cannot let go of — the guide catches a copied answer by how it looks, not by what the Scout can do with the idea — and the 3a Ask and the new requirement 2 Ask need another pass. Fix those three and I would recommend it without caveats.

## Findings
### 1. Requirement 2's new Ask steers toward becoming a citizen there · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req2/index.md:18` "If you became a citizen there, what would be the same as here, and what would be different?"
- Ines: Framing the comparison as *becoming* a citizen there invites the Scout to talk about that country's naturalization rules — the one topic `req2/index.md:11` bars ("or how the other two countries grant citizenship") — and it names one country where the requirement and the expect card ask for two.
- Change: "**Ask:** "Pick one of your two countries. As a citizen there, what would be the same as here?" **Then:** "What would be different?""

## What worked
- The new opening Ask starts from the Scout's own meaning: `req1/index.md:17` "When somebody says 'citizen of the world', what does that mean to you?"
- The 7c preparation and follow-up pair makes the visit two-way: `req7/index.md:96` "Suggest they bring a question on each of the four, and something to share about their own life." and `req7/index.md:38` "What did they tell you that you'd like to try, or see?"
- The reading-and-attention bullet is practical: `_index.md:98` "Start from a map or a news photo, read the requirement aloud, and let them point while they explain."

## Blind spot, set aside
- Wanting a new-case question asked as part of an *explain* check — it can be invited as a follow-up, never required; the bar stays "Their own words, spoken or written." (`evaluating-requirements/index.md:40`).
- Wanting 5b's five types explained rather than named — `req5/index.md:20` "Naming them is enough, from memory or from notes." follows the requirement's verb *name*.

## Still unanswered
- When a quiet Scout says "I don't know yet", the guide says come back to it (`_index.md:97`), but not how long to wait or when to stop and change the question, the country or the option.
