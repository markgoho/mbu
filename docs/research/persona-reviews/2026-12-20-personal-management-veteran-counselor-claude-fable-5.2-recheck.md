# Hank Albrecht (veteran-counselor) on personal-management

- Model: Claude Fable 5.2 (claude-fable-5-2), Harness: claude
- Commit: 262368ed
- Re-review of my review at 2e85e64a. I couldn't run a diff, so "what changed" is the text the triage marks fixed or changed.

## Findings re-checked

| Id | Status | Note |
| --- | --- | --- |
| H1 | Resolved | `_index.md:68` now says "they can meet 2a and 2c. 2b still needs the Scout's comparison, and 2d the discussion with you." |
| H2 | Resolved, with a loose end | The row now asks when the budget was written. It dropped the way out (a new 13 weeks), and the req2 page doesn't carry the case. See finding 6. |
| H3 | Resolved | `_index.md:69` "Sitting through the class doesn't meet it." The sentence added for requirement 3 is finding 8. |
| H4 | Resolved | `req6/index.md:41` "6c names them as one type, so either one meets it." |
| H5 | Resolved | `req4/index.md:36` "An explanation with no arithmetic meets it." The $100 question at `_index.md:73` asks what happens, not for a figure, so I'm not calling it a leftover. |
| H6 | Resolved | `req2/index.md:63` "A week rebuilt from memory isn't." |
| H7 | Resolved | `_index.md:70`. I accept leaving the extension out, since I couldn't verify it. It stays under Still unanswered. |
| H8 | Resolved | `_index.md:67` and `req8/index.md:50` both say "on the blue card or in Scoutbook". |

## Verdict
All eight of mine are fixed, and the prior-work row is now one I'd quote at a roundtable. The new text is where I'd argue: the special-needs line says requirements can be changed, the "older Scout" line reads like a higher bar by age, and three new openers ask about the family's money. Fix those three and I hand it on without a list of corrections.

## Findings
### 1. "Changes to requirements go through the council" contradicts the site's own rule · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:81` "Changes to requirements go through the council (Guide to Advancement, section 10)."
- Hank: That tells a new counselor a merit badge requirement can be changed if the council says so, with no topic number. The site's own general page quotes 10.1.2.0, "as written … no more and no less"; my recollection is that the route for an Eagle-required badge is an alternative badge, not a changed requirement (**unverified**).
- Change: "You can't change a requirement, and neither can the unit (10.1.2.0). How the Scout gets the answer to you (spoken, written, typed, with more time) is yours to allow. If a requirement can't be met as written, send the family to the council advancement committee." Add a topic number only after checking the Guide.

### 2. "Push for the why" reads as a higher bar for a 17-year-old · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:80` "**An older Scout.** Push for the why."
- Hank: Two lines up, a short answer from an 11-year-old "may be the whole answer". Read together, that's two standards by age, and a new counselor will hold the sign-off until the older Scout delivers the why.
- Change: "**An older Scout.** The bar is the same as written. The conversation can go further: a 17-year-old can connect the budget to a real plan (a car, college, a first job). Don't make the sign-off depend on it."

### 3. Three new openers ask about the family's money · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req5/index.md:20` "Where does your family keep money it doesn't need this month?"
- Hank: The overview says "Don't ask about family income" (`_index.md:72`), and this asks where the family keeps its savings. `req7/index.md:25` ("Have you or your family ever paid for something over time? What did it cost in the end?") asks about family debt, and `req6/index.md:22` is the same kind; that's a phone call from a parent.
- Change: Make them hypothetical:
  - req5: "Where might someone keep money they don't need this month?"
  - req7: "If someone buys a $1,000 laptop and pays it off over two years, what does it cost in the end?"
  - req6: "What's the most expensive thing that could go wrong for a family in a year?"

### 4. The 7d and 7c model rows stop short of the requirement · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:34` "A record of how you've borrowed and repaid. Lenders, landlords and some employers check it."
- Hank: 7d is "how personal responsibility can affect your credit report", and the row never says how. The 7c rows (`:32`–`:33`) cover the three cards and the minimum payment but skip "costs and pitfalls", though line 21 says 7c has three parts.
- Change: 7d: "A record of how you've borrowed and repaid. Paying on time builds it; late or missed payments and maxed-out cards hurt it. Lenders, landlords and some employers check it." Add a row: "7c. Costs and pitfalls | Interest and late fees on credit, annual fees, overdraft on debit, and how easy it is to spend more than you have."

### 5. "A modest purchase works as well as a big one" falls short of 1a · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:72` "Where money is tight or painful to talk about, a modest purchase works as well as a big one."
- Hank: 1a says "considered a major expense". The req1 page has it right ("'Major' is relative to the family"), but this line reads as if the major-expense part is waived.
- Change: "Where money is tight or painful to talk about, remember 'major' is relative to the family: an item that looks modest to you can be a major expense for them."

### 6. A budget copied from the records: no way forward, and not on the req2 page · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:68` "a budget copied from the records doesn't meet it."
- Hank: The row stops at "doesn't meet it". A new counselor will let the Scout write a fresh budget for the weeks already tracked, which is the same problem again. The req2 page, where they'll be at sign-off, has no row for it.
- Change: Append "The Scout can budget and then track a new 13 weeks." Add under 2a at `req2/index.md:36`: "The budget was written after the tracking | Not met. 2a asks for expected figures. The Scout budgets, then tracks, a new 13 weeks."

### 7. "Or build it together" blurs whose budget it is · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:42` "Ask the Scout to bring a draft 2a budget, or build it together."
- Hank: 2a says "Prepare a budget". I've watched counselors fill in the form at the table, and then the Scout tracks 13 weeks against the counselor's numbers.
- Change: "Ask the Scout to bring a draft 2a budget, or have them start it in the session. You can show the layout, but the numbers are the Scout's."

### 8. "Apart from the group" reads as a rule, and an MBU can't do it · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:69` "hear each Scout's answers apart from the group, still in view of other adults."
- Hank: The cited topic covers "personally", and the general page says no more than that for 7.0.3.2. "Apart from the group" is good practice written as an imperative. With thirty Scouts and five topics each it won't happen in a day, and the row doesn't say what to do then.
- Change: "Requirement 3's topics are personal. Where you can, hear each Scout's answers apart from the group, still in view of other adults. If there isn't time, record 3 as a partial; don't take a show of hands."

### 9. "On the call" may ask for more than the Guide does · polish
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:43` "Short calls work, with a parent or another adult on the call."
- Hank: The general page's own picture has mom reading across the room, not on the call. Whether a buddy or a parent in the room is enough is **unverified** here, and I'd want the wording to match what 7.0.3.1 says.
- Change: "Short calls work, with a parent or another adult in the room or on the call." Check it against 7.0.3.1.

### 10. req5 still says "What to listen for" · polish
- Where: `hugo/content/merit-badges/personal-management/counselor/req5/index.md:23` "## What to listen for"
- Hank: req4 and req7 were retitled, and req4 says "These are one Scout's words, not the words to listen for." req5 still reads as an answer key.
- Change: Retitle to "What understanding sounds like".

## What worked
- `req4/index.md:23` "A Scout who says compound interest 'snowballs' understands it." That stops a counselor holding out for vocabulary.
- `_index.md:68` "Ask when the budget was written". It's the question I ask, and it wasn't in my binder as one line.
- `_index.md:70` "Requirement 2 can't be shortened, and partials end at 18 (7.0.3.3). Tell the Scout and the unit leader at the start." Firm, cited, and it puts the bad news early.

## Blind spot, set aside
- "Give them the questions a day ahead" (`_index.md:79`) feels to me like handing out the test. The requirements are public and nothing in them calls for surprise, so it stands.
- "Let them write a few lines first" (`_index.md:79`) on a discuss requirement bothers me. The Scout still talks me through them, so the discussion happens and it stands.
- I still don't like check-ins by phone. The Guide allows it and the row now carries Youth Protection, so it stands.

## Still unanswered
- 7.0.4.7 at `_index.md:67` is still **unverified** by me. I'd read the topic before quoting it.
- For the Scout near 18 (`_index.md:70`): is there a time-extension route, and who does the counselor send the family to? **Unverified**; the row is silent.
- Is 7.0.3.1 the right topic for all three uses: no one-on-one contact (`_index.md:43`), checking with a parent (`req1/index.md:56`), and photos on the general page? **Unverified.**
- Requirements changing mid-badge has moved to #363; the guide still doesn't answer it.
