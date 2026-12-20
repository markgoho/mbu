# Ines Okafor (progressive-educator) on personal-management

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 2e85e64a

## Verdict
This guide knows the requirements cold, and its best pages (2d, 8d) show a counselor how to make a Scout's thinking visible. But too often it hands me a checklist and an answer key where I need an open question, and it imagines one Scout on short phone calls. I'd hand it to a new volunteer for the rules and the timeline, not yet for the teaching.

## Findings

### 1. One-size conversation, no thought for age or ability · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:24` "Most of this badge is conversation."
- Ines: The guide calls most of the badge conversation, then speaks to one imagined Scout — fluent, unhurried, willing to talk. Nowhere does it say how a question changes for an 11-year-old, a 17-year-old, a Scout who goes quiet, or a Scout who needs a moment to think.
- Change: Add a short section to the overview after line 47, e.g.:
  ```
  ## Different Scouts
  - A short answer from an 11-year-old may be the whole answer. Ask for one example before deciding it's thin.
  - A nervous Scout can write three lines first, then say them to you.
  - Give a Scout who needs more time the question a day ahead.
  ```

### 2. Discuss and explain pages have no questions to start the conversation · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:9` "The point of this requirement is the cost of borrowing."
- Ines: Requirements 5, 6, 7 and 9 are conversations, yet each page is a "Met when…" list plus a table of wrong answers; only 2d and 8d show me how to open one. A checklist tells a counselor what to listen for; it doesn't help the Scout think.
- Change: Add a "Questions that get the conversation going" block to 5, 6, 7, 9 and 10, in the form of 2d's. For 7a: "Have you or your family ever paid for something over time? What did it cost in the end?" For 9: "Which part of your plan would be the most fun? Which part is most likely to slip?"

### 3. The guide never says how to run these conversations in a group · major
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:43` "Discussions for 3–7, 9 and 10, and the week for 8, in any order. Short calls work."
- Ines: The plan assumes one Scout and one counselor on a call, but the same guide mentions a one-day merit badge university at line 67 where most of the volunteers I train will meet Scouts. Requirement 3 asks a Scout to discuss feelings about money — in front of peers that becomes a different, harder task, especially for a nervous Scout.
- Change: Add an "In a group" note to the overview: "Requirement 3's topics are personal. Let each Scout choose their five first, and take those answers one to one; don't ask a Scout to talk about feelings about money in front of the group. Each Scout still answers personally (7.0.3.2)."

### 4. The 3c and 3g questions stop short of what the requirement asks · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req3/index.md:24` "3c. Something new | \"What did you buy that you were excited about? How do you feel about it now?\""
- Ines: 3c asks for the Scout's thoughts three months later and an explanation of buyer's remorse, and 3g asks for the Scout's thoughts, not just a reason. The page flags this at line 17, but the questions a counselor actually reads out miss the second half, so a Scout can be signed off without ever explaining the idea.
- Change: Replace line 24 with: "What did you buy that you were excited about? How did you feel about it three months later? What do people mean by buyer's remorse?" Replace line 28 with: "Why do people give money away? What do you think about that?"

### 5. Req 4's model explanations read as an answer key · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req4/index.md:21` "## What a good explanation sounds like"
- Ines: This is good content, but laid out as the answers, it invites a counselor to listen for these words rather than the Scout's thinking. A Scout who says compound interest "snowballs" understands 4c as well as one who says "interest on interest".
- Change: Retitle to "What understanding sounds like" and add: "These are one Scout's words, not the words to hear. Listen for the idea, whatever the Scout calls it."

### 6. The follow-up for a short answer is thin · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req3/index.md:36` "Ask a follow-up: \"Why?\" or \"Tell me about a time.\" A short honest answer can still meet it."
- Ines: "Why?" asks a Scout to defend an answer rather than think past it, and the guide stops there — it doesn't say when to stop asking. A follow-up should point at a moment, and the counselor needs to know that two honest attempts are enough.
- Change: "Ask a follow-up that points at a moment: \"What happened the last time?\" or \"What would you do differently next time?\" If the Scout still has nothing to add, a short honest answer meets it."

### 7. Req 10 tells the counselor to choose the career · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req10/index.md:22` "The Scout can't pick a career | Ask what they enjoy, then pick something close. Any one career will do."
- Ines: The one decision in 10 belongs to the Scout; choosing the career for them takes the learners' stake out of the work. The open question that starts it ("What do you enjoy?") is right — the counselor shouldn't finish it.
- Change: "Ask what the Scout enjoys, then help them name two or three careers close to it, and let the Scout choose. Any one career will do."

## What worked
- `_index.md:24` "Most of this badge is conversation. Two requirements aren't…" — it tells the counselor first what kind of work this badge is.
- `req2/index.md:85` "A budget that missed every week still meets 2d. The point is understanding why." — assessment as learning, not a gate; the same spirit in `req8/index.md:48`.
- `req4/index.md:9` "You're checking understanding, not testing vocabulary. A plain explanation with an example meets it." — and line 36, "have the Scout explain it again in their own words", is the right move when a Scout is close.

## Blind spot, set aside
- The "Met when…" checklists feel like gates I'd replace with open prompts — but these lists restate the requirement's own words to stop counselors adding or dropping parts ("as written, no more and no less", `_index.md:26`), and I don't dispute what they list. I want questions beside them, not instead of them.
- Let a Scout show 4's explanations in a drawing or video — the requirement says "Explain … to your counselor" (`hugo/data/merit-badges/personal-management.json`), and the guide already accepts a plain spoken or written answer in their own words.

## Still unanswered
- What should a counselor do when a Scout's family cannot plan a major purchase, or talking about family money is painful? The overview handles privacy (line 70: "Don't ask about family income"), not hardship.
- How much scaffolding is too much? The guide says to ask a follow-up and also that a short answer meets it, but not at what point the counselor is supplying the understanding for the Scout.
