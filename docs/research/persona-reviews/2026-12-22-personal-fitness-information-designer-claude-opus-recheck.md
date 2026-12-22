# Theo (information-designer) on personal-fitness

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: 73cad468
- Process note: this is a re-review. I read every page's source in full. I looked at every desktop tile of the overview and requirement 7, and a selection of the changed tiles from the other pages and the phone set. I did not re-open the hub or the remaining tiles.

## Findings re-checked
- **T1**: resolved. The repair section now follows the dates (`req7-desktop-01.png`), and on a phone it starts at the bottom of tile 2 instead of tile 11.
- **T2**: resolved for the examples. Both food-log rows are there. One gap in how the rule is worded is finding 1 below.
- **T3**: resolved. There is one timeline, and the order is one bold sentence above it.
- **T4**: resolved on 7, where four dates fit one row. I agree with leaving the overview, because its grid is a shared component. It now breaks four and two, which reads better than one card alone.
- **T5**: resolved. "Planning the 12 weeks" and "Doing the 12 weeks" can't be confused.
- **T6**: resolved. The row carries the action, and the link is only for more.
- **T7**: resolved. "Do ONE" is in a gray box above 8a.
- **T8**: resolved. Pages 2 and 6 now start each row with the number.
- **T9**: I accept the decline. The authoring doc names `mbc/qa` rows for "What to listen for", so a change belongs there and not on this badge.
- **T10**: resolved. All six parts are labeled.
- **T11**: not resolved, and rightly outside this PR. `style.html:73` still has no measure, and the lines still run long in `req6-desktop-02.png`.
- **T12**: resolved. 1c now adds something to the official text.

## Verdict
I'd use this guide and hand it on. The page that rescues a missed date now does it near the top, and the overview tells the calendar once. What's left is small, except for one rule that gives the wrong date if you apply only the bold words.

## Findings

### 1. The bold rule gives the wrong date for a missed week 12 log · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:30` "the last tests they took become the week 4 tests"; `req7/index.md:36` "Week 12 food log missed, final tests taken in week 13"; `req7/index.md:113` "The week 12 log was missed"
- Theo: If I spot the missed log before the final tests, the last tests they took were in week 8. The bold rule then says they finish in week 16, but the new week 8 is the old week 12, where the log is missing.
- Change: Say to test first, in both places.
  - Line 36: `Week 12 food log missed | They take the tests now, say in week 13. Week 13 becomes week 4. They finish at the end of week 21: **nine weeks late.**`
  - Line 113: "Not yet, and one more week doesn't fix it, because the tests would then fall in the wrong weeks. If they haven't taken the final tests, they take them now, and you count from there: see [When a test or food log was missed](#when-a-test-or-food-log-was-missed). A reminder from you in week 11 is much cheaper."

### 2. A calendar ruling sits inside the emergency section · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:48` "**Getting back to the badge** after a pause"; `overview-phone-04.png`
- Theo: "If a Scout may not be safe" is read in a hurry, and its longest paragraph is now about restarting 12 weeks. Requirement 7, where someone would look for that, has no row for it.
- Change: Move the paragraph to `req7/index.md` as a row under "7a: Missed days and weeks", labeled "The program or food log was paused for health". Leave one line on the overview: "The Scout's health comes first. For how they get back to the badge, see [requirement 7](/merit-badges/personal-fitness/counselor/req7/)." Point the 5c row (`req5/index.md:40`) at both places.

### 3. The page disagrees with itself about when to check in · minor
- Where: `req7/index.md:9` "Check in around weeks 4, 8 and 12"; `req7/index.md:41` "That's the reason to check in around weeks 4 and 8."
- Theo: The closing line drops week 12, right after an example showing that a missed week 12 log costs the most.
- Change: "The sooner you spot it, the less it costs. That's the reason to check in around weeks 4 and 8, and to send a reminder in week 11."

### 4. "Not an answer key" is on one list and not the other · polish
- Where: `req1/index.md:27` "These are examples, not an answer key."; `req2/index.md:30` "What to listen for", which goes straight to its rows (`req2-desktop-02.png`)
- Theo: It's the same heading and the same component, but only one tells me how to use it. Page 2 has the more checklist-like rows, so it needs the line more.
- Change: Add under the heading on 2: "These are examples, not an answer key. The Scout doesn't have to name them all."

### 5. Two versions of the stop signs · polish
- Where: `_index.md:37` "Chest pain, faintness or unusual trouble breathing"; `req4/index.md:38` "chest pain, dizziness, faintness or unusual trouble breathing"
- Theo: Repeating a safety line on both pages is right. Repeating it with a different list makes me wonder which one is complete.
- Change: Add "dizziness" to the overview, so both lists match.

## What worked
- Dates, then the repair, then the official text on requirement 7. "What's due when" and "When a test or food log was missed" now read as one unit.
- The bold cost at the end of each example: "**one week late.**" to "**nine weeks late.**" (`req7-phone-03.png`). Read alone, those words make the case for checking in.
- "**4, then 5, then 6, then 7**" (`_index.md:54`). One bold line does the job of the whole timeline it replaced.

## Proposed structure
- **Hub** (`/counselors/`): gets a counselor to the general rules or to their badge. No change from my first review.
- **Overview**: gets a counselor ready for the first session and routes them to a requirement.
  - Why the 12 weeks can't start without you
  - Watch-outs
  - If a Scout may not be safe, with only what to do now
  - A plan that works
  - Requirements at a glance
  - Judgment calls
  - Different Scouts
- **Requirement page**: settles whether this requirement is met.
  - Framing and "You can't ask for"
  - Dates and their repair rule, only on 7
  - Official text beside what's reasonable to expect
  - Reference list, with one line on how to use it
  - Situations, including the health pause on 7
  - Previous and next
  - An "On this page" list for pages as long as 7 is still a **proposal**.

## Blind spot, set aside
- The question for the parent about hard exercise appears in Watch-outs, in the session plan and on 4. A counselor may land on any of them, and it's a safety line.
- I'd still like the six session cards drawn as a calendar strip. That's a new component, and the cards do the job.

## Still unanswered
- Is there one thing I can give the Scout with the dates for weeks 4, 8 and 12 on it, or do I write my own? Page 6 says to write the dates down, but not where.
