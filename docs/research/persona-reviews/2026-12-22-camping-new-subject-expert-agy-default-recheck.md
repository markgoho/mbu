# Dana Reyes (new-subject-expert) on camping

- Model: Gemini, Harness: agy
- Commit: 3878630e
- Expertise: Backcountry guide with fifteen years leading wilderness trips.

## Verdict
I'd use this guide and I'd hand it on to another new counselor. The two-deep wording is unambiguous now, the cold-weather cotton line and liquid-fuel safety steps are right, and the new tables and jump links make it easy to scan the night before a session. I'll still have to ask the Scoutmaster how blue cards and Scoutbook work until the shared paperwork page ships, but everything specific to Camping is solid.

## Findings re-checked

- **D1** (No explanation of blue cards, Scoutbook, partials): **not resolved** — moved to shared issue #363. Solving it once across all guides makes sense, though until #363 ships I still have to call the Scoutmaster before my first session to learn what a blue card looks like and how Scoutbook works.
- **D2** (Two-deep wording confuses a counselor-only adult): **resolved** — `_index.md:30` now states plainly that a counselor-only registration doesn't count toward two-deep leadership and that "you need two **others**."
- **D3** (Cotton sleep shirt in the cold): **resolved** — `req5/index.md:62` drops the pass for a cold-weather cotton sleep shirt, names wool or synthetic as the better answer, and gives a fair standard for signing off 5a.
- **D4** (Liquid fuel hazards missing): **resolved** — `req8/index.md:16` now covers air space, wiping up spills, moving away before lighting, not opening or refilling hot, and keeping faces and sleeves back from a flare.
- **D5** (Is declination required?): **resolved** — `req3/index.md:34` gives a clear ruling (don't hold the badge for it, since the text doesn't name it) while still encouraging counselors to teach it where declination is large.
- **D6** (What to bring to the first session): **resolved** — `_index.md:38` tells me what to ask the Scout to bring before we meet: their campout list with dates and the unit calendar.
- **D7** (Unexplained jargon): **resolved** — Webelos, camporee, and Order of the Arrow are now glossed in plain English on first use (`_index.md:67`, `_index.md:105`, `req4/index.md:38-39`).
- **D8** (Oath, Law and Scout spirit not printed on req 10): **resolved** — `req10/index.md:31-37` now puts the Scout Oath, Scout Law, and a one-line definition of Scout spirit right on the page.
- **D9** (No cues for food protection in 8c): **resolved** — `req8/index.md:35` now gives concrete cues for weather, animals, and contamination.
- **D10** (Requirements 3, 4, 7 and 9 have no Ask line): **resolved** — `_index.md:75` now explains that Ask lines only appear where the requirement calls for a conversation, so the pattern makes sense.

## Findings

### 1. Overview and req 10 still say "another group" for 4b despite the updated ruling · polish
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:58` `"You can take evidence | The help for another group (4b), the tent (6a), the ground bed (6e), the meals (8d), and everything in 9."` (also `_index.md:45` `"how helping the other group went (4b)"` and `hugo/content/merit-badges/camping/counselor/req10/index.md:28` `"Helping another group (4b)"`)
- Dana: On `req4/index.md:35` you clarified that the requirement doesn't actually say "another" group, so I shouldn't refuse it if a Scout helped their own patrol with all five parts. Calling it "another group" on the overview could make a new counselor skim that table and wrongly turn away a Scout's work before ever reading the footnote on page 4.
- Change: On `_index.md:58` change `"The help for another group (4b)"` to `"The help for a patrol or Webelos unit (4b)"`, on `_index.md:45` change `"how helping the other group went (4b)"` to `"how helping a group prepare went (4b)"`, and on `req10/index.md:28` change `"Helping another group (4b)"` to `"Helping a group prepare to camp (4b)"`.

## What worked
- **Unmistakable two-deep guidance.** `hugo/content/merit-badges/camping/counselor/_index.md:30` (`"If merit badge counselor is your only registration, you aren't one of those two: you need two **others**"`) removes the one Youth Protection guess I was most worried about getting wrong.
- **Clear split between teaching and sign-off on declination.** `hugo/content/merit-badges/camping/counselor/req3/index.md:34` (`"The text doesn't name it, so don't hold the badge for it. Teach it, above all where it's large. A few degrees can put them on the wrong ridge."`) respects both the requirement as written and real navigation safety.
- **Night-counting table and early "long-term" definition on req 9.** `hugo/content/merit-badges/camping/counselor/req9/index.md:36` (`"The requirement doesn't define \"long-term\". A weekend isn't, even a three-night one. Five nights or more is. Four nights is your call"`) plus the bolded table below it lets me check a Scout's night count in two minutes.

## Blind spot, set aside
- Wanting the written trek plan in 3 (`req3/index.md:11`) to require an emergency plan and who's going before I'll sign off — doesn't stand because the requirement doesn't list required fields, and the page rightly treats those as good things to ask about rather than reasons to refuse.
- Wanting a snow cave or igloo (`req9/index.md:60`) to count toward the 20 nights because it's legitimate backcountry winter shelter — doesn't stand because 9a lists the specific shelters that count, and the guide correctly notes it can still satisfy 9b5.

## Still unanswered
- How blue cards, Scoutbook, and signing off partials work in practice (tracked in #363).
