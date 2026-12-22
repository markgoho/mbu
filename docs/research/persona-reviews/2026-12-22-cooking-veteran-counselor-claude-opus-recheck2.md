# Hank Albrecht (veteran-counselor) on cooking

- Model: Claude Opus 5.6, Harness: claude
- Commit: 361ccc04

## Findings re-checked

I had no diff. I worked from the pages as they stand, my recheck and the triage.

**From the recheck**

- **H-R1**: resolved. "This guide reads "a group of youth" as at least two besides the Scout" (`req5/index.md:93`), and the overview uses the same number (`_index.md:119`). One small leftover is in finding 3.
- **H-R2**: resolved. "The Scout keeps it with their partial, to show another counselor if they change." (`req5/index.md:83`)
- **H-R3**: resolved. Requirement 6 now has the row, in the same words as 5f (`req6/index.md:71`).
- **H-R4**: resolved. "If the Scout catches it, even at the table, it goes back on the heat until it's safe" (`_index.md:109`).
- **H-R5**: resolved. 6a links to the note (`req6/index.md:14`).
- **H-R6**: not resolved, because the cheese row still ends on a question with no passing answer (`req6/index.md:56`). I accept the decision. With no official source read, I'd rather see it left open than guessed at.
- **My open question** (meals cooked before the unit leader talk): not resolved. It has no row in the triage, and the pages don't answer it. It's repeated at the end.

**From the first round**

- **H1 to H12 and H (open)**: resolved at the recheck, and all still in place. H12 is now complete, because H-R4 covers meat caught at the table.

## Verdict

I'd use this guide, and I'd hand the link to a new counselor without a list of corrections. The fixes say what the requirement says, no more and no less. What's left is two loose ends in the new wording and one missing label, and none of them should hold up the merge.

## Findings

### 1. Washing the chicken passes, but the splash question has no wrong answer · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req1/index.md:85` "Don't hold 1c for it, because the pamphlet rinses a roast in one example. Ask "Where does the splash go?""
- Hank: I won't fail a Scout for doing what the pamphlet does. But 1c also says "Explain how to prevent cross-contamination", and a new counselor could read this row as passing a Scout who has no idea where the juice went.
- Change: "Don't hold 1c for the rinse itself, because the pamphlet rinses a roast in one example. Ask "Where does the splash go?" They still have to explain how they'd keep it off other food. Then tell them the USDA says to skip the rinse." Mark it as a ruling.

### 2. Picking one of two answers isn't explaining · minor
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:145` "ask for just the first step, or offer two answers to choose between."
- Hank: That's a fair way to get a nervous Scout talking. But 1a, 1c and 1e say explain or describe, and a lucky pick is neither.
- Change: "ask for just the first step, or offer two answers to choose between and then ask why they picked that one."

### 3. The overview gives the group size as if it were the rule · polish
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:119` "each for their own group of at least two other youth"
- Hank: Page 5 says plainly that this number is the guide's own reading. A counselor who only reads the overview will quote it at a roundtable as the requirement.
- Change: "each for their own group. This guide reads a group as at least two other youth ([requirement 5](req5/#5a-to-5h-plans-meals-and-clean-up))."

## What worked
- The undercooked meat ruling now covers the way it really happens: "If people ate it that way, or it can't be made safe, that meal is cooked again." (`_index.md:109`)
- The group size row separates the text from the reading: ""Up to eight" is a limit, and the text gives no smallest number." (`req5/index.md:93`)
- Old advice gets a fair ruling with a floor under it: "An unsafe answer that neither one supports isn't met yet." (`_index.md:112`)

## Blind spot, set aside
- I'd fail the Scout who washes the chicken, because I've been telling Scouts not to for years. — The official pamphlet rinses a roast, and a Scout can't be held back for following it.
- I'd want the late trail evaluation written down, so I know it happened. — 6e asks for an evaluation and a discussion, not a written record.

## Still unanswered
- `_index.md:86` says the talk with the unit leader "comes first". If the Scout has already cooked meals without having had that talk, do the meals count once they've had it? `_index.md:118` covers meals cooked before meeting the counselor, but not this.
- What answer to the cheese question passes in 6a? This stays open until someone reads an official source.
