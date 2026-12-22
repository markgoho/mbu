# Dana Reyes (new-subject-expert) on cycling

- Model: Gemini, Harness: agy
- Commit: f2221ca5
- Expertise: Certified bicycle mechanic and League Cycling Instructor who has run an independent bike shop's service department and taught adult road and trail clinics for fifteen years.

## Findings re-checked

- **D1**: resolved. `hugo/content/merit-badges/cycling/counselor/req6/index.md:107` now gets the climbing balance right—chest low and weight just far enough forward without unloading the rear tire.
- **D2**: not resolved. Moving the full blue-card and Scoutbook walkthrough to a general page (#363) makes sense, and adding the unit leader check at `_index.md:61` helps, but "partial" is not explained where it first appears: it shows up unexplained at `_index.md:100` (`A partial from another counselor`) eight lines before `_index.md:108` defines it.
- **D3**: resolved. `hugo/content/merit-badges/cycling/counselor/req6/index.md:203` now limits front-seat tandem steering to a Scout who fits and can safely hold, steer, and stop the bike, with a clear fallback to another bike or the council advancement committee.
- **D4**: resolved. `hugo/content/merit-badges/cycling/counselor/req4/index.md:27` and `req4/index.md:55` now cover hydraulic centering, the inner pad adjuster on mechanical discs, and the warning not to squeeze a hydraulic lever with the wheel out.
- **D5**: resolved (with one minor wording slip on quill vs. threadless top bolts, noted below). `hugo/content/merit-badges/cycling/counselor/req4/index.md:53` now catches the stem limit mark and warns against disturbing headset preload.
- **D6**: resolved. `hugo/content/merit-badges/cycling/counselor/req4/index.md:23` now allows tools or a quick-release lever.
- **D7**: resolved. `hugo/content/merit-badges/cycling/counselor/req6/index.md:49` now includes taking the middle of a lane that is too narrow for a car to pass safely.

## Verdict
I'd use this guide and hand it to another shop mechanic or cycling instructor—the cycling mechanics, trail technique, and safety rulings are solid, and the distinction between official text and the site's reading is clear throughout. Only a few small wording slips remain in the revised lines. Once the general site covers blue cards and Scoutbook (#363), a brand-new counselor will have everything they need.

## Findings
### 1. Stem top-bolt warning doesn't distinguish threadless from quill stems · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req4/index.md:53` "They can say so, and show how to straighten and tighten the bars with the bolts on the side of the stem. The bolt on top sets the steering bearings, so leave it alone."
- Dana: Two sentences earlier you bring up older quill stems, where the bolt on top *is* the stem bolt you loosen to straighten or raise the bars. Leaving out "on a threadless stem" could make a counselor on an older bike tell a Scout not to touch the only bolt that adjusts it.
- Change: Replace the last sentence with: `On a threadless stem, the bolt on top sets the steering bearings, so leave it alone.`

### 2. Switching options example doesn't match both directions · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:205` "They switch from road to trail, or back | Allowed. A finished ride counts only if it meets the new option's text. An 8-mile ride on a trail you approve does. One on a street doesn't."
- Dana: Right after "road to trail, or back," the example says an 8-mile trail ride counts—which only works moving onto the trail option, not back to the road option where the shortest ride is 10 miles. A Scout switching off the road option wouldn't have an 8-mile ride on their log anyway.
- Change: Replace the last two sentences with: `A 10-mile ride on a multi-use trail you approve can count for either option; a street ride can't move to the trail option, and an 8-mile trail ride is too short for the road.`

### 3. "Partial" is still used before it is defined · minor
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:100` "A partial from another counselor | Accept what's signed off. Declining should be rare (7.0.3.3)."
- Dana: The first time I see the word "partial" in the guide, it isn't explained yet—the definition ("you sign what's done, on the blue card or in Scoutbook, and the rest is finished later") doesn't show up until eight lines later under one-day events.
- Change: At `_index.md:100`, replace with: `A partial from another counselor | A partial is a record of the requirements a Scout has already finished, on a blue card or in Scoutbook. Accept what's signed off; declining should be rare (7.0.3.3).`

## What worked
- Hydraulic brake warning (`hugo/content/merit-badges/cycling/counselor/req4/index.md:55`): `"**Never squeeze a hydraulic brake lever with the wheel out:** the pads can close up."` — Saves a counselor from turning a quick flat-repair demo into a bike-shop trip.
- Accurate climbing balance (`hugo/content/merit-badges/cycling/counselor/req6/index.md:107`): `"Chest low and weight just far enough forward to keep the front wheel down. Too far, and the back wheel spins."` — Concise, accurate trail physics any rider can check in seconds.
- Clear tandem safety ruling (`hugo/content/merit-badges/cycling/counselor/req6/index.md:203`): `"In a safety test the Scout has to steer, so they sit in front, if it fits them and they can hold, steer and stop it. If not, use another bike."` — Keeps a young Scout safe without shutting out tandem riders.

## Blind spot, set aside
- Taking both tire beads off in 4e (`req4/index.md:95`) — In the shop you only pop one bead to swap a tube, so my instinct is to call taking the whole tire off pointless, but the requirement literally says "removing the tire" and the guide rightly tells the counselor to explain the one-side trail method afterward.

## Still unanswered
- Until #363 lands, a brand-new counselor still doesn't know what to tell the Scout to bring to the first session (blue card, helmet, pamphlet) or how to submit the final sign-off once all six requirements are done.
