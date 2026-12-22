# Dana Reyes (new-subject-expert) on hiking

- Model: Gemini, Harness: agy
- Commit: 29e68419
- Expertise: Backcountry hiking guide and Wilderness First Responder who has led day hikes and multi-day treks for fifteen years.

## Verdict

I'd use this guide the night before my first session—the "You can't ask for" guardrails and the first-aid summaries kept me from over-complicating things or letting dangerous myths slide. I'd hesitate to hand it to another brand-new counselor until it fixes a couple of real hiking-safety gaps (elevation gain on 20-mile days and the 10-percent rule) and explains the Scouting paperwork it keeps referencing.

## Findings

### 1. Unexplained Scouting terms and missing sign-off mechanics · major
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:84` `"The hikes and reports happen elsewhere, so expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."`
- Dana: I've never seen a blue card or logged into Scoutbook, and neither this page nor Evaluating Requirements tells me what a "partial" is or what I actually sign at the first meeting versus after each hike. I'm walking into my first session knowing the hiking side cold and guessing at the paperwork.
- Change: Add a short "Paperwork and signing off" block in `_index.md` (or link to a general counselor page that covers it) explaining what a blue card and Scoutbook are, that you initial requirements (including 4a–4e one hike at a time) as the Scout finishes them—a "partial"—and sign the whole badge once all five requirements are done.

### 2. Time and daylight check ignores elevation gain · major
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:37` `"Time and daylight | At two miles an hour, 10 miles is five hours of walking and 20 is ten, before any stops. Short winter days may not have room for 20."`
- Dana: Two miles an hour works on flat ground, but put 3,000 feet of climbing on a 20-mile route and you've added an hour and a half to two hours—enough to catch a kid in the dark. If my approval is supposed to be the last safety check before a 20-mile day, leaving elevation gain out of the time estimate is a real miss.
- Change: Replace with: `"At two miles an hour on flat ground, 10 miles is five hours of walking and 20 is ten, before any stops. Add roughly 30 minutes for every 1,000 feet of climbing, and more on steep or rocky trails. Short winter days may not have room for 20."`

### 3. The 10-percent rule misapplied to beginner walking, with no clear standard · major
- Where: `hugo/content/merit-badges/hiking/counselor/req3/index.md:28` `"The plan jumps from 2 miles to 10 in a week | It's their plan, but talk it through. A big jump is how people get blisters and sore knees. Ask what a step in between would be. Many trainers suggest adding about 10 percent a week. It's a guide, not a rule in the requirement."`
- Dana: Ten percent a week is a running-volume rule for high-impact mileage; for a kid starting at a 2-mile walk, it would take four months just to reach 10 miles. It also leaves me guessing what's the standard: if the Scout still hands me a 2-to-10 jump after we talk, do I sign off requirement 3 or not?
- Change: Replace the last two sentences with: `"Adding a mile or two a week—say 2, 4, 6, 8, 10 miles over a month or two—gives feet and knees time to adapt. That's a guide, not a rule: if the Scout has a real plan for building up, sign off requirement 3 and revisit readiness before you approve the first hike."`

### 4. Withholding approval for "readiness" conflicts with "no more and no less" · major
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:91` `"The 20-mile hike first | Allowed, but it's the hardest one. If the Scout isn't ready for it, say so, and don't approve it yet."`
- Dana: Requirement 3 just told me I can't ask for a fitness test or proof they followed their conditioning plan, and Evaluating Requirements says I can't add my own standard. Telling me to refuse a 20-mile hike if the Scout "isn't ready" blurs the line between a safety check and inventing a prerequisite I'm not allowed to set.
- Change: Replace with: `"Allowed, though it's the hardest one. Your approval is a safety check: if the plan doesn't account for daylight, water, and a way to bail out early—or the Scout hasn't tested their shoes yet—ask them to fix the plan (or start with a 10-miler) before you approve it. You can't require the 10-mile hikes first as a rule, only a safe plan."`

### 5. Asking the Scout to wrap the counselor's ankle · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req1/index.md:81` `"1b: Quick answers with no detail | Hand over a first aid kit and an elastic bandage: \"Show me on my ankle.\" Naming the treatment isn't showing it."`
- Dana: I just took Youth Protection Training, and asking a 12-year-old to wrap my foot and ankle is awkward even with a parent sitting right there. Have the kid wrap their own ankle or their parent's instead.
- Change: Replace `"Show me on my ankle."` with `"Show me on your own ankle (or your parent's)."`

### 6. Sprained ankle wrap says "from the toes" instead of leaving toes exposed · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req1/index.md:57` `"Sprained ankle | Stop, take the weight off, cool it, and wrap it from the toes to above the ankle: snug, with toes that stay pink and warm. If they can't put weight on it, treat it as a break and get help."`
- Dana: An ankle wrap starts at the base of the toes and leaves the toes uncovered—if the Scout wraps over the toes, they can't check whether the toes stay pink and warm. Calling an inability to bear weight a "possible break" is also more accurate, since a severe sprain can keep someone off their foot too.
- Change: Replace with: `"Stop, take the weight off, cool it, and wrap from the base of the toes (leaving toes uncovered) to above the ankle: snug, with toes that stay pink and warm. If they can't bear weight on it, treat it as a possible break and get help."`

### 7. Tick bite guidance omits common harmful myths · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req1/index.md:60` `"Tick bites | Pull it straight out with tweezers held close to the skin. Wash, and watch for a rash or illness afterward."`
- Dana: For snakebite you rightly flag "No cutting, sucking, ice or tourniquet," and for hyperventilation you flag the paper bag, but for ticks you skip the myths kids actually try—matches, petroleum jelly, twisting—which can make the tick regurgitate into the bite.
- Change: Add `"**No burning, twisting, or coating it in petroleum jelly.**"` to the end of the Tick bites row.

### 8. No "Ask" prompts for requirements 4 and 5 · minor
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:59` `"On these pages, an **Ask** line gives you a question to open the conversation. Not every requirement needs one."`
- Dana: Requirements 4 and 5 are where I'll spend most of my time talking with the Scout, and neither page has an **Ask** line. Having one concrete question for reviewing a hike plan and one for pulling details out of a thin report would help me avoid slipping into lecture mode.
- Change: Add an **Ask** line to `req4/index.md` (`"Walk me through your plan: where do you refill water, and what's your plan if someone gets a blister at mile six?"`) and to `req5/index.md` (`"What surprised you most on this hike, and what would you pack differently next time?"`).

### 9. Short hike in requirement 5 leaves the replacement report implicit · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req5/index.md:39` `"The hike in the report comes out short | Ask about it. If it wasn't 10 or 20 miles, the report is fine but [requirement 4](/merit-badges/hiking/counselor/req4/#which-miles-count) isn't met by that hike."`
- Dana: Requirement 5 asks for a report on each of the five hikes in requirement 4, so telling me "the report is fine" when the hike didn't count is confusing—the Scout will still owe a report on the replacement hike.
- Change: Replace `"the report is fine but [requirement 4](/merit-badges/hiking/counselor/req4/#which-miles-count) isn't met by that hike."` with `"that hike doesn't count for [requirement 4](/merit-badges/hiking/counselor/req4/#which-miles-count), so they'll need a report on the replacement hike too."`

### 10. Frostbite rewarming doesn't warn against direct heat · polish
- Where: `hugo/content/merit-badges/hiking/counselor/req1/index.md:40` `"Frostbite | Get medical help, and **don't rub.** Warm it only if it won't freeze again."`
- Dana: If a Scout suggests warming frostbitten fingers over a camp stove or in hot water, that's a burn on numb skin, and a quick phrase here would make sure a counselor catches it.
- Change: Replace with: `"Get medical help, and **don't rub.** Warm it gently (warm, not hot, water—never direct heat) only if it won't freeze again."`

## What worked

- `hugo/content/merit-badges/hiking/counselor/req1/index.md:83` `"1b: \"Heatstroke is when they stop sweating\" | Not always. After hard exercise the skin can still be wet. Confusion is the sign to act on."` — Nails a dangerous, widespread myth in one line and points to the real red flag.
- `hugo/content/merit-badges/hiking/counselor/_index.md:30` `"- **Never one-on-one.** With one Scout, a parent or guardian is present, in person or on the call. With two or more Scouts, two registered leaders are present (7.0.3.1). If merit badge counselor is your only registration, you aren't one of those two: you need two **others**"` — Clear, plain-English Youth Protection guidance I wouldn't have known as a counselor-only registrant.
- `hugo/content/merit-badges/hiking/counselor/req4/index.md:11` `"**You can't ask for:** a certain pace, a certain trail, hills, a loaded pack, a Scouting event, a phone track, or being there yourself."` — Putting this at the top of every requirement page stops me from importing my own guiding standards before I even read the requirement.

## Blind spot, set aside

- Wanting the Scout to hike real trails with elevation and carry the Ten Essentials instead of walking city sidewalks with a school bag — requirement 4 only asks for a map route, clothing/equipment list, and trail lunch, so requiring specific terrain or gear would add to the requirement.
- Wanting proof that the Scout actually followed their conditioning plan before approving the 10-mile hikes — requirement 3 only asks the Scout to develop a plan and describe how they'll build fitness, not log workouts.
- Wanting the Scout to cover four or five core trail hazards in 1a instead of "more than one" — the requirement says "the most likely hazards" without setting a count, so "more than one" is the textual floor.

## Still unanswered

- What do I actually sign at the first session, after each individual hike (4a–4e), and at the end—and how do I connect with a Scout in Scoutbook or fill in a blue card if they bring one?
- When I approve a hike plan for a troop or patrol trip I'm not attending, am I supposed to check that two registered leaders are going, or is that the Scoutmaster's job?
