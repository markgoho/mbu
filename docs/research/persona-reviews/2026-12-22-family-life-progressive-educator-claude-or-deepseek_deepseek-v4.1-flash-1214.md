# Ines Okafor (progressive-educator) on family-life

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 78a9328d

## Verdict
Yes, I'd use this guide and hand it to volunteers I train: it treats each requirement as a conversation to design, and its follow-ups show a counselor how to make the Scout's thinking visible rather than run a checklist. The questions are strong enough that I want more of them where the page leaves a conversational thread hanging, especially the mid-point check-in over those long 90 days. My one real hesitation is the Scout whose family cannot or will not join in requirements 5 and 6b: the guide has empathy for that Scout in 1 and 7 but no path through the rest.

## Findings
### 1. No path when the family cannot or will not take part in 5 or 6b · major
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:87` "**General answers work.** 1 and 7 can be discussed without a word about the Scout's own home."
- Ines: The section names a death, a divorce, foster care and a youth home as reasons this badge hurts, then offers relief only for 1 and 7. A Scout in a youth home, or whose family won't join a family project or meeting, leaves the counselor guessing whether to wait, go to the unit leader, or record a partial; that's a conversation the guide should help design, not a stall.
- Change: Add a bullet under "When home is hard": "**If the family can't or won't take part in 5 or 6b.** Talk with the unit leader and the family about who counts as family here. 5 still needs family participation and 6b still needs a meeting run by the Scout, with the parent or guardian talk in 6b3. Don't push; record what is met as a partial and come back to the rest when it can happen."

### 2. Requirement 5a has no question · minor
- Where: `hugo/content/merit-badges/family-life/counselor/req5/index.md:18` "**Ask:** "How did you decide who did what? What would you change if you did it again?""
- Ines: The page tells the counselor that 5a, what the project was for, is part of the conversation, yet the Ask hits 5b and 5c and the situations cover only 5b and 5c. The goal is the one part of this conversation left undesigned, so a Scout who says "we just did something fun" gets no follow-up.
- Change: Add a 5a question and a row: `**Ask:** "What was the project for? How did you decide who did what? What would you change if you did it again?"` and `5a: "We just wanted to do something fun" | Ask "What did you hope would be different afterward?"`

### 3. 6a names carrying a meeting out but mostly asks about planning · minor
- Where: `hugo/content/merit-badges/family-life/counselor/req6/index.md:17` "- **Carrying it out:** who leads, how everyone gets a turn, what to do if it gets heated, how to finish"
- Ines: The expectation lists four things about carrying out a meeting, and the Ask probes only arguing; who leads, how the quiet person gets a turn and how to finish go unasked, and a Scout who answers the two questions well can pass without thinking through the rest. That's the heart of 6a, and it's the richest place in the badge for the Scout to do the thinking.
- Change: Extend the Ask or add a follow-up: "Who would lead? How would you make sure everyone gets a turn, even the quiet one? How would you know when to stop?"

### 4. The mid-point check-in is only about the record · minor
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:54` "A check-in partway keeps the record from lapsing."
- Ines: Over 90 days there is one check-in, and the guide mentions it only to protect the record. That is the natural formative moment, and nothing tells the counselor what to ask to see how the Scout is understanding the work or to support a learner who is struggling.
- Change: Add a line to the timeline: "At the check-in ask 'Which chore is hardest to keep up, and why?' and 'What has changed at home so far?' Adjust the list or the support from the answers; don't restart the clock."

### 5. Differentiation stays on the overview · minor
- Where: `hugo/content/merit-badges/family-life/counselor/req2/index.md:17` "**Ask:** "Which of these would your family notice first if you were away for a month?""
- Ines: Every requirement page offers one Ask and no age or ability variation, while the overview's "Different Scouts" section does the work and isn't linked from the pages. A counselor who opens req2 directly gives the same prompt to an 11-year-old and a 17-year-old, and the older Scout's one extension question sits back on the overview.
- Change: Add a short line under each page's Ask, linking to `../#different-scouts`, with one variant where the question leans young: e.g. for an older Scout on 2, "What would you want them to notice about you when you're not there?"

## What worked
- `hugo/content/merit-badges/family-life/counselor/req7/index.md:36` ""One who lets you do what you want" | Don't correct it. Ask "What about a five-year-old who wants to play in the road?" and let them work it out." — this is exactly the move I'd show new counselors: the Scout does the thinking.
- `hugo/content/merit-badges/family-life/counselor/req1/index.md:36` "Their definition isn't yours | It isn't your definition to grade. Ask "Why did you put that in?" and listen for the thinking."
- `hugo/content/merit-badges/family-life/counselor/_index.md:94` "**A quiet or nervous Scout.** Give them the questions a few days ahead, and let them bring notes. Start with something they did, such as the project, before something they feel. After you ask, wait several seconds before you rephrase."

## Blind spot, set aside
- I'd let a Scout reflect on what they learned from a family meeting in place of holding one — doesn't stand: 6b says "**One or more meetings,** run by the Scout" (`req6/index.md:25`).
- The four-item approval check on 4 ("Check four things. If they're all there, say yes", `req4/index.md:23`) rubs against my wariness of checklists — doesn't stand: those four items only restate the requirement's own conditions for an approval the text requires.

## Still unanswered
- Where does the Scout get feedback on how the family talk in 4 or the meetings in 6b went, given that the counselor deliberately does not ask what was said? What should the guide suggest the family do to keep that learning moving?
- What should a counselor do when a family that agreed to take part in 5 or 6b stops responding — go to the unit leader, record a partial, or wait?
