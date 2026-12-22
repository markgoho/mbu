# Hank Albrecht (veteran-counselor) on swimming, re-review

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: c97b4ee1
- Basis: read-only, so no diff was run. "What changed" comes from the triage and my earlier quotes.

## Verdict
Eight of my nine are fixed, and fixed right: the group row on 1b now says what I'd say at roundtable. I'd use this guide and hand the link to a new counselor. The one thing I'd correct first is the new one-Scout paragraph, which can walk a counselor past two-deep leadership without noticing.

## Findings re-checked

- **H1: resolved.** `req1/index.md:82` "All ten count for every Scout (7.0.3.2), so keep a list by name".
- **H2: resolved.** `req3/index.md:51` "If they can't do one of the five, you can't skip it". It now agrees with the overview.
- **H3: resolved.** `req7/index.md:45` "The dives already done still count."
- **H4: disagree with the wording, not the ruling.** The owner has ruled that order is the counselor's call, and `req2/index.md:42` keeps untested Scouts out of deep water. But line 41 still says "The text expects the test first", when the text says "Before doing the following requirements". See finding 2.
- **H5: resolved.** `_index.md:58` gives the crew and says a parent can be the lookout. The new paragraph has a gap of its own: see finding 1.
- **H6: resolved.** `req5/index.md:62` covers both ranks. I'm relying on the triage's check of the 2023 book for the match.
- **H7: resolved.** `_index.md:36` "**Check that you qualify.**" is the first watch-out.
- **H8: resolved.** `req5/index.md:32` now says "braces", which fits the sitting or kneeling advice on line 73.
- **H9: resolved.** The sentence is gone.

## Findings
### 1. The one-Scout crew can turn into two Scouts · major
- Where: `hugo/content/merit-badges/swimming/counselor/_index.md:58` "Then you need a buddy in the water, such as a brother or sister, a friend or another adult who has passed the swimmer test."
- Hank: The friend is usually another Scout, and then line 37 applies: "With two or more Scouts, two registered leaders are present." A new counselor following this paragraph shows up with one parent and is short on leaders.
- Change: After that sentence, add: "If the buddy is a Scout too, you have two Scouts, so you need two registered leaders (see [Watch-outs](#watch-outs))."

### 2. The order row still softens the text · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req2/index.md:41` "Your call. The text expects the test first. If you'd have been happy with the work in the other order, you can accept it now, once they've passed."
- Hank: Keep the ruling, but quote the text straight and say whose reading it is. That last sentence took me two passes.
- Change: "The text says 'before', so plan on the test first. If it didn't happen that way, this guide's reading is that you can accept the work once they've passed. It's your call."

### 3. An old camp partial is settled in the triage, not on the page · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req2/index.md:40` "If the last test is more than a year old, give it again before they go deep."
- Hank: A Scout brings me last summer's partial with 2 signed, and this reads as if 2 has come undone. The triage says it stays signed, but the counselor won't be reading the triage.
- Change: Add: "If requirement 2 is already signed on a partial, it stays signed. The new test is only for going back in deep water."

### 4. The "why" questions in the line rescue aren't marked as coaching · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req5/index.md:57` "Walk through it on the deck first, and ask why it's done this way"
- Hank: Good questions, but 5b says "show", and somebody will hold up a blue card over the answers. Requirement 3's page handles the same thing properly: "their answer isn't part of the sign-off."
- Change: After the two questions, add: "That's coaching. 5b asks them to show the rescue, so their answers aren't part of the sign-off."

### 5. "Doing them again is the quickest way to know" · polish
- Where: `hugo/content/merit-badges/swimming/counselor/req5/index.md:62` "Doing them again is the quickest way to know."
- Hank: For 5a, sure. For 5b that takes deep water, a helper and a victim, so it isn't quick, and it nudges a counselor toward a retest right after telling them they can accept it.
- Change: "For 5a, a quick repeat will tell you. For 5b, having them talk you through both jobs may be enough."

## What worked
- The group row does what I asked and keeps the pairs useful: "a pair can start off each health concern, and then everyone adds to it."
- The copied-worksheet case is covered without adding to the requirement: "Ask for it another way: 'What would you tell a younger Scout to do?'"
- The eight points are there for the counselor, and "You can't ask for" still keeps them from becoming a quiz: "For your own use, the eight points are".

## Blind spot, set aside
- I'd make every Scout redo the rank rescues for me — the guide cites 4.2.3.6 for accepting matching work once I'm satisfied they remember it.
- I'd want the Scout's own critique of each stroke before I sign 3 — the verb is "demonstrate", and the page rightly keeps that answer out of the sign-off.

## Still unanswered
- Can an adult be the in-water buddy for a youth who isn't their own child? Line 58 allows "another adult", and I'd want that checked against current Youth Protection rules (**unverified**).
