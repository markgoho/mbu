# Dana Reyes (new-subject-expert) on personal-management

- Model: Gemini (Medium), Harness: agy
- Commit: 836529d2
- Expertise: Certified financial planner (CFP) with 15 years advising households on budgeting, investing, insurance, and debt.

## Verdict
I'd use this guide the night before my first session—it lays out the 13-week structure clearly and keeps me from turning a merit badge into a CFP exam. I'd hesitate to hand it to another brand-new counselor without a quick walkthrough, though, because it drops Scouting paperwork terms without explaining them and leaves a few financial definitions half-finished.

## Findings
### 1. Unexplained Scouting paperwork and roles · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:68` "Record what the Scout completed as a partial, on the blue card or in Scoutbook (7.0.3.3). The Guide names Personal Management's calendar requirements as one reason a unit leader may question a badge signed off at an event (7.0.4.7)."
- Dana: I've never seen a blue card, I don't know whether I'm supposed to have a Scoutbook login, and I don't know if I sign off requirements one by one across the 13 weeks or all at the end. Dropping "partial," "blue card," "Scoutbook," and "unit leader" with no plain-English explanation leaves me guessing at the mechanics of the job.
- Change: Link to a general "Signing off and paperwork" page (or add a short callout on `_index.md`) that defines blue card, Scoutbook, partial, and unit leader, and explains what a counselor signs when a Scout starts, finishes individual requirements, and completes the badge.

### 2. Requirement 6d skips why people buy life insurance · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req6/index.md:29` "Both pay the family when the insured person dies, and the difference: term life covers a set number of years; whole life lasts for life and builds a cash value."
- Dana: Requirement 6 asks *why* people buy each type of insurance and *how* it works, and this never mentions replacing lost income or protecting dependents who rely on that person's paycheck. Also, life insurance pays the named beneficiary, not automatically "the family."
- Change: Replace with: `"Why people buy it: to replace lost income or cover debts and expenses for dependents who rely on the insured person. How it works: both pay the named beneficiary when the insured person dies; term life covers a set number of years, while whole life lasts for life and builds a cash value."`

### 3. Requirements 9c and 9e repeat the prompt without setting a standard · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req9/index.md:25` "A description of the project." (and `req9/index.md:33` "A budget.")
- Dana: Telling me "A budget" doesn't tell me what's the standard for a 12-year-old's paper project—is a three-line list of estimated costs enough, or should it include where the money comes from? Same for 9c: if the kid already stated the goal in 9a, I have to guess what separates a passable description from a thin one.
- Change: Expand 9c to `"A few sentences explaining what the project is and what will happen—more detail than the goal in 9a."` and 9e to `"A list of expected costs (supplies, food, travel, fees) and a total, plus how those costs would be covered if the project isn't free. Rough estimates are fine."`

### 4. Missing-week rule on requirement 2 doesn't say how to fix it · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req2/index.md:41` "If it can't be rebuilt, it isn't 13 consecutive weeks yet. Tell them gently what's missing and how to fix it (7.0.0.3)."
- Dana: If a Scout shows up at week 14 missing week 6 with no receipts, this tells me to explain how to fix it without telling *me* what the fix is. Because the very next row says the records must cover the budgeted weeks, I can't tell whether the kid has to re-budget and restart a fresh 13 weeks.
- Change: State the fix explicitly: `"If it can't be rebuilt, it isn't 13 consecutive weeks yet, and the Scout will need to budget and track a new 13-week period (since the records must match the budgeted weeks). Tell them gently what's missing and how to fix it (7.0.0.3)."`

### 5. Requirement 7a skips defining interest and oversimplifies APR · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:17` "Borrowed money you pay back with interest. APR puts the interest and fees into one yearly rate, so loans can be compared."
- Dana: Requirement 7a asks for three things—what a loan is, what interest is, and how APR measures the true cost—and this never defines interest itself. Also, APR folds upfront loan fees into the rate on mortgages and installment loans, but credit card APRs do not include annual or late fees, which can trip up a Scout who brings up credit cards.
- Change: Replace with: `"A loan is borrowed money you pay back; interest is the fee the lender charges for using it. APR (annual percentage rate) combines the interest rate and most upfront loan fees into one yearly rate so loans can be compared (for credit cards, APR is just the yearly interest rate, not annual or late fees)."`

### 6. Requirement 6a blurs liability and coverage for your own car · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req6/index.md:17` "It pays for damage and injuries after a crash, including to other people."
- Dana: That makes it sound like every auto policy fixes your own car, which is a misconception I see constantly in my practice. The coverage most states require is liability—paying for injuries and property damage you cause to *other* people—while repairing your own vehicle is separate coverage.
- Change: Replace with: `"Liability coverage (required in most states) pays for injuries and property damage you cause to other people in a crash; separate coverage (collision and comprehensive) can also pay to repair or replace your own car."`

### 7. Requirement 5f doesn't cover how a U.S. savings bond works · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req5/index.md:37` "A loan to the federal government that pays interest."
- Dana: The top of the page says both halves matter—what it is and how it works—but this only says what it is. It doesn't tell me how much of the mechanics (buying from the Treasury, holding while interest accrues, redemption rules) I should listen for to sign off 5f.
- Change: Replace with: `"A loan to the U.S. government bought from the Treasury. You hold it while it earns interest over time and cash it in later (you can't redeem it in the first year, and cashing out early forfeits some interest)."`

### 8. Requirement 6c presents a site ruling as if it were the requirement · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req6/index.md:25` "Either one meets it. Both cover belongings, and liability if someone is hurt at your place. Homeowner's also covers the building."
- Dana: The official text just says "Homeowner's/renter's," and I can't tell whether "Either one meets it" is official Scouting policy or just this site's read of the slash. I want to know when I'm looking at a rule versus advice so I don't accidentally under- or over-require.
- Change: Frame it clearly as guidance on the wording: `"The requirement uses a slash, so explaining either homeowner's or renter's meets it (you can ask how the other differs, but don't hold up sign-off on it). Both cover belongings and liability if someone is hurt at your place; homeowner's also covers the building."`

### 9. Requirement 7c makes a charge card sound like it isn't borrowed money · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:27` "- **Differences:** debit spends your own money now, credit borrows the lender's, and a charge card is paid in full every month"
- Dana: A charge card also borrows the issuer's money—the difference from a credit card is that you can't carry a balance from month to month. Putting it this way makes a charge card sound like it isn't borrowing at all.
- Change: Replace with: `"- **Differences:** debit spends your own money right away; credit borrows the lender's money and lets you carry a balance (with interest); a charge card also borrows the lender's money, but must be paid in full every month"`

### 10. Requirement 7e reads like a fixed checklist instead of examples · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:37` "Pay more than the minimum, stop adding to it, and pay down one debt at a time (the highest rate first saves the most)."
- Dana: As written, this makes it sound like the Scout has to name those exact three steps to pass 7e. A kid who suggests cutting expenses, earning extra money, refinancing to a lower rate, or paying the smallest balance first to build momentum has given a completely valid answer.
- Change: Replace with: `"Any realistic mix of strategies—for example, stopping new debt, paying more than the minimum, cutting spending or earning more, consolidating to a lower rate, or focusing extra payments on one debt at a time (highest rate first saves the most interest; smallest balance first can help with motivation)."`

### 11. Missing starter questions on req1 and most of reqs 4–7 · polish
- Where: `hugo/content/merit-badges/personal-management/counselor/req1/index.md:18` "- A written plan for saving toward the item"
- Dana: I've never explained finance to a 12-year-old, so the "Ask:" prompts on req2, req3, and req10 are the part I'll rely on most the night before a session. Req1 and most sub-requirements in 4–7 don't have them, which makes it much easier for me to slip into an adult lecture.
- Change: Add one short `"Ask: ..."` question to req1 (e.g., for 1b3: `"If the car broke down halfway through saving, what would happen to this plan?"`) and to the denser sub-requirements in 4–7 (such as 4b, 5b, 6b, and 7d).

## What worked
- **Clear professional boundaries.** `hugo/content/merit-badges/personal-management/counselor/_index.md:86-87` — `"Never ask for bank statements, account numbers or family income."` and `"Don't recommend investments, insurers or products."` As a CFP, having both privacy and no-advice rules spelled out in plain English protects both the family and me.
- **Calibrating the bar to a kid.** `hugo/content/merit-badges/personal-management/counselor/req4/index.md:11` — `"A Scout who says compound interest 'snowballs' understands it."` One sentence like that does more than a paragraph of rules to show me what "pass" looks like for a 12-year-old.
- **Plain-English Youth Protection.** `hugo/content/merit-badges/personal-management/counselor/_index.md:44` — `"Short calls work, with a parent or another adult in the room or on the call. No one-on-one contact, and copy an adult on every message (7.0.3.1)."` No jargon—just the exact habit I need before I reply to that Scout's email.

## Blind spot, set aside
- I wanted to have the Scout calculate an APR or run a simple vs. compound interest table on 4c and 7a so I'd know they really grasp the math — set aside because the official requirements ask the Scout to *explain* the concepts, and `hugo/content/counselors/evaluating-requirements/index.md` makes clear I can't add my own standard (10.1.2.0).
- My instinct on 4–7 was to teach a short lesson first and then quiz the Scout — set aside because `hugo/content/counselors/evaluating-requirements/index.md` defines "discuss" as a back-and-forth conversation and `req4/index.md` reminds me I'm checking understanding, not testing vocabulary.

## Still unanswered
- Before I reply to the Scout's email and schedule Week 0, does the Scoutmaster need to approve anything first, or can we just get started?
- How do I actually sign off requirements during the 13 weeks—do I initial a paper blue card at each check-in, enter them in Scoutbook, or wait until the final session?
