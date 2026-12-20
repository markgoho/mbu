# Ines (progressive-educator) on cybersecurity

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 1cf50fae

## Verdict
I'd use this guide. It starts from the devices and lives Scouts actually have, it separates reciting from understanding in several places, and it never tells me to lecture where a Scout could explain. I'd hesitate before handing it to the volunteers I train until the choice-heavy requirements get the same discussion questions the shorter ones get, because there a checklist is still doing the teaching.

## Findings
### 1. A recall gate added to a viewing requirement · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req1/index.md:13` "The Scout watched it, with a parent's or guardian's permission. Their word is enough. If they can say one thing it covered, it's met."
- Ines: 1a asks only that the Scout view the video; this sentence makes remembering a fact a condition, so a counselor could refuse a Scout who watched it and recalls nothing. That contradicts the guide's own "as written, no more and no less", and one recalled fact would show memory, not understanding, anyway.
- Change: "The Scout watched it, with a parent's or guardian's permission. Their word is enough. Ask 'What's one thing from the video you'd tell a younger Scout?' to hear what they took from it. If they can't recall one, share what struck you, and sign 1a off."

### 2. 5c has no discussion questions for any of its nine tasks · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req5/index.md:29` "Three tasks, the Scout's choice, each done with a parent's or guardian's permission and discussed with you. What each one shows you:" and `hugo/content/merit-badges/cybersecurity/counselor/req5/index.md:41` "Ask: "Which three are you planning, and on what device?""
- Ines: The requirement repeats "and discuss with your counselor" for each of the three tasks, but the page gives nine lists of evidence and one planning question. The only discussion left is whether the evidence is present, which turns the richest requirement in the badge into a checklist.
- Change: Add a line after the list: "After each task, ask the Scout to teach it back — what it protects, and what it doesn't. For example: 5c1 'Why is your new password strong, and what would you tell a friend?' 5c2 'What does MFA stop that a password alone doesn't?' 5c4 'What would you do if the scan found something?' 5c8 'Which five things did you pick, and why those?' 5c9 'What vulnerability did you find, and how did you know it was safe to fix?'"

### 3. The guide never says when 2b is met if the Scout holds a wrong judgment · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req2/index.md:32` ""It's their fault for leaving it open" | Ask "Does that make it OK to look?" The requirement wants the Scout's judgment, so talk it through until they can explain theirs."
- Ines: "Until they can explain theirs" could be read as sign-off for a Scout who explains that looking is fine, though 2b asks the Scout to explain why the situation requires good judgment. The counselor is left with no way to distinguish a conversation still underway from a requirement not yet met.
- Change: ""It's their fault for leaving it open" | Ask "Does that make it OK to look?" The requirement asks the Scout to explain why the situation needs good judgment and how their values guide them. Talk it through until they can say why, and how. A Scout who still says looking is fine hasn't met 2b yet — name the missing piece and come back to it."

### 4. 4f pushes for length where a younger Scout's real footprint may be small · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req4/index.md:55` "A list of the Scout's own accounts, apps, devices and networks: every way someone could get at their information. A dozen or more lines is typical. A list that's only "phone, laptop" is thin."
- Ines: "A dozen or more lines is typical" and "is thin" tell the counselor to judge by length, and an 11-year-old with a console and a school login is doing the requirement well with a short list. The overview itself says a console may be all a younger Scout has.
- Change: "A list of the Scout's own accounts, apps, devices and networks: every way someone could get at their information. A short list is fine if it names what the Scout actually has; ask what's missing rather than counting lines. For one Scout that may be a console, a school login and the home Wi-Fi; for another, a dozen accounts."

### 5. Different Scouts covers the younger Scout and never the older one · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:69` "**A younger Scout.** An 11-year-old may have no social media and only a game console. Start from the devices and accounts they do have."
- Ines: A 17-year-old gets the same questions as an 11-year-old, though a driver's licence, a job, a bank account and college applications change what they have to protect — and they'll say less if the examples feel childlike. The rest of the guide is written for the middle, not for either end.
- Change: Add a bullet: "**An older Scout.** A 16- or 17-year-old may already drive, work, bank or apply to college. Start there: a car's connected systems (which feed 7), a pay stub or tax form, a job or school account, a shared family plan. Ask what they'll have to protect on their own in a year."

### 6. Two of the most open choices end without a question · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req4/index.md:50` "- **4e1:** what happened, how it happened as far as the reports say, and the consequences for the victims. "As far as the reports say" is fine." and `hugo/content/merit-badges/cybersecurity/counselor/req6/index.md:25` "- **6c1** a message encrypted and decrypted in front of you, and the code's strengths and weaknesses"
- Ines: 4e lets the Scout bring a story or film from their own life, and 6c lets them choose from four very different hands-on tasks; both blocks list what's met and stop. Here, where the Scout has the most to say, the page gives the counselor nothing to ask.
- Change: Add to 4e: "Ask: 'What would you have done differently if you were the one hit?'" Add to 6c: "Ask: 'What would you want a message to keep secret, and from whom?'"

### 7. 8 verifies the activity happened and never asks what the Scout took from it · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req8/index.md:17` "Ask: "What would you want a younger Scout to try?"" and `hugo/content/merit-badges/cybersecurity/counselor/req8/index.md:23` "You weren't there for 8b or 8c | You don't have to be. Ask the Scout to walk you through it and show what they used."
- Ines: 8b and 8c are where the Scout actually does something with others; the page's questions are about proof and the only Ask looks outward to a younger Scout. A presentation or competition can go well and leave nothing behind if no one asks the Scout to reflect on it.
- Change: Add to the 8b/8c Situations: "Afterward, ask: 'What did you have to explain twice, and why?' or 'What would you change if you did it again?'" / "Ask them to walk you through it, show what they used, and say what they'd change next time."

### 8. Nothing invites the Scout past the badge except the one who's hacking · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:71` "Point them at 8b's competitions, where breaking in is the point."
- Ines: "Done looks like" leaving the Scout wanting to know more, and the only onward pointer in the whole guide is for the Scout who is already curious in a troublesome way. A Scout who finishes 9a curious about a career, or who enjoys 5c, is given nowhere to go.
- Change: Add a row to Judgment calls: "The Scout wants more | Point them at a competition or camp (8a, 8b), ask them to teach the session's group one setting they showed you, or invite them to bring back a security problem they fixed at home and tell you how."

## What worked
- `hugo/content/merit-badges/cybersecurity/counselor/req2/index.md:10` "There are no trick answers here. You're listening for judgment the Scout can explain, not a script." — the right stance, said plainly.
- `hugo/content/merit-badges/cybersecurity/counselor/req3/index.md:36` "The Scout recites the triad from the pamphlet | Ask for an example from their own life: "When has one of these failed for you?"" — exactly how to tell recitation from understanding.
- `hugo/content/merit-badges/cybersecurity/counselor/_index.md:61` "You judge whether the Scout explained and showed what the requirement asks, not whether you could. Ask them to teach you." — puts the Scout in the teaching seat.

## Blind spot, set aside
- The "met when" expectation blocks read like mark schemes, and she distrusts any checklist — but each block states the requirement's own boundary in its own words, most sit right beside an Ask question, and they are what keeps a counselor from adding to the requirement; they stand.

## Still unanswered
- For a Scout with a physical disability, the overview says how an answer reaches me isn't fixed ("spoken, written or typed"), but most of the badge says *show* or *demonstrate*. If a Scout directs the steps while a parent operates the device, does that meet it? The guide doesn't say.
- In a mixed-age group in one sitting — the plan's first session covers 1–3 for everyone — which of these questions do I ask the 11-year-olds and which the 17-year-olds, when the page gives one version of each?
