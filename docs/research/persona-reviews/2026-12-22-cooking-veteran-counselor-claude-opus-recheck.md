# Hank Albrecht (veteran-counselor) on cooking

- Model: Claude Opus 5.6, Harness: claude
- Commit: d1e7d10a

## Findings re-checked

I had no diff, only the pages as they stand now, my earlier review and the triage.

- **H1**: resolved. `req6/index.md:66` says "Not met yet" and quotes 6a's number, and line 34 now carries it into 6d.
- **H2**: resolved on 4f and 5f (`req4/index.md:96`, `req5/index.md:103`). Requirement 6 has no such row; see finding 3.
- **H3**: resolved. "cooking the camp's printed menu isn't enough" (`_index.md:125`).
- **H4**: resolved. "The plan has to be the Scout's own (7.0.3.2)" (`_index.md:108`).
- **H5**: resolved. "Two breakfasts means two mornings, on one trip or two" (`req5/index.md:100`), and the overview's one-day row agrees.
- **H6**: resolved. The note is quoted whole at `_index.md:43-45`, and the `req4` row matches its last sentence. I'm relying on the triage for the wording, because the requirement data still doesn't carry the note. Requirement 6 doesn't link to it; see finding 5.
- **H7**: resolved. Law and preference are now two rows (`req5/index.md:83-84`). The new advice about the email has a gap; see finding 2.
- **H8**: resolved. "with the list in front of them if they like" (`req1/index.md:46`), and the peanuts-only row now says "Not met yet".
- **H9**: resolved. `req6/index.md:67` matches requirement 5.
- **H10**: resolved. Both extra conditions in 7a are gone (`req7/index.md:37`, `:40`).
- **H11**: resolved. "Not met yet for that meal, and the frying isn't one of the Scout's methods" (`req4/index.md:90`).
- **H12**: resolved for meat caught at the stove. Meat caught at the table is still unclear; see finding 4.
- **H (open)**: all three resolved. Dessert cost is at `req4/index.md:64`, two Scouts at `_index.md:117`, and a medical diet at `_index.md:145`. The two-Scout answer raises finding 1.

## Verdict

The rulings I'd have argued with at a roundtable are fixed, and fixed as written, no more and no less. I'd use this guide, and I'd hand the link to a new counselor today. What's left is a handful of loose ends, and only the group size needs settling first.

## Findings

### 1. No minimum, or at least two? · major
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:117` "They can each cook a different breakfast the same morning, each for their own group."; `hugo/content/merit-badges/cooking/counselor/req5/index.md:93` "the text sets no minimum"; `hugo/content/merit-badges/cooking/counselor/req5/index.md:96` "at least two besides the Scout"
- Hank: Now that two Scouts can split a patrol, the first question is how small a group can be, and page 5 answers it two ways. The text says "a group of youth" and gives no number, so a counselor who refuses over "at least two" needs to know that's this site's reading.
- Change: Line 93: "Fine. "Up to eight" is a limit, and the text gives no minimum number. We read "a group of youth" as at least two besides the Scout." Add to `_index.md:117`: "Each group needs at least two youth besides the cook." Mark it as a ruling.

### 2. The next counselor won't see that email · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req5/index.md:83` "Email the Scout what you agreed and why, with a parent and the unit leader copied, so the next counselor can see it."
- Hank: The next counselor isn't copied on that email. If the Scout finishes with somebody else, all that counselor has is the partial.
- Change: "Email the Scout what you agreed and why, with a parent and the unit leader copied. Ask the Scout to keep it with their partial, so they can show the next counselor."

### 3. The late-evaluation ruling is missing from requirement 6 · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req6/index.md:39` "**After each meal:** the people who ate say how it looked and tasted."
- Hank: 6e has the same "after each meal" wording as 4f and 5f, and the trail is where a Scout is likeliest to forget. A counselor who reads only page 6 could send the Scout on another hike for nothing.
- Change: Add: "6e: Nobody was asked at the time | The text says after each meal, not how soon. The Scout goes back and asks the people who ate, about each meal that was missed, then judges it too."

### 4. Pink chicken caught at the table · minor
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:107` "If it was served that way, or can't be made safe, that meal is cooked again."
- Hank: Plenty of undercooked chicken gets found when somebody cuts into it at the table. If the Scout takes it back and finishes it before anyone eats, that's the same good cooking, but "served that way" fails it.
- Change: "If the Scout catches it, even at the table, it goes back on the heat until it's safe, and that's good cooking. If people ate it undercooked, or it can't be made safe, that meal is cooked again."

### 5. Requirement 6 doesn't link to the note · polish
- Where: `hugo/content/merit-badges/cooking/counselor/req6/index.md:14` "None repeats a menu from 4 or 5."
- Hank: Pages 4 and 5 link to the note that settles this, and page 6 just says it. A counselor should be able to see where the rule comes from.
- Change: "None repeats a menu from 4 or 5 ([the note above requirement 1](../#the-note-above-requirement-1))."

### 6. The cheese row stops at a question · polish
- Where: `hugo/content/merit-badges/cooking/counselor/req6/index.md:56` "Ask "When will you eat it, and how hot will it be?""
- Hank: Good question, but a new counselor won't know which answer passes.
- Change: Add: "If it's a hard cheese and they'll eat it that day, accept it." Check that against a food safety source first, and mark it as a ruling.

## What worked
- The whole note is on the overview, word for word, followed by what it means: "So a First Class campout breakfast doesn't count here, and every meal is a different menu." (`_index.md:47`)
- The breakfast ruling is the same at home and in camp: "Pancakes at 3 p.m. aren't a second breakfast." (`req5/index.md:100`)
- The method rulings now say whose they are: "These are this site's readings, kept close to the list." (`req4/index.md:73`)

## Blind spot, set aside
- I'd make the Scout price the dessert in 4. — 4b says "each meal", and 4a lists the dessert separately from the meals, so suggesting it is as far as a counselor should go.
- I'd want the evaluation done at the table, while the food's still warm. — The text says "after each meal" and sets no deadline.

## Still unanswered
- `_index.md:87` says the talk with the unit leader "comes first". If the Scout has already cooked meals and never had that talk, do the meals still count once they've had it?
