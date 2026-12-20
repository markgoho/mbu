# Dana Reyes (new-subject-expert) on personal-management

- Model: Gemini, Harness: agy
- Commit: 2e85e64a
- Expertise: Certified financial planner (15 years).

## Verdict
I'd use this guide the night before my first session—it's fast to scan, keeps me from over-requiring, and lays out the 13-week clock clearly. I wouldn't hand it to another brand-new counselor without a quick walkthrough, though, because it never explains how signing off works or how to run check-in calls under Youth Protection, and a few financial summaries cut corners I'd want fixed.

## Findings
### 1. No sign-off process or Scouting basics · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:66` "Initial what the Scout completed as a partial (7.0.3.3). The Guide names Personal Management's calendar requirements as one reason a unit leader may question a badge signed off at an event (7.0.4.7)."
- Dana: I've never seen a blue card, so I don't know what I'm supposed to initial, what a "partial" is, or who the "unit leader" is. Before I meet this kid, I need to know whether they have to bring a signed form to start, where I record each requirement, and how my sign-off gets back to their troop.
- Change: Add a short "Before the first session and signing off" block to `_index.md` (or link to a counselor-basics page) explaining who the unit leader is, what a blue card or Scoutbook record is, what a partial means, and what you initial vs. sign when the badge is done.

### 2. "Short calls work" skips Youth Protection rules · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:42` "Weeks 1–13 | Check-ins | Discussions for 3–7, 9 and 10, and the week for 8, in any order. Short calls work."
- Dana: Telling a new counselor that "short calls work" without mentioning no one-on-one contact is a trap. I know from Youth Protection Training that I can't meet or communicate one-on-one with a Scout (**unverified** here because neither this guide nor `evaluating-requirements/` states the rule), so a parent or second adult has to be on those calls and copied on messages.
- Change: Replace `"Short calls work."` with `"Short phone or video calls work—just follow Youth Protection rules and include a parent or second adult on every call, email, and text (no one-on-one contact)."`

### 3. Requirement 7 has no passing bar and skips charge cards · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:13-18` "Met when the Scout can explain… 1. a loan, interest, and how APR shows the true cost 2. several ways to borrow 3. charge, debit and credit cards, their costs and pitfalls, and why minimum payments are unwise 4. credit reports and how behavior affects them 5. ways to reduce or eliminate debt"
- Dana: Unlike requirements 4 and 5, this page just repeats the prompt without telling me what's the standard for a 12-year-old. I can talk about APR, credit utilization, and debt payoff for an hour, and the Situations box doesn't even mention charge cards—which most adults confuse with credit cards today.
- Change: Add a `"What a good explanation sounds like"` table matching `req4` and `req5` that sets a plain-English bar for 7a (APR folds interest and fees into one yearly rate so you can compare loans), 7c (charge cards must be paid in full each month, debit spends your own money now, credit borrows the lender's money), 7d (a history of borrowing and on-time or late payments that lenders check), and 7e (paying more than the minimum, cutting spending, targeting highest-rate or smallest balances first).

### 4. Homeowner's and renter's summary leaves out liability coverage · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req6/index.md:36` "Renter's or homeowner's | Ask about both. They work the same way: homeowner's covers the building and belongings, renter's covers belongings."
- Dana: That leaves out personal liability coverage, which is half the reason people buy either policy—and often why landlords require renter's insurance in the first place. If a Scout thinks renter's insurance only replaces a stolen laptop, they're walking away with an incomplete picture of how property insurance works.
- Change: Replace the answer with: `"Ask about both. Both cover personal belongings and liability if someone is hurt or you damage someone else's property; homeowner's also covers the building itself."`

### 5. Life insurance summary never says what life insurance is · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req5/index.md:23` "5c. Life insurance | Some policies (whole life) build a cash value over time. That's why it appears on this list."
- Dana: That doesn't even say what life insurance is, and framing it only as an investment can mislead a kid. A Scout should know it's primarily protection that pays a death benefit to beneficiaries, and that permanent policies like whole life also build a cash value—which is why it shows up under requirement 5.
- Change: Replace the 5c row with: `"A contract that pays money to your family when you die; permanent policies (such as whole life) also build a cash value over time, which is why it appears on this list."`

### 6. Requirement 4e drops "and invest" and misses why retirement matters · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req4/index.md:18` "5. why saving for retirement matters" and `hugo/content/merit-badges/personal-management/counselor/req4/index.md:28` "4e. Retirement | The earlier you start, the longer compound interest works."
- Dana: The official requirement asks why it's important to "save and invest" for retirement, not just save, and pointing to compound interest explains *when* to start rather than *why* you need retirement money. A Scout should grasp that paychecks eventually stop and investing helps your money outpace inflation over decades.
- Change: Update line 18 to `"5. why saving and investing for retirement matters"` and line 28 to `"4e. Retirement | Eventually you stop earning a paycheck and need money to live on; starting early and investing gives compounding time to grow your money ahead of inflation."`

### 7. Bare section numbers aren't explained on the badge pages · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:66` "Initial what the Scout completed as a partial (7.0.3.3). The Guide names Personal Management's calendar requirements as one reason a unit leader may question a badge signed off at an event (7.0.4.7)."
- Dana: Numbers like `(7.0.3.3)` and `(7.0.0.3)` show up across the badge pages without saying what "The Guide" is or linking anywhere. I shouldn't have to click to a separate page and read the footnotes to learn those are *Guide to Advancement* topics.
- Change: Name the *Guide to Advancement* on first mention in `_index.md` with a link to `evaluating-requirements/` or scouting.org, or drop the bare numbers from the badge pages and keep the citations in a footnote.

### 8. Week 0 plan assumes the Scout already drafted a 13-week budget · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:41` "Week 0 | First session | Look over the 2a budget and the 2b comparison. Agree on how the Scout will track. Start any of 3–7 they're ready for."
- Dana: The Scout who emailed me hasn't started yet, so I don't know if I should tell them to draft a 13-week budget before we meet or build it together in session one. A one-line note on what to ask for before the first meeting would save me from guessing.
- Change: Update Week 0 to: `"Ask the Scout to bring a draft 2a budget and 2b comparison—or build them together in session 1. Agree on how they'll track, and start any of 3–7 they're ready for."`

### 9. Mutual fund summary overlooks index funds · polish
- Where: `hugo/content/merit-badges/personal-management/counselor/req5/index.md:22` "5b. Mutual funds | Many people's money pooled to buy many investments, run by a manager."
- Dana: Plenty of mutual funds are index funds that simply track a market index rather than having a manager pick stocks. A Scout who brings up index funds shouldn't sound wrong against the guide's wording.
- Change: Replace with: `"Many people's money pooled to buy a mix of investments (picked by a manager or tracking an index), spreading out risk."`

## What worked
- **Clear privacy and no-advice boundaries** (`hugo/content/merit-badges/personal-management/counselor/_index.md:76-77`): `"Never ask for bank statements, account numbers or family income."` and `"Don't recommend investments, insurers or products."` As a CFP, seeing those compliance guardrails right up front immediately made me trust the guide.
- **Concrete "Not required" guardrails on requirement 2** (`hugo/content/merit-badges/personal-management/counselor/req2/index.md:19-23` and `req2/index.md:65`): `"Not required: Receipts or bank statements / A particular form or app / A minimum income / A budget that came out right"` and `"You're a counselor, not an auditor."` That kept me from asking for way too much documentation.
- **Plain-English calibration in `evaluating-requirements`** (`hugo/content/counselors/evaluating-requirements/index.md:26`): `"Teach the extra mile, but don't make signing off depend on it."` That one sentence tells me how to use my expertise without moving the goalpost.

## Blind spot, set aside
- Wanting the Scout to calculate an APR or build a real compounding table for requirements 4 and 7 — set aside because both requirements only ask the Scout to "explain," and adding a calculation would violate "no more and no less" (`evaluating-requirements/index.md:13`).
- Wanting to open sessions on requirements 3–7 with a short lesson and then quiz the Scout — set aside because "discuss" means a real back-and-forth with the Scout, not a lecture or test (`evaluating-requirements/index.md:39`).
- Wanting to require a Scout with $0 income to earn money before starting requirement 2 — set aside because the requirement sets no minimum income and allowance or gifts count (`_index.md:68`, `req2/index.md:22`).

## Still unanswered
- What should I reply to a Scout's very first email—do I ask them to bring a signed blue card from their Scoutmaster, or do we just set a time with a parent and start?
- Where do I actually record partials and the final sign-off (paper blue card vs. Scoutbook), and do I need to notify the troop when we finish?
- For requirements 6a and 6b (auto and health insurance), how detailed should a 12-year-old's explanation of "how it works" be—is naming liability for auto or copays/deductibles for health expected, or is "pay a premium, file a claim" enough?
