# Ines Okafor (progressive-educator) on citizenship-in-the-community

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 4c2c274e

## Verdict
Yes, I'd use this guide — it opens by saying the badge starts with a conversation, and it keeps that promise with real questions and follow-ups. I'd hand it to the volunteers I train, with one caveat: the questions mostly arrive after the outing is planned, and the interview page forgets the Scout who is afraid of the phone. Add a few more questions that start from the Scout's own street and it teaches an adult to teach.

## Findings

### 1. A count the requirement doesn't set ("two or more in each") · major
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req2/index.md:18` "The other groups set no number. They're plural, so look for two or more in each, where the community has them."
- Ines: The sentence says the groups set no number and then sets one. A Scout who pinpoints one park and one landmark with care could be told "not yet" for a quota the official text never gives; that's a box, not a conversation about their community.
- Change: Replace with: "The other groups are plural. Ask 'What else in that group could you find here?' — and where the community has only one, accept the one. The Scout's list is met when it covers the four groups; no count is set."

### 2. The meeting is the counselor's choice before it's the Scout's · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req3/index.md:9` "Help the Scout pick a meeting where people are likely to disagree. A budget hearing, a zoning request or a school boundary change gives them something to use for 3b."
- Ines: The kind of meeting is picked for the disagreement before anyone asks what the Scout cares about in their own town; the overview even warns, "don't steer a Scout toward an issue" (`_index.md:34`). Start from the Scout's street and the disagreement will mean something.
- Change: Add before the requirement block: "**Ask first:** 'What's a decision your town or school has made that you've wondered about — a road, a school boundary, a park?' Pick a meeting where it's on the agenda."

### 3. The interview has a question after it and nothing before it · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req4/index.md:30` "**Ask:** "What did you find out that you didn't expect?""
- Ines: The only question on this page looks back. Four's hard part is an 11-year-old or a nervous Scout calling a stranger about government, and the one line that scaffolds it — "Let them practice their questions on you" (`_index.md:78`) — is on the overview, not here. Preparation has to happen before the call.
- Change: Add before 4b: "**Ask:** 'What else do you want to know that the webpage doesn't say?' Have the Scout ask those too. For a Scout who's nervous, practice the call together first." Add a Situations row: "4b: The Scout is afraid to call | Practice the opening and the two required questions together; a parent or another adult joins the call."

### 4. A recited definition has no next question · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req1/index.md:11` "**You can't ask for:** a set number of rights or duties, a memorized definition, or an example from all four places."
- Ines: The page says a memorized definition isn't what we're after, then the Situations give me a follow-up for "by being nice" and for rights-only — every case except the parroted definition. If a Scout recites, I need the same next question I'd give any other answer.
- Change: Add a Situations row: "Sounds like the textbook | Ask 'Which of those matters most where you live, and why?' A recitation shows memory; the discussion asks what the Scout thinks."

### 5. The movie question stays inside the movie · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req5/index.md:15` "**Ask:** "What did someone in the movie do for their community? What does that say about what it takes?""
- Ines: Good question, and the plot row is right that the lesson isn't the story — but neither question brings the lesson home. A Scout can answer this about the film and never connect it to their own street.
- Change: Add a follow-up: "**Ask:** 'Where have you seen someone do that here? What would it take for you to do it?'"

### 6. Three charities, and no question about what the Scout cares about · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req7/index.md:14` "Three organizations, named. They're charitable, outside of Scouting, and of interest to the Scout."
- Ines: "Of interest to the Scout" is the requirement's own starting point, yet the Situations only check whether a church or the library counts. Nothing asks what the Scout already notices or cares about in their town, which is where eight hours of attention has to come from.
- Change: Add: "**Ask:** 'What's something in your community you wish were different, or a group you've wondered about?' Start the list from there." Add a Situations row: "The Scout knows no charities | Ask about the food pantry, the shelter, the animal rescue, the group at the library — groups the Scout has seen."

### 7. The presentation ends without a question · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req8/index.md:26` "Ask who lived there first, who came later and why, and what people celebrate or eat."
- Ines: This page has questions to correct a thin answer and none to close the work well. The presentation is the badge's one moment in front of an audience; one question afterward is the difference between finishing a task and wondering about your town.
- Change: Add after the expect block: "**Ask:** 'What did you learn about your community while putting this together that surprised you?' Keep it a question, not a requirement."

### 8. "Talk it through" tells the counselor to talk · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req6/index.md:32` "The Scout lists something paid for by fees | Talk it through. If the rest of the list holds up, the requirement is met."
- Ines: This is the one row where the guide hands the talking to the adult; whether a service is tax-funded is a question for the Scout. "Talk it through" also leaves me unsure what I'm supposed to be talking about.
- Change: "Ask 'Who pays for this service — taxes, or the people who use it?' Take the Scout's answer, and if the rest of the list holds up, the requirement is met."

## What worked
- "The badge starts with a conversation, not a civics test." (`req1/index.md:9`)
- Follow-ups for a short answer are built into the Situations: "3b: "I agree with the mayor" and nothing else | Ask what the other side said, and what would have to change for the Scout to switch." (`req3/index.md:40`)
- Different learners are thought about by name: "A short answer may be the whole answer: ask for one example before deciding it's thin." (`_index.md:77`)

## Blind spot, set aside
- That the "Reasonable to expect" blocks and "You can't ask for" lists reduce each requirement to a checklist — doesn't stand: they restate the requirement's own words to keep a counselor from adding to it, and every page pairs them with a question.
- That a chart printed from the city's website should meet 2b if the Scout can explain it — doesn't stand: "The Scout charts the organization. They can use the city's chart to make theirs." (`req2/index.md:47`)

## Still unanswered
- How can a counselor help a Scout who will struggle to follow a council meeting or a phone call — interpretation, a companion, something after? The special-needs bullet (`_index.md:80`) covers how an answer reaches the counselor, not help before or during the outing.
- In 7c, the row "Travel, training and meals" (`req7/index.md:43` "Training the organization requires is time given to it. The trip there and back isn't.") names meals and never says whether a meal break inside a shift counts toward the eight hours.
