# Ines Okafor (progressive-educator) on lifesaving

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 19b2ae10

## Verdict
I would use this guide and hand it to the volunteers I train: it asks real questions, treats the Scout as the one who explains, and plans for different learners. The knowledge pages make thinking visible; the demonstration pages mostly stop at procedure, and a few moments that could be questions become mini-lectures. Fix those and it is a guide I'd recommend without caveats.

## Findings
### 1. Demonstration pages have no opening question · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:91` "On these pages, an **Ask** line gives you a question to open the conversation. Requirements that are only shown don't have one."
- Ines: Requirements 2, 4, 5, 8, 11, 12 and 13 are the badge's performance pages, and the guide treats them as "only shown": the Scout performs, the counselor corrects, and no one asks why the float, why they stopped short, or why going under works. That makes the performance half of the badge boxes to tick.
- Change: Add one open question to each demonstration page, before or after the skill. For example, req 8: "Which float will you take, and what will you watch for on the way out?"; req 11: "Why does the hold start from behind?"; req 12: "Why does going down make them let go?"; req 13: "What are you checking when you splash?"

### 2. Myth rows tell the counselor to teach · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/req17/index.md:46` ""Heatstroke means they've stopped sweating" | Not always. Confusion or collapse is the sign to act on. Teach it, and don't hold the badge for it."
- Ines: On a page that otherwise asks good follow-ups, three myth rows tell me to "Teach it" (lines 46–48) instead of asking the Scout to reason from what they know. That turns a misconception into a mini-lecture, when the Scout should be the one explaining.
- Change: Replace the telling with a question and a confirm: "Ask: 'What would you see or hear that would make you call 911?' Then confirm: confusion or collapse is the sign to act on, not sweating. Don't hold the badge for the myth." Do the same for the jellyfish and paper-bag rows: ask what they'd do and why, then correct.

### 3. The boat rescue question comes only after watching · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/req6/index.md:17` "**Ask:** "What did the rescuer do first? What would you have done differently?""
- Ines: The Scout watches first and only then gets a question, so the viewing has no purpose set from what they already know. A question before the video would make the watching active and give the follow-up something to work with.
- Change: Add before viewing: "**Before you watch, ask:** 'What does a rescuer in a small boat have to get right?' and 'What will you watch for?'" Keep the after-viewing question for the follow-up.

### 4. Peer observer only says what went well · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:122` "A group of Scouts | Work in threes: one rescues, one plays the victim, one watches and says one thing that went well. Then change places. You watch each rescue yourself. A helper who isn't a Lifesaving counselor can teach but can't sign off (7.0.3.2)."
- Ines: The third Scout's job is formative feedback, but "one thing that went well" gives them no next step to offer; it also drops the guide's own "one thing to change" (line 101). The observer learns less, and the rescuer gets no scaffold for the next try.
- Change: Change the observer's task to: "one watches and says one thing that went well and one thing to try next." Add: "Model the second part once, so it sounds like help, not criticism."

### 5. "Different Scouts" leaves out age in the talking · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:139` "**A smaller or younger Scout.** Pair them with someone their size. Let them use the easiest way out of the water, with help lifting. The text allows it."
- Ines: The section adjusts the body and the feelings, but a younger Scout's only mention is physical pairing; nothing says how to pitch the talking requirements to an 11-year-old versus a 17-year-old. The guide's own standard is that it works for both, so show me what that looks like.
- Change: Add a bullet: "**A younger or older Scout.** The requirement's words are the same. With a younger Scout, start each question in something they've seen at a pool or a lake; with an older Scout, ask them to explain the why. Don't ask for more than the requirement asks for."

### 6. The escape's "why" is told, not asked · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/req12/index.md:40` "They fight at the surface | "Go down. They don't want to follow you.""
- Ines: The page scaffolds the practice beautifully, but when the Scout fights at the surface, the guide hands over the reason instead of asking for it. The insight is one question away, and the Scout should be the one to say it.
- Change: Replace the cue with: "Ask: 'Why does going down make them let go when pulling away doesn't?' Then confirm: they don't want to follow you under."

## What worked
- The open questions start from the Scout's own world: `req3/index.md:16` "**Ask:** "Where near your home could someone drown? What would stop it?""
- Short answers get a follow-up rather than a verdict: `req3/index.md:91` "3b: "They'd be waving and yelling" | Sometimes. "And if they can't get a breath?" If the Scout never gets past splashing and shouting, it's not yet. This is the one that costs lives."
- Nervousness is met by backing off and letting the Scout lead: `req12/index.md:45` "The Scout is scared | Don't push. Try the wrist first, or let them play the holder. It can wait for another day."

## Blind spot, set aside
- The "You can't ask for" lines and the glance table feel like compliance checklists that turn counseling into box-ticking — she is wary of any checklist, and the Guide's "as written, no more and no less" makes those lines a protection for Scouts, not a barrier to questions.
- I would accept a Scout's clear explanation instead of the physical demonstration on pages like 8, 11 and 13 — that is her documented blind spot; the requirement's verb ("demonstrate", "perform") is fixed, and the guide holds to it.

## Still unanswered
- What should a counselor do when a Scout answers an open question with "I don't know" or a one-word answer, and no Situations row matches? The guide gives follow-ups for the named short answers but not a general way to wait, prompt, or move on.
- How much of the "why" should an 11-year-old be able to give compared with a 17-year-old? The guide says the standard is the same, but doesn't show what a good answer sounds like at either age.
