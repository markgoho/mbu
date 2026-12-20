# Hank Albrecht (veteran-counselor) on personal-management

- Model: Claude Opus 5.5 (claude-opus-5-5), Harness: claude
- Commit: 2e85e64a

## Verdict
This one gets right the thing I've watched go wrong for thirty years: the one-day Personal Management, where the 13 weeks and the diary week get skipped. The pages are tight and read "as written, no more and no less." I'd hand it to a new counselor after two fixes: the prior-work row on the overview, and the gap on MBU group lectures for 3–7.

## Findings
### 1. Prior work row says "it meets 2", but 2b and 2d are still open · blocker
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:68` "If the budget and the records cover the same 13 consecutive weeks, it meets 2 as written."
- Hank: That's how a counselor signs the whole of 2 on the blue card off a stack of records. 2b is a comparison the Scout has to make, and 2d says "With your counselor, discuss what you might do differently". That discussion can't have happened before the Scout met you.
- Change: "If the budget and the records cover the same 13 consecutive weeks, they can meet 2a and 2c. 2b still needs the Scout's comparison, and 2d still needs the discussion with you."

### 2. A budget written after the fact isn't caught · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:68` "The Scout already tracked 13 weeks before meeting you"
- Hank: The case I see most is a Scout who tracked spending, then wrote a "budget" from the actuals so the two match. 2a says "expected" income and expenses, so a budget copied from the records isn't a budget, and the row doesn't tell a counselor to ask.
- Change: Add to the row: "Ask when the budget was written. 2a asks for *expected* income and expenses, so a budget copied from the actuals doesn't meet it. The Scout can budget and track a new 13 weeks."

### 3. No row for an MBU lecture on 3–7 · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:67` "A one-day merit badge university | Requirements 2c and 8c can't be finished in a day."
- Hank: At the MBU the real problem isn't only 2c and 8c. It's one instructor lecturing thirty Scouts through 3–7 and signing them all off. Requirement 3 says "Discuss with your counselor", and 4–7 say "Explain to your counselor", and the guide never says each Scout has to do that personally. The general page has the rule (7.0.3.2), but this guide is where the merit badge mill happens.
- Change: Add a judgment-call row: "Group instruction for 3–7 | Teaching the group is fine, but each Scout has to discuss or explain to you personally (7.0.3.2). Sitting through the class doesn't meet it."

### 4. "Ask about both" for 6c reads as an added requirement · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req6/index.md:36` "Renter's or homeowner's | Ask about both."
- Hank: The requirement says "Homeowner's/renter's". A new counselor reads "ask about both" and holds the sign-off until the Scout covers renter's too. At a roundtable I'd argue that's more than the requirement says.
- Change: "Renter's or homeowner's | Either one meets it. They work the same way: homeowner's covers the building and belongings, renter's covers belongings."

### 5. The compound-interest example drifts into a math quiz · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req4/index.md:34` "Say you put $100 in at 5%. What do you have after two years, simple and compound?"
- Hank: 4c says "Explain the concepts", not calculate. A counselor who holds out for $110.25 has added a requirement, and after two years the difference is a quarter anyway, so it doesn't show what compounding does.
- Change: "Ask for an example: 'If your interest earns interest, what happens over twenty years?' An explanation with no arithmetic meets it."

### 6. Rebuilding a missing week needs a firmer line · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req2/index.md:63` "If the Scout can rebuild it accurately (receipts, an app's history), that's a record."
- Hank: I'll accept a week rebuilt from receipts. But "accurately" leaves the door open to a week rebuilt from memory, and the req8 page is strict about a diary written in one go. A new counselor will want the same line drawn here.
- Change: "If the Scout can rebuild it from records made at the time (receipts, an app's history), that's a record. A week rebuilt from memory isn't."

### 7. Nothing on a Scout near 18 · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:32` "This sets the length of the whole badge."
- Hank: Personal Management is Eagle-required, and every year a Life Scout starts it with less than four months to go. The guide gives the badge's length but never says what to tell that Scout. Partials end at 18, and the general page says that much.
- Change: Add a judgment-call row: "The Scout turns 18 in less than 13 weeks | Requirement 2 can't be shortened. Tell the Scout and the unit leader early. Send any time-extension question to the council (**unverified**: check the Guide)."

### 8. "Initial" without "blue card" or "Scoutbook" · polish
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:67` "Initial what the Scout completed as a partial (7.0.3.3)."
- Hank: Half my counselors record partials in Scoutbook now, and "initial" assumes paper. Name both so nobody wonders where the partial goes.
- Change: "Record what the Scout completed as a partial, on the blue card or in Scoutbook (7.0.3.3)." Apply the same change at `req8/index.md:50`.

## What worked
- `req2/index.md:9` "it's the one most often signed off too early". It leads with the trap, which is the right place for it.
- `req8/index.md:47` "If it wasn't kept daily, the Scout can plan and track a new week." It's firm, and it gives the Scout a fix.
- `req2/index.md:65` "You're a counselor, not an auditor." I'm putting that one in my binder, next to the line on not asking for bank statements.

## Blind spot, set aside
- I'd want to approve the budget before the Scout starts tracking. `_index.md:47` says nothing requires it, and that's correct as written: it's a good habit, not a requirement.
- I'd want receipts for 2c. The requirement asks for records shown to the counselor, not proof, so the "Not required" card at `req2/index.md:20` stands.
- I don't trust "Short calls work" (`_index.md:43`) for check-ins. The Guide allows virtual counseling with Youth Protection in place, so it stands.

## Still unanswered
- If the requirements change in the middle of the 13 weeks, which version does the Scout finish under?
- The overview cites 7.0.4.7 for Personal Management's calendar requirements, and I'd want to read that topic before I quote it at a roundtable. **Unverified** here.
- For 1b, how much should a counselor take on the Scout's word that the family discussion happened before checking with a parent?
