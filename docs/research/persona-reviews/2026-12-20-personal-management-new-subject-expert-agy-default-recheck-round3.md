# Dana Reyes (new-subject-expert) on personal-management

- Model: Gemini (Medium), Harness: agy
- Commit: cdcb4449
- Expertise: Certified financial planner (CFP) with 15 years advising households on budgeting, investing, insurance, and debt.

## Findings re-checked

- **D1:** **not resolved** — Moving the paperwork explainer (blue card, Scoutbook, partials, unit leader) to a badge-agnostic page (#363) makes sense, so I don't disagree with putting it there. Until that page exists and `_index.md` links to it, though, a brand-new counselor still hits all four terms at `_index.md:57` and `req8/index.md:29` with no explanation.
- **D2:** **resolved** — `req6/index.md:20` now covers both why people buy life insurance (replacing income for dependents or covering debts and expenses) and that it pays the named beneficiary.
- **D3:** **resolved** — `req9/index.md:10-26` sets a clear bar for 9e (expected costs and a total, rough estimates fine, plus $0/donated items) and adds a situation row showing how to handle a 9c description that merely restates the goal.
- **D4:** **resolved** — `req2/index.md:38` now states the fix plainly: if the missing week can't be rebuilt from contemporaneous records, the Scout budgets and tracks a new 13 weeks.
- **D5:** **resolved** — `req7/index.md:17` now defines interest and notes that credit card APR excludes annual and late fees.
- **D6:** **resolved** — `req6/index.md:17` now separates required liability coverage from separate collision and comprehensive coverage for your own car.
- **D7:** **resolved** — `req5/index.md:22` now explains how a U.S. savings bond works, including buying from the Treasury, earning interest while held, the one-year lockup, and the five-year interest penalty.
- **D8:** **disagree with the decision** — A round-1 ruling in a triage file isn't visible to a counselor reading `req6/index.md:19`. Leaving `"Either one meets it."` in the same flat voice as the insurance definitions makes it look like official Scouting policy rather than this site's read of the slash; adding `"Because of the slash, either one meets it."` would make the distinction clear.
- **D9:** **resolved** — `req7/index.md:28` now states clearly that a charge card also borrows money, with the requirement to pay in full every month.
- **D10:** **resolved** — `req7/index.md:38` now sets the standard as `"Two or more real ways"` with examples and `"Any sensible order counts."`
- **D11:** **resolved** — Starter `"Ask:"` questions are now in place on `req1/index.md`, `req4/index.md`, and `req7/index.md`, alongside the stem and situation prompts on `req5/index.md` and `req6/index.md`.

## Verdict
This revision fixes the financial inaccuracies and thin standards that gave me pause last time—I'd now feel comfortable using this guide the night before my first session. Once the badge-agnostic paperwork page (#363) lands and three small wording snags in the new edits are cleaned up, I'd hand it to another new counselor without hesitation.

## Findings
### 1. Requirement 2a contradicts itself on when the budget is written · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req2/index.md:15` "13 consecutive weeks, planned ahead as expected figures, not copied from records afterward. Writing it before week 1 is best but isn't required."
- Dana: Saying the budget must be planned ahead as expected figures and then saying writing it before week 1 isn't required pulls in two directions. If a Scout shows up having written their budget in week 3, I still can't tell whether that counts as "planned ahead" or means they have to start over.
- Change: Clarify what isn't required—if it's the counselor seeing it early (as `_index.md:48` says), replace the second sentence with `"Showing it to you before week 1 is best, not required."` If a Scout is allowed to write down a pre-planned budget during week 1, state that boundary explicitly.

### 2. Requirement 5c still says life insurance pays "your family" · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req5/index.md:19` "5c. Life insurance | Pays money to your family when you die. Some policies (whole life) also build a cash value over time, which is why it's on this list."
- Dana: Requirement 6d on the next page was updated to say life insurance pays the named beneficiary, so seeing "your family" here in the new table reads as an immediate factual slip. A policy pays whoever is named on the beneficiary form, which isn't automatically the family.
- Change: Replace with: `"5c. Life insurance | Pays money to the named beneficiary when the insured person dies. Some permanent policies (such as whole life) also build a cash value over time, which is why it's on this list."`

### 3. Requirement 9 real-project row feels at odds with the official text · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req9/index.md:24` "The Scout brings a plan for a real project (an Eagle proposal, a campout they ran) | The requirement says a project on paper. It counts only if it has every part of 9, including how each resource helps (9d). When in doubt, the Scout writes a new plan."
- Dana: Because the official text says "not a real-life project," this row left me wondering why a real project plan is allowed at all—and "When in doubt" doesn't give me a standard I can apply cleanly.
- Change: Replace with: `"The Scout brings a plan for a real project (an Eagle proposal, a campout they ran) | 'Not a real-life project' means you can't require the Scout to carry it out—not that a written plan for a real event is disqualified. It counts if it includes every part of 9, including a budget and how each resource helps (9d); if pieces are missing, the Scout adds them or writes a new plan."`

## What worked
- **Flagging Eagle-required up front.** `hugo/content/merit-badges/personal-management/counselor/_index.md:25` — `"Personal Management is required for Eagle, so the 13 weeks often decide when a Scout can finish."` I wouldn't have known that as a new counselor, and pairing it with the age-18 row at `_index.md:60` tells me immediately why starting requirement 2 on day one matters.
- **Accurate, kid-level financial definitions.** `hugo/content/merit-badges/personal-management/counselor/req7/index.md:17` — `"A loan is borrowed money you pay back. Interest is what the lender charges for using it. APR puts the interest and most upfront fees into one yearly rate, so loans can be compared. (On a credit card, APR is the yearly interest rate; it leaves out annual and late fees.)"` Plain enough for a 12-year-old, and nothing in it would make a CFP wince.
- **Handling sensitive disclosures safely.** `hugo/content/merit-badges/personal-management/counselor/_index.md:63` — `"Don't probe; it isn't part of the badge. If what the Scout says suggests abuse or that they aren't safe, follow Youth Protection: report it to the local authorities and the Scout executive."` Clear boundary on family money worries, paired with the exact Youth Protection rule.

## Blind spot, set aside
- Seeing `req7/index.md:21` say `"Comparing their costs is good conversation, not part of 7b"` made me want to require the Scout to compare interest rates across loan types — set aside because 7b only asks for the different ways to borrow money, and I can't add to the requirement (10.1.2.0).

## Still unanswered
- Until #363 lands, I still don't know the mechanics of starting and signing off the badge—whether the Scoutmaster has to approve anything before Week 0, and whether I sign a blue card or Scoutbook at each check-in or at the end.
