# Dana Reyes (new-subject-expert) on environmental-science

- Model: Gemini, Harness: agy
- Commit: 03b63a77
- Expertise: Environmental scientist and state watershed ecologist (15 years in field monitoring, habitat restoration, and environmental permitting).

## Findings re-checked

- **D1** (Blue card, sign-off and partials unexplained) — **not resolved** (tracked in #363). Moving this to a site-wide `/counselors/` page makes sense since it isn't specific to Environmental Science, but right now `_index.md:101` still tells me to `"record a partial, on the blue card or in Scoutbook (7.0.3.3)"` with no link or explanation of what a blue card looks like or when I sign.
- **D2** (How to check the unit leader talk; "the 21") — **resolved**. `_index.md:61` now says `"ask whether the Scout has talked with their unit leader"` and `_index.md:106` says `"the 21 badges Eagle takes in all (7.0.4.5)."`, both plain enough for a first-time counselor.
- **D3** (6c: approval after the visit) — **resolved**. `req6/index.md:92` now quotes the official text (`"With your parent or guardian and counselor's approval, work with…"`) and explains the exact prior-work exception (parent approved beforehand, no counselor yet, professional involved), removing the contradiction with lines 36–41.
- **D4** (Alkaline batteries aren't hazardous in most places) — **resolved**. `req7/index.md:54` now specifies `"lithium, rechargeable, button and car batteries"`, and line 87 adds the `"Ordinary AA batteries"` row matching the latex paint guidance.
- **D5** (A lake or river report has no MCLs) — **resolved**. `req4/index.md:47` now contrasts drinking-water CCRs with lake/river reports (`"look for things like bacteria, oxygen, cloudiness or nutrients, compared with the state's standards"`).
- **D6** (EPA's search includes sites not on the list) — **resolved**. `req5/index.md:69` now points to the `"NPL Status"` column, and `_index.md:64` adds checking the Superfund site in the first session.
- **D7** ("Career goals" has no standard) — **resolved**. `req11/index.md:32` now states that either the field's career goals or the Scout's own goals pass.

## Verdict

Every badge-specific issue I flagged is fixed, and the new edits actually made the science and the line between official rules and site readings clearer. I'd use this guide tomorrow night and hand it to another scientist counseling their first badge. The only gap left is the general Scouting paperwork (blue cards, partials, Scoutbook), which is already logged in #363.

## Findings

### 1. Pointing struggling readers to the official videos without flagging the 6b trap · polish
- Where: `hugo/content/merit-badges/environmental-science/counselor/_index.md:113` `"The [official requirements page](https://www.scouting.org/merit-badges/environmental-science/) links short videos for most options."`
- Dana: If I send a kid who struggles with reading straight to those videos, the 6b links are the exact `"Condor Saved!"` and `"Whooping Cranes Saved!"` videos that `req6/index.md:70` warns will steer them to a species that doesn't qualify. A half-sentence heads-up here keeps me from setting that trap myself.
- Change: Replace the second sentence with: *"The [official requirements page](https://www.scouting.org/merit-badges/environmental-science/) links short videos for most options (watch out for 6b's condor and crane videos—see requirement 6)."*

## What worked

- Separating the biology from the badge ruling in `hugo/content/merit-badges/environmental-science/counselor/req9/index.md:40` (`"Strictly, a fungus is neither a plant nor an animal. The pamphlet counts fungi with plants for this badge, so this guide accepts it."`): it respects the science instead of pretending fungi are plants, and tells me whose call it is.
- Renaming the reference sections to `## Facts to check against` (e.g., `req3/index.md:38`, `req4/index.md:40`, `req5/index.md:40`) and marking interpretive calls as `"This guide reads..."` (`req3/index.md:21`, `req8/index.md:71`): I can tell at a glance what is official text and what is this site's advice.
- Adding the species and Superfund site check to the first session in `hugo/content/merit-badges/environmental-science/counselor/_index.md:64` (`"If they've picked a species (6a, 6b) or a Superfund site (5c), check that it fits before they start."`): catches the two easiest ways for a Scout to waste an evening.

## Blind spot, set aside

- Wanting `"cloudiness"` in `req4/index.md:47` to say *turbidity* and `"oxygen"` to say *dissolved oxygen* — plain language works better for a 12-year-old's report discussion, and the requirement doesn't test water-quality terminology.

## Still unanswered

- Until #363 lands on `/counselors/`, what does my exact first reply to a Scout's email include—do I ask them to bring a Scoutmaster-signed blue card, or connect in Scoutbook?
- When counseling a Scout from another troop, how do I find out who their unit leader is if I need to coordinate on 2a for a Scout with special needs?
