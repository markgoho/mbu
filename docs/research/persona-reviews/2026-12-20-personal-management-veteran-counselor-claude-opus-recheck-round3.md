# Hank (veteran-counselor) on personal-management (re-review)

- Model: claude-opus-5-5, Harness: claude
- Commit: cdcb4449

## Findings re-checked
- **H1** resolved. `req2/index.md:14` "planned ahead as expected figures, not copied from records afterward. Writing it before week 1 is best but isn't required." Now it agrees with the overview at `_index.md:49`. One line on the same page still pulls the other way; see finding 3.
- **H2** resolved. `req7/index.md:21` "Comparing their costs is good conversation, not part of 7b."
- **H3** resolved. `_index.md:26` "Personal Management is required for Eagle…" and the age-18 row at `_index.md:61`. That row now has a different problem; see finding 1.
- **H4** resolved. `_index.md:58` names 1b2, 2c and 8c, and says "a parent's note or a checked box doesn't meet them." That's the row I'd have written.
- **H5** resolved. `req7/index.md:39` "Two or more real ways … Any sensible order counts." "Ways" is plural in the requirement, so "two or more" is as written.
- **H6** resolved, with a wording problem in the new row; see finding 2. I accept leaving out the topic number, since I couldn't confirm it either.
- **H7** resolved. `req1/index.md:41`.
- **H8** resolved. `_index.md:59` "If the old budget didn't compare expected income with expected expenses, 2b still needs that comparison."
- **H9** not resolved. It was deferred to #363, and I agree with the deferral. A row without the Guide's rule would be worse than no row. It stays under Still unanswered.
- **H10** resolved. The cite is gone from `req2/index.md:39`, and the row now says what to do: "the Scout budgets and tracks a new 13 weeks."
- **H11** resolved. `req9/index.md:23` "A budget that lists each need and shows it as donated or $0 is still a budget."

## Verdict
Every one of my round-3 rulings landed, and the MBU row is now the best paragraph in the guide. What's left is wording: one row tells a Scout to do something it's already too late to do, and one row sets up a contrast and never finishes it. I'd hand this to a new counselor today and send these as notes, not as corrections.

## Findings
### 1. The age-18 row gives advice that's too late for its own situation · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:61` "The Scout turns 18 in less than 13 weeks | Requirement 2 can't be shortened, and partials end at 18 (7.0.3.3). Every Eagle requirement has to be done before the 18th birthday, so start requirement 2 first and tell the Scout and the unit leader at the start."
- Hank: If the Scout has fewer than 13 weeks left, "start requirement 2 first" won't help. The badge can't be earned, and the row never says so plainly. The advice is right for a 17-year-old with six months left, and that's the Scout you need to catch.
- Change: Retitle the row "The Scout is close to 18". Text: "Requirement 2 can't be shortened, and partials end at 18 (7.0.3.3). If fewer than 13 weeks remain before the 18th birthday, requirement 2 can't be finished, so tell the Scout and the unit leader now. If there's more time, start requirement 2 first: every Eagle requirement has to be done before the 18th birthday."

### 2. The "real project" row starts a contrast and drops it · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req9/index.md:24` "The requirement says a project on paper. It counts only if it has every part of 9, including how each resource helps (9d)."
- Hank: The first sentence makes a new counselor think a campout the Scout actually ran is out. The next sentence says it can count. "On paper, not a real-life project" means the project doesn't have to be carried out. It doesn't mean it mustn't have been, and the row should say so before someone refuses a good plan.
- Change: "'On paper' means the project doesn't have to happen, not that it mustn't have. A plan for a real project counts only if it has every part of 9, including how each resource helps (9d). When in doubt, the Scout writes a new plan."

### 3. "Written after the tracking" can be read as "after week 1" · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req2/index.md:37` "The budget was written after the tracking | Not met. 2a asks for expected figures."
- Hank: Line 14 on the same page now says a budget written after week 1 is fine. "After the tracking" could mean after the tracking started, and a strict counselor will read it that way and refuse the Scout who budgeted in week 2. Name the actual failure: figures copied from the records.
- Change: "The budget was copied from the records | Not met. 2a asks for expected figures, planned ahead. The Scout budgets, then tracks, a new 13 weeks."

### 4. The Youth Protection row stops short · polish
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:64` "If what the Scout says suggests abuse or that they aren't safe, follow Youth Protection: report it to the local authorities and the Scout executive."
- Hank: That's right, as far as it goes. A new counselor's first mistake in that moment is promising to keep it secret, and the row doesn't warn against that. There's also nowhere on the site to send them for the full rule.
- Change: Add "Don't promise to keep it secret." and link to Scouting America's Youth Protection page. Both points are **unverified** here: check them against current Youth Protection training before adding them.

## What worked
- `_index.md:58` "a parent's note or a checked box doesn't meet them." That's the prerequisite trap at an MBU, named in eleven words.
- `req2/index.md:39` "A week rebuilt from memory isn't." This is the clearest line I've seen between a record and a story.
- `req8/index.md:10` "a schedule on paper (a phone calendar is fine)". It rules out a habit of mine before I could add it.

## Blind spot, set aside
- Make every Scout total the 9e budget before you'll look at it. A total is a one-minute fix in the session, and the guide already treats rough estimates as fine (`req9/index.md:15`). Refusing over a missing sum would be my habit, not the requirement.
- Mention that an Eagle proposal reused for 9 might count as double credit. I can't cite the topic, and the triage was right to leave out a rule nobody verified.

## Still unanswered
- What happens to a Scout who is halfway through the 13 weeks when the requirements are revised? (H9, deferred to #363.)
- When a unit leader doubts a badge signed off at an event (7.0.4.7), what happens next, and who hears about a suspected merit badge mill?
- Can a Scout with special needs who is registered beyond 18 keep a partial past that birthday? The guide still says partials end at 18 with no exception.
