# Hank Albrecht (veteran-counselor) on camping (second re-review)

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 33e735e3
- Process note: I read files only and had no diff. I worked out what changed from the triage and from the lines quoted in my last review. For the Scout's guide, I read 3, 7, 8d and 9a, which the triage says were edited, plus 9b.

## Findings re-checked

| Id | Answer |
|---|---|
| H1 | **Resolved.** |
| H2 | **Resolved.** |
| H3 | **Resolved.** The Scout's guide now agrees: "The requirement does not list what goes in it." |
| H4 | **Resolved.** |
| H5 | **Resolved.** I haven't opened the two posts, so what they say is unverified by me. |
| H6 | **Resolved.** |
| H7 | **Resolved.** The cabin row no longer undercuts it. |
| H8 | **Resolved.** |
| H9 | **Resolved.** The date is still open, and I accept that. The mixing question now has a row. |
| H10 | **Resolved.** |
| H11 | **Resolved.** |
| Hank 1 (cabin and snow cave) | **Resolved** on the counselor page. The test is a Scouting campout, not a counted night, and the late hike is spelled out. The Scout's guide hasn't caught up: see finding 1. |
| Hank 2 (mixing old and new) | **Resolved.** It says what the Guide says and stops there. I didn't check 7.0.4.3 myself, so that's unverified by me. |
| Hank 3 (camp staff and 6b) | **Resolved.** Signed off, accept it. Not signed off, show me. |
| Hank 4 (cotton) | **Resolved.** The added condition is gone. |
| Hank 5 (one-day event) | **Resolved.** "Everything in 9" covers it. |
| Hank, open (4a roster for 4b) | **Resolved.** "One of the five, not all of them" is a fair ruling. |

## Verdict
I'd hand the counselor guide to a new counselor today without a list of corrections. What's left is mostly in the Scout's guide, where a few lines still tell the Scout something the counselor page doesn't. None of it should hold up the merge.

## Findings

### 1. The Scout isn't told a snow shelter night doesn't count · minor
- Where: `hugo/content/merit-badges/camping/guide/req9b.md:95` "Four-season tent or snow shelter (quinzhee or snow trench)" and `hugo/content/merit-badges/camping/guide/req9a.md:31` "Sleeping in a fully enclosed permanent structure"
- Hank: The counselor page says a snow cave night "doesn't count toward the 20". A Scout reading these two lines would think it does, because a quinzhee isn't permanent, and he'd find out at the count.
- Change: In 9b: "Four-season tent or snow shelter (quinzhee or snow trench). A night in an enclosed snow shelter can meet this option, but it doesn't count toward your 20 nights." In 9a, add to the "Does NOT count" list: "Snow caves and igloos (they can still be used for snow camping in 9b)".

### 2. The six nights are tied to the first camp · minor
- Where: `hugo/content/merit-badges/camping/guide/req9a.md:37` "**First long-term camp** (like summer camp)" and `:75` "counts for up to six nights on your first attendance"
- Hank: The requirement says "One long-term camping experience", not the first one. The counselor page has it right: "The Scout can use the six on whichever long-term trip they like."
- Change: Line 37: "**One long-term camp** (like summer camp), whichever you choose: You may count up to **six consecutive nights** toward your 20." Line 75: "A weeklong experience that can count for up to six nights if you use it as your one long-term camp, or two nights if you don't."

### 3. The 8d list adds tests the text doesn't have · minor
- Where: `hugo/content/merit-badges/camping/guide/req8d.md:65` "When you cook for this requirement, your counselor is looking for:" and `:70` "Can you operate the stove confidently and cook a decent meal?"
- Hank: Teamwork, cleanup and a decent meal aren't in 8d, and the counselor usually isn't there to see them. The counselor page says "Nothing says it had to taste good", so the two guides disagree.
- Change: Retitle it "What the Requirement Asks For" and keep three points: you cooked a breakfast, a lunch and a dinner for your patrol while camping; they came from your 8c menu; at least one was a trail meal on a lightweight stove. Move safety, teamwork and cleanup under "Good habits".

### 4. The cabin ruling doesn't mention the project · polish
- Where: `hugo/content/merit-badges/camping/counselor/req9/index.md:78` "Not met. "These camping experiences" means Scouting campouts, and a weekend indoors isn't one."
- Hank: 9c uses the same words, "On any of these camping experiences", but this row sits under 9b only. A troop doing trail work on a cabin weekend is a case I'd expect to see.
- Change: Add to the 9c row at line 96: "A project on a cabin weekend isn't either, for the same reason as in 9b."

### 5. The mixing answer has no next step · polish
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:90` "The *Guide* describes the two sets as a choice, and doesn't say a Scout can mix them."
- Hank: That's honest, but a new counselor with a Scout across the table still doesn't know what to do.
- Change: Add "If a Scout wants to, ask your council advancement committee first."

## What worked
- The reworked 9b row: "The adventure doesn't have to fall on a night that counts toward the 20". That settles an argument I've heard more than once.
- The 6b row: "If a registered Camping counselor signed off 6b, accept it (7.0.3.3). If it isn't signed off, have the Scout show you." Two sentences, and no guessing about what camp did.
- The one-day event row: "record only what each Scout did". I'd read that aloud to an MBU chairman.

## Blind spot, set aside
- The Scout's guide has a "Show Your Work" list for 7b, and I'd like to make every Scout answer all of it. The text says show the pack, so those questions are good preparation, not a test.
- I'd want a fresh roster for 4b instead of the one from 4a. The text asks for help "creating the duty roster" and doesn't say it has to be a second one.

## Still unanswered
- What year did 9a change? It's open in the PR, and I don't need it before the merge.
