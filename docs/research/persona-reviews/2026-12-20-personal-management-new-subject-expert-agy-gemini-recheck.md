# Dana Reyes (new-subject-expert) on personal-management

- Model: Gemini, Harness: agy
- Commit: 262368ed
- Expertise: Certified financial planner (15 years).

## Findings re-checked

- **D1** — **not resolved.** Moving blue cards, Scoutbook, partials, and unit leaders to a shared badge-agnostic page (#363) makes sense, so I agree with the direction. Until that page exists and is linked from `_index.md`, though, a brand-new counselor still hits "blue card," "Scoutbook," "partial," and "unit leader" here with no explanation of how sign-off works.
- **D2** — **resolved.** `_index.md:42` now states that a parent or another adult must be on calls, no one-on-one contact, and an adult copied on every message.
- **D3** — **resolved.** `req7/index.md:27-35` adds a "What understanding sounds like" section covering APR, all three card types (including charge cards), minimum payments, credit reports, and reducing debt.
- **D4** — **resolved.** `req6/index.md:41` now includes liability coverage for both homeowner's and renter's insurance.
- **D5** — **resolved.** `req5/index.md:28` now defines life insurance as paying money to your family when you die before explaining whole life's cash value.
- **D6** — **resolved.** `req4/index.md:18` and `req4/index.md:30` now include "and investing" and explain that paychecks eventually stop and compounding needs time to work.
- **D7** — **resolved.** `_index.md:25` now names and links the *Guide to Advancement* on first mention.
- **D8** — **resolved.** `_index.md:41` now says to ask the Scout to bring a draft 2a budget or build it together.
- **D9** — **resolved.** `req5/index.md:27` now includes funds following an index alongside manager-picked funds.

## Verdict
Every financial accuracy issue I flagged is fixed, and the new "What understanding sounds like" and prior-work guidance make this much easier to use the night before a session. I'd use it now and hand it to another new counselor once the shared basics page (#363) is linked, with a few small tweaks to the new conversation starters and 7c/7d examples.

## Findings
### 1. New conversation starters ask about the family's real finances · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req5/index.md:20` `- "Where does your family keep money it doesn't need this month?"` and `hugo/content/merit-badges/personal-management/counselor/req7/index.md:24` `- "Have you or your family ever paid for something over time? What did it cost in the end?"`
- Dana: Both of these newly added openers ask the kid to share their family's actual savings or debt, which cuts against the privacy and tight-money guardrails in `_index.md`. A hypothetical question gets the exact same discussion going without putting a Scout on the spot about what their parents do with money.
- Change: Replace `req5/index.md:20` with `- "Where might someone keep money they don't need this month?"` and `req7/index.md:24` with `- "Think of something expensive people often pay for over time, like a car or a phone. What does paying over time cost in the end?"`

### 2. New 7d and 7c model answers skip part of each requirement · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:31` `7c. The three cards | Debit spends your own money now. Credit borrows the lender's money. A charge card is paid in full every month.` and `hugo/content/merit-badges/personal-management/counselor/req7/index.md:33` `7d. Credit reports | A record of how you've borrowed and repaid. Lenders, landlords and some employers check it.`
- Dana: The new 7d row explains what a credit report is and who checks it, but leaves out the second half of the requirement—how the Scout's own behavior affects it. Similarly, the 7c row separates the three cards without hinting at the costs and pitfalls of debit and charge cards, even though line 20 warns me not to miss "their costs and pitfalls."
- Change: Update `req7/index.md:31` to `7c. The three cards | Debit spends your own money now (watch for overdraft fees). Credit borrows the lender's money and charges interest if you don't pay in full. A charge card must be paid in full every month, or you face steep late fees.` Update `req7/index.md:33` to `7d. Credit reports | A record of how you've borrowed and repaid that lenders, landlords and some employers check. Paying on time builds it; late payments or high balances hurt it.`

### 3. "Push for the why" for older Scouts could read like a higher passing bar · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:79` `- **An older Scout.** Push for the why. A 17-year-old can connect the budget to a real plan: a car, college, a first job.`
- Dana: As a new counselor trying not to move the goalpost, telling me to "push for the why" with a 17-year-old makes me wonder if the standard to sign off is higher for older Scouts. One phrase clarifying that the passing bar stays the same would keep me from holding a 17-year-old to extra work.
- Change: Replace with `- **An older Scout.** Keep the same standard to sign off, but push the conversation toward the why—a 17-year-old can connect the budget to a real plan like a car, college or a first job.`

## What worked
- **Clear prior-work boundary on requirement 2** (`hugo/content/merit-badges/personal-management/counselor/_index.md:67`): `"Ask when the budget was written: 2a asks for **expected** income and expenses, so a budget copied from the records doesn't meet it."` That draws a crisp, fair line I can apply on the spot without feeling like an auditor.
- **Youth Protection woven into group-class advice** (`hugo/content/merit-badges/personal-management/counselor/_index.md:68`): `"Requirement 3's topics are personal: hear each Scout's answers apart from the group, still in view of other adults."` That solves a real dilemma I wouldn't have known how to handle alone.
- **Explicit anti-answer-key framing on requirement 4** (`hugo/content/merit-badges/personal-management/counselor/req4/index.md:23`): `"These are one Scout's words, not the words to listen for. A Scout who says compound interest \"snowballs\" understands it."` That keeps me listening for real understanding instead of textbook definitions.

## Blind spot, set aside
- Wanting to still ask the Scout about both homeowner's and renter's insurance on `req6/index.md:41` (`"6c names them as one type, so either one meets it"`) because most young adults rent before they buy — set aside because the requirement lists `Homeowner's/renter's` as a single item, so requiring both would add to the requirement.
- Wanting to walk through a real $100-at-10% compounding calculation on `req4/index.md:36` (`"An explanation with no arithmetic meets it"`) to verify understanding — set aside because 4c only asks the Scout to explain the concepts, not compute them.

## Still unanswered
- What should I reply to a Scout's very first email, and how do I actually record partials and the final sign-off on a blue card or in Scoutbook? (Tracked in #363, still missing until that page is linked here.)
