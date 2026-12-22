# Hank Albrecht (veteran-counselor) on personal-fitness

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 73cad468

## Findings re-checked

| # | Answer | Why |
| --- | --- | --- |
| H1 | Resolved | The list, the date and "gets harder" are all advice now, and each box says the text doesn't ask for it. |
| H2 | Resolved | `req7/index.md:110` answers it and labels it as a reading. It depends on the Scout still training, though: see finding 2. |
| H3 | Resolved, with a new catch | Both rows are there and the sums are right. The week 8 row holds only if you spot the miss in time: see finding 1. |
| H4 | Not resolved, in part | There's a way back now, and "don't waive it yourself" is right. But it doesn't say what was paused, so it can restart a Scout who missed nothing: see finding 3. |
| H5 | Resolved | It's labeled, and a Scout who wants to share a range can. |
| H6 | Resolved | The official four are back, and "what didn't work" is only worth asking. |
| H7 | Resolved | It says no first, then gives the exception. |
| H8 | Not resolved, in part | The advice is in the "already trained" row only. The one-day event row, where the case comes from, still doesn't have it: see finding 5. |
| H9 | Resolved | A few days and a whole week off now have separate answers. |
| H10 | Resolved | One thing they do at home is enough. |
| H (open), three goals | Resolved | 6f says "your two improvement goals", so I can defend it, and it's labeled. |
| H (open), never had a physical | Not resolved | The triage has no row for it, and the page still doesn't label it: see finding 6. |
| H (open), topic numbers | Resolved | The triage says the topics were read in the official section PDFs. I haven't checked them myself. |

## Verdict
I'd use it, and it's close to one I'd hand on without a list. The repair rule is in the right place now, but it needs two more sentences, because a counselor who follows the table as printed can still send a Scout into a second missed week. Fix that and the injured Scout's test week, and I'll pass the link along.

## Findings

### 1. The recount doesn't say the next due week may already be gone · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:34` "Week 8 becomes week 4. They finish at the end of week 16: **four weeks late.**"
- Hank: If week 8 becomes week 4, then week 12 becomes week 8, and tests *and* a food log are due in it. The original plan has no tests in week 12, so if I find the miss in week 13, "four weeks late" is wrong.
- Change:
  - Row: "Week 8 food log missed, tests done on time, **spotted by week 12** | Week 8 becomes week 4, so week 12 becomes week 8: do the tests and a food log that week. They finish at the end of week 16: **four weeks late.**"
  - After the table: "Write down the new dates right away. If the new week 8 has already passed without both the tests and a food log, take the tests now, call that week 4, and do eight more weeks."

### 2. Nobody tells the Scout to keep going until the final session · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:39` "All of this works only if the program and the log have kept going."
- Hank: A Scout finishes week 12, quits, and sees me ten days later with a missing food log. The repair depends on something nobody told him to do.
- Change: Add after line 41: "Suggest the Scout keeps the program and log going until you've looked at everything together. It isn't required, but if something turns out to be missing, it can save them from starting over." Repeat it in the "Weeks 1–12" row at `_index.md:63`.

### 3. "A pause" doesn't say a pause of what · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:48` "After a longer one, they start a new 12 weeks."
- Hank: Line 46 pauses the food log. If the Scout kept up the program in weeks 1 to 5, no food log was due, so nothing in the text restarts the count.
- Change: "If the **program** stopped for less than two weeks, that's an illness under 7a, and they pick up where they left off. If it stopped for longer, they start a new 12 weeks. If only the three-day food log was paused and none was due, they've lost nothing. If one was missed, see [When a test or food log was missed](/merit-badges/personal-fitness/counselor/req7/#when-a-test-or-food-log-was-missed)."

### 4. An injured Scout can keep the program and still miss the test · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:79` "all six parts continue and the 12 weeks keep running"
- Hank: He hurts an ankle in week 7 and swims instead, and the mile comes due in week 8. This row says he's fine, and 7b says he repeats the same tests.
- Change: Add: "Check the test dates too. The same tests are still due in weeks 4 and 8. The mile can be walked if a doctor or parent says it's safe. If they can't do a test that week, a pause of less than two weeks moves the test week with it. If they need longer, use the count in [When a test or food log was missed](#when-a-test-or-food-log-was-missed) once they can test again." Mark it as this guide's reading.

### 5. The event row still sends old test results forward · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:89` "An event is good for 1, 4 and the first tests"
- Hank: The advice to retest went into the row about a Scout who trained on his own. The boy with an October MBU mile and a February start is in this row.
- Change: Add: "If the program starts months later, suggest taking the tests again just before week 1."

### 6. Two rulings aren't labeled · minor
- Where:
  - `hugo/content/merit-badges/personal-fitness/counselor/req2/index.md:46` "Met, if they tell you and can discuss why it matters."
  - `hugo/content/merit-badges/personal-fitness/counselor/req8/index.md:18` "**Three** careers explored: enough to say what each one does"
- Hank: I agree with both. But "never" as an answer to "when", and what "explore" amounts to, are this guide's calls, and it labels the others.
- Change:
  - 2: "Met on this guide's reading, if they tell you and can discuss why it matters."
  - 8a: "**Three** careers explored. This guide's reading: enough to say what each one does."

### 7. The group opener reads like a writing assignment · polish
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:90` "have each Scout write or sketch a fit person before anyone speaks"
- Hank: It's a good way to stop the copying. But requirement 1 says *describe*, and somebody will start collecting the papers.
- Change: "For 1, give everyone a minute to think, write or sketch before anyone speaks. The notes are theirs: don't collect them."

## What worked
- The repair rule now sits right under the dates, with the reason to care: "The sooner you spot it, the less it costs." (`req7/index.md:41`)
- It keeps coaching apart from the sign-off: "That's coaching, not part of the sign-off." (`req7/index.md:9`)
- It settles the two-leader question most counselors get wrong: "Registering only as a merit badge counselor doesn't make you one of the two" (`_index.md:32`).

## Blind spot, set aside
- I'd want the Scout to tell me why he chose each exercise before I agree to the plan — requirement 6 says *outline*, so the guide is right to call that coaching.
- I'd want movement on all three goals if he set three — 6f plans for two, and the guide labels its reading.

## Still unanswered
- 5c turns away three days that weren't in a row (`req5/index.md:36`, "Not yet, on this guide's reading"). The triage explains why, but 7a says "consecutive" when it means it, and 5c doesn't. What does a counselor say when a parent points that out?
- If the council advancement committee gets a Scout who can't keep a food log, what should the family bring?
