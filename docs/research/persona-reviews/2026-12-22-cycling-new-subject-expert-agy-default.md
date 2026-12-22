# Dana Reyes (new-subject-expert) on cycling

- Model: Gemini, Harness: agy
- Commit: f9ba4fbf
- Expertise: Certified bicycle mechanic and League Cycling Instructor who has run an independent bike shop's service department and taught adult road and trail clinics for fifteen years.

## Verdict
I'd use this guide for my first Scout—the cycling fundamentals are mostly right, the "met when" standards keep me from guessing how deep to go, and it clearly labels where the site is giving its own reading. A few mechanical and trail-technique slips need fixing before I'd hand it to another shop mechanic, though, and it still leaves a brand-new counselor guessing how blue cards, Scoutbook, and sign-offs actually work.

## Findings
### 1. Climbing weight distribution is backwards on rear-wheel traction · major
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:91` "Weight a little forward, so the front wheel stays down and the back one grips."
- Dana: Shifting weight forward keeps the front wheel down, but it unweights the rear tire and makes it spin out on loose climbs. On a steep or loose hill, you drop your chest low while keeping your weight centered over the saddle so the rear tire still hooks up.
- Change: Replace with: `Chest low and weight centered over the saddle so the front wheel stays down while the rear tire keeps traction. Sits for a steady climb, crouches low over the nose of the saddle when it's steep or loose, stands for a short push where the grip is good.`

### 2. Blue cards, Scoutbook, partials, and when to sign are never explained · major
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:109` "Expect a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: I've never seen a blue card or opened Scoutbook, and the guide drops both terms—plus "partial"—without telling me what I sign, when I sign it, or whether the Scout needs a unit leader's approval first. The only general link at the top goes to Evaluating Requirements, which doesn't explain the paperwork either.
- Change: In `hugo/content/merit-badges/cycling/counselor/_index.md:28`, add a link to a general counseling page on starting a badge, blue cards, Scoutbook, and signing off partials—or add two lines explaining that the Scout starts with a blue card or Scoutbook connection from their unit leader and that you initial each requirement as they pass it.

### 3. Putting a young Scout in the front seat of a tandem can be unsafe · major
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:179` "In a safety test the Scout has to steer, so they sit in front."
- Dana: On a tandem, the captain up front has to fit the front cockpit and be strong enough to hold the bike upright and steer against the stoker's weight. Putting a 12-year-old in front with an adult behind them is often unrideable or dangerous.
- Change: Replace with: `In a safety test the Scout has to steer, so they sit in front only if the front cockpit fits them and they can safely hold, steer and stop the bike with the stoker aboard. If they can't—because of size or disability, for example—ask the council advancement committee first.`

### 4. Disc brake advice is incomplete and contradicts 4c's checklist · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req4/index.md:53` "Cable-pulled ones adjust at the cable. Hydraulic ones mostly adjust themselves; the Scout can show how the caliper is centered."
- Dana: On mechanical disc brakes, taking up pad wear only at the cable ruins lever pull—you also adjust the stationary inner pad on the caliper. Meanwhile, the 4c standard above (line 27) asks to "take up slack in the cable" without allowing for hydraulic brakes, and neither 4c nor 4e warns Scouts never to squeeze a hydraulic lever with the wheel out, which locks the pads together.
- Change: In `req4/index.md:27`, add `(or center the caliper on hydraulic disc brakes)`. In `req4/index.md:53`, replace with: `The disc spins without rubbing. Cable-pulled ones adjust at the cable and the inner pad adjuster on the caliper. Hydraulic ones mostly adjust themselves; the Scout can show how the caliper is centered—and never squeeze a hydraulic brake lever while the wheel is off the bike.`

### 5. Handlebar adjustment skips stem safety limits and headset preload · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req4/index.md:51` "On many newer bikes the height only changes with spacers or a different stem. They can say so, and show how to straighten and tighten the bars."
- Dana: You rightly call out the seatpost limit mark on the line above, but leave out the minimum-insertion mark on older quill stems—raising one past that line can pull it out of the steerer tube. On newer threadless stems, if a kid loosens the top cap instead of just the stem pinch bolts, they can leave the headset bearings loose.
- Change: Replace with: `Square to the front wheel, and tight. On a quill stem, it isn't raised past its minimum-insertion mark. On newer threadless stems, height only changes with spacers or a different stem; they can say so, and show how to straighten and tighten the bars using the stem pinch bolts without disturbing the headset preload.`

### 6. Requirement 4b says "with tools" despite quick-release seatpost clamps · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req4/index.md:23` "Both, with tools: loosen, move, tighten."
- Dana: Plenty of youth and mountain bikes have a quick-release clamp on the seatpost that doesn't take a tool. Reading this literally, a new counselor could think a quick-release adjustment doesn't meet the standard.
- Change: Replace with: `Both: loosen, move, and tighten (using tools or a quick-release clamp, depending on the bike).`

### 7. Road-edge riding in 6a1 drops narrow-lane positioning · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:46` "6a1d. Road edge | A steady line a few feet out from the edge, clear of the gutter."
- Dana: Requirement 2 gets lane position right—take the center of a lane that's too narrow to share—but the road-test checklist leaves that out. If a counselor only skims 6a1 the night before the test, they might hold back a Scout who properly controls a narrow lane.
- Change: Replace with: `A steady line a few feet out from the edge, clear of the gutter—or the center of the lane when it's too narrow for a car to pass safely beside them.`

## What worked
- Two-deep clarity for counselors (`hugo/content/merit-badges/cycling/counselor/_index.md:40`): `"If merit badge counselor is your only registration, you aren't one of those two: you need two **others**"` — I would have assumed I counted as one of the two adults with a pair of Scouts; this saved me from a real Youth Protection mistake.
- Real emergency-braking technique (`hugo/content/merit-badges/cycling/counselor/req5/index.md:21`): `"Weight moves back and low, and the back wheel stays down. The front brake does most of the stopping, so it's squeezed hard, never grabbed."` — Accurate cycling physics instead of the old myth to stay off the front brake.
- Honest separation of shop practice and official text (`hugo/content/merit-badges/cycling/counselor/req4/index.md:93`): `"Only one side of the tire came off | Accept it. The text says 'removing the tire', but the pamphlet recommends taking off one side when you change a tube, and it does the same job. This is our reading."` — Matches how every mechanic actually changes a tube and makes clear where the site's advice begins.

## Blind spot, set aside
- Making the Scout identify local poison ivy and venomous snakes in 1b — The requirement only asks them to explain *why* they should be able to identify them, not pass an ID quiz.
- Having the Scout index a derailleur from scratch or check chain wear in 4c — The standard is showing how to adjust brakes and derailleurs, not doing a full shop tune-up.
- Lecturing through state bike laws in requirement 2 and quizzing the Scout afterward — "Discuss" calls for a back-and-forth conversation, not a classroom lecture and test.

## Still unanswered
- What should I tell the Scout and their parent to bring to the very first session—their helmet for requirement 3, a blue card, a copy of the pamphlet?
- Once the Scout passes the final requirement, how do I turn in the sign-off so their troop actually records the badge?
