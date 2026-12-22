# Hank Albrecht (veteran-counselor) on personal-fitness

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: effced74

## Verdict
I'd use it, and the missed-test arithmetic on the requirement 7 page is going in my binder. I'd hand it on once a few expectation boxes stop asking for things the text doesn't, and once the food-log cases are finished. It knows this badge can't be earned in a day, and says so.

## Findings

### 1. Expectation boxes add to the text · major
- Where:
  - `hugo/content/merit-badges/personal-fitness/counselor/req4/index.md:14` "A short written list you've agreed on"
  - `hugo/content/merit-badges/personal-fitness/counselor/req5/index.md:14` "A recorded result, with its date"
  - `hugo/content/merit-badges/personal-fitness/counselor/req6/index.md:14` "One typical week plus how it gets harder is enough detail."
- Hank: Requirement 4 says *determine*, 5a says *record your results*, and 6 never says the program has to get harder. A new counselor will read those boxes as the bar and send a Scout home for a date or a list.
- Change:
  - Req 4: "You've agreed on: one aerobic test, two strength tests and at least one flexibility test. Writing them down helps, but the text doesn't ask for it."
  - Req 5a: "A recorded result for every test you agreed on in 4. A date is useful, not required."
  - Req 6: "One typical week, repeated for 12 weeks, is enough detail. Building up gradually is good advice, not part of the text."

### 2. No answer when the nutrition goals didn't move and week 12 is over · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:89` "log three more before week 12 is over"
- Hank: The Scout usually shows me that log at the final session, after week 12 has closed. This row tells me nothing about that boy, and he's the one I'll meet.
- Change: Add a row: "No movement on a goal, and week 12 is over | Not yet. If they've kept the program and log going, use the recount below: the last tests become week 4, and food logs are due again in weeks 8 and 12. Look at the week 8 log with them so this doesn't happen." Mark it as this guide's reading.

### 3. The recount shows missed tests but no missed food log · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:111` "Week 8 tests taken in week 9"
- Hank: The heading promises "a test or food log", but both worked examples are tests. The food log is easy to forget, and I shouldn't have to do the sums at the table.
- Change: Add two rows:
  - "Week 8 food log missed, tests done on time | Week 8 becomes week 4. They finish at the end of week 16: **four weeks late.**"
  - "Week 12 food log missed, final tests taken in week 13 | Week 13 becomes week 4, if the program and log kept going. They finish at the end of week 21: **nine weeks late.**"

### 4. The food log is paused, with no way back to the badge · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:46` "Pause the food log and any talk of weight until then."
- Hank: Right call for the Scout. But 5c and 7c require food logs, so the counselor needs to know what happens if the doctor says no logging, or if the pause lands in week 8.
- Change: Add: "The Scout's health comes before the badge. If they can log again, pick up under the interruption rule in 7a, or start a new count. If a doctor says they shouldn't keep a food log, don't waive it yourself: send the family to the council advancement committee." Link it from the 5c row at `req5/index.md:40`.

### 5. "No number is needed" is a ruling, and isn't labeled as one · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req3/index.md:46` "No number is needed, and none should be said aloud unless the Scout brings it up."
- Hank: The text says "what a healthy weight is **for you**", and the official resource beside it is a BMI calculator. Somebody at roundtable will argue this one, and the page gives a new counselor nothing to answer with.
- Change: "This guide's reading: the Scout can discuss what a healthy weight is for them without stating a number. The text doesn't ask for their weight or BMI. If they've looked up a range and want to share it, that's fine too."

### 6. The final talk gets an extra item and loses the official four · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:42` "It includes what didn't work."
- Hank: 7d names results, improvements, insights and experiences. "What didn't work" is a fine question, but it isn't on the list.
- Change: "A real conversation after everything's done, covering their results, improvements, insights and experiences. What didn't work is worth asking about, but it isn't a separate item."

### 7. The chin-up row never says whether chin-ups count · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req4/index.md:60` "The text says pull-ups. The official chart is for chin-ups, which most people find easier, so don't compare the two."
- Hank: I asked whether to accept them and got a note about a chart. Give me a yes or a no first.
- Change: "Not as the pull-up test: the text says pull-ups. If they can't do pull-ups safely and correctly, you can agree on chin-ups as the replacement exercise. The official chart is for chin-ups, so don't use it for pull-ups."

### 8. Old test results as a starting point · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:84` "earlier tests (5a) can stand if they're the ones you agree on"
- Hank: A Scout runs his mile at an October MBU and doesn't outline a program until February. Nothing here tells me to think twice about that number, and 7b is measured against it.
- Change: Add: "If they're months old, suggest taking them again before week 1. An old result may not show where the Scout is starting from." Add the same thought to the one-day event row at line 94.

### 9. Skipped workouts: one is covered, several aren't · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:55` "they do it later that week, or add the missed day at the end"
- Hank: The text lets a Scout add days for illness or unavoidable conflicts, and this stretches that to "no good reason". It's labeled as a reading, but the next row jumps to a whole week off, so I'm guessing about the Scout who misses two or three days.
- Change: "This guide's reading: make it up later that week if they can. A few skipped days, added at the end, don't restart the 12 weeks, though the text names only illness and unavoidable conflicts. A whole week with no program does."

### 10. "Home is hard" drops half of 3g · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req3/index.md:91` "Friends, a relative, a team or the troop can be the family and friends in this answer."
- Hank: Kindly put, and right for the first half. But 3g also asks how the Scout contributes to a good home life, and the row doesn't say what meets that.
- Change: Add: "For home life, one thing they do is enough, such as a chore or looking after a younger brother or sister. It doesn't have to be a happy home."

## What worked
- The missed-test method: "**the last tests they took become the week 4 tests, and they do eight more weeks from there.**" (`req7/index.md:107`). That wasn't in my binder.
- It catches the official materials out: "The pamphlet still describes an older version: it asks for a dentist's statement" (`_index.md:96`), and the 12-week form "has boxes for exercise and none for nutrition" (`req6/index.md:55`).
- It's straight about events: "Neither can hold 12 weeks. Expect a partial, on the blue card or in Scoutbook (7.0.3.3)." (`_index.md:94`).

## Blind spot, set aside
- I'd want to watch the mile and the push-ups myself — 5a says complete and record. It doesn't say demonstrate, so the guide is right that no witness is required.
- One push-up better and everything else worse shouldn't pass — the text says "show improvement" and sets no amount and no "in each one". The guide labels this as its own reading.
- I'd rather hold the second session in person — the Guide allows virtual counseling, and an outline can be discussed on a call.
- I'd want to see a dentist's note — the current text only asks the Scout to tell me when.

## Still unanswered
- If a Scout sets three nutrition goals in 5d, does 7c need movement on all three, or only the two planned in 6f?
- If a Scout has never had a physical, is "never" an answer to "when"? The guide says it's met, but doesn't label that as its reading.
- I worked from the files only, so I haven't checked the topic numbers against the Guide. The 7.0.4.7 statement about this badge's calendar requirement and the 7.0.4.12 cameras-on rule are **unverified** here, and I'd look up both before roundtable.
