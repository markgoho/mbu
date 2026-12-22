# Ines Okafor (progressive-educator) on personal-fitness

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: effced74

## Verdict
I would use this guide and hand it to the volunteers I train: it opens with "The question is what fitness means **to the Scout**, so there's no list of right answers", and its Ask prompts and follow-ups show a counselor how to make the Scout's thinking visible. Where it falls short is that it teaches best in the opening conversations and audits best across the twelve weeks: the plan in 6 and the check-ins in 7 tell a counselor what to verify, not how to draw the Scout out and feed it back. I'd recommend it with a note to bring their own questions for the middle of the badge.

## Findings
### 1. The week 4, 8 and 12 check-ins are due-date audits, not formative conversations · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:9` "Check in around weeks 4, 8 and 12: most trouble here is a test or food log that nobody noticed was due."
- Ines: Twelve weeks is the longest stretch of learning in this badge, and the only guidance for its midpoint contacts is to look for what is missing; a formative check-in would have the Scout read their own log and say what they notice, what got in the way, and what they will try next. As written, the overview's "A short message with an adult copied is a check-in" (`_index.md:69`) makes the counselor a deadline monitor and teaches the Scout only that something was due.
- Change: Add a reusable check-in prompt to the overview's "Suggested session plan" and the top of req7: "Before the log, ask the Scout: What has been easiest to keep going? What got in the way? What do you notice in your log? What one change will you try for the next four weeks? Then look at the log and the assessments together." Add that the Scout's reply in their own words is the point of the check-in, not extra work for sign-off.

### 2. The plan in requirement 6 is never drawn out of the Scout · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req6/index.md:9` "The Scout drafts it and you go through it together **before week 1**."
- Ines: Requirement 6 is the one place the Scout designs their own learning, and the page supplies the six parts, an example week and the rulings but only one open question in the whole page (for a copied plan). "Go through it together" then becomes a six-box check rather than the Scout explaining why each part of their plan is there and which goal it serves.
- Change: Add under "Before you both agree": "Ask the Scout to walk you through one week and say what each part is for and which of their two goals it serves. Ask which day will be hardest and what they will do if they miss it, and what week 9 will look like when the newness is gone. These are questions to think with, not extra conditions for sign-off."

### 3. Choosing the assessments in 4 has no conversation about what they measure · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req4/index.md:9` "This is a decision you make **together**, and it comes first."
- Ines: The page tells the counselor how to run each assessment and who picks which, but never invites the Scout to say what they think each one measures or why they chose one over another. The choice stays a menu instead of a decision the Scout can explain, at the very start of a badge about owning one's own fitness.
- Change: Add an "Ask before you agree" block for 4: "Which of these have you done before? Which do you expect to do best at, and why? What would make you want to retake it in week 4?"

### 4. The guide has no move for "I don't know" or a one-word answer · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req1/index.md:22` "**Ask:** "Think of someone you'd call really fit. What can they do? Now what would make you say it about their mind, or their friendships?""
- Ines: The Situations tables give good follow-ups for specific wrong or partial answers, but nothing for the most common answer a nervous Scout gives: silence or "I don't know". The overview says short answers may be whole answers, but no page models waiting or narrowing the question, so the counselor is left to fill the silence with the answer.
- Change: Add one line under "What to listen for" and to the Situations tables on 1 and 3: "If the Scout says 'I don't know' or gives one word, wait, then narrow it to something they know: 'Think of someone in your family or on a team. What can they do all day?'"

### 5. "What to listen for" gives content, not signs of understanding · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req1/index.md:28` "Physically | Energy for the day and some to spare. Can walk, climb, carry and play without wearing out, and recovers well."
- Ines: The table lists what a right answer contains, which is the content a counselor should hear, not a sign that the answer is the Scout's own; a Scout who repeats a definition from the pamphlet could sound like this row. The page opens by saying there's "no list of right answers", and this table quietly becomes one.
- Change: Add beside the table: "Listen for a person they know or something they do, not a definition. If an answer sounds like the pamphlet, ask 'Who do you know like that?' or 'What can you do now that you couldn't last year?'" Renaming the heading "What a good answer might touch" would also stop it reading as a key.

### 6. "Different Scouts" never reaches the requirement pages and misses attention and nerves · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:105` "A younger or quiet Scout. Short answers in 1 to 3 may be whole answers. Give them the questions a few days ahead. Ask about something they did before something they feel."
- Ines: The overview has one good paragraph for a younger or quiet Scout, but the pages where a counselor is actually sitting with that Scout never mention it, and the list has nothing for a Scout who cannot sit through a long talk or one who is visibly nervous. Differentiation stays a note on the overview instead of part of each conversation.
- Change: Add two bullets under "Different Scouts": "**A Scout who finds it hard to sit through a long talk.** Split 1 and 3 across two short sessions. Start with something they do, and let them jot notes or answer while moving." and "**A nervous Scout.** Send the questions ahead, let them rehearse with a parent, and don't fill the silence for them." Put a pointer to "Different Scouts" under the title of req1 and req3.

### 7. A parent answering for the Scout is handled only at the end, in 7d · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:100` "The parent answers | Turn back to the Scout: "What did you notice?""
- Ines: The guide has the right move in the final conversation, but not in requirements 1 to 3, where the Scout's own sense of fitness, health and habits is the whole point. In those conversations a parent's answer goes unchallenged, and the Scout's understanding stays invisible.
- Change: Put the 7d row in a shared note on the overview: "If a parent answers for the Scout, turn back: 'Let's hear it in your words first, then your parent can add.'" Repeat it in the Situations tables for 1 and 3.

## What worked
- `hugo/content/merit-badges/personal-fitness/counselor/req1/index.md:9` "A good first conversation. The question is what fitness means **to the Scout**, so there's no list of right answers." — starts from the learner rather than a definition to recite.
- `hugo/content/merit-badges/personal-fitness/counselor/req3/index.md:60` "**Ask:** "What do you do at home that people would miss if you stopped?"" — an open question grounded in the Scout's own life, the kind I'd borrow for a training session.
- `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:44` "**Ask:** "Which week did you nearly quit? What got you to the next one? What will you keep doing?"" — makes the Scout's experience and persistence the subject, not the log.

## Blind spot, set aside
- I would let a Scout show their understanding of 1 or 3 with a drawing, a video, or a peer discussion instead of talking with me — doesn't stand: requirement 1 says "Explain to your counselor" and requirement 3 says "Do the following with your counselor", and the guide rightly keeps to that setting.
- The Situations tables read like checklists, and I'd rather each one open a conversation than end in "Not yet" — doesn't stand on its own: those rows hold a counselor at the requirement's own boundary, no more and no less. My findings ask for more questions alongside them, not for the rulings to go.

## Still unanswered
- When a Scout's answer in 1 or 3 is clearly a parent's words, how can a counselor tell whether the Scout has made the idea their own without turning the conversation into a test of the family?
- How much silence should a counselor allow after an open question, and how should they rephrase for a Scout who freezes without answering for them? The guide tells counselors to ask, but not how to wait.
