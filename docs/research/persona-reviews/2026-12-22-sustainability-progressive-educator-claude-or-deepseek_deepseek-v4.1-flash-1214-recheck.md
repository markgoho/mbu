# Ines Okafor (progressive-educator) on sustainability

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 8ba0ee58

## Findings re-checked
- **I1 — resolved.** `hugo/content/merit-badges/sustainability/counselor/_index.md:111` "A Scout who reads slowly, or is still learning English. Read the requirement aloud together, and let them answer in their own words." and `:112` now cover both reading level and attention, with a video route into 7.
- **I2 — resolved.** The plan now has four stages (`_index.md:56-59`): 2–6 move to "Middle sessions | Water to stuff | Talk over 2–6, two or three at a time," and the last row says "Take two sittings if the talk runs long." That matches the split I asked for.
- **I3 — resolved (declined part accepted).** `hugo/content/merit-badges/sustainability/counselor/req5/index.md:75` now asks first and only tells if the Scout is stuck, and `req7/index.md:96` asks "Which one could you put in a jar?" before naming the difference. I accept the decision on `req7/index.md:107` "Show them the five stages in the text": the Scout has the business life cycle in mind, so asking them to name stages would reinforce the wrong cycle; showing the product stages is the right correction.
- **I4 — disagree with the decision.** "It drifts past the requirement" treats optional talk as an extra requirement. The guide's own counseling page says "Teach the extra mile, but don't make signing off depend on it" (`hugo/content/counselors/evaluating-requirements/index.md:28`), and the guide already uses optional prompts such as `req7/index.md:135` "You can ask what else might change the temperature over many years, but not require it." I would not put a prompt in every block, but some Situations still stop at a minimum (`req1/index.md:26` "Enough for a definition", `req5/index.md:71` "They count"); one clearly optional "Go further" prompt after those would answer the finding without changing what is signed.
- **I5 — not resolved.** `req7/index.md:44` now asks "What matters more: how many of us there are, or how we live? Why?" The "Why?" gives a short answer one more sentence, but the question is still a forced either/or, and `req7/index.md:114` is still the only follow-up row ("There are too many people" | Ask what those people use). A Scout who answers "how we live" still has no Situations row.

## Verdict
I would use this guide and hand it to the volunteers I train. The changes make it more responsive to the Scout in front of the counselor — reading and attention are named, the pace is lighter, and several Situations now ask before telling. What remains is small: a couple of new lines narrow the routes to understanding more than they need to.

## Findings
### 1. The plan still sends the Scout to "reading" for 7 and 9 · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:57` "Reading for 7 and 9."
- Ines: The plan points a Scout at reading for the two research requirements, while the same guide's Different Scouts bullet (`_index.md:111`) says 7 has the most reading and offers an official video as the way in for a Scout who reads slowly or is still learning English. A counselor copying the plan will miss the route the guide just offered.
- Change: Replace with "Research for 7 and 9 (pages or video)" and change the row label "Home, reading, one outing" to "Home, research, one outing".

### 2. The new Climate example blurs the difference from atmosphere · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req7/index.md:70` "7b: Climate | Keeps places warm, cool, wet or dry enough for the life that's there."
- Ines: The new row explains climate as "keeps places warm, cool, wet or dry," which sounds like the atmosphere row's "blanket that holds heat" (`req7/index.md:72`); then the Situations row at `req7/index.md:96` has to step in to stop Scouts confusing the two. The example should sound like weather over time, not like an atmospheric layer.
- Change: "7b: Climate | The usual weather over years in a place: how warm, wet or dry it is."

### 3. The household-pair row leaves out logs and sketches · polish
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:88` "Each one makes their own list, plan or diagram, and each talks with you (7.0.3.2)."
- Ines: In a badge where 3c is a two-week food-waste log and 4a is a sketch, the list of what each Scout makes omits both. A counselor could accept one shared log or sketch for two Scouts from the same house.
- Change: "Each one makes their own list, log, sketch, plan or diagram, and each talks with you (7.0.3.2)."

## What worked
- `hugo/content/merit-badges/sustainability/counselor/_index.md:111` "Read the requirement aloud together, and let them answer in their own words." — it treats reading as access, not ability.
- `hugo/content/merit-badges/sustainability/counselor/req7/index.md:99` "Tidy sentences that sound borrowed | Pick one: \"Show me where that happens around here.\" One example of their own tells you they understand it." — the borrowed-answer question now has a concrete way to tell understanding from recitation.
- `hugo/content/merit-badges/sustainability/counselor/req5/index.md:75` "Ask what they think it could mean. If they're stuck, tell them: the greenhouse gases that come from what a person does. Then ask which of their eight adds most." — a scaffold that ends in application, not a definition handed over.

## Blind spot, set aside
- Let two Scouts from one household share one food-waste log because the bin is shared — the guide requires each Scout to make their own and talk with you, under 7.0.3.2, so the objection doesn't stand.

## Still unanswered
- How does a counselor run one talk for an 11-year-old and a 17-year-old in the same group class? The group-class row (`hugo/content/merit-badges/sustainability/counselor/_index.md:100`) now covers each Scout discussing their own choices, but not how to pitch one session to both ages.
