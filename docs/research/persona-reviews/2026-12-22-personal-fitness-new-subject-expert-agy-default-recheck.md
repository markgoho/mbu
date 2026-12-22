# Dana Reyes (new-subject-expert) on personal-fitness

- Model: Gemini (Medium), Harness: agy
- Commit: 73cad468
- Expertise: Clinical exercise physiologist and certified strength and conditioning specialist (CSCS) with 15 years in exercise testing and prescription.

## Findings re-checked

- **D1**: resolved — "Partial" is now defined right where it first appears (`_index.md:82`), and moving the general blue card and Scoutbook mechanics to a shared counselor page (#363) makes sense.
- **D2**: resolved — The pre-mile parent screening question and red-flag symptoms now have their own section on `req4` (`req4/index.md:36-38`) and are prompted in the first-reply step on the overview (`_index.md:54`).
- **D3**: resolved — `_index.md:29` now states plainly that a counselor-only registration requires two other registered leaders and that a parent counts only if registered.
- **D4**: resolved — The distinction between "a period of three days" (5c) and "for three days" (7c) is principled, and both `req5/index.md:22` and `req5/index.md:36` clearly label it as this guide's reading rather than official text.
- **D5**: resolved — `req6/index.md:69` now distinguishes what the text allows from sound practice, steering Scouts toward light movement first and longer stretches in the cool-down when muscles are warm.
- **D6**: resolved — `req7/index.md:72` now states clearly that a safe swap keeps all six parts and the 12-week clock running, while stopping a part for two weeks or more restarts the 12 weeks.
- **D7**: resolved — `req4/index.md:48` now gives a repeatable home landmark ("inches short of or past the toes, the same way every time").
- **D8**: resolved — Coaching questions are now built into `req4`, `req6`, and `req7`, and reserving **Ask** lines for explain/describe/discuss/tell keeps coaching separate from sign-off.
- **D9**: resolved — `req7/index.md:102` now handles a goal that hasn't moved after week 12 ends by routing it to the recount rule.
- **D10**: resolved — `req8/index.md:19` now defines the standard for the three careers ("enough to say what each one does").
- **D (open)**: resolved — `_index.md:45` now explains the return-to-badge path after a health pause (including how to reach the council advancement committee through the unit leader), and `req5/index.md:40` links directly to it.

## Verdict
I would use this guide tomorrow and hand it straight to another brand-new counselor without hesitation. Every major clinical, safety, and onboarding gap from the first draft is closed, and the boundary between official requirements, guide readings, and coaching is now crystal clear. Only two small wordings in the new text could still trip up a first-timer.

## Findings

### 1. Worked example for a missed week 12 food log leaves a week-13 pause ambiguous · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:37` "Week 12 food log missed, final tests taken in week 13 | Week 13 becomes week 4. They finish at the end of week 21: **nine weeks late.**"
- Dana: Most Scouts stop doing the 12-week program once week 12 ends and spend week 13 taking their final tests. Since line 40 says the recount works "only if the program and the log have kept going," I can't tell whether a kid who paused workouts during week 13 to test can still use the eight-week recount or has to restart all 12 weeks.
- Change: Clarify line 37 or line 40, e.g.: `Week 12 food log missed, final tests taken in week 13 (while still keeping the program going) | Week 13 becomes week 4. They finish at the end of week 21: **nine weeks late.**` (Or state whether a normal test-week pause after week 12 still qualifies if they resume right away.)

### 2. New coaching line on requirement 4 says "which one they'd want to retake" · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req4/index.md:10` "The Scout takes the same tests four times, so pick ones they can repeat the same way: same course, same surface, same rules. Let the Scout say what each test measures and which one they'd want to retake."
- Dana: The Scout has to retake all four tests, not pick one to retake, so "which one" reads confusingly—I assume it means which option from each pair they want to stick with for all four rounds. Unlike the new coaching prompts on `req6` and `req7`, this line also doesn't say that explaining what each test measures is coaching rather than part of the sign-off.
- Change: Replace the second sentence with: `As coaching (not part of the sign-off), let the Scout say what each test measures and which choices in 4b and 4c they'd want to repeat four times.`

## What worked
- Moving the pre-mile screening onto `req4` (`hugo/content/merit-badges/personal-fitness/counselor/req4/index.md:38`: "Many Scouts will run it at home, away from you. Ask the parent: \"Is there anything about hard exercise we should plan around?\" Tell both of them that chest pain, dizziness, faintness or unusual trouble breathing means stop and get medical help. If someone collapses, call 911.") puts the safety check right where I'll see it the night before session one.
- The new chin-up ruling (`hugo/content/merit-badges/personal-fitness/counselor/req4/index.md:63`: "4b: Chin-ups, palms facing in | Not as the pull-up test: the text says pull-ups. If they can't do a pull-up safely and correctly, you can agree on chin-ups as the replacement exercise. The official chart is for chin-ups, so don't use it for pull-ups.") is biomechanically accurate and catches a real discrepancy in the official chart I would have missed.
- The new return-to-badge guidance after a health pause (`hugo/content/merit-badges/personal-fitness/counselor/_index.md:45`: "**Getting back to the badge** after a pause: the Scout's health comes first, and the doctor decides when. A pause of less than two weeks is an illness under 7a, so they pick up where they left off. After a longer one, they start a new 12 weeks. If a doctor says they shouldn't keep a food log at all, don't waive it yourself. Send the family to the council advancement committee; the unit leader knows how to reach it.") gives me a complete, humane protocol from start to finish.

## Blind spot, set aside
- Dropping dated test records (`req5/index.md:15`) and progressive overload (`req6/index.md:15`) from required to optional advice still makes the exercise physiologist in me twitch — set aside because neither is in the official requirement text, and adding them would be adding to the requirement.

## Still unanswered
- Until #363 lands on the general `/counselors/` pages, a brand-new counselor still has to ask the unit leader what a physical blue card looks like and how to get Scoutbook access.
