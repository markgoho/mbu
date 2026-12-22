# Ines Okafor (progressive-educator) on camping

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: dc807c77

## Verdict
I'd use this guide. The pages that open from the Scout's last campout and ask a real question show a counselor how to teach, and the Situations show how to tell an answer the Scout owns from one read off a page. I'd hand it on to the volunteers I train, with the caveat that the longest page, requirement 9, never asks the Scout anything.

## Findings

### 1. Four pages have no Ask line, including the longest · major
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:86` "On these pages, an **Ask** line gives you a question to open a conversation." (also `hugo/content/merit-badges/camping/counselor/req9/index.md:9` "most of the hard questions about this badge are here.")
- Ines: The overview promises a question to open each conversation, but requirements 3, 4, 7 and 9 have none; 8d has none either. On 9, where a Scout plans their own 20 nights and a conservation project, the page is all reference tables and met/not-met rulings, so I'm left writing the questions myself.
- Change: Add an Ask line to each of those pages. For 9a: **Ask:** "What's the best night you've spent camping? What made it work?" For 9c: **Ask:** "What did you notice at that place that you'd want to fix?" For 3: **Ask:** "Walk me through your route as if I'm meeting you at the trailhead." For 4a: **Ask:** "Which job on the roster is the one people forget, and why?" For 7a: **Ask:** "What's one thing on your checklist that most people wouldn't think to bring?"

### 2. Different Scouts lives only on the overview · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:122` "**A younger Scout.** Start from the last campout: 'What went wrong? What would you pack next time?' Break the gear talk (5, 6, 8) into short sessions."
- Ines: This is the only place age or ability is accounted for, and it never travels to the requirement pages where the difference matters most. On 9 an 11-year-old with four nights and a 17-year-old with sixteen need different openings, and neither finds one on the page.
- Change: Point to it from each page and add one concrete line where age changes the approach, e.g. in 9 Situations: "A younger Scout with few nights | Count what's already booked together and hold the calendar open; the Scout picks the next campout to aim for." Add at the end of the overview section: "The requirement pages say where age or ability changes the approach."

### 3. Expect blocks hand the counselor the answer list · minor
- Where: `hugo/content/merit-badges/camping/counselor/req6/index.md:38` "**Internal:** hugs the back, so it's steadier on rough ground. Hotter, and it takes care to pack."
- Ines: The 6d bullets, like the 5d essentials reasons, read as the points to hear rather than prompts to draw them out, so a counselor can slide into matching a Scout's words against the list. Six pages' worth of Ask lines are weakened when the block above them supplies the expected answer.
- Change: Reword the 6d bullets as prompts with the trade-off left for the Scout: "**Internal:** ask how it sits on the back and when that helps. **External:** ask what it's good for on a long open trail, and what goes wrong." Add: "Listen for their reasoning in their own words; if they give the list back word for word, ask which they'd choose for a rocky weekend and why."

### 4. "Mitigate" tells the counselor to explain what the Scout could reason · minor
- Where: `hugo/content/merit-badges/camping/counselor/req1/index.md:68` "1a: \"Mitigate\" means nothing to the Scout | Explain the word: making it less serious if it does happen. A helmet doesn't stop a fall. Then let them try again."
- Ines: Here the guide has the counselor supply the concept when a couple of examples from the Scout would reach it first.
- Change: "1a: 'Mitigate' means nothing to the Scout | Ask for something that makes a hazard less serious, like a helmet or a rain jacket. Name that 'mitigate,' then let them try again."

### 5. Ask lines give no follow-up for a right-but-thin answer · minor
- Where: `hugo/content/merit-badges/camping/counselor/req1/index.md:35` "**Ask:** \"Your buddy is shivering and has stopped making sense. Show me what you'd do.\""
- Ines: The Situations tell me what to do with a wrong answer, not how to move a correct one-liner further, so a Scout can pass on the first sentence and I never see the reasoning underneath.
- Change: Add one follow-up after each Ask, e.g. after 1c: "Follow up: 'They're getting drowsier. What changes?'" After 6b: "Follow up: 'How would you know the water was safe to drink?'" After 8a: "Follow up: 'What would make you stop and get an adult?'"

### 6. Nothing carries a Scout past sign-off · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:124` "**An older or experienced Scout.** The bar to sign off is the same. The conversation can go further: \"How would you plan it if you were the only one who'd done this before?\" Don't make the sign-off depend on it."
- Ines: This is the nearest the guide comes to leaving a Scout wanting more, and it stops at one question. For a Scout who lights up at the conservation project or the snow camping, there's no pointer onward.
- Change: Add after that bullet: "- **When the Scout wants more.** Point them to [Hiking](/merit-badges/hiking/), [Backpacking](/merit-badges/backpacking/), [Cooking](/merit-badges/cooking/) or [Environmental Science](/merit-badges/environmental-science/), or the resources on the [Camping guide](/merit-badges/camping/guide/). Sign-off never depends on it."

## What worked
- `hugo/content/merit-badges/camping/counselor/req1/index.md:9` — "Start with the last campout: what could have gone wrong, and what did? Most of 1a and 1b will come out of that story." It starts from the Scout's own experience, and the Scout does the talking.
- `hugo/content/merit-badges/camping/counselor/req6/index.md:26` — "**Ask:** \"Half the patrol has a stomach bug by Sunday. What might have gone wrong?\"" An open question grounded in a real campout; the Scout has to reason it out.
- `hugo/content/merit-badges/camping/counselor/req8/index.md:80` — "Supper burned | It was cooked. Ask what they'd do differently. Nothing says it had to taste good." Failure treated as the lesson rather than a gate.

## Blind spot, set aside
- Wanting a written reflection accepted for requirement 10 — the guide's `req10/index.md:38` "A written answer | Good notes. It says discuss, so talk about it" is right: the requirement's verb is fixed, and a quiet Scout still has to talk it through with the counselor.

## Still unanswered
- When a Scout's answer is "not yet," what should the counselor write down and say so it lands as feedback and gets picked up next time? The guide tells me the rule elsewhere, but not what this conversation sounds like on a camping page.
