# Hank Albrecht (veteran-counselor) on personal-fitness

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: a20ed17a

## Findings re-checked

| # | Answer | Why |
| --- | --- | --- |
| H1–H3, H5–H7, H9, H10 | Resolved | They were settled last round, and nothing in this change undoes them. |
| H (open), three goals | Resolved | Unchanged, and labeled as a reading. |
| H4 | Resolved in the main | The way back is on 7 now and says what was paused. The new row has two gaps: see findings 1 and 2. |
| H8, H15 | Resolved | The retest advice is now in the event row, where the case comes from. |
| H11 | Resolved | "They take the tests now" can't give a date that's already gone. I checked all four sums, and they're right. The shortcut is narrower than it needs to be: see finding 3. |
| H12 | Resolved | It's in the repair section and in the "Weeks 1–12" row, and 7 says it isn't required. |
| H13 | Resolved | Only a stopped **program** restarts the count, and it's out of the emergency section. |
| H14 | Resolved | The new row covers the walked mile, the pause and the late test. |
| H16 | Resolved | Both are labeled as this guide's reading. |
| H17 | Resolved | "Those notes are theirs, so don't collect them." |
| H (open), 5c "period of three days" | I accept the reading; not resolved on the page | The reason is in the triage, where no counselor will see it: see finding 4. |

## Verdict
I'd use this, and I'd hand it to a new counselor now. The repair rule works for a counselor who finds the problem late, which is when most of us find it. I'd still fix the health-pause row first, because it disagrees with another row on the same page.

## Findings

### 1. "They've lost nothing" skips the nutrition half of the log · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:84` "If only the food log was paused and none was due, they've lost nothing."
- Hank: 7a wants a log of the fitness *and nutrition* program, and line 91 says "Not yet" to a log with no nutrition in it. I suggested this wording last round and missed that, so a Scout who stops all food notes for five weeks now gets two answers.
- Change: "If only the three-day food log was paused and none was due, they've lost nothing, as long as their 12-week log still says something about the nutrition plan. One line a week is enough, and it doesn't have to list food. If the nutrition plan itself stopped, count that as the program stopping."

### 2. A pause before week 1 has no answer · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req5/index.md:40` "covers how they get back to the badge"
- Hank: This Scout is on 5c and hasn't started the 12 weeks. The row it sends me to only talks about a program that's already running.
- Change:
  - On 5, replace the last sentence: "Week 1 waits until the doctor says they can go back and the three days are done. If the 12 weeks have already started, see [Requirement 7](/merit-badges/personal-fitness/counselor/req7/#7a-missed-days-and-weeks)."
  - On 7, move "If a doctor says they shouldn't keep a food log at all…" into its own row, because it applies to 5c as well. That also shortens a very long row.

### 3. The shortcut leaves out a Scout it should cover · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:38` "If only the week 8 food log was missed, the week 8 tests can be the new week 4 tests, as long as you notice by week 12."
- Hank: Say he missed the week 4 tests, did the week 8 tests, and I catch it in week 10. "Take the tests now" finishes him in week 18, but the same shortcut finishes him in week 16. Also, noticing on the last day of week 12 is too late for three days of food.
- Change: "**One shortcut.** If the week 8 tests were done, they can be the new week 4 tests, even if the week 4 tests or the week 8 food log was missed. Week 12 becomes week 8, so the tests **and** a food log are due that week. You have to notice while there are still three days left in week 12. They finish at the end of week 16: **four weeks late.**"

### 4. The 5c ruling doesn't give its reason · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req5/index.md:36` "Not yet, on this guide's reading. It costs three more days."
- Hank: This one turns a Scout away, and a parent will point out that 7a says "consecutive" and 5c doesn't. Give the counselor the answer.
- Change: "Not yet, on this guide's reading: 'a **period** of three days' is one stretch of time. 7c says only 'for three days', so those logs don't have to be in a row. It costs three more days."

### 5. The days off around the final tests aren't labeled · polish
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:42` "A few days off around the final tests don't break it."
- Hank: I agree with it. But the text excuses only illness and unavoidable conflicts, so this is the guide's call, and it labels the others.
- Change: "On this guide's reading, a few days off around the final tests don't break it."

## What worked
- The repair rule is now one line I could give over the phone: "they take the tests now. This week becomes week 4, and they do eight more weeks." (`req7/index.md:30`)
- It tells the counselor to protect the Scout without adding to the badge: "It isn't required, but it can save them from starting over." (`req7/index.md:42`)
- The event row now covers the MBU Scout who starts months later: "suggest taking the tests again just before week 1." (`_index.md:89`)

## Blind spot, set aside
- I'd want the group's notes on requirement 1 kept as proof that each Scout did his own thinking — the text says *describe*, so hearing it from him is the proof.
- I'd want to insist that the Scout keeps training until we meet — the text ends the program at 12 weeks, so the guide is right to only suggest it.

## Still unanswered
- If the council advancement committee gets a Scout who can't keep a food log, what should the family bring?
