# Dana Reyes (new-subject-expert) on emergency-preparedness

- Model: Gemini, Harness: agy
- Commit: fcb1f7ba
- Expertise: County emergency management coordinator with fifteen years in municipal disaster planning, ICS operations, and public safety.

## Verdict
I would use this guide tomorrow night to prep for my first Scout—the "You can't ask for" lines and the "Ask" prompts immediately tell me what the standard is without making me guess how deep to go. Before I'd hand it on to another brand-new counselor, though, it needs a plain-English explanation of how blue cards, partials, and Scoutbook actually work, plus a safety cleanup on the live-wire and ice rescues in requirement 4.

## Findings
### 1. Sign-off mechanics (blue cards, partials, Scoutbook) are assumed, never explained · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:120` "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: I've never seen a blue card filled in, I don't know what a partial looks like, and I don't know whether I sign off each requirement as the Scout finishes it or wait until the end. The overview links to "Evaluating Requirements," which also says "record the partial" without walking a first-time counselor through the actual paperwork.
- Change: Next to the Evaluating Requirements link in `_index.md`, add a short note or link to a general counselor page explaining what a blue card and Scoutbook are, what a partial is, and when the counselor signs off.

### 2. Live-wire rescue delays calling 911 and suggests grabbing a live plug · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req4/index.md:21-23` "2. Cut the power: pull the plug by its insulated part, or shut it off at the main switch or breaker. 3. If they can't, stand somewhere dry and push the wire away with something dry that doesn't conduct, such as a wooden broom handle. 4. Call 911, or have someone else call. Then first aid."
- Dana: Waiting until step 4 to call 911—after hunting for a breaker box or a broom handle—delays EMS when seconds matter, and grabbing the plug on a faulted live cord is riskier than flipping the breaker. In my field, activating 911 happens right away once you recognize the hazard, not after you've finished the rescue.
- Change: Reorder `4.a` so calling 911 (or shouting for someone else to call) is step 2 right after "Don't touch the person or the wire," and put shutting off the breaker or main switch ahead of unplugging an undamaged cord.

### 3. Accepting a dry towel or rolled-up newspaper on a live wire undermines the safety standard · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req4/index.md:69` "4a: A dry towel or a rolled-up newspaper | The pamphlet lists both. Accept them **after** cutting the power has been tried. The Scout never touches the wire or the person."
- Dana: Using a towel or rolled-up newspaper puts a kid's hands inches from a live household wire, and a towel can easily hold moisture you don't notice. The guide rightly overrides the pamphlet on crawling onto ice in `4d` for safety, so it shouldn't pass a towel or newspaper here without teaching a safer option.
- Change: Change to: "The pamphlet lists both, so don't fail the Scout for citing them after trying to cut power, but teach them why a long dry wooden or fiberglass handle keeps their hands at a safe distance—and that calling 911 and waiting is safer if they aren't sure."

### 4. Ice-rescue standard is missing from the 4d "met when" block · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req4/index.md:48` "More than one nonswimming rescue, with **at least one for someone who's fallen through ice**:"
- Dana: The "met when" block tells me the Scout has to show an ice rescue, then lists only generic reach/throw/row water rescues without saying what makes ice different. The warning not to crawl onto the ice is buried down in Situations, where I could easily miss it the night before a session.
- Change: Add a bullet directly under the 4d list: "**On ice:** stay on solid shore, call 911 immediately (cold water incapacitates fast), and reach or throw from shore—never walk or crawl onto the ice."

### 5. Flammable liquid storage rules out approved plastic fuel cans · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:52` "1b2. Flammable liquid fire | Get out and call 911. Fuel is stored in closed metal containers outside the home."
- Dana: Standard UL-listed red plastic gas cans are approved for household fuel storage, not just metal containers, and keeping them away from ignition sources like water heaters is just as critical. As written, this makes it sound like I should correct a Scout who says "an approved plastic gas can in the shed."
- Change: Replace with: "1b2. Flammable liquid fire | Get out and call 911. Fuel is stored in approved safety containers (metal or UL-listed plastic) outside the living space, away from heat and ignition sources."

### 6. Maritime sound distress signal is described imprecisely · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req5/index.md:38` "- a horn or a whistle, sounded again and again"
- Dana: On the water, the recognized maritime sound distress signal is a continuous blast on a horn or whistle; "sounded again and again" is vague enough to confuse with maneuvering or danger signals. Line 42 also just says "a beacon" instead of naming an EPIRB or PLB.
- Change: Replace line 38 with `- a continuous blast on a horn or whistle (or repeated sets of three blasts)` and line 42 with `- an emergency beacon (EPIRB or PLB), pointed out but **not switched on**`.

### 7. NIMS description leaves out nongovernmental and private-sector partners · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req7/index.md:15` "- **NIMS:** a national system that lets every agency, from a town to the federal government, work the same way in an emergency, with the same words and methods"
- Dana: NIMS explicitly brings in nongovernmental organizations and private-sector partners—like the Red Cross, utilities, and volunteer groups—not just government agencies. Leaving them out misses the exact bridge to `7c`, where a Scout troop plugs into an incident.
- Change: Replace with: "- **NIMS:** a national system that lets government agencies, nonprofits (like the Red Cross) and private-sector partners work the same way in an emergency, with the same words and methods"

### 8. Unexplained Scouting terms ("Safe Swim Defense", "Safety Afloat", "crew", "ship") · polish
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req4/index.md:59` "If anyone goes in or on the water, Safe Swim Defense or Safety Afloat applies, with a trained adult 21 or older (7.0.1.1)."
- Dana: I don't know what Safe Swim Defense or Safety Afloat are, and `req7/index.md:59` also drops "a crew, a ship or a troop" without explaining them. A two-word gloss or link keeps a new counselor from wondering whether they missed a required training.
- Change: Add "(Scouting's water-safety rules)" or link to them in `req4/index.md:59`, and note in `req7/index.md:59` that crews and ships are other Scouting units.

### 9. Missing "Ask" prompts on discussion/presentation requirements 3b and 8b · polish
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req3/index.md:33` "Half a page of notes for each is plenty. Nothing says the plans have to be typed or in a certain form."
- Dana: The overview tells me every non-demonstration requirement has an **Ask** line to open the conversation, and I rely on those so I don't slip into lecturing. Both `3b` and `8b` leave it out, even though the Scout has to walk me through their plans.
- Change: Add an **Ask** line to `3b` (e.g., `**Ask:** "Pick one of these outings—what's the first sign something is going wrong, and where does your family regroup?"`) and to `8b` (`**Ask:** "If the power and cell towers are out at 7 p.m., how does your patrol actually get the word?"`).

## What worked
- `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:33` "If merit badge counselor is your only registration, you aren't one of those two: you need two **others**" — That single sentence would have saved me from an accidental Youth Protection violation if two Scouts asked to meet together.
- `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:36` "**Accept any box the Scout can give a reason for.** What you're looking for is five different ways of thinking, not the right label." — Keeps me from turning a 12-year-old's chart into a FEMA terminology exam and flags up front that the pamphlet itself isn't consistent.
- `hugo/content/merit-badges/emergency-preparedness/counselor/req7/index.md:58` "Turning up uninvited gets in the way. FEMA's rule is that people deploy only when asked. Ask who would ask for them." — Nails one of the hardest real-world lessons in emergency management (no self-deployment) in two sentences a kid will actually remember.

## Blind spot, set aside
- Wanting the Scout to use FEMA's exact National Preparedness Goal definitions for Prevention, Protection, and Mitigation (for instance, keeping Prevention focused on stopping imminent threats rather than everyday accidents) — Doesn't stand: requirement 1a asks the Scout to discuss the five aspects and the questions to ask themselves, not recite federal doctrine, and the pamphlet itself blends them.
- Wanting to test the Scout's first aid skills before signing off requirement 9 if they earned the First Aid merit badge two years ago and seem rusty — Doesn't stand: the requirement is only to earn the First Aid merit badge, and the guide cites 7.0.4.6 that once earned, a counselor does not retest it.
- Wanting to lecture through the five ICS sections and quiz the Scout on the org chart for requirement 7a — Doesn't stand: 7a asks the Scout to describe NIMS and local ICS in plain words, and adding a quiz goes beyond the requirement as written (10.1.2.0).

## Still unanswered
- Before our first session, does the Scoutmaster have to sign something to approve the Scout starting the badge with me, or do I just meet with the Scout and parent and sign off later?
- The session plan suggests doing requirements 4, 5, and 6 "at a troop meeting or a campout," with helpers for 6—if I'm only counseling one Scout with a parent, can the parent be the second stretcher carrier with a loaded pack as the patient, or do I need to coordinate with the troop?
