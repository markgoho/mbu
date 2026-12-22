# Ines Okafor (progressive-educator) on citizenship-in-the-world

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 3fa2db9e

## Verdict
I would use this guide and hand it to new volunteers: it treats requirements as real conversations and gives good open questions for most of them. What holds it back from being the guide I train people with is that it never quite teaches how to tell understanding from a fluent recital, and its own Ask prompts stack questions the way it tells counselors not to. I would recommend it with those caveats and ask for a closing question and a 7c scaffold next round.

## Findings

### 1. Telling understanding from recitation is left to the counselor · major
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:77` "If the answers are copied or one word long, ask about them."; `.../req1/index.md:25` "It sounds copied | Ask "Which part of that do you really believe?""
- Ines: Those are the only tests of understanding the guide names, and both catch a weak answer by its surface. A Scout who delivers a fluent, memorised paragraph from an official website passes every check on the page. I want the guide to show counselors what understanding looks like in what a Scout can do with an idea, and what to do when they recite instead.
- Change: Add a short "Telling understanding from recitation" section to the overview, and a one-line cue on each requirement page. Replacement text: "**Telling understanding from recitation.** A recalled paragraph can sound complete. Ask for one thing the Scout can do with the idea: an example from their own life, a link to another thing they know, a prediction, or an answer to a new 'what if' (for 5a: 'Suppose the president breaks the law—what happens next?'). If they cannot do that yet, give one prompt and let them try again before you decide it is not met."

### 2. "You can't ask for" mixes never-ask with may-invite-but-must-not-require · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req1/index.md:11` "**You can't ask for:** a dictionary definition, a set number of qualities, a story from their own life, or a view you'd agree with."; `.../req2/index.md:11` "... anyone's own status ..."
- Ines: The same bold label covers two different rules: privacy matters you must never ask about, and things a Scout may offer freely but you must not demand. Requirement 1 then immediately invites the very thing the heading seems to forbid: req1:17 "**Ask:** "Where did something from another country show up in your day?"" A counselor could read that as a contradiction and stop inviting the Scout's own experience, or miss which items are absolute.
- Change: Split the label in two. Use "**You can't require:**" for those a Scout may offer but not be tested on, and "**Never ask:**" for citizenship or immigration status, passports and visas, linking to the overview Watch-outs. In req1:11, keep "a story from their own life" only under "You can't require" or remove it, since the Ask prompt invites one.

### 3. Ask prompts stack questions, against the guide's own wait-time advice · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:85` "Ask one question at a time, then give them several seconds before you rephrase it."; `.../req1/index.md:17` "Where did something from another country show up in your day? What do you owe the people on the other end?"
- Ines: The overview tells counselors to ask one question at a time, then nearly every Ask prompt puts two or three questions in one breath—req2:18 "What would you have to do that you don't here? What would you gain or give up?", req6:23 "Which of these would you call if you lost your passport in Rome? If your company wanted to sell tractors in Kenya?". The page is not modelling what it asks counselors to do, and a Scout hearing all of them at once will answer only the last.
- Change: Split each Ask prompt into one question and an optional follow-up. For req1: "**Ask:** 'Where did something from another country show up in your day?' **Then:** 'What do you owe the people on the other end?'" Do the same for req2:18 and req6:23.

### 4. 7c is checked for eligibility, not taught as a conversation · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req7/index.md:34` "This discussion is with the other person. You hear what the Scout learned."; `.../req7/index.md:93` "They emailed a list of questions | Not a visit, and not much of a discussion. A call to talk over the answers would do it."
- Ines: The guide spends its 7c rows on who counts as a student or Scout and who must be nearby, but never helps the Scout prepare to be curious with a peer. The counselor only hears the report afterwards, so the richest cross-cultural moment in the badge becomes a compliance check and leaves the Scout wanting nothing more.
- Change: Add a short "Before and after the visit" block under 7c, without adding to the requirement: "Before: have the Scout bring two open questions and one thing to share about their own life. After: ask 'What surprised you? What did they ask you? What would you like to know next?'"

### 5. Requirement pages have no closing or stretch question · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req5/index.md:20` "Five types, each in use somewhere today. Naming them is enough, from memory or from notes."; `.../_index.md:87` "The conversation can go further: "If you wrote one rule every country had to follow, what would it be?" Don't make the sign-off depend on it."
- Ines: That single extension question in the overview is the only one in the guide; req5's 5b and 5c have no Ask prompt at all, and most pages end the conversation at the sign-off line. Nothing helps the Scout leave wanting to know more. This is not about asking for more than the requirement—the prompts stay optional and outside the sign-off.
- Change: Add an optional "Go further (not part of sign-off)" question to each requirement page. For 5b: "Which of these five would you least want to live under, and what would you miss?" For 5c: "Find a country whose type of government changed while you were alive. What changed?"

### 6. 4b's younger-Scout note treats comprehension as compliance · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req4/index.md:9` "**4b** asks the most. If a younger Scout picks it, make sure they've read the whole paragraph."
- Ines: A younger Scout can read every word of 4b and still be lost in "foreign exchange" and "balance of payments". The guide's only age advice here names reading, not understanding, so a counselor may check that the paragraph was read and move on.
- Change: "**4b** asks the most. If a younger Scout picks it, trace one familiar product—a phone, a pair of shoes—through the five terms before they read. Then make sure they've read the whole paragraph and can point to each term in their own story. If 4b feels heavy, 4a or 4c may be a better first choice."

### 7. Reading level and attention are missing from Different Scouts · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:88` "**A Scout with special needs.** Requirements can't be changed, but how an answer reaches you often isn't fixed..."
- Ines: The section addresses age, nerves, living abroad, prior knowledge and special needs, which is good, but not a Scout who finds reading or sitting still hard unless they have a diagnosed need. Those Scouts often understand the ideas and cannot show it in the room as the guide currently describes it.
- Change: Add a bullet: "**A Scout who finds reading or sitting still hard.** Keep sessions short and split a requirement across two talks. Use a map, a picture or a news photo, and read the requirement aloud. Let them point and talk first; notes are fine. Check that the idea is understood, not that the page was finished."

### 8. Req 2's own examples are differences only · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req2/index.md:35` "Examples to help a stuck Scout. Any two countries will do." (table at lines 38–41: Australia voting, South Korea military service, India duties, Germany speech limit)
- Ines: The Situations row at req2:69 asks counselors to elicit both similarities and differences—"Only differences, or only similarities | Ask for the other: "What would feel the same?""—but every example the guide itself supplies is a difference from the United States. The page models the deficit comparison it warns against, and a stuck Scout will copy that pattern.
- Change: Add a similarity example or two to the table, such as: "Canada | Citizens also vote, pay taxes, serve on juries and have protected speech and religion." Or rewrite the lead: "Examples of differences to help a stuck Scout, and one similarity to get the other half started."

### 9. "Accredited" is told before the Scout is asked · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req6/index.md:48` ""Accredited" is a mystery word | Tell them: officially recognized as the one who speaks for a country. Then ask them to explain how it happens."
- Ines: Telling first turns the Scout into a listener at the exact point they could do the thinking. The requirement's own word "credentials" gives them a clue to reach "accredited" themselves; the counselor can confirm after they try.
- Change: ""Accredited" is a mystery word | Ask, "What do you think it means for a representative to be accepted as official?" If they're stuck, point to the word "credentials" in the requirement as a clue. Then ask them to explain how it happens."

## What worked
- Open questions grounded in the Scout's world: `req3/index.md:26` "If you moved this country somewhere else on the map, what would change about how it earns a living?" and `req5/index.md:16` "Suppose a president breaks the law. What happens next in each kind of country?"
- Practical guidance for a quiet Scout: `_index.md:85` "Give them the questions a few days ahead. They can bring notes and a map and talk you through them. Ask one question at a time, then give them several seconds before you rephrase it. "I don't know yet" is an honest answer: come back to it."
- Protecting the Scout's agency: `_index.md:47` "None of these choices needs your approval." and `_index.md:70` "The text lets each Scout pick, so don't assign one."

## Blind spot, set aside
- Wanting requirement 5b to require explaining each type of government rather than merely naming them — the requirement's verb is *name*, so `req5/index.md:20` "Naming them is enough, from memory or from notes" keeps counselors from adding to it.
- Objecting to the "You can't ask for" lists as restrictive checklists — the lists exist to keep counselors from adding requirements; only their wording is at issue in finding 2, not the guard itself.

## Still unanswered
- How should a counselor tell when a quiet Scout's "I don't know yet" means give more wait time and when to change the question, the option or the subject? The guide says come back to it, but not when returning is no longer helping.
