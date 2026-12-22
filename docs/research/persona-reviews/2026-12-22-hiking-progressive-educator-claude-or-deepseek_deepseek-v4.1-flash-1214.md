# Ines Okafor (progressive-educator) on hiking

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 29e68419

## Verdict
I would use this guide, and I'd recommend it to the volunteers I train — where it asks questions, they are grounded in the Scout's own hike and keep the Scout doing the talking and showing. But it stops asking questions exactly where the learning is richest: the hike plans and the hike reports read as lists for me to check, and the first plan goes home with a Scout before anyone has shown them what a plan needs. I'd want the next revision to make requirements 4 and 5 as conversational as 1, 2 and 3.

## Findings
### 1. Requirement 4 turns the plan conversation into a safety inspection · major
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:33` "Ask about anything below that the plan doesn't show. The Scout can answer out loud, and doesn't have to write it in."
- Ines: The page that asks the most of a Scout's judgment has no Ask line, and "Before you approve a plan" tells me what to check rather than what to ask so the Scout explains their reasoning. It works as a safety net, but it doesn't help me make the Scout's planning visible.
- Change: Add an Ask line above the table, e.g. **"Ask:** 'Walk me through your plan for this hike. Why this route? When will you start and finish, where will you get water, and what would make you turn back?'" Then recast the table rows as follow-ups: "If they can't say when they'll be back before dark, ask: 'How do you know you'll make it?'"

### 2. Requirement 5's report conversation is a fill-in-the-blanks exercise · major
- Where: `hugo/content/merit-badges/hiking/counselor/req5/index.md:28` ""It was fun. We walked 10 miles." | Not finished. Go down the list together. The Scout can add the missing lines on the spot."
- Ines: The report is the one place a Scout tells me what they saw and what was hard, and "Go down the list together" turns it into filling blanks. The next row shows a good question ("How were your feet at mile eight?"), but a Scout who gives a flat answer gets no way back into the story.
- Change: Add at the top of the page: **"Ask:** 'Tell me about the hike. What surprised you out there?'" Replace the row with: "Not finished. Ask for each missing part as a question — 'What did the trail look like? What was the hardest stretch, and how did you get through it?' — and let the Scout add the lines on the spot."

### 3. The first hike plan goes home before anyone has taught what a plan needs · major
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:50` "First session | Get ready | Settle how plans get approved. Talk over 3, because the training starts now. Start 1 and 2. Send the Scout home to write the first hike plan."
- Ines: The session plan sends the Scout home to write a 10-mile hike plan before the counselor has gone over the four parts a plan must have; requirement 4 doesn't appear in the timeline until "The 10-mile hikes | For each one: the plan comes to you, you approve it." That sets an 11-year-old up to have their first plan refused for missing pieces nobody showed them.
- Change: In the First session row, add: "Talk over what a plan needs — route on a map, clothing and equipment, trail lunch — and start the first one together before they leave." Or leave the first plan as a draft to finish at the next session.

### 4. Requirement 2c has no question, so examples can be recited from the table · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req2/index.md:36` "**Gives examples,** more than one, of how to follow it on a hike. They don't need one for every line."
- Ines: 2.a and 2.b each open with an Ask line tied to the Scout's own hike; 2.c has none, and the overview's "Not every requirement needs one" (`_index.md:61`) leaves this conversation requirement without a question. The examples can be textbook answers that show no thinking about the Scout's own route.
- Change: Add **"Ask:** 'Think of a spot on your next hike. How will you be clean in your manners, careful with fire, considerate, and conservation minded there? Give me one thing you'd actually do.'"

### 5. A wrong first-aid answer gets a correction instead of a follow-up · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req1/index.md:83` "1b: “Heatstroke is when they stop sweating” | Not always. After hard exercise the skin can still be wet. Confusion is the sign to act on."
- Ines: The row hands me the right answer to say, which puts me in the telling role and the Scout in the receiving one. The snakebite row two lines later ("Ask what they'd do instead", line 85) does it better; heatstroke deserves the same.
- Change: "Not always. After hard exercise the skin can still be wet. Ask: 'What else would you look for?' and draw out confusion or odd behavior; then have them say what they'd do."

### 6. "Different Scouts" lives on the overview and never reaches the requirement pages · minor
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:97` "**A younger or smaller Scout.** The distances don't change, and the pace is theirs. Slow and steady meets it."
- Ines: This is exactly the thinking I want in a guide, but none of pages 1–5 refer to it, and the Ask lines and Situations read the same for an 11-year-old's first 10-miler and a 17-year-old's fifth. The overview covers a quiet Scout but not a nervous one, and it doesn't show how a question itself changes with age or experience.
- Change: Link each requirement page to [Different Scouts](/merit-badges/hiking/counselor/#different-scouts), and add one age note to req4: "With a younger Scout, talk through one part of the plan at a time. With an experienced Scout, ask them to argue why the route is safe."

### 7. Nothing carries the Scout's curiosity past the last report · minor
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:102` "**An older or experienced Scout.** The bar to sign off is the same. The conversation can go further: “How would you plan this for a new Scout?” Don’t make the sign-off depend on it."
- Ines: The only moment the guide asks a Scout to think beyond the requirement is for experienced Scouts; the 11-year-old who just finished the 20-miler finishes with a report checked against a list. Leaving a Scout wanting to know more is part of what I'd hope this guide builds.
- Change: End req5 with an optional closing question: "After the last report, ask: 'What's the next hike you'd want to plan, and what would you do differently?' It doesn't affect sign-off."

## What worked
- `_index.md:99` "**A quiet Scout.** Talk while they do something: wrap an ankle, lace a boot, trace a route on a map." — the guide models the practice it asks for.
- `req3/index.md:33` "A copied training schedule | Fine as a start. Ask what they changed to fit themselves. It has to be a plan for **them**." — acceptance paired with a question that moves thinking forward.
- `req1/index.md:81` "1b: Quick answers with no detail | Hand over a first aid kit and an elastic bandage: “Show me on my ankle.” Naming the treatment isn’t showing it." — distinguishes reciting from showing, with a concrete move.

## Blind spot, set aside
- A Scout who can discuss why each of the Seven Principles matters should not have to recite them, and "Read a line and let them say it back" (`req2/index.md:64`) settles the reciting half — the requirement names both reading aloud or reciting *and* discussing, so the guide is right to keep both and the echo line is a fair scaffold for a Scout who struggles to read aloud.

## Still unanswered
- What should a counselor do with a Scout who answers every Ask line with one word, or who gives safe, recited answers all the way through? The guide offers a follow-up for a single short answer and ideas for quiet Scouts, but nothing on finding what a Scout actually cares about or opening up a Scout who stays closed across the whole badge.
