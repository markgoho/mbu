# Dana Reyes (new-subject-expert) on citizenship-in-the-nation

- Model: Gemini Neon (Medium), Harness: agy
- Commit: feffba3d
- Expertise: Constitutional and appellate attorney (former federal judicial clerk), 15 years in practice.

## Findings re-checked

- **D1** (Blue card, Scoutbook and partials unexplained) — **not resolved**: moved to #363. I agree this belongs in a shared `/counselors/` basics page rather than repeated in every badge guide, so I don't disagree with the triage decision, but until #363 lands a brand-new counselor still hits "blue card", "Scoutbook", "partial", and "unit leader" unexplained on `_index.md:61` and `_index.md:82`.
- **D2** (7d: "not a checklist", then two or more sources) — **resolved**. `req7/index.md:84` now says one website is fine and the requirement sets no number of sources.
- **D3** (7a's official resources link a virtual tour) — **resolved**. `req7/index.md:67` now flags the mismatch with Scouting America's 7a resource link and explains that "visit" still controls.
- **D4** (7c: what a post office tour is) — **resolved**. `req7/index.md:77` removes the contradictory phrasing, and declining "must see behind the counter" rightly avoids adding to "tour".
- **D5** (Washington's Farewell approved because our guide suggests it) — **resolved**. `req6/index.md:45` frames it as the counselor's call based on its form as an address to the people, mentioning the Scout's guide only as context.
- **D6** ("Weekends included" misreads) — **resolved**. `req5/index.md:12` now reads `Five calendar days in a row (a Saturday or Sunday counts, and can't be skipped)`.
- **D7** (Local examples and federalism) — **resolved**. `req2/index.md:38` now ties local examples to the requirement's focus on the Scout's community without muddying federalism.
- **D8** (One-representative states; "one of the three" in D.C. and territories) — **resolved**. `req8/index.md:12` now says "one of those members of Congress" and `req8/index.md:21` notes single-representative states (with one small wording nit below).
- **D9** (Requirement 8 has no Ask) — **resolved**. Declining an Ask on `req8` fits the verb rule, and adding "what they'd most like to tell Congress" to the first-session plan on `_index.md:45` gives me the conversation starter I wanted.
- **D10** (Treaties need two-thirds) — **resolved**. `req3/index.md:45` now specifies "approves treaties by a two-thirds vote", and "approves" is more accurate than "ratifies" for the Senate's advice-and-consent role.

## Verdict
I would use this guide the night before my first session, and once the shared basics page for blue cards and Scoutbook (#363) is linked in, I would happily hand it to another brand-new counselor. The revisions cleaned up every civics and standard-setting snag from the first draft, leaving only one small contradiction with `Evaluating Requirements` and two minor wording nits in the new text.

## Findings

### 1. Worksheet rule on *tell* contradicts Evaluating Requirements · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:70` `"It never replaces *discuss* or *tell*, and you can't require one (7.0.4.8)."`
- Dana: The linked `Evaluating Requirements` page (`hugo/content/counselors/evaluating-requirements/index.md:38`) groups *Explain · Describe · Tell* together as `"Their own words, spoken or written."` Reading both the night before my first session, I can't tell whether a kid who hands me written answers for 7a or 7d (*tell*) meets the standard or not.
- Change: Align the two pages. If *tell* requires speaking in person (unverified against 7.0.4.8, which the guide doesn't quote on *tell*), update `Evaluating Requirements` to separate *tell* from *explain*; otherwise change `_index.md:70` to `It never replaces *discuss*, and you can't require one (7.0.4.8).`

### 2. "Have them draw a triangle" rubs against "You can't ask for ... a drawn chart" · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req3/index.md:66` `"Have them draw a triangle with a branch at each corner, and take one side at a time: \"What can Congress do back?\""`
- Dana: Line 8 of the same page just warned me `"You can't ask for: ... a drawn chart."` Telling me to "have them draw a triangle" makes it sound like I'm supposed to assign a diagram, when what you mean is an optional visual aid we can sketch together if the kid gets stuck.
- Change: Replace `"Have them draw a triangle with a branch at each corner"` with `"Offer to sketch a triangle together with a branch at each corner"`.

### 3. "Smallest states" blurs population with land area · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req8/index.md:21` `"The smallest states have one representative for the whole state."`
- Dana: Alaska has one at-large representative and is the largest state in the country by area — apportionment is by population, not size. It's a tiny slip, but a sharp kid (or a lawyer) will notice.
- Change: Replace `"The smallest states have one representative for the whole state."` with `"The least populous states have one representative for the whole state."`

## What worked
- `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req7/index.md:67` `"The official resources for 7a link to a museum's virtual tour, which is useful for learning, but the requirement still says visit."` — keeps me from looking arbitrary if a Scout follows Scouting America's own link.
- `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req6/index.md:45` `"Your call. It was printed in a newspaper, not spoken aloud. But it was written as an address to the American people, which the Birmingham letter wasn't, so it's reasonable to approve it."` — cleanly separates the counselor's judgment call from the site's Scout guide.
- `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:81` `"The bar to sign off is the same at any age. The conversation can go further: \"If you could add one amendment, what would it be?\" ... Don't make the sign-off depend on it."` — gives me a safe way to challenge an older, well-prepared Scout without raising the standard.

## Blind spot, set aside
- Seeing `req8/index.md:48` (`"The requirement asks for their views, so a mistake doesn't undo a letter already sent."`), my instinct as a lawyer was to insist the Scout send a corrected letter if they misstated a statute or constitutional rule — doesn't stand because Requirement 8 asks for the Scout's views on a national issue, not a fact-checked legal brief.

## Still unanswered
- Until #363 is in place, I still don't know the mechanics of starting and finishing a badge: whether I wait for a Scoutmaster sign-off before our first session, and how I record a partial or completed badge on a blue card or in Scoutbook.
