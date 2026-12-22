# Ines Okafor (progressive-educator) on sustainability

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 0eb2c0e0

## Verdict
I would use this guide and hand it to the volunteers I train. Its questions start from the Scout's own life and make thinking visible far better than most badge materials I see. The gaps are about stretch and range — fewer kinds of learners than I'd want, and little to do with a Scout who is ready for more — but they are easy to mend without touching the standard.

## Findings
### 1. Different Scouts misses reading level and attention · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:113` "A Scout with special needs. Requirements can't be changed, but how an answer reaches you often isn't fixed: a list can be spoken or photographed, and a discussion can lean on notes or other aids (10.1.2.0)."
- Ines: The "Different Scouts" list covers age, fear, quietness, money, housing and disability, and stops there. It never mentions a Scout who reads slowly or is still learning English, or one who finds a long sitting hard — and those are the two I see most.
- Change: Add two bullets after line 113: "**A Scout who reads slowly, or is still learning English.** Read the requirement aloud and let them answer in their own words; 6b, 7b and 7f carry the most reading." and "**A Scout who can't sit still for long.** Take one requirement per sitting, let them move or hold something, and use the sketching in 2b and 4a."

### 2. The last session packs eight conversations into one sitting · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:60` "Last session | Energy, stuff, the planet | Talk over 5, 6 and 7, then the outing (8a), daily life (8b), the five changes (8c) and the career (9)."
- Ines: That is eight conversations in one sitting, and 7 is the hardest reading in the badge (req7:9) — a younger Scout or a restless one is finished long before the career. A plan that works for a busy counselor has to be a plan that works for the learner, too.
- Change: Split the row: "Energy and stuff | Talk over 5 and 6." and "The planet and living it | Talk over the two options from 7, then 8a, 8b, 8c and 9. Take it over two sittings if the Scout is younger or the talk is long."

### 3. Three Situations answer for the Scout · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req7/index.md:90` "Climate and atmosphere sound the same | Fair. The atmosphere is the air itself. Climate is the usual weather over many years." and `hugo/content/merit-badges/sustainability/counselor/req7/index.md:100` "That's a business life cycle with the same name. Show them the five stages in the text."
- Ines: Here and at req5:75 ("Explain it: the greenhouse gases that come from what a person does") the guide hands the counselor the answer to give, where a question would make the Scout sort it out. "Explain it" for a term the Scout is about to use is a small scaffold; handing over the climate/atmosphere distinction or the five stages does the thinking for them.
- Change: Replace req7:90 with "Fair. Ask 'What is the air made of, and what is a place's usual weather over years called?' Let the Scout sort out the two." Replace req7:100 with "That's a business life cycle with the same name. Ask them to name the stages they can see, then point to the five in the text together." In req5:75 start with "Ask what they think a 'footprint' leaves behind, then name it together."

### 4. Nothing takes a Scout further once they have met a requirement · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:112` "They can go further on trade-offs: \"Who pays for that? Who gains?\" Don't make the sign-off depend on it."
- Ines: The guide says an older Scout can go further, then gives no question to do it with; on the requirement pages a good answer meets "Enough for a definition" (req1:26) or "They count" (req5:71) and the talk stops. Understanding should open out, not just close.
- Change: Add one optional "**Go further:**" prompt to each Expect block, clearly outside the sign-off — e.g. after req1:18, "**Go further:** Who in your community already does this, and what do they need from the rest of us?"; after req3:41, "**Go further:** Which one change would cut the most waste next week, and who has to agree to it?"

### 5. 7d's opening Ask is a forced either/or with one-sided follow-up · polish
- Where: `hugo/content/merit-badges/sustainability/counselor/req7/index.md:44` "**Ask:** \"Is it how many of us there are, or how we live?\""
- Ines: A Scout can answer this in two words, and the Situations only follow up the "too many people" answer (line 107: "Ask what those people use"). It is a good provocation, but the other answer needs somewhere to go.
- Change: Change to "**Ask:** \"What do we do day to day that Earth has to pay for? And what changes if there are more of us?\"" or add a row: "\"It's how we live\" | Ask \"Which part of how we live would you change first, and who would have to agree?\""

## What worked
- `hugo/content/merit-badges/sustainability/counselor/_index.md:107` "A younger Scout. Start with what they can touch: a light switch, a banana, a full trash can." — it starts from the learner's world, not from the requirement list.
- `hugo/content/merit-badges/sustainability/counselor/req3/index.md:31` "**Ask:** \"If there's enough food in the world, why are people hungry?\"" and `hugo/content/merit-badges/sustainability/counselor/req9/index.md:18` "**Ask:** \"What would you be doing on an ordinary Tuesday in that job?\"" — the questions ask for reasoning and imagination, not recall.
- `hugo/content/merit-badges/sustainability/counselor/req1/index.md:24` "They recite \"meets the needs of the present…\" | … Ask \"How would you say that to a younger brother or sister?\"" — it shows how to turn a recited definition into a check for understanding.

## Blind spot, set aside
- A spoken plan should count for 4b (`req4/index.md:68`: "Not met yet. The text says written.") — I would accept the Scout's spoken plan with a short note from them, but written is the requirement's verb, so the objection doesn't stand.
- The "Not met yet" rows feel like a compliance checklist (`req3/index.md:79`: "Not met yet. The baseline comes first…") — they are what keeps a counselor from adding requirements of their own, which the Guide requires, so the objection doesn't stand.

## Still unanswered
- How does a counselor run one talk for Scouts of mixed ages — an 11-year-old and a 17-year-old in the same group class — when the age advice here is written for one Scout at a time?
- What should a counselor do with an answer that is complete but sounds borrowed — e.g. eight tidy sentences for 7b read off a website — when "a sentence each is enough" (req7:26) and no sources are required?
