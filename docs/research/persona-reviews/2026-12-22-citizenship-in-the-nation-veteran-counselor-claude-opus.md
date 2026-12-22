# Hank Albrecht (veteran-counselor) on citizenship-in-the-nation

- Model: Claude Opus 5.6, Harness: claude
- Commit: f2e66ac0

## Verdict
I'd use this, and I'd hand it on once the first five findings are fixed. It knows the merit badge mill problem, it catches the consecutive-days trap, and it keeps the counselor's politics out of the room. A few rulings pull against each other, and a new counselor will land on whichever one they read first.

## Findings
### 1. Telling stands in for showing the letter · major
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req8/index.md:57` "If none exists, the Scout can tell you what it said, and a parent who saw it sent can confirm it (7.0.3.1)."
- Hank: Requirement 8 says "Show your correspondence," and your own Evaluating Requirements page says telling isn't enough when it says *show*. An adult's word can cover a project that won't fit in the car, but a lost letter can simply be written and sent again.
- Change: "A screenshot, a confirmation email, or the text saved before pasting all work. If none exists, there's nothing to show yet. Have the Scout send a new message, to the same member or another of the three, and save a copy first." This changes what a counselor may accept, so mark it as a ruling.

### 2. Requirement 7 bars proof that the event rule asks for · major
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req7/index.md:11` "**You can't ask for:** a photo, a ticket or a brochure as proof"; `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:66` "the Guide asks for some evidence (7.0.3.2). A photo from the visit, a note from a leader or a signed partial is best"
- Hank: The MBU counselor reading page 7 is told he can't ask for the very thing the overview tells him to look for. Requirement 5 sends him to the overview for prerequisites, and 7 doesn't.
- Change: Make line 11 "any one kind of proof, such as a photo or a ticket". Add a row under "7: Which two": "Done as a prerequisite for an event | Some evidence is needed, but no one kind. See the [overview](../#judgment-calls)."

### 3. 7d says "not a checklist," then sets a count · major
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req7/index.md:40` "Books, brochures and the internet are ways to find out, not a checklist."; `:84` "The requirement speaks of "resources", so look for two or more."
- Hank: Which is it? A Scout who read one good book cover to cover passes on line 40 and gets held up on line 84.
- Change: Pick one and say it in the box. I'd drop the count: "It all came from one website | Ask what else they looked at, and suggest a second source. The requirement sets no number. What counts is what they learned and why the monument is important." If you keep two, put "from more than one resource" in the 7d box so nobody is surprised.

### 4. Can a Scout explain in writing or not? · major
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:73` "It doesn't replace the explaining, telling and discussing"; `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req3/index.md:70` "Fine as notes. The Scout still explains it."; `hugo/content/counselors/evaluating-requirements/index.md:40` "Their own words, spoken or written."
- Hank: The general page says *explain* can be written, but this guide says a worksheet never does it. A Scout who wrote real explanations for 3a–3d gets a different answer depending on the page.
- Change: Overview: "Fine for what's listed (the six purposes, the three branches), and for an explanation written in the Scout's own words. Copied or one-word answers don't explain anything, so ask about them. It never replaces *discuss* (4 and 5), and you can't require one (7.0.4.8)." Match the row in 3.

### 5. "Your call" on one place for two options · major
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req7/index.md:51` "Your call (4.2.3.6). Many state capitols are on the National Register, so one trip could serve 7a and 7b if the Scout tells you everything each one asks."
- Hank: If the Scout did everything both options ask, what am I deciding? Your general page says the same event can be used if the Scout does everything each one asks, so "your call" invites a counselor to demand a second trip that isn't written.
- Change: "Yes, if the Scout does everything each one asks (4.2.3.6). Many state capitols are on the National Register: one trip in person can serve 7a and 7b, if they tell you what each one asks for."

### 6. The official 7a resources include a virtual tour · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req7/index.md:64` "Not met. "Visit a place" means going there."; `:72` "the official resources for 7b link to the U.S. Capitol's live online tour"
- Hank: The ruling is right, but you lean on the official resource list for 7b and don't mention that the 7a list links a virtual museum tour. A sharp parent will find it.
- Change: Add to line 64: "The official resources for 7a link a museum's virtual tour. It's useful for learning, but the requirement still says visit."

### 7. "Doesn't say to stay with one" skips the wording · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req5/index.md:27` "Fine. The requirement doesn't say to stay with one."
- Hank: For reading, the text says "a national media organization," singular. You hold the line on mixing TV and reading, one row up, so somebody at the roundtable will ask why this one is loose.
- Change: "Fine. The text says "a national media organization", but nothing in it says the same one all five days. Each day's reading has to be the main stories from a national one."

### 8. Washington's Farewell is approved on the wrong authority · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req6/index.md:43` "It was written as an address to the people, and the Scout's guide suggests it, so approve it."
- Hank: Another page on your own website isn't a reason. The row above turns down the Birmingham letter for not being a speech, so this one needs to stand on its own.
- Change: "It was printed in a newspaper, not spoken aloud. But it was written as an address to the American people, which the Birmingham letter wasn't, so it's reasonable to approve it."

### 9. "Two outings" isn't what 7 requires · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:4` "How to plan around five days of news, two outings and a letter to Congress"
- Hank: By your own rulings, a Scout can do an online capitol tour and research a monument without leaving the house. Don't tell a family with no car that they need two trips.
- Change: "five days of news, two places and a letter to Congress", which matches the tile note on line 9.

## What worked
- The consecutive-days rulings are short and give the reason: ""In a row" means five new days, starting over. They don't lose what they learned." (`req5/index.md:24`)
- The one-day badge gets a straight answer: "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3). The five days of news (5) can't happen in a day" (`_index.md:64`)
- This one wasn't in my binder: "Every National Historic Landmark is also on the National Register, so the Register is the one to search." (`req7/index.md:18`)

## Blind spot, set aside
- I'd want a news log for the five days — the requirement asks for no log, and the discussion shows whether they followed the news.
- I don't care for online capitol tours — the word is "tour", and the official resources for 7b link a live virtual one.
- I'd have them name all ten amendments — 4 says "discuss the importance", and listing isn't discussing.

## Still unanswered
- Are 7.0.4.3 (requirement changes), 7.0.4.12 (virtual sessions), 9.0.4.0 (extensions), and 10.1.2.1 (aids for special needs) checked against the current Guide? The general page's source list doesn't include them, so I'm treating them as **unverified**.
- If requirements change partway through, does the Scout always get to finish under the old ones, or can Scouting America set a cutoff date? The overview mentions no exception (**unverified**).
- For Sojourner Truth's 1851 speech, which version should a Scout use? More than one is in print, and they don't read alike, which matters for 6d and 6f.
