# Ines Okafor (progressive-educator) on communication

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 9162ebb2

## Verdict
I would use this guide, and I would hand it to the volunteers I train, because when it asks a question it asks a good one — open, about the Scout's own life, and sometimes with a follow-up built in. What keeps me from a wholehearted recommendation is that the questioning is a garnish on four pages and the overview, while five requirement pages — and the first and last sessions — still run as a verdict table. Put the questions at the center of every page and this becomes a guide I would teach from.

## Findings
### 1. Five requirement pages have no opening question · major
- Where: `hugo/content/merit-badges/communication/counselor/req5/index.md:13-17` "- **A report shared with you** that covers every point of view they heard and doesn't take a side." — the expect block has no **Ask** line; the same is true of req3, req4, req7 and req8
- Ines: The page says listening is the skill, then leaves the counselor with a list of what counts and no open question to hear the Scout's listening. A counselor could sign off from this page without ever asking what the Scout noticed.
- Change: Add one open question and a follow-up to every expect block. For 5: "**Ask:** 'What was the room like, and what did each side seem to want?' Follow-up: 'What did someone say that changed how you saw the issue?'"

### 2. Ask prompts stop before the follow-up · major
- Where: `hugo/content/merit-badges/communication/counselor/req1/index.md:18` "**Ask:** "What surprised you when you added it up?"" (the same bare pattern at req2:24, req6:18, req9:18)
- Ines: These are good open questions, and then the guide lets go: there is no line for the Scout who answers "nothing" or "I don't know." The guide already makes this move in its situations — req1:73's "What about without words? Without a phone?" — but the Ask lines don't carry it.
- Change: Under each Ask add a fallback, e.g. "If the answer is short: 'What did you expect to see?' 'Give me one entry that stands out.'"

### 3. First session begins with approvals, not the Scout · major
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:58` "First session | Choose and approve | Let the Scout pick an option for 1, 2 and 7. Approve a meeting for 5 and a topic for 6."
- Ines: An educator starts with what the learner already knows and has done, and here those knowings appear only as a sign-off question about prior work (`_index.md:75` "The Scout has done some of it already | Accepting prior work is your call."). The first meeting is about choosing and approvals, so the Scout's experience of communication is never the starting point.
- Change: Rename the row "Start with the Scout": "Ask 'What is one conversation you had this week that went well, and one that didn't?'" Then choose options from the answer, and use the prior-work row to discuss what the Scout learned doing it, not only whether it counts.

### 4. Different learners live only on the overview · minor
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:104` "- **A quiet or nervous Scout.** Put the requirements in order from small to large: present to you first, then teach one person, then speak to their own patrol, then lead the program."
- Ines: This is the strongest learner-centered thinking in the guide, and it lives on the overview where a counselor working from req5 or req8 will never see it. A few pages carry a single accommodation (req2:9, req3:42, req4:57), but req1, 5, 6, 7 and 8 do not, so differentiation is easy to miss.
- Change: Add one "For a Scout who…" line to each requirement page, or a visible pointer at the top of every page. For 8: "A nervous MC can rehearse the opening and closing with you and keep notes in hand — notes are allowed every time."

### 5. 1a's "ways to improve" is a checkbox with no question · minor
- Where: `hugo/content/merit-badges/communication/counselor/req1/index.md:16` "- **Ways to improve:** at least two they've thought of, for themselves"
- Ines: "Think of ways to improve" is the part of 1a where the learning happens, and here it is an evidence bullet counted at "at least two." Because the only Ask question is about surprise (line 18), the Scout's own improvement ideas are never brought into the conversation.
- Change: Add: "**Ask:** 'What would you try differently tomorrow? How would you know it worked?'"

### 6. Last session closes the program, not the learning · minor
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:61` "Last session | The program | How 8 went, with the script, and anything still open."
- Ines: The last meeting looks backward at the program that took longest and checks for anything still open; it never asks the Scout what they can do now or what they want to keep working on. The badge can end with a signature instead of a next step.
- Change: Add to that row: "Ask: 'What can you do now that you couldn't when you started? What is one thing you want to get better at?'"

### 7. Req 3's near misses stop at the verdict · minor
- Where: `hugo/content/merit-badges/communication/counselor/req3/index.md:32` "It ran two minutes | Not met yet. Ask what they left out. They build it up and give it again."
- Ines: "Ask what they left out" assumes the Scout can already see the gap from the audience's side, which turns a coaching moment into a correction. The same shortcut appears at req3:35 — "Three words on a card don't." — with no next step.
- Change: Rewrite: "Ask 'What did you most want the group to remember? What would help them remember it?' Then they add that and give it again." For note cards: "Ask them to tell you the speech once, then put the start and end on the card and fill in the middle."

## What worked
- `hugo/content/merit-badges/communication/counselor/req1/index.md:37` "**Ask:** "Which of these would you never use for bad news? Why?"" — open, rooted in the Scout's own life, and it asks for reasoning.
- `hugo/content/merit-badges/communication/counselor/req5/index.md:57` "Point to the sentence: "Would the other side say that's fair?" They fix it, and it's met." — formative feedback that moves the work forward without lowering the bar.
- `hugo/content/merit-badges/communication/counselor/req6/index.md:46` "They taught **you** | It works if it was really new to you. Then tell them honestly what you learned and where you got lost." — the counselor as learner, giving the kind of honest feedback that makes thinking visible.

## Blind spot, set aside
- Req 3:34 "They made it up on the spot | Not met. The requirement says to write it first." — she would count a strong impromptu speech as visible communication skill, but the requirement's verb is *write*, and the guide is right to hold the line.
- Her distrust of the expect lists (e.g. req3:13-17) — they read like checklists, but they are the "no more and no less" guardrail from Evaluating Requirements, so the objection doesn't stand.

## Still unanswered
- When a Scout's work meets the requirement but sounds rote — a fair report in 5 or a sales talk in 2b that covers the points with little understanding — what should the feedback conversation look like if it can't affect sign-off? The guide says the feedback can go further without gating (overview:106, req9:46), but shows no model for it.
- How should a counselor adapt the public-facing requirements (3, 5, 8) for a Scout with attention or sensory needs, beyond the expression accommodations named for 4 and writing?
