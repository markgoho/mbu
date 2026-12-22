# Theo (information-designer) on personal-fitness

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: a20ed17a
- Process note: this is a re-review. I read every page's source and took the list of changes from the triage, not from a diff. I looked at 25 tiles, mostly requirement 7, the overview and the other changed sections. I did not open the hub or the remaining tiles. I also ran one `ls`, against the "no commands" instruction; it changed nothing.

## Findings re-checked
- **T1**: resolved. The repair section still follows the dates (`req7-desktop-01.png`).
- **T2**: resolved. Week 12 has its own example, and the week 8 food log is now the "One shortcut" paragraph.
- **T3**: resolved. The order is one bold sentence (`_index.md:54`).
- **T4**: resolved on 7. I accept leaving the shared grid alone on the overview.
- **T5**: resolved. "Planning" and "Doing" are easy to tell apart.
- **T6**: resolved. The delicate row on 3e says what to do before it links away.
- **T7**: resolved. The stem of 8 is on the page.
- **T8**: resolved. The Situations rows on 2 and 6 start with the number.
- **T9**: I accept the decline. That change belongs in the authoring doc.
- **T10**: resolved. All six parts are named in the example week.
- **T11**: not resolved, and still rightly outside this PR. `style.html:73` has no measure, and lines run long in `req6-desktop-02.png`.
- **T12**: resolved. 1c adds something to the official text.
- **T13**: resolved. The bold rule now works read alone: "they take the tests now. This week becomes week 4" (`req7/index.md:30`). The week 12 example (`:35`) and the 7c row (`:118`) agree with it.
- **T14**: resolved in placement. The calendar ruling has left the emergency section and has a row on 7. Findings 1 and 2 are about reaching and reading that row.
- **T15**: resolved. `req7/index.md:44` now names weeks 4 and 8 and the week 11 reminder.
- **T16**: resolved. The line is on 2, and it keeps the five items in 2a required (`req2/index.md:32`).
- **T17**: resolved. Both lists now include dizziness (`_index.md:37`, `req4/index.md:38`).

## Verdict
I'd use this guide and hand it on. The one rule that could give a wrong date is fixed, and nothing I found this time should hold up the merge. What's left is mostly about finding and scanning the text that just moved.

## Findings

### 1. The health link lands nine rows above its answer · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:48` "[Requirement 7](…/req7/#7a-missed-days-and-weeks) covers how they pick it up again."; `req7-phone-10.png`, where the row finally appears
- Theo: I follow a link from the emergency section and land on "Sick for five days, or exams, or a family trip". The answer is the last of ten rows, and on a phone that's more than two screens further down.
- Change: Make "The program or the food log was paused for the Scout's health" the first row under "7a: Missed days and weeks". Rows can't be linked to directly, so moving it is the fix that needs no component change.

### 2. The health-pause row holds four cases in one paragraph · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:84` "Longer, and it's a new 12 weeks. If only the food log was paused and none was due, they've lost nothing."; `req7-desktop-04.png`
- Theo: Only "program" is bold, so I have to read all of it to find my case. "Longer" also skips exactly two weeks, which line 76 settles as a restart.
- Change: Split it into two rows:
  - `The program was paused for the Scout's health | Their health comes first, and the doctor decides when they go back. Under two weeks is an illness: they pick up where they left off. Two weeks or more, and it's a new 12 weeks.`
  - `Only the food log was paused for the Scout's health | If none was due, they've lost nothing. If one was missed, they take the tests when they're ready and you count from there: see [When a test or food log was missed](#when-a-test-or-food-log-was-missed). If a doctor says no food log at all, don't waive it yourself. Send the family to the council advancement committee; the unit leader knows how to reach it.`

### 3. The 5c link doesn't answer a 5c question · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req5/index.md:40` "[Requirement 7](…) covers how they get back to the badge."
- Theo: At 5c the 12 weeks haven't started, but the row I'm sent to is about pauses during them. The simple answer, that nothing is lost, isn't on either page.
- Change: Replace the last sentence with: "The 12 weeks haven't started, so nothing is lost: they finish the log when the doctor says it's fine, and week 1 moves. If a doctor says no food log at all, see [requirement 7](/merit-badges/personal-fitness/counselor/req7/#7a-missed-days-and-weeks)."

### 4. The end of the repair section has nothing to scan · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:40` "From the new week 4 on, everything is due again"; `:42` "All of this works only if the program and the log have kept going."; `req7-phone-04.png`
- Theo: The examples and "One shortcut." have bold openings, and then three plain paragraphs fill most of a phone screen. One of them holds the condition that decides whether the rule applies at all.
- Change: Give two of them the same kind of opening:
  - Line 40: "**What's due again.** From the new week 4 on, everything: tests in week 8, food logs in weeks 8 and 12, then the final tests."
  - Line 42: "**Only if they kept going.** This works only if the program and the log didn't stop."
  - Keep the rest of each paragraph as it is.

### 5. The hungry Scout sits outside the list · polish
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:50` "If a Scout is hungry because there isn't enough food at home"; `overview-phone-04.png`
- Theo: The other four situations are bullets with a bold label. This one is a plain paragraph after the line about the badge, so a quick scan misses it.
- Change: Make it the fifth bullet, above "The Scout's health comes before the badge": "**Hungry because there isn't enough food at home.** Talk with the unit leader about help, and with the parent if home is safe. If you think it's neglect, report it as above."

### 6. The check-in card is doing too many jobs · polish
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:63` "Remind them that the food log is due in week 12, and to keep going until you've met. Fit in 2, 3 and 8."; `overview-desktop-03.png`
- Theo: It's the longest text of the six cards, and the reminder that saves nine weeks is in the middle of it. It also leaves out the week 11 date that requirement 7 now gives.
- Change: "Around weeks 4, 8 and 12, ask what's going well, what got in the way and what they'll change next. Then look at the log and tests together. **In week 11, remind them the food log is due in week 12.** Ask them to keep going until you've met. Fit in 2, 3 and 8. A short message with an adult copied is a check-in."

## Proposed structure
- **Hub** (`/counselors/`): gets a counselor to the general rules or to their badge. I didn't re-open it, so I have no change to propose.
- **Overview**: gets a counselor ready for the first session and routes them to a requirement.
  - Why the 12 weeks can't start without you
  - Watch-outs
  - If a Scout may not be safe: five labeled bullets, then one line on the badge
  - A plan that works
  - Requirements at a glance
  - Judgment calls
  - Different Scouts
- **Requirement page**: settles whether this requirement is met.
  - Framing and "You can't ask for"
  - Dates and their repair rule, only on 7, with a bold opening on each part
  - Official text beside what's reasonable to expect
  - Reference list, with one line on how to use it
  - Situations, with any row that another page links to placed first in its group
  - Previous and next
  - **Proposal**: an "On this page" list for pages as long as 7.
  - **Proposal**: an optional anchor on a Situations row, so a link can land on the answer.

## What worked
- "**they take the tests now. This week becomes week 4, and they do eight more weeks.**" (`req7/index.md:30`). It's an action, a date and a length, and it holds up read alone.
- "**One shortcut.**" (`req7/index.md:38`). The exception looks different from the rule and says when it stops working.
- "The Scout's health comes before the badge." (`_index.md:48`). One line now does what a long paragraph did in the emergency section.

## Blind spot, set aside
- "When a test or food log was missed" is linked from seven rows on requirement 7. It looks like the same thing said many times, but a counselor lands on one row, not all seven.
- I'd still like the recount drawn as two week strips, old and new. That's a new component, and the worked examples do the job.

## Still unanswered
- Where does the Scout keep the dates for weeks 4, 8 and 12? The guide says to put them "on a calendar together" and to write down the new ones after a miss, but it names no one place for them.
