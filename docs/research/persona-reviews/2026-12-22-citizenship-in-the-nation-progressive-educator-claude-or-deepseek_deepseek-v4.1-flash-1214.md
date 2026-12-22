# Ines Okafor (progressive-educator) on citizenship-in-the-nation

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: f2e66ac0

## Verdict
Yes, I would use it and hand it to the volunteers I train: the questions are open and grounded in the Scout's own life, and the follow-ups treat a short answer as something to think with rather than a box to tick. I would ask for each page to open with its question rather than its expected answers, and for a Scout who already understands to get a next question instead of just a sign-off. This is one of the few requirements guides I have read that remembers the point is the conversation.

## Findings
### 1. Expected answers come before the opening question · major
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req1/index.md:13-19` "**What it is:** the country's highest law, or the plan for its government" … "**Ask:** \"What might go wrong in a country with no constitution?\""
- Ines: On every requirement page, the expect box lists the answers a Scout should produce, and the question meant to draw them out comes last. Read top down, that teaches a counselor to listen for the listed words and tick them off instead of asking first and hearing how the Scout makes sense of it.
- Change: Move the **Ask:** line to the top of each expect block, before the bullets, and head them "What to listen for" so they read as notes after the question rather than an answer key before it.

### 2. A Scout who already understands has nowhere to go · major
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:82` "- **An older Scout.** The bar to sign off is the same. The conversation can go further: \"You can vote soon. What would you want to know first?\" Don't make the sign-off depend on it."
- Ines: The one extension in the guide is filed under "older Scout"; a curious 11-year-old who answers requirement 1 or 3 well gets a sign-off and no next question. Every page's Situations column repairs short or wrong answers, so the guide models remediation but not drawing a strong answer further.
- Change: Say in "Different Scouts" that the conversation can go further at any age and keep it off sign-off, and add one "Go further" prompt per page — e.g., requirement 1: "If you could add one rule to the Constitution, what would it be, and what might go wrong without it?"; requirement 3: "Find a check in today's news. Which branch used it?" Mark each "not required for sign-off."

### 3. Requirement 8 has no opening question · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req8/index.md:13-17` "- **The names:** both U.S. senators and the U.S. representative for where the Scout lives. Looking them up is fine."
- Ines: Every other requirement page ends its expect box with an Ask; the letter page goes straight from a list of what is acceptable to the Situations table. A counselor on this page has no question to start with, so the page leans toward compliance review of a letter.
- Change: Add to the expect block: "**Ask:** \"What is an issue you already care about, and what would you want your member of Congress to do about it?\""

### 4. No wait time; quiet-Scout advice stops at advance questions · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:81` "- **A quiet or nervous Scout.** Give them the questions a few days ahead. They can bring notes and talk you through them."
- Ines: The only advice for a quiet Scout is to prepare them in advance; nothing tells the counselor to ask one question and wait, or not to fill a silence or answer for the Scout. That silence is exactly where quiet Scouts get talked over, and the Situations tables move straight from a short answer to the next prompt.
- Change: Add to the bullet: "Ask one question at a time and count to five before you rephrase or answer for them. 'I don't know yet' is a real answer; come back to it." Add a Situations row: "The Scout goes quiet | Wait. Then ask 'What part of that is clear so far?'"

### 5. Different-learners guidance doesn't travel to the requirement pages · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req5/index.md:32` "If the Scout uses audio because of a disability, see the [overview](../#different-scouts)."
- Ines: Only requirement 5 links to "Different Scouts", and only for audio; a counselor working from requirement 2 or 4 may never see the age and special-needs advice. Nor does any page show what a younger or nervous Scout's answer to that page might look like — 3c asks for six checks and offers only a dense table.
- Change: Add a one-line link to `../#different-scouts` at the foot of each requirement page, and one concrete scaffold where the demand is high, e.g., on 3c: "With a younger Scout, trace one check around one triangle first: Congress → president → courts → Congress."

### 6. The guide gives questions but never shows what to do with the answer · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req1/index.md:40` "It sounds copied or memorized | Ask \"How would you say that to a younger brother or sister?\""
- Ines: The tables give the question and stop; a new counselor never sees a follow-up turn, so questioning reads as a bag of one-liners rather than a conversation. If the guide says a follow-up closes the gap, it should show one doing so.
- Change: Add one short worked exchange to the overview, three to five turns: the Scout recites, the counselor asks which purpose their family used this week, the Scout answers, the counselor asks what would happen if it stopped. Show the counselor waiting, building on the Scout's words and not supplying the answer.

## What worked
- `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req2/index.md:15` "**Ask:** \"Which of these did your family use this week without noticing?\"" — an open question that starts from the Scout's own life.
- `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req4/index.md:33` "4b: The Scout lists all ten amendments, and stops | Listing isn't discussing. Ask \"Which one matters most to you?\"" — tells recitation from understanding and responds with a question.
- `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:83` "Requirements can't be changed, but how an answer reaches you often isn't fixed: an explanation can be spoken, written or typed, and a discussion can lean on notes or other aids (10.1.2.0)." — treats the Scout as a learner rather than a format.

## Blind spot, set aside
- Letting a Scout use a podcast for requirement 5 or hand in an essay for requirement 4 — the requirement's verbs are fixed ("Watch … or read", "Discuss"), and the guide already routes disability accommodations to the overview's special-needs note (`req5:32`).
- The "Not met yet" entries feeling like gates — each one pairs the verdict with a follow-up question or scaffold that moves the Scout forward, e.g. `req2:34` "Not met yet. Hand them the Preamble and let them find the missing one."

## Still unanswered
- In a mixed-age group at a merit badge university, what does a counselor do when an 11-year-old and a 17-year-old are working on requirement 3 together? The Different Scouts notes treat ages one at a time.
- How many follow-up questions should a counselor try before saying "not met yet" on the same requirement in one session? The Situations give one follow-up per row but no rule of thumb.
