# Ines Okafor (progressive-educator) on personal-management

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 836529d2

## Verdict
I would use this guide and hand it to the volunteers I train, because it keeps saying understanding matters more than vocabulary and it thinks about the quiet Scout and the 11-year-old. But too many pages still hand me an answer key and one question, so a counselor could run them as a recitation check without noticing. With better open questions and follow-ups, this would be a genuinely formative guide.

## Findings

### 1. Requirement 1 is three discussions and offers no question to open any of them · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req1/index.md:17-22` "- **1b1** discussed with you / - **1b2** discussed with the family / - **1b3** a discussion of how other family needs fit around it"
- Ines: Every other page gives me an Ask line, but here I get only what counts and nothing to invite the Scout's thinking with. Three discussions with no prompt turn into three yes/no checks.
- Change: Add an Ask under 1b and 1c, e.g. "Ask: 'What made you choose this item? What would it take for your family to save for it?'" and for 1b3: "Ask: 'What else does your family need to pay for this year? How would saving for this fit around it?'"

### 2. The expected blocks for 5 and 6 read as an answer key, with no follow-up when a Scout recites them · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req5/index.md:16-18` "A small share of ownership in a company. Its value rises and falls with the company. Some pay dividends."
- Ines: These are definitions I check the Scout's words against, not signs I listen for, and the Situations cover only confusions like CD versus savings. When a Scout recites a textbook line back, the page gives me no follow-up to make their thinking visible — unlike req4, which says "Ask for an example."
- Change: Add to Situations for req5 and req6: "The Scout recites a definition | Ask for an example: 'What would that look like for a company you know?'" and for req6: "The Scout names only the disaster | Ask 'What would that cost your family without insurance?'"

### 3. One question per page for requirements with four to five parts · major
- Where: `hugo/content/merit-badges/personal-management/counselor/req7/index.md:13` "Ask: \"If someone buys a $1,000 laptop and pays it off over two years, what does it cost in the end?\""
- Ines: Requirement 7 has five concepts to explain and I get one opening question; the same is true for 4 and 6. A single question cannot scaffold four or five separate conversations.
- Change: Add one open question per sub-requirement, e.g. 7b "Ask: 'Where do you hear about people borrowing money?'" and 7e "Ask: 'What would help someone pay off a debt faster?'" Keep them in the expect blocks beside each part.

### 4. Group instruction is told what not to do, not how to teach it · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:71` "Teaching the group is fine, but each Scout has to discuss or explain to you personally (7.0.3.2). Sitting through the class doesn't meet it." and "Don't take a show of hands."
- Ines: I'm told not to take a show of hands, which I agree with, but nothing helps me turn a group class into a discussion. Left alone, counselors default to a lecture and then a row of individual checks.
- Change: Add: "Start from the group's own examples, let Scouts explain a concept to a partner first, and use the Ask lines to open the group conversation. Then hear each Scout's own answer apart from the group."

### 5. Requirement 9 has no guidance for a plan that's close but thin · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req9/index.md:38-39` "The project would cost nothing | Ask what it would need: supplies, food, travel. Most projects cost something. A budget that adds those up meets 9e."
- Ines: Every other page tells me what to do when a Scout is close but not there; this one has a single situation about cost. What do I say when the timeline is only a start and end date, or the description just restates the goal?
- Change: Add situations: "Timeline has only two dates | Ask 'What has to happen first? What comes after that?' The steps are 9b." and "Description restates the goal | Ask 'What would someone see happening on the day?'"

### 6. The only "go further" question is in the overview, and only for older Scouts · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/_index.md:82` "The conversation can go further: \"What would a car, college or a first job change in your next budget?\" Don't make the sign-off depend on it."
- Ines: I want the Scout to leave wanting to know more, and the whole guide offers one extension question, only for older Scouts. An 11-year-old who finishes 4–7 gets nothing inviting curiosity.
- Change: Add an optional line per requirement page, marked as not required for sign-off: e.g., req4 "To go further: 'Where have you seen interest work for or against someone?'"

## What worked
- `hugo/content/merit-badges/personal-management/counselor/req4/index.md:8` "You're checking understanding, not testing vocabulary." and `:11` "A Scout who says compound interest \"snowballs\" understands it." — this is exactly the distinction I want counselors to make.
- `hugo/content/merit-badges/personal-management/counselor/req2/index.md:28` "A budget that missed every week still meets it. The point is understanding why." — assessment as feedback that moves learning forward.
- `hugo/content/merit-badges/personal-management/counselor/_index.md:81` "Let them write a few lines first, then talk you through them. Give them the questions a day ahead." — real scaffolding for a nervous Scout.

## Blind spot, set aside
- She would accept a spoken explanation or a video in place of requirement 1's written shopping strategy or requirement 9's written project plan — the requirement fixes the verb (written), and the guide is right to hold it; the pedagogy can shape the conversation, not the verb.

## Still unanswered
- What do I do if a Scout's answer to requirement 3 (say 3a or 3g) opens something painful at home or hints at a worry beyond the badge? The overview keeps family income out of requirement 1, but says nothing about the line in a personal conversation.
