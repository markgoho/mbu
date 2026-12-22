# Ines Okafor (progressive-educator) on environmental-science

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: e6f073fc

## Verdict
Yes, I would use this guide and hand it to the volunteers I train. Its questions start from places and choices Scouts know, and its handling of "not met yet" treats assessment as feedback rather than a gate. It is weaker on learners who struggle with reading or attention, on group talk, and on closing the badge with reflection.

## Findings

### 1. No guidance for reading load or attention · major
- Where: `hugo/content/merit-badges/environmental-science/counselor/_index.md:113-117` "**A younger Scout.** ... **A Scout with special needs.** Requirements can't be changed, but how the work is done often isn't fixed: notes can be photos, drawings or a voice recording, and a report can be spoken (10.1.2.0)."
- Ines: This section names younger Scouts, quiet or nervous Scouts, Scouts who already know the material, Scouts who can't get outdoors easily and Scouts with special needs, but not the two differences this badge's reading and multi-week tasks will meet most often: reading load and attention. Without a scaffold for either, a counselor is left to say "not met yet" to a Scout who is capable but overwhelmed.
- Change: Add two bullets under Different Scouts: "**A Scout who finds reading hard.** Point them to the short videos on the badge page and one plain-language source; let them draft in a voice note or a few sentences first." "**A Scout who loses focus on long tasks.** Break 2a into short sits across the two days, 7a into one habit at a time, and 9 into one species before the second, with a check-in between."

### 2. The younger-Scout bullet has the counselor explain and steer · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/_index.md:113` "Plain words are enough: 'Plants feed the bugs and the bugs feed the birds.' Steer them toward options they can see and touch: 3a, 5b, 7a, 8b. The choice is still theirs."
- Ines: This reads as the counselor supplying the plain-words explanation and steering the youngest Scouts toward options, when the Scout should be the one putting the idea into their own words and saying what drew them in. The next page tells the counselor to do exactly that with a memorized definition (`req1/index.md:32`), so this bullet undercuts the guide's better instinct.
- Change: Use: "**A younger Scout.** Ask them to say it in plain words, the way they would tell a friend: 'Plants feed the bugs and the bugs feed the birds.' Ask what they have noticed outdoors; 3a, 5b, 7a and 8b are easy to see and touch. The choice is still theirs."

### 3. A group class gets no facilitation moves · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/_index.md:105` "A group class | Fine for teaching. Have Scouts teach each other the option they picked. Then each Scout discusses each requirement with you personally (7.0.3.2). Being in the room doesn't meet it."
- Ines: The moment there is a room full of Scouts, the guide gives one move—have them teach each other—and then falls back on the individual discussion rule. A counselor gets no way to make each Scout's thinking visible, keep one confident Scout from answering for the group, or help Scouts build on one another's ideas.
- Change: Add to that row: "Before the discussion, each Scout writes or sketches a one-line answer and compares it with a partner; then one Scout restates another's idea before adding to it. These are teaching moves, not extra requirements; each Scout still discusses each requirement with you personally (7.0.3.2)."

### 4. The plan never schedules the return to requirement 1 · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/req1/index.md:9` "A good way to open the badge, and worth returning to at the end. The answer often gets better."
- Ines: The guide names returning to requirement 1 as part of the learning, but the plan's last session (`_index.md:70`: "Whatever is open | Often 10 and 11, and a report that was waiting for a troop meeting.") leaves no room for it. A counselor following the plan ends by clearing leftovers, which is the checklist ending this guide otherwise avoids.
- Change: Replace the last timeline row with: "Last session | Revisit and finish | Have the Scout reread their answer to 1 and say what they would add or change now, then finish whatever is open. Ask what they want to find out next."

### 5. The patrol report is treated as a gate, not a chance to teach · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/req6/index.md:73` "They did the report but haven't presented it | Not met yet. Leave it open and sign off the rest. Five minutes at the next patrol or troop meeting finishes it."
- Ines: Presenting to the patrol or troop is the one moment a Scout makes their thinking public, and the guide reduces it to the last five minutes needed for sign-off. Nothing helps the counselor coach the Scout to choose what matters for that audience, invite questions, or leave them curious.
- Change: Add a note after the report rows: "Before they present, ask: 'What do you want your patrol to remember? What question will you leave them with?' Afterward: 'What did they ask that you didn't expect?' These are coaching questions, not extra evidence."

### 6. The career-interest conversation is thin on requirement 11 · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/req11/index.md:21` "**Ask:** 'What would the first job on that path look like? Would you want it?'"
- Ines: The requirement ends with the Scout asking whether this career is for them, but the page offers one question and, if the answer is no, "Ask why, to keep the talk going" (`:32`). A Scout who says yes because the pay looks good, or because a parent liked the idea, is never asked what part of the work they would enjoy or find hard.
- Change: Add to Situations: "'Yes, because it pays well' | Ask 'Which part of the day-to-day work would you enjoy? Which would you find hard?'" and "'Only a parent's or counselor's suggestion' | Ask 'What would you want to find out for yourself before you chose it?'" Also add to the Ask: "Which part of that work would you want to do every day?"

## What worked
- `hugo/content/merit-badges/environmental-science/counselor/req1/index.md:32` "A memorized definition | Ask 'How would you say that to a younger brother or sister?' The text says *in your own words*."
- `hugo/content/merit-badges/environmental-science/counselor/req7/index.md:65` "They missed a day | Look at whether they kept at it for the week. One slip is something to talk about, not a reason to start over."
- `hugo/content/merit-badges/environmental-science/counselor/req3/index.md:70` "3a: Only one card, or nothing on it | It's still a test. Ask 'What does an empty card tell you? What would you change?' The result doesn't have to be the expected one."

## Blind spot, set aside
- The "You can't ask for" lists on every page feel like the checklists I distrust — but they limit what a counselor may add, not what the Scout must bring, and each one sits beside a question that opens the conversation rather than closing it.

## Still unanswered
- What should I say when a Scout's answer is factually complete but holds none of their own thinking, and one follow-up does not open it up?
- How can I invite a Scout to revisit requirement 1 without making the revision feel like a re-test?
- What does a good group conversation look like when the Scouts in the room have chosen different options?
