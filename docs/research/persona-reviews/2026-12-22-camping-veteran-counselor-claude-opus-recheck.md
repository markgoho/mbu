# Hank Albrecht (veteran-counselor) on camping (re-review)

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 3878630e
- Process note: files only, no commands, so I had no diff. I worked out what changed from the triage and from the lines quoted in my first review.

## Findings re-checked

| Id | Answer |
|---|---|
| H1 | **Resolved.** The full phrase is quoted, another group is named as "the better choice to suggest at the start", and the lede no longer argues with the row. I'd still steer every Scout to another group, but the text doesn't say "another", so the ruling stands. |
| H2 | **Resolved.** 7b now says "It says **show**, and a pack is easy to bring", and the overview agrees. |
| H3 | **Resolved.** "Not reasons to refuse it" is what a new counselor needs to read. |
| H4 | **Resolved.** "Expect a partial, and a modest one" can go straight to an MBU chairman. |
| H5 | **Resolved.** It says the text doesn't cover it, then gives the reading and where it comes from. I didn't open the two posts, so what they say is unverified by me. |
| H6 | **Resolved.** Nights count. Earlier treks, projects and meals are the counselor's decision, with a push to accept. |
| H7 | **Resolved** as I asked. A new row on the same page now undercuts it: see finding 1. |
| H8 | **Resolved.** It's cited, and both distances are spelled out. |
| H9 | **Not resolved, in part.** The link shows the old wording, and I accept leaving the date open. My other question wasn't answered or triaged: does the choice cover the whole set of requirements? See finding 2. |
| H10 | **Resolved.** The answer comes first: "Not yet." |
| H11 | **Resolved.** |

My three open questions: the two plans in 2 are answered. The camp staff row and the cabin row are new, and each needs another pass (findings 3 and 1).

## Verdict
The things I'd have corrected at roundtable are fixed, and I'd hand this to a new counselor now. One new ruling on the requirement 9 page contradicts another on the same page, so fix that before it goes out. The rest is small.

## Findings

### 1. The new 9b rule contradicts the snow cave ruling · major
- Where: `hugo/content/merit-badges/camping/counselor/req9/index.md:78` "Not met. "These camping experiences" are the ones in 9a."
- Hank: Line 62 says a snow cave night "doesn't count toward the 20" but "can still be the snow camping in 9b5", so which is it? Read strictly, line 78 would also throw out a hike on night four of a second summer camp, because that night is over the cap.
- Change: "Not met. "These camping experiences" means Scouting campouts of the kind 9a describes, and 9a rules out cabin camping. The adventure doesn't have to fall on a night that counts toward the 20: a hike late in a second week of summer camp is fine." Then add to line 62: "It's still a Scouting campout, so 9b5 can be done on it."

### 2. Switching requirements: all or some? · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:89` "The current one is more generous, so switching may help."
- Hank: A Scout will ask to take the new 9a and keep the old version of everything else. You're recommending the switch without telling the counselor whether that's allowed.
- Change: Check 7.0.4.3, then add one sentence saying whether the choice covers the whole set. My understanding is that it's one set or the other, not a mix (**unverified**). If the topic doesn't say, write "The Guide doesn't say whether a Scout can mix the two; ask your council advancement committee."

### 3. Watching isn't signing · minor
- Where: `hugo/content/merit-badges/camping/counselor/req6/index.md:78` "If that person counsels Camping, it's signed off already."
- Hank: You can't know that. I've seen plenty of camp blue cards come home with 6b blank, and this tells a counselor to assume it was done.
- Change: "If a registered Camping counselor signed off 6b, accept it (7.0.3.3). If it isn't signed off, have the Scout show you. It's quick."

### 4. The cotton row adds a condition · minor
- Where: `hugo/content/merit-badges/camping/counselor/req5/index.md:63` "If they can say why, one shirt on the list doesn't sink it."
- Hank: 5a says prepare a list and explain "layering". Nothing makes the Scout defend each item, and "if they can say why" tells a counselor to refuse when he can't.
- Change: "Wool or synthetic is the better answer in the cold, so teach that. One cotton shirt on the list isn't a reason to refuse it."

### 5. The one-day event row leaves out half of what can't happen there · polish
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:95` "The nights, the cooking, the help in 4b and the Scoutmaster's inspection happen elsewhere."
- Hank: The two adventures and the conservation project aren't on that list, and an MBU chairman reads lists literally.
- Change: "Everything in 9, the cooking (8d), the help in 4b and the Scoutmaster's inspection (5e) happen elsewhere."

## What worked
- The trek plan row: "Where, when and the route are the heart of it. Who's going and what to do in an emergency are good to ask about, not reasons to refuse it." As written, no more and no less.
- Declination: "The text doesn't name it, so don't hold the badge for it. Teach it". That's the right way to handle something I'd be tempted to require.
- The partial camp week: "The text doesn't cover this." An honest ruling says so first, then gives its reasoning.

## Blind spot, set aside
- I'd make every Scout adjust for declination before I signed 3. The text doesn't name it, so that's my habit.
- I'd turn down 4b for the Scout's own patrol. "In your area" leans my way, but it doesn't say "another", so I can't refuse it on that.

## Still unanswered
- What year did 9a change? The triage leaves this open in the PR, and that's fine with me.
- If the Scout helped their own patrol for 4b, can the 4a roster also serve as the 4b roster, or do they make a second one?
