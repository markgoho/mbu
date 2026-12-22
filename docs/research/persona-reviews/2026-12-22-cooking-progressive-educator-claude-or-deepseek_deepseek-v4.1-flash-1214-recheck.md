# Ines Okafor (progressive-educator) on cooking

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: d1e7d10a

## Findings re-checked
- **I1 — Disagree with the decision.** I accept that an Ask block belongs on a conversation requirement, but the question at 2.a would not ask for a discussion; it would give the Scout a way into the chart. The page still gives two reference tables and no opener from the Scout's own plate (`req2/index.md:16` "**five foods**, so 25 in all"), while `req2/index.md:96` already asks "What else could be in the bowl?" when an answer is thin. Change: put the opener outside the Ask block, under the 2.a expect or in the "Amounts for 2a" introduction: `**Start with:** "What did you eat yesterday? Which of these five groups was each food in? What would you add to one meal to get closer to the chart?"`
- **I2 — Not resolved.** `_index.md:110`, `req1/index.md:81`, and `req1/index.md:85` now ask before telling, but `req1/index.md:82` still ends "Teach five and five." A Scout who learned the older technique still hears the correction without being asked what changed. Change: replace "Teach five and five." with `Ask "What does today's guidance add?" Then show five back blows and five abdominal thrusts.`
- **I3 — Resolved.** `_index.md:87` now has the first reply ask "what they already cook, what they'd like to learn to make" before the calendar and assignments. It doesn't ask what they eat at home, but the Scout's experience is no longer left until later pages.
- **I4 — Not resolved.** `_index.md:143` adds the wait and the first-step prompt, which is the right move in the moment. But `req2/index.md:50` still gives amounts "for someone who needs about 2,000 to 2,200 calories a day" with no signpost to Different Scouts, and a counselor on 2a, 3a or 4a still has to remember the overview. Change: add a one-line pointer under each requirement's Ask or at the top of each page: `For a younger, older, nervous or disabled Scout, see [Different Scouts](../#different-scouts).` Also add the choice option: `or offer two possible answers to choose between.`
- **I5 — Resolved.** `req3/index.md:63` adds the missing probe: `3a: It sounds memorized | Ask "What happens to the food if it's too hot?"` The table still reads as a reference, but it now has a follow-up that tells recall from understanding.
- **I6 — Resolved.** `_index.md:92` ends the final session with "Ask what they want to cook next." The Scout's guide is not named in the row, but the closing turn is there.
- **I7 — Resolved.** `req1/index.md:39` now says "a disease that changes what a person can eat, such as celiac disease or diabetes", dropping the claim that food causes the disease; both types of diabetes fit the new wording.
- **I (open) — Resolved for the two triaged questions.** `_index.md:135` gives the home-meal path with "The adult can be any responsible one: a grandparent, a neighbor, a troop leader." and `_index.md:136` answers the unfamiliar cuisine with "If you don't know the food, let the Scout teach you." The mixed-age group question is still open (see Still unanswered).

## Verdict
Yes, I would still use this guide and hand it to the volunteers I train: the new questions at 1.c and 1.b's cooling row, the 3.a probe, and the "let the Scout teach you" line make it a stronger teaching tool. The old-advice row now gives me two verdicts at once, and 2.a, the 5-and-5 row, and the learner signposts still need a pass. I would hand it on with those marked.

## Findings
### 1. The old-advice row gives two verdicts at once · major
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:110` "Accept either. Ask what they think changed and why, then fill in the rest." and "If an answer could make someone sick by any source, it isn't met yet."
- Ines: The same cell tells me to accept either version when the pamphlet and current advice differ, lists rinsing a roast among those differences, and then says an answer that could make someone sick by any source is not met. With a Scout who says "rinse the roast," I cannot tell whether to accept the old answer and ask why, or hold the requirement; `req1/index.md:85` says "don't hold it against them" and asks where the splash goes, but does not say what to do with the answer.
- Change: Split the verdict in the row: `Accept either for the allergen count and the leftover days. For rinsing raw meat, ask "Where does the splash go?" An answer that still rinses the meat isn't met yet.` And at `req1/index.md:85`, add: `If the Scout still says rinsing is fine, 1c isn't met yet.`

## What worked
- `hugo/content/merit-badges/cooking/counselor/_index.md:107` "If the Scout catches it, it goes back on the heat until it's safe, and that's good cooking." — the guide treats a caught mistake as learning, not failure.
- `hugo/content/merit-badges/cooking/counselor/req3/index.md:63` "3a: It sounds memorized | Ask \"What happens to the food if it's too hot?\"" — a probe that asks for understanding rather than repeating the definition.
- `hugo/content/merit-badges/cooking/counselor/_index.md:136` "If you don't know the food, let the Scout teach you." — the learner is treated as the expert on their own food.

## Blind spot, set aside
- I would cut the expanded fact tables and keep only questions — doesn't stand: a counselor needs a fast check against a Scout's answer, and the tables now sit beside probes (`req3/index.md:63`, `req2/index.md:107`).
- I would let a Scout tell me the steps of first aid for burns instead of acting them out — doesn't stand: 1.b says **show**, and `req1/index.md:80` keeps the bar: "Hand them a towel: \"My hand's been splashed. Show me.\""

## Still unanswered
- How do I run a mixed-age session, an 11-year-old and a 17-year-old together, when one needs scaffolding and the other needs stretching?
- When a Scout's own calorie need is well above or below the 2,000–2,200 band in 2a, how do I check the amounts and serving sizes without adding to the requirement?
