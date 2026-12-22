# Hank (veteran-counselor) on sustainability

- Model: Opus 5.6, Harness: claude
- Commit: 0eb2c0e0

## Verdict
I'd use this one, and most of its rulings are as written, no more and no less. I wouldn't hand it on until the global temperature row is fixed, because it has a new counselor turning down three good answers. A few "or"s and plurals have also grown, and the MBU row misses the thing I see go wrong most.

## Findings
### 1. Three greenhouse gases refused as three factors · blocker
- Where: `hugo/content/merit-badges/sustainability/counselor/req7/index.md:128` "Those are one factor, in this guide's reading. Ask what else changes the temperature: the sun, volcanoes, the oceans."
- Hank: The requirement says "three factors that scientists believe affect the global weather and temperature", and carbon dioxide, methane and nitrous oxide are three. You accept three shower ideas in 2a, four weather factors in 3b and five energy factors in 4c, so why is this Scout sent back?
- Change: "Three greenhouse gases as three factors | Three is three, if they can say what each one does. You can ask what else changes the temperature (the sun, volcanoes, the oceans), but not require it." Mark it as a **Ruling**.

### 2. "Plant or animal" became "plants and animals" · major
- Where: `hugo/content/merit-badges/sustainability/counselor/req7/index.md:48` "**What species decline means,** for plants and animals, in their own words"; `hugo/content/merit-badges/sustainability/counselor/req7/index.md:116` "The text says plant or animal. Ask "Could it happen to a tree?""
- Hank: "Or" means or, and you say so yourself for 7b at line 92. A new counselor will read this as needing both.
- Change: Line 48: "**What species decline means,** for plants or animals". Line 116: "Only animals | Fine. The text says plant **or** animal. You can ask whether it could happen to a tree, but don't require it."

### 3. More than one reason we need water · major
- Where: `hugo/content/merit-badges/sustainability/counselor/req2/index.md:24` "**Why we need water:** more than one reason"
- Hank: The text says "Explain why water is necessary in our lives" and gives no number. A Scout who explains well that we die without it has explained it.
- Change: "**Why we need water,** explained. The text gives no number of reasons."

### 4. The 8a notes have two rules about memory · major
- Where: `hugo/content/merit-badges/sustainability/counselor/req8/index.md:58` "If they remember what they saw, they add it now."; `hugo/content/merit-badges/sustainability/counselor/req8/index.md:59` "Weeks later, from memory, isn't."
- Hank: One row takes memory and the next refuses it, and nobody says why. As written, the notes are on the practices, the eight things are to be *observed*, and what was observed is *shared* with you.
- Change: Line 58: "The notes cover three things | They have notes, so ask what they saw of the other five. They can just tell you: the text asks them to observe all eight and share it, not to write about each one. If they never looked, they watch for those at the next activity." Mark it as a **Ruling**.

### 5. The class that chooses for the Scout · major
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:98` "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3). The work at home and the outdoor activity (8a) happen elsewhere."
- Hank: At every MBU I've worked, somebody picks 2b, 3b, 4a, 5a and 6b for the whole room because they need no homework. Then 20 Scouts "discuss" by listening, and this row warns about neither.
- Change: Add a row: "The class picks the options for everyone | It can't. The Scout chooses each one. Offer the options that work in a room, and record a partial for a Scout who wants another. Every Scout also discusses their own work with you (7.0.3.2), so plan the time for that or sign off less."

### 6. "14 days in a row," except when it isn't · major
- Where: `hugo/content/merit-badges/sustainability/counselor/req3/index.md:37` "This guide reads that as 14 days in a row."; `hugo/content/merit-badges/sustainability/counselor/req3/index.md:82` "They add those days at the end."
- Hank: The first line tells a counselor to refuse a log with a gap, and the second tells them to take it. "In a row" isn't in the requirement anyway.
- Change: Line 37: "**Two weeks** of results, recorded as they went. This guide reads that as 14 days. If the family is away, they add days at the end." Mark it as a **Ruling**.

### 7. Two weeks of records thrown away · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req3/index.md:79` "They go back to normal habits for a few days, measure, and do the two weeks again."
- Hank: If they changed nothing in those two weeks, that log *is* a baseline. Don't make a Scout measure it twice.
- Change: "No baseline, but two weeks of records | If nothing had changed at home yet, those records are the baseline. They make the plan and track two more weeks. If the plan was already running, they go back to normal habits for a few days, measure, then do the two weeks."

### 8. A "why" the text doesn't ask for · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req4/index.md:33` "**A rating** of their own home on each of the five, on any scale, and why"; `hugo/content/merit-badges/sustainability/counselor/req4/index.md:25` "that can't go on forever without doing harm, and why"
- Hank: 4c says identify and rate, and 4b says identify and write a plan. The why belongs in the discussion, not on the checklist.
- Change: Drop "and why" from both. Add to each: "Why comes out in the talk. Ask, but it isn't a separate item to pass."

### 9. No time left to do 5c and 6a · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:57` "The Scout does the parts that happen at home: bills, lists, sketches."; `hugo/content/merit-badges/sustainability/counselor/_index.md:60` "Talk over 5, 6 and 7"
- Hank: 5c says "implement if possible" and 6a says donate, repurpose or recycle. Your own pages send back the Scout who hasn't, and this plan never warns them before the last session.
- Change: Line 57: "The Scout does the parts that happen at home: bills, lists, sketches. For 5c they try the ideas they can, and for 6a they pass on the extras, before the last session. If they chose 3c, the baseline and the two weeks start now."

### 10. Worksheet row leaves out 8 and 9 · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:79` "It isn't enough where a Scout must *discuss* or *tell*, which covers all of 2–7"
- Hank: 8b, 8c and 9 say discuss too, and 8a says share with your counselor. A new man will take a worksheet for the career because this row says he can.
- Change: "…where a Scout must *discuss* or *tell*. That covers all of 2–7, 8b, 8c and 9, and in 8a they share what they saw with you. You can't require one (7.0.4.8)."

### 11. Requirement 1 has no "discuss" · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req1/index.md:29` "Talk it over anyway: this is where you get to know them."; `hugo/content/merit-badges/sustainability/counselor/_index.md:56` "Discuss 1."
- Hank: It's a good habit, and I'd do it. But the text says describe and explain, so a written answer that covers it is done.
- Change: Line 29: "Fine. *Describe* and *explain* can be written, and if it covers all three parts it's met. A talk is still a good way to get to know them." Line 56: "Start with 1."

### 12. "Demonstrate" passed over in 7c · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req7/index.md:35` "They can walk you through it with the thing itself, a drawing or just words."
- Hank: Your Evaluating Requirements page says for *demonstrate* that telling isn't enough, and here "just words" passes. I think you're right, since nobody can perform a product's life cycle, but say it's a reading.
- Change: "The text says *demonstrate*. This guide's reading: the product is the example, so walking you through all five stages does it, with the thing itself, a drawing or just words." Mark it as a **Ruling**.

## What worked
- The "You can't ask for" line on every page. "receipts or photos, anything the family wants to keep, a look at private things, or your own idea of what's a need" (`req6/index.md:9`) is the added-requirements talk I give every year, in one line.
- "The pamphlet talks about carrying out a family plan to cut utility and fuel bills, and about housing needs assessments. No current requirement asks for either." (`_index.md:78`) That goes in my binder.
- "It's in a bag by the door | Nearly there. The text says donate, repurpose or recycle, not plan to." (`req6/index.md:60`) That holds the line on "no less" without being hard on the Scout.

## Blind spot, set aside
- I'd want to see the water bill, not just hear about it. — The text says to review bills "if available". It doesn't say to show them to the counselor.
- "Works for the whole badge" on video sits badly with me. — No requirement here needs the Scout in the room, and the guide allows virtual sessions with cameras on and a parent present.
- I'd have every Scout bring written notes and sources for 7. — The text asks for a discussion. Only 8a asks for notes.

## Still unanswered
- Two Scouts from one household bring the same water review, food log or five changes. What does each have to do personally?
- If a Scout has already done Environmental Science, can any of that work be used here?
- In 6a, selling is accepted because "the pamphlet lists selling too" (`req6/index.md:59`), but the text says donate, repurpose or recycle. Is that a ruling the site owner has signed?
- I couldn't check these from the pages I had, so they're **unverified** here: 7.0.4.3, 7.0.4.4, 7.0.4.5, 7.0.4.12, 9.0.4.0, 10.1.2.1, the "two **others**" rule for counselors, and what the pamphlet is quoted as saying. Has someone read them in the current printing?
