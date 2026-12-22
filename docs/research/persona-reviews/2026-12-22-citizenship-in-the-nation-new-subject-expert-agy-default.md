# Dana Reyes (new-subject-expert) on citizenship-in-the-nation

- Model: Gemini Neon (Medium), Harness: agy
- Commit: f2e66ac0
- Expertise: Constitutional and appellate attorney (former federal judicial clerk), 15 years in practice.

## Verdict
I would use this guide the night before my first session — the civics is remarkably clean, and the "You can't ask for" lines keep me from turning a merit badge into a 1L Con Law exam. I'd still hesitate to hand it to another brand-new counselor without a quick briefing, because it never explains how signing off actually works (blue cards, Scoutbook, partials) and in a couple of spots it blends its own advice with the official requirement. Fix those gaps and it's ready to pass along.

## Findings
### 1. Signing off, blue cards, Scoutbook, and partials are never explained · major
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:61` `"Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."`
- Dana: I have never seen a blue card or logged into Scoutbook, and this is the only place either one shows up — buried inside a row about merit badge universities. I still don't know what I sign at the end of the first session, how a partial works, or who the "unit leader" and "council advancement committee" (line 82) are.
- Change: Add a short "How signing off works" block to `_index.md` (or link to a basics page under `/counselors/` that explains it) covering what a blue card and Scoutbook are, what a partial is, when you sign off individual requirements, and what the unit leader (Scoutmaster) does.

### 2. Requiring "two or more" sources for 7d blurs site advice with the official requirement · major
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req7/index.md:84` `"It all came from one website | Ask what else they looked at. The requirement speaks of \"resources\", so look for two or more. A second website, a book or a ranger will do."`
- Dana: On line 39 you tell me "books, brochures and the internet" isn't a checklist, and then here you tell me to hold up a sign-off if a Scout used one solid National Park Service page just because "resources" is plural. I can't tell whether "two or more" is an official standard or your own gloss, and I don't want to add an unwritten minimum.
- Change: Replace line 84 with: `It all came from one website | If the Scout learned about the monument and can explain why it matters, that meets the requirement as written. You can suggest a second source — a book, a brochure, or the park's own site — without making the sign-off depend on it.`

### 3. 7a bars virtual tours without noting Scouting America's own 7a virtual-tour resource · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req7/index.md:67` `"A virtual tour of a landmark | Not met. \"Visit a place\" means going there."`
- Dana: In Scouting America's own official resource list for 7a, there's a link to the Museum of the American Revolution's virtual museum tour. If a kid follows that link and I tell them it doesn't count, I'm going to look arbitrary unless the guide warns me about the mismatch and explains why the requirement's text ("visit") still controls.
- Change: Add to line 67: `Even though Scouting America's resource list for 7a includes a virtual museum tour, the requirement itself says "visit a place"; if the Scout needs an online option, point them to 7b or 7d.`

### 4. 7c gives a contradictory standard for a post-office tour · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req7/index.md:77` `"7c: They mailed a package at the post office | An errand isn't a tour. Suggest calling ahead to ask whether someone can show them around. Walking through with questions in mind is fine, too."`
- Dana: Saying an errand isn't a tour and immediately adding "Walking through with questions in mind is fine, too" leaves me guessing what the standard is at a post office, where the public area is just a lobby and a counter.
- Change: Replace the last sentence with: `At a post office, that means arranging to see behind the counter or talk with staff; at a federal courthouse, museum, or national park visitor center, walking through the public spaces with questions in mind is fine.`

### 5. Washington's Farewell Address is framed as mandatory because of this site's Scout guide · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req6/index.md:36` `"Washington's Farewell Address | It was printed in a newspaper, not spoken aloud. It was written as an address to the people, and the Scout's guide suggests it, so approve it."`
- Dana: Right after telling me to turn down "Letter from Birmingham Jail" because it isn't a speech, you tell me "so approve it" for a printed newspaper address because this site's Scout guide suggests it. That makes your own site's recommendation sound like a rule, when Requirement 6 leaves speech approval to the counselor.
- Change: Replace "and the Scout's guide suggests it, so approve it." with "and it's commonly treated as a national address (and listed in the Scout's guide here), so it's reasonable to approve it if the Scout picks it."

### 6. "Weekends included" in Requirement 5 is easy to misread · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req5/index.md:12` `"- **Five days in a row,** weekends included, of **one** of these: watching the national evening news, or reading the main stories in a national newspaper or news site."`
- Dana: Skimming this the night before a session, "weekends included" reads like the Scout has to include a weekend, even though line 24 clarifies that Monday to Friday is fine.
- Change: Replace `**Five days in a row,** weekends included,` with `**Five calendar days in a row** (weekends count, and can't be skipped),`.

### 7. Req 2 blurs federalism by saying state and local governments carry out the Preamble · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req2/index.md:38` `"The Scout uses a local example, such as the police or a public school | Fine. The purposes are broad, and state and local government help carry them out."`
- Dana: The Preamble states the purposes of the federal Constitution; policing and public schools are state and local powers, not agencies carrying out the U.S. Constitution's Preamble. Accepting a local example is fine for a 12-year-old, but the guide shouldn't muddy federalism right before Requirement 3.
- Change: Replace "and state and local government help carry them out." with "so connecting ideals like justice or domestic tranquility to everyday community life is fine, even when state or local agencies handle the day-to-day work."

### 8. Req 8 omits at-large states and contradicts itself for D.C. and territories · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req8/index.md:21` `"In a state | Two senators, elected by the whole state, and one representative, elected by their district."`
- Dana: Six states have only one at-large representative elected by the whole state, not a district. And line 12 says `"sent to one of the three,"` which doesn't fit Scouts in D.C., Puerto Rico, or the territories whom lines 22–23 correctly note have one delegate or resident commissioner and no senators.
- Change: On line 21, change `elected by their district.` to `elected by their district (or statewide in single-representative states).` On line 12, change `**sent** to one of the three.` to `**sent** to one of their members of Congress.`

### 9. Req 8 is the only requirement page without an "Ask" conversation starter · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req8/index.md:10` `"{{< mbc/expect path=\"8\" >}}"`
- Dana: Every other requirement page gives me a ready-to-use **Ask:** question inside the expectations box, which is great when I'm prepping in five minutes. Requirement 8 leaves it out, even though talking neutrally about a kid's letter on a political issue is one of the trickiest moments in the badge.
- Change: Add `**Ask:** "What made you pick this issue, and what do you hope your member of Congress does about it?"` at the bottom of the `mbc/expect` block in `req8/index.md`.

### 10. Req 3 omits the two-thirds threshold for Senate treaty ratification · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req3/index.md:44` `"Override a veto with two-thirds of both houses. Control the money. Impeach, and remove from office. The Senate confirms top officials and approves treaties."`
- Dana: Since the same row specifies the two-thirds vote to override a veto, saying the Senate simply "approves treaties" flattens the constitutional two-thirds threshold for treaty ratification.
- Change: Change `and approves treaties.` to `and ratifies treaties by a two-thirds vote.`

## What worked
- `_index.md:30` `"Registering only as a merit badge counselor doesn't make you one of the two"` — catches the exact Youth Protection mistake a first-time counselor would make if two Scouts asked to meet together.
- `req3/index.md:61` `"An executive order can come up here: it directs the executive branch and has to rest on the Constitution or a law."` and `req4/index.md:22` `"It matters because it holds **states** to that, and much of civil rights law rests on it."` — constitutionally accurate in plain English, which makes me trust the rest of the guide.
- `req1/index.md:10` `"**You can't ask for:** the articles or amendments in order, dates or signers, anything recited from memory, or a set number of principles."` — having this line at the top of every requirement page immediately sets the ceiling so I don't over-test a kid.

## Blind spot, set aside
- I wanted to press the Scout on Requirement 4b to explain incorporation doctrine or name a landmark Supreme Court case (like *Brown v. Board of Education*) to prove they really get why the 14th Amendment matters — doesn't stand because the requirement asks to discuss its importance, and `req4/index.md` rightly notes I can't require court cases.
- My first instinct on Requirements 3 and 4 was to walk the Scout through a short lecture on separation of powers and the 14th Amendment and then quiz them on it — doesn't stand because `evaluating-requirements/index.md` defines *discuss* as a back-and-forth conversation, not a lecture followed by a quiz.

## Still unanswered
- When a Scout emails me to start, do I need to confirm anything with their Scoutmaster first, or wait for a blue card or Scoutbook connection before our first session?
- Once the Scout finishes all eight requirements, what exact steps do I take to submit or record the completed badge so it counts toward Eagle?
