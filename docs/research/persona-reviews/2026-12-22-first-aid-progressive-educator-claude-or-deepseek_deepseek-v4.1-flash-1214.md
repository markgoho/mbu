# Ines Okafor (progressive-educator) on first-aid

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 72671d65

## Verdict
I would use this guide and hand it to the volunteers I train: it asks counselors to open conversations, follow up on short answers, and see the Scout do the work rather than tick boxes. What holds it back is that its pages still lean on an answer key; they rarely show how to hear a reason rather than a memorized phrase, and only one page starts from what the Scout already knows. Add a few modeled follow-ups and openers and it becomes real counselor education.

## Findings

### 1. The answer key marks recitation as understanding · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req3/index.md:27` "These are the main points, not a script. A Scout who has most of the signs and the right first aid has it." and `hugo/content/merit-badges/first-aid/counselor/req3/index.md:20` "A sentence or two each is plenty."
- Ines: I can hear a Scout say "cool under cool running water" and still not know why ice would harm them; this bar rewards the recitation and gives the counselor no way to make the Scout's thinking visible. A short answer can show real understanding, but the page never asks the counselor to check whether it does.
- Change: Add after line 27: "If the answer sounds like the pamphlet, ask one follow-up before you decide: 'Why not ice?' or 'When would you send them for help?' A Scout who can reason it through has it; one who only has the words needs another look."

### 2. One opening question for five to seven conditions · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req6/index.md:18` "**Ask:** \"You find someone on the ground, not answering. What clues would tell you why?\"" also `hugo/content/merit-badges/first-aid/counselor/req5/index.md:16` and `hugo/content/merit-badges/first-aid/counselor/req13/index.md:16`
- Ines: One opening question for seven conditions lets a Scout answer about one and recite the rest from the key, and 6a, 6e and 6g have no follow-up prompt anywhere. I would rather seed the counselor with one grounded scenario per condition cluster, the way 11c and 11d have one at `req11/index.md:36`.
- Change: Add a per-condition or per-cluster Ask in each expect block, e.g. for 6d: "**Ask:** A friend at a party is sleepy and won't wake up. What are you afraid of, and what would you do?" At minimum, note which conditions still need one.

### 3. Most pages don't begin from the Scout's own experience · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req11/index.md:9` "Scouts know this one from camp, so begin with what they've seen on a hot hike or a cold night." and `hugo/content/merit-badges/first-aid/counselor/req3/index.md:9` "This is the longest list in the badge. Split it over two sittings, and group wounds that are treated alike."
- Ines: Here is the move I came to see—start from what the learner already knows—and it appears on one page. Most other pages open with "You can't ask for" and scheduling, so the counselor follows the form and speaks before the Scout does.
- Change: Give every describe/show/explain page an opening line like req11's. On req3: "Start by asking which of these wounds they've had or seen—a sunburn, a blister, a bee sting."

### 4. "Correct it, and move on" skips the reasoning · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req13/index.md:45` "13e: \"Give them an aspirin\" | Not for a stroke: some are caused by bleeding. That's for a heart attack. Correct it, and move on."
- Ines: Telling the Scout the right answer and moving on closes the question; the guide knows better elsewhere, as at `req8/index.md:73` "Correct it, and ask what swelling does." I want the Scout to explain why aspirin belongs to a heart attack and not a stroke.
- Change: Replace with: "Not for a stroke: some are caused by bleeding. Correct it, then ask why aspirin is for a heart attack and not a stroke, and have the Scout run FAST again."

### 5. Req 10 leaves moving decisions as statements with no question · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req10/index.md:14` "- **Move** when staying is more dangerous: fire, smoke, water, traffic, a rockfall. Or when you can't give lifesaving care where they are." and `hugo/content/merit-badges/first-aid/counselor/req10/index.md:19` "How they'd choose: the injury, whether the person is awake, their size, how far, the ground, and how many helpers."
- Ines: The physical demonstrations are well scaffolded, but the judgment in 10a and 10b is given as criteria to recite, and the page has no Ask at all. Moving a patient is exactly where a Scout has to weigh what they see against what they know.
- Change: Add: "**Ask:** A branch pins your partner's leg and a storm is coming in. Move or wait, and why?" and for 10b: "Your patient is taller and heavier than you are. What changes?"

### 6. EDGE's Guide step doesn't show what helping looks like · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req14/index.md:27` "Guide | They try it, and the Scout helps."
- Ines: The step where learning actually happens is compressed to "the Scout helps"—a Scout reading that can simply redo the demonstration, and the learner never gets to try and stumble. I want a scaffold for the Scout: ask, wait, give one hint.
- Change: Amend the row to "Guide | They try it, and the Scout asks questions and gives hints rather than redoing it," and add to the discussion: "What will you ask when they get stuck?"

### 7. Differentiation lives in the overview, not on the pages · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:101` "- **A younger Scout.** The steps matter more than the vocabulary. Break 3 to 6 into short stations. For carries, pair them with a patient their own size." and `hugo/content/merit-badges/first-aid/counselor/_index.md:104` "- **An older Scout.** The bar to sign off is the same. You can run a surprise scene with several injuries for practice. Don't make the sign-off depend on it."
- Ines: I'm glad this section exists, but a counselor opens req5 or req11, not the overview, and on those pages every Scout gets the same single Ask. An 11-year-old and a 17-year-old answer it differently, and the guide doesn't show how to deepen it without adding to the requirement.
- Change: Add one adaptive line beside each page's Ask, e.g. "An older Scout can add a second patient or a complicating detail; an 11-year-old can answer in plain words and show the step."

## What worked
- `hugo/content/merit-badges/first-aid/counselor/req11/index.md:9` "Scouts know this one from camp, so begin with what they've seen on a hot hike or a cold night."
- `hugo/content/merit-badges/first-aid/counselor/req8/index.md:9` "Lay out the bandages and splints first: many Scouts explain an injury better with the splint in their hands."
- `hugo/content/merit-badges/first-aid/counselor/req14/index.md:41` "It went badly | Still met. They taught it. Talk about what they'd change if they want to."

## Blind spot, set aside
- A Scout should get credit for explaining the first aid instead of doing it — the requirements say show or demonstrate, so `hugo/content/merit-badges/first-aid/counselor/req3/index.md:81` "The Scout describes the first aid but doesn't do it | Not met yet" holds the line correctly.
- The Situations tables read like checklists — they answer the short answers a Scout actually gives, and most end in a question, so they earn their place as a quick reference.

## Still unanswered
- How much reasoning must a Scout show before "describe" is met, without adding to the requirement?
- In a mixed-age group, how should one session's questions serve both an 11-year-old and a 17-year-old?
- In requirement 14, how should a counselor probe an EDGE plan that names all four steps but doesn't show thinking about the learner?
