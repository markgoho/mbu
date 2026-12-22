# Dana Reyes (new-subject-expert) on hiking (re-review)

- Model: Gemini, Harness: agy
- Commit: 91884acc
- Expertise: Backcountry hiking guide and Wilderness First Responder who has led day hikes and multi-day treks for fifteen years.

## Findings re-checked

- **D1**: not resolved — I agree this belongs on a shared counselor page, so I don't disagree with tracking it in #363, but until that page exists and is linked from `_index.md:72`, a new counselor still hits "partial," "blue card," and "Scoutbook" with no explanation of what to sign or when.
- **D2**: resolved — `req4/index.md:38` now adds roughly 30 minutes per 1,000 feet of climbing (and more on rough ground) to the time-and-daylight check.
- **D3**: resolved — `req3/index.md:28` replaces the 10-percent rule with Scouting America's sample progression and gives a clear standard ("any plan with real steps in it is enough").
- **D4**: resolved — `req4/index.md:48` and `req4/index.md:94` tie holding approval to specific safety problems rather than vague "readiness."
- **D5**: resolved — `req1/index.md:81` now says `"Show me on your own ankle."`
- **D6**: resolved — `req1/index.md:57` starts the wrap at the base of the toes with toes showing to check warmth and color, and calls inability to bear weight a "possible break."
- **D7**: resolved — `req1/index.md:60` adds `**No matches, petroleum jelly or twisting.**`
- **D8**: resolved — `req4/index.md:33` adds a natural opener before the plan checklist and `req5/index.md:28–29` add concrete follow-up questions for thin reports without forcing an Ask line where the verb doesn't call for one.
- **D9**: resolved — `req5/index.md:39` now makes clear the replacement hike needs its own report.
- **D10**: resolved — `req1/index.md:40` specifies lukewarm water and warns against warming over a stove or fire.

## Verdict

The hiking safety and first-aid guidance is now solid, and the boundaries between a safety check, this guide's advice, and the official text are clear enough that I'd use it and hand it to another new counselor. Once the shared paperwork page (#363) lands and links from the overview, a first-time counselor won't have to guess at anything going into session one.

## Findings

### 1. "20-mile hike first" wording narrows the safety check too far · polish
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:94` `"The 20-mile hike first | Allowed, though it's the hardest one, so suggest a 10 first. You can't require it. Look for daylight, water, shoes they've walked in and a place to stop early, and hold your approval only if one of those is missing."`
- Dana: Just above, the checklist rightly tells me not to approve a hike if the Scout is going alone, if the route is short, or if the weather plan is unsafe. Saying "only if one of those is missing" here makes it sound like those four items are the only reasons I can hold a 20-mile plan.
- Change: Replace `"and hold your approval only if one of those is missing."` with `"and hold your approval only for a specific safety gap like those (or the rest of the checklist above)."`

## What worked

- `hugo/content/merit-badges/hiking/counselor/req4/index.md:48` `"If something isn't safe, say what needs to change and approve it when it has. Hold a plan for a specific problem like the ones above, never for a fitness test, neatness, spelling, or a list that isn't the one you'd pack."` — Gives me a concrete standard I can apply without worrying I'm adding to the requirement.
- `hugo/content/merit-badges/hiking/counselor/_index.md:41` `"On a Scouting hike, two registered leaders 21 or older go too, even if it's only a patrol. Seeing to that is the trip leader's job ([Guide to Safe Scouting](https://www.scouting.org/health-and-safety/gss/gss01/)). You don't have to go."` — Directly answers where my responsibility stops when I'm not on the hike.
- `hugo/content/merit-badges/hiking/counselor/req1/index.md:57` `"Sprained ankle | Stop, take the weight off, cool it, and wrap it from the base of the toes to above the ankle. Snug, with the toes showing so you can check they stay warm and keep their color. If they can't put weight on it, treat it as a possible break and get help."` — Clinically accurate and works for every skin tone.

## Blind spot, set aside

- Wanting to require a Scout to complete at least one 10-mile hike before approving the 20-mile hike — the requirement explicitly allows the five hikes in any order, so I can suggest a 10 first but can only hold approval for a specific safety gap in the plan.

## Still unanswered

- How to record partials and final sign-offs on a blue card or in Scoutbook (deferred to shared issue #363).
