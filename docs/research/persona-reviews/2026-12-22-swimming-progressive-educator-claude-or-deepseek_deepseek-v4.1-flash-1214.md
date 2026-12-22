# Ines Okafor (progressive-educator) on swimming

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 2129abc5

## Verdict
I would use this guide in the training room and hand it to volunteers, because it mostly treats requirements as conversations: it opens with open questions, names recitation when it hears it, and supplies follow-ups for short answers. The strokes and the in-water demonstrations still read mostly as a counselor's checklist, and a Scout whose body works differently gets one general sentence on the overview instead of help on the water pages. Fix those and I would recommend it without qualifiers.

## Findings

### 1. Requirement 3 is a checklist with no question to the Scout · major
- Where: `hugo/content/merit-badges/swimming/counselor/req3/index.md:21` "3a. Front crawl | A steady flutter kick from the hips. One arm pulls while the other recovers over the water. The head turns to the side to breathe, and they breathe out underwater."
- Where: `hugo/content/merit-badges/swimming/counselor/_index.md:117` "A younger or smaller Scout. The distances don't change, and no swim is timed. Teach one part of a stroke at a time."
- Ines: This is a fine list of cues for me, but the page asks the Scout nothing; I can tick every line while the Scout never thinks about their own stroke. The overview's line about younger Scouts never reaches this page, so an 11-year-old and a 17-year-old get the same list.
- Change: Add an intro above "What to look for": "Before each stroke, ask the Scout: 'What are you working on in this one?' After it: 'What did you notice? Which part felt strongest?' Pick one line from the list below as the next thing to practice. Their answer is for coaching, not for sign-off." Add: "For a younger or newer Scout, work on one cue at a time."

### 2. Different bodies are addressed only for strokes · major
- Where: `hugo/content/merit-badges/swimming/counselor/_index.md:120` "How a Scout does everyday tasks is how they complete a badge (10.1.2.2), so a stroke can look different on a different body."
- Where: `hugo/content/merit-badges/swimming/counselor/req3/index.md:49` "How the Scout moves in daily life is how they do it here (10.1.2.2). Judge the parts of the stroke their body can make. The Scout and parent can tell you what works."
- Ines: The principle is sound, but it is worked out only for strokes; on rescues (5), the life jacket (6c) and the dives (7, 8) a counselor with a Scout whose body works differently has no scaffold, and the only next step named is another badge or the council committee. The "Different Scouts" section sits on the overview with no pointer from the water pages.
- Change: Add a short note to 5, 6c, 7 and 8 that mirrors the requirement 3 row: "Judge the parts of the skill the Scout's body can make (10.1.2.2). Ask the Scout and parent what works. Time, a quieter pool and visual signals are yours to add; the requirement itself stays the same." Link `#different-scouts` from each requirement page.

### 3. Requirement 1b offers one scenario and a prevent-and-treat table · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req1/index.md:26` "**Ask:** "Your buddy climbs out shivering and can't work the zipper on a jacket. What's going on, and what do you do?""
- Where: `hugo/content/merit-badges/swimming/counselor/req1/index.md:46` "These are the main points, not a script."
- Ines: Part 1a opens with an open question that makes the Scout connect rules to a real lake; 1b gives one scenario (hypothermia) and then a ten-row prevent-and-treat table, which is easy to turn into a question-and-answer drill. Nothing tells me to begin with what the Scout has already seen, and there is no situation row for answers that sound recited.
- Change: After line 24, add: "Start where the Scout is: 'Which of these have you seen happen, at a pool or the beach? What happened?'" In "Situations," add: "1b: The answers sound recited or copied | Not yet. Ask them to explain it to a younger Scout who has never heard of it: 'What would you tell them to do?'"

### 4. The line rescue steps never ask why · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req5/index.md:51` "1. The loop goes over the rescuer's head and **one shoulder, and under the other arm.** Never around the neck."
- Where: `hugo/content/merit-badges/swimming/counselor/req5/index.md:57` "Walk through it on the deck first. If the line tangles or the tender starts to slide, stop and set it up again."
- Ines: The steps are clear and the deck rehearsal is good practice, but nothing asks the rescuer or tender why the method is shaped this way. A Scout who understands why the loop goes under one arm and why the tender pulls steadily can fix a setup that is going wrong on the day; one who is only told each step cannot.
- Change: Before line 57, add: "Before the drill, ask the rescuer: 'Why does the loop go under one arm and not around your neck?' Ask the tender: 'What would happen if you jerked the line?' Use their answers to fix the setup; the sign-off is still the demonstration in both jobs."

### 5. A good question from the Scout gets the answer from the counselor · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req6/index.md:65` ""So should I never swim in cold water?" | A good question. Get out if you're very close to shore, a boat or something that floats. Otherwise keep still, stay with the boat, and wait."
- Ines: The Scout asks the best question in the section and the guide hands me the answer to deliver, leaving the Scout as listener. That is the moment to let the Scout reason first, then confirm.
- Change: Replace with: ""So should I never swim in cold water?" | A good question. Ask them: 'When do you think swimming would beat staying put?' Get out if you're very close to shore, a boat or something that floats. Otherwise keep still, stay with the boat, and wait."

### 6. Stopping a blackout risk leaves the Scout as listener · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req7/index.md:32` "Stop a Scout who does that and explain why: it can cause a blackout."
- Ines: Stopping them at once is right and must not wait on a conversation. But the guide stops at the counselor explaining; asking a question afterward lets the Scout own the rule and explain it to the next Scout.
- Change: Replace with: "Stop a Scout who does that at once, then ask: 'What do you think a run of deep, fast breaths does before you go under?' Confirm: it can cause a blackout with no warning. Breath-holding contests are banned in Scouting."

## What worked
- The open questions start in a Scout's own world: `hugo/content/merit-badges/swimming/counselor/req1/index.md:18` ""Your troop is going to a lake you've never seen. What could go wrong, and which rule deals with it?""
- It names recitation and supplies the follow-up: `hugo/content/merit-badges/swimming/counselor/req1/index.md:79` "Reciting isn't required, and it isn't enough. Pick a danger: "Which of those would help here?"" and `hugo/content/merit-badges/swimming/counselor/req6/index.md:63` ""Because you get tired" | True, but it isn't the reason. "Where does the heat go?""
- It models peer teaching: `hugo/content/merit-badges/swimming/counselor/req1/index.md:86` "give one health concern to each pair to explain to the rest. Then ask each Scout about a few that weren't theirs."

## Blind spot, set aside
- A Scout who can explain the tender's job in 5b after doing only the rescuer's part should sign off — `hugo/content/merit-badges/swimming/counselor/req5/index.md:67` says "the text says 'both as tender and as rescuer'"; letting a Scout show understanding in a way the requirement does not allow is Ines's blind spot.
- The "**You can't ask for**" lines and "Not finished" verdicts read like the checklists I distrust — they cap what a counselor may add, not what a Scout may do, and as `hugo/content/merit-badges/swimming/counselor/req1/index.md:82` shows ("Not finished. "How would you have stopped that from happening?" usually gets it."), the verdict comes with a follow-up.

## Still unanswered
- A Scout who can do the skill but freezes when others watch: the guide covers fear of the water and diving and the quiet Scout, but not performance nerves — what should the counselor do?
- Where does a Scout go who wants to keep going after requirement 9? The overview names Lifesaving and Scuba Diving (`hugo/content/merit-badges/swimming/counselor/_index.md:121`), but no requirement page suggests a next question to wonder about.
