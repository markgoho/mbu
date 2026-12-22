# Ines Okafor (progressive-educator) on cooking

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 361ccc04

## Findings re-checked

I had no diff, only the pages as they stand now, my earlier review and the triage.

- **I1 — Disagree with the decision.** `hugo/content/merit-badges/cooking/counselor/req2/index.md:96` now says "2a: They're stuck for foods | Start with what they ate yesterday, sorted into the groups." That is a fallback for a Scout who is stuck, not an opener for 2.a. The page still opens with the two reference tables and no question from the Scout's own plate; the counselor has to go looking in Situations for the one line. I would still put the opener under the 2.a expect block or in the "Amounts for 2a" introduction: `**Start with:** "What did you eat yesterday? Which of these five groups was each food in? What would you add to one meal to get closer to the chart?"`
- **I2 — Resolved.** `hugo/content/merit-badges/cooking/counselor/req1/index.md:82` now asks "What have you heard about back blows?" before "Then show them five and five." The Scout is asked before the correction.
- **I3 — Resolved.** `hugo/content/merit-badges/cooking/counselor/_index.md:89` first reply still asks "what they already cook, what they'd like to learn to make" before the calendar and assignments.
- **I4 — Disagree with the decision.** The wait and two-answer choice are now at `hugo/content/merit-badges/cooking/counselor/_index.md:145` ("After you ask, wait. If you get \"I don't know\", ask for just the first step, or offer two answers to choose between."), which fixes the in-the-moment gap. Declining the signpost leaves `hugo/content/merit-badges/cooking/counselor/req2/index.md:50` ("The amounts below are for someone who needs about 2,000 to 2,200 calories a day.") with no pointer to Different Scouts. "Same layout in every guide" is a reason not to fix it only here, not a reason a counselor working on 2a should have to remember the overview.
- **I5 — Resolved.** `hugo/content/merit-badges/cooking/counselor/req3/index.md:63` still has the probe "3a: It sounds memorized | Ask \"What happens to the food if it's too hot?\"".
- **I6 — Resolved.** `hugo/content/merit-badges/cooking/counselor/_index.md:94` final session still ends "Ask what they want to cook next."
- **I7 — Resolved.** `hugo/content/merit-badges/cooking/counselor/req1/index.md:39` still says "a disease that changes what a person can eat, such as celiac disease or diabetes".
- **I (open), first round — Resolved.** `hugo/content/merit-badges/cooking/counselor/_index.md:137` "The adult can be any responsible one: a grandparent, a neighbor, a troop leader." and `:138` "If you don't know the food, let the Scout teach you."
- **I (open), recheck — Resolved (accepted as not badge-specific).** I accept that a mixed-age session is not badge-specific; it stays under Still unanswered rather than as a finding.
- **I-R1 — Resolved.** `hugo/content/merit-badges/cooking/counselor/_index.md:112` now says "An unsafe answer that neither one supports isn't met yet", and `hugo/content/merit-badges/cooking/counselor/req1/index.md:85` says "Don't hold 1c for it, because the pamphlet rinses a roast in one example. Ask \"Where does the splash go?\" Then tell them the USDA says to skip the rinse." The row now gives one verdict for rinsing: accept, ask, tell.

## Verdict

Yes, I would still use this guide and hand it on: the old-advice row now gives one verdict, 1.b asks before showing, and the wait-and-choice line gives a nervous Scout a way into the conversation. The 2.a opener is still only a fallback row for a stuck Scout, and the requirement pages still leave me to remember Different Scouts on my own. I would hand it on with those two marked.

## Findings

### 1. 2.a still opens with tables, not the Scout's plate · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req2/index.md:16` "**five foods**, so 25 in all"; also `req2/index.md:96` "2a: They're stuck for foods | Start with what they ate yesterday, sorted into the groups."
- Ines: The new row only fires when a Scout is stuck, so the page's default path is still two reference tables with no question from the Scout's own kitchen. A Scout can give 25 foods and the amounts without showing what a serving looks like on their plate.
- Change: Add under the 2.a expect block, or at the top of "Amounts for 2a": `**Start with:** "What did you eat yesterday? Which of these five groups was each food in? What would you add to one meal to get closer to the chart?"` Keep the "stuck for foods" row as a follow-up.

### 2. No signpost from requirement pages to Different Scouts · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req2/index.md:50` "The amounts below are for someone who needs about 2,000 to 2,200 calories a day."
- Ines: The overview now gives the wait and the choice, but a counselor working on 2a or 3a still sees one-size guidance and has to remember that Different Scouts exists. The requirement pages account for different learners only by accident.
- Change: Add a one-line pointer under each requirement's Ask or at the top of each page: `For a younger, older, nervous or disabled Scout, see [Different Scouts](../#different-scouts).` If site consistency blocks that, put it in the shared requirement-page layout rather than declining it.

## What worked
- `hugo/content/merit-badges/cooking/counselor/_index.md:109` "If the Scout catches it, even at the table, it goes back on the heat until it's safe, and that's good cooking." — a caught mistake is treated as learning, not failure.
- `hugo/content/merit-badges/cooking/counselor/req1/index.md:82` "Ask \"What have you heard about back blows?\" Then show them five and five." — the correction starts with what the Scout already knows.
- `hugo/content/merit-badges/cooking/counselor/_index.md:145` "After you ask, wait. If you get \"I don't know\", ask for just the first step, or offer two answers to choose between." — a quiet Scout gets a way to begin.

## Blind spot, set aside
- I would cut the fact tables and keep only questions — doesn't stand: a counselor needs a fast check against a Scout's answer, and the tables now sit beside probes (`req3/index.md:63`).
- I would let a Scout tell me the steps of first aid for burns instead of acting them out — doesn't stand: 1.b says **show**, and `req1/index.md:80` keeps the bar: "Hand them a towel: \"My hand's been splashed. Show me.\""

## Still unanswered
- How do I run a mixed-age session, an 11-year-old and a 17-year-old together, when one needs scaffolding and the other needs stretching?
