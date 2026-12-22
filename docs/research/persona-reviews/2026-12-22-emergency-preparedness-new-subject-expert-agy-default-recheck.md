# Dana Reyes (new-subject-expert) on emergency-preparedness

- Model: Gemini, Harness: agy
- Commit: 42d05556
- Expertise: County emergency management coordinator with fifteen years in municipal disaster planning, ICS operations, and public safety.

## Findings re-checked

- **D1**: **not resolved** — Moved to #363 as a shared fix across all counselor guides. I agree it belongs in the shared counselor pages rather than repeated per badge, but until #363 lands, `_index.md:105` still tells a first-time counselor to "record a partial, on the blue card or in Scoutbook" without explaining how.
- **D2**: **resolved** — `req4/index.md:18-19` now puts calling 911 right away in step 1 and puts cutting power at the breaker or main switch ahead of pulling the plug.
- **D3**: **resolved** — `req4/index.md:69` now avoids failing a Scout for citing the pamphlet while directing the counselor to teach why a long wooden handle is safer and that waiting for help is right if they aren't sure.
- **D4**: **resolved** — `req4/index.md:51` puts the ice-rescue standard (stay off the ice, call 911 at once, reach or slide a rope/ladder from shore) right inside the 4d expectation block.
- **D5**: **resolved** — `req1/index.md:53` now says "containers approved for it, outside the home and away from heat," which covers both metal and UL-listed plastic fuel cans.
- **D6**: **resolved** — `req5/index.md:38,43` now cover a continuous or repeated horn/whistle signal and name EPIRB and PLB.
- **D7**: **resolved** — `req7/index.md:15` now includes "groups like the Red Cross" alongside governments in the NIMS description.
- **D8**: **resolved** — `req4/index.md:59` glosses Safe Swim Defense and Safety Afloat as Scouting's water safety rules, and `req7/index.md:59` and `req8/index.md:66` make Venturing crews and Sea Scout ships clear in context.
- **D9**: **resolved** — `_index.md:78` now clarifies that not every requirement needs an **Ask** line, and limiting them to discussion requirements makes sense.

## Verdict
I would use this guide as it stands and hand it on to another brand-new counselor—the safety fixes in requirement 4, the clearer scheduling and OK list up front, and the new Situations rows answer almost everything I'd worry about the night before a session. The only caveat I'd pass along is to ask the Scoutmaster how blue cards, partials, and Scoutbook work until the shared counselor pages cover it.

## Findings

### 1. School drill helper roles fit a fire drill, not a lockdown drill · polish
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req8/index.md:76` "A school fire drill or lockdown drill | Filing out with the class is following a drill, not taking part in a **service** project. Helping to run it is: guiding younger students, checking rooms off with a teacher, or watching the clock."
- Dana: Guiding younger kids or checking rooms off with a teacher works for a fire drill, but in a lockdown drill nobody should be moving through halls checking rooms. Grouping both drills with the same examples could give a Scout the wrong picture of what a student helper does during a lockdown.
- Change: Split the examples slightly, e.g.: `Helping to run a fire drill is: guiding younger students, checking attendance with a teacher at the meeting spot, or watching the clock.`

## What worked
- `hugo/content/merit-badges/emergency-preparedness/counselor/req4/index.md:51` "**On ice:** the Scout stays off it. Call 911 at once, because cold water takes a person's strength fast. Then push out a ladder or a branch, or slide a rope with a loop tied in the end." — Put the exact lifesaving priorities right where I'll see them before a session, including the loop in the rope for cold hands.
- `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:114` "For 7a, ask who's in charge at a troop campout and who reports to whom. That's a chain of command." — Gives me a clean, 12-year-old-friendly way into ICS without pulling out a FEMA slide deck.
- `hugo/content/merit-badges/emergency-preparedness/counselor/req6/index.md:48` "Only the Scout and a parent are there | That works. The parent takes the other end, and a loaded pack is the patient." — Directly solves the logistics question I had for a one-on-one-plus-parent session.

## Blind spot, set aside
- Wanting `req7/index.md:15` to also name private-sector partners (such as utilities and hospitals) alongside governments and nonprofits in the NIMS definition — Doesn't stand: for a Scout describing NIMS in plain words, "governments, and groups like the Red Cross" already conveys the multi-sector coordination without turning 7a into an emergency-management vocabulary test.

## Still unanswered
- Before our first session, does the Scoutmaster have to sign something to approve the Scout starting the badge with me, or do I just meet with the Scout and parent and sign off later? (Noted as tracked in #363.)
