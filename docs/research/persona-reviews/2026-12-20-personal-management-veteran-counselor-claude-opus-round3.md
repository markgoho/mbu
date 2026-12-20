# Hank (veteran-counselor) on personal-management

- Model: claude-opus-5-5, Harness: claude
- Commit: 836529d2

## Verdict
This is better than half the binders I've seen at roundtable. It rules as written, it cites the Guide, and it covers the one-day MBU, the worksheet and the group show of hands. I'd hand it to a new counselor after two or three fixes, mostly places where the "reasonable expectation" asks for more than the requirement does.

## Findings
### 1. Req 2a rule is stricter than the text · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req2/index.md:14` "13 consecutive weeks, written before those weeks start"
- Hank: 2a says "expected income … for a period of 13 consecutive weeks". It doesn't say the budget has to be finished before week 1. A Scout who brings a forward-looking budget in week 2 has met it, and a new counselor reading this line will refuse it. Your own overview says "Nothing requires you to see the budget before week 1" (`_index.md:49`), and this line pulls the other way.
- Change: "- 13 consecutive weeks, planned ahead as expected figures, not copied from records afterward. Writing it before week 1 is best but isn't required."

### 2. Req 7b expectation adds "how their costs differ" · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:21` "Several ways to borrow, such as banks, credit unions, credit cards, family and student loans, and how their costs differ."
- Hank: 7b reads "The different ways to borrow money". Cost comes up in 7a and 7c, not 7b. That's a counselor adding to the requirement, and a newer counselor will hold the Scout to it.
- Change: "Several ways to borrow, such as a bank or credit union loan, a credit card, family, or a student loan. Comparing their costs is good conversation, not part of 7b."

### 3. The guide never says the badge is Eagle-required · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:72` "Requirement 2 can't be shortened, and partials end at 18 (7.0.3.3). Tell the Scout and the unit leader at the start."
- Hank: The Eagle requirement is the reason for the age-18 problem and for the badge-mill pressure, and the guide doesn't say it anywhere. A Scout at 17½ needs to start the 13 weeks now, not after the other requirements.
- Change: Add to the overview's opening: "Personal Management is required for Eagle, so the 13 weeks often decide when a Scout can finish." In the age-18 row add: "Start requirement 2 first. Every requirement has to be done before the 18th birthday." Mark any mention of an Eagle extension or a Scout registered beyond the age of eligibility as **unverified** until someone cites the topic.

### 4. MBU row misses 1b2 and the prerequisite trap · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:69` "Requirements 2c and 8c can't be finished in a day."
- Hank: 1b2 (discuss the plan with the family) can't happen at an MBU either. The case I see most often is the event that lists 2 and 8 as "prerequisites" and expects the class counselor to sign them off from a parent's note. The counselor who signs still has to see the 2c records and hold the 2d and 8d discussions personally.
- Change: "Requirements 1b2, 2c and 8c can't be finished in a day. If the event lists 2 or 8 as prerequisites, you still look at the records yourself and hold 2d and 8d with the Scout. A parent's note or a checked box doesn't meet them. Record anything still open as a partial…"

### 5. Req 7e reads as a three-part checklist · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:37` "Pay more than the minimum, stop adding to it, and pay down one debt at a time (the highest rate first saves the most)."
- Hank: 7e says "Ways to reduce or eliminate debt." The "and" tells a new counselor all three are required. And the parenthetical reads like you're picking avalanche over snowball, which is the kind of advice the overview tells counselors not to give.
- Change: "Two or more real ways, such as paying more than the minimum, not adding new debt, or paying off one debt at a time. Any sensible order counts."

### 6. Req 9 doesn't cover a real or Eagle project plan · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req9/index.md:39` "The project would cost nothing | Ask what it would need…"
- Hank: The question I get every year is "Can I use my Eagle project proposal?" or "I planned the troop campout, does it count?" There's only one Situations row, and it isn't this one.
- Change: Add a row: "The Scout brings a plan for a real project (an Eagle proposal, a campout they ran) | The requirement says a project on paper. A plan written for something else counts only if it matches 9 exactly and has the same purpose (4.2.3.6). Most Eagle proposals don't have a 9d resource list explaining how each resource helps reach the goal. When in doubt, the Scout writes a new plan."

### 7. "Online reviews" answer dodges the real question · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req1/index.md:37` "A published rating or review source counts as a rating system."
- Hank: The counselor's real question is whether the star ratings on a store's website count. "Published rating or review source" doesn't answer it, and two counselors will rule two ways.
- Change: "Star ratings on a retailer's site or an independent review site count as a rating system. 1c1 sets no standard for which one. Ask which one they used and what it told them."

### 8. Prior-work row suggests redoing 2b · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:70` "2b still needs the Scout's comparison, and 2d the discussion with you."
- Hank: If the Scout's old budget already compared expected income with expected expenses, that's 2b done. "Still needs" sounds like you're making them redo it.
- Change: "If the budget didn't compare expected income with expected expenses, 2b still needs that comparison. 2d always needs the discussion with you."

### 9. Requirement change mid-badge isn't covered · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:66` "## Judgment calls"
- Hank: With a 13-week clock, a requirement update in the middle of the badge is common. The guide doesn't say whether a Scout halfway through finishes on the old requirements or switches.
- Change: Add a row: "The requirements change mid-badge | [the Guide's rule, with its topic number]." The topic and the rule are **unverified** here, so check them before writing the row.

### 10. Odd citation on the missing-week row · polish
- Where: `hugo/content/merit-badges/personal-management/counselor/req2/index.md:41` "Tell them gently what's missing and how to fix it (7.0.0.3)."
- Hank: The overview cites 7.0.0.3 for prior work, and here it's cited for "tell them gently". I'll look it up, and so will every other old hand. Make it clear what the cite backs up.
- Change: "…If it can't be rebuilt, it isn't 13 consecutive weeks yet: say 'not yet', name what's missing, and record the partial (7.0.0.3)."

### 11. A $0 project budget is left hanging · polish
- Where: `hugo/content/merit-badges/personal-management/counselor/req9/index.md:39` "Most projects cost something. A budget that adds those up meets 9e."
- Hank: Some projects really do cost nothing because everything is donated. The row leaves a counselor wondering whether to refuse.
- Change: Add: "A budget that lists each need and shows it as donated or $0 is still a budget."

## What worked
- `req2/index.md:43` "You're a counselor, not an auditor." I've been saying that for thirty years, never this short.
- `req8/index.md:38` "Ask about a specific day: 'What happened Wednesday?'" That's how you catch a diary written the night before, without accusing anyone.
- `_index.md:69` "The Guide names Personal Management's calendar requirements as one reason a unit leader may question a badge signed off at an event (7.0.4.7)." That wasn't in my binder. It is now.

## Blind spot, set aside
- Make the Scout bring receipts for the 13 weeks to prove the records are real. The requirement asks for records "presented", not proof, and the guide is right to rule out receipts (`req2/index.md:10`).
- Hold the check-ins in person, not by phone or video. The Guide allows virtual counseling with youth-protection rules, and the guide states them (`_index.md:45`).
- Don't let an MBU teach this badge at all. That's my local practice, not policy. Recording partials (`_index.md:69`) is the correct answer.

## Still unanswered
- When a unit leader doubts a Personal Management badge signed off at an event, what does the counselor or the unit do next, and to whom does the unit leader report a suspected merit badge mill?
- What happens to a Scout who is halfway through the 13 weeks when the requirements are revised?
- Can a Scout with special needs who is registered beyond 18 keep a partial past that birthday? The guide says flatly that partials end at 18.
