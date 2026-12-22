# Dana Reyes (new-subject-expert) on citizenship-in-the-world

- Model: Gemini Neon, Harness: agy
- Commit: 777ff936
- Expertise: U.S. Foreign Service Officer with fifteen years in the State Department across consular, political, and economic posts.

## Findings re-checked

- **D1** (Blue card, Scoutbook and partials unexplained · triage: Moved → #363): **not resolved** — `_index.md:69` still tells me to record partials on the blue card or in Scoutbook without explaining how either one works. Putting that on a shared `/counselors/` page makes sense, but until #363 lands and this overview links to it, a first-time counselor still hits a wall before the first session.
- **D2** (Scouting titles; where the pamphlet is · triage: Fixed): **resolved** — `_index.md:101` now clarifies `unit leader (usually the Scoutmaster)` and routes the council advancement committee through them, and `_index.md:89` links directly to the pamphlet PDF.
- **D3** (Citizen-only duties mixed with everyone's · triage: Fixed): **resolved** — `req2/index.md:29` now cleanly separates jury duty as citizen-only from laws, taxes, testifying, and Selective Service registration, and notes that all of them count.
- **D4** (A visa isn't permission to enter · triage: Fixed): **resolved** — `req6/index.md:28` now defines a visa as permission "to travel there and ask to come in," matching how visas work and lining up with the Q&A below.
- **D5** ("Parts of the State Department" against 6b · triage: Fixed): **resolved** — `req6/index.md:11` now bars "State Department offices the requirement doesn't name," so it no longer clashes with the Bureau of Global Public Affairs in 6b.
- **D6** (No definitions, then a check for duplicates · triage: Fixed): **resolved** — `req5/index.md:11` narrows the bar to "a definition of each type," and `req5/index.md:57` gives the exact non-quiz follow-up ("How are those two different?").
- **D7** (Who gives permission · triage: Fixed · Ruling): **resolved** — `req7/index.md:17` now states clearly to ask the Scout, or the parent if they're there, and that a yes is enough with no form to sign.
- **D8** ("Day trip" reads as policy · triage: Fixed · Ruling): **resolved** — `req7/index.md:122` now separates the requirement's words ("in your area") from the counselor's judgment call on distance.
- **D9** (CARE's old name · triage: Changed): **resolved** — `req4/index.md:63` notes that the requirement prints CARE's older full name, which is enough to keep a Scout who checks CARE's site from getting tripped up.

## Verdict
Every subject-matter and rule slip I flagged in the first draft is fixed, and the new distinctions around which requirements must be discussed versus explained make the standard much clearer to apply. I'd use this guide tonight—I just still have to ask the Scoutmaster how blue cards and Scoutbook work until the shared page from #363 is linked here. Fix one small wording slip about written work on 5c and I'd hand this to another Foreign Service colleague without hesitation.

## Findings
### 1. "Explain the rest aloud or in writing" glosses over showing the map in 5c · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:69` "Each Scout has their own discussion with you for the two-country comparison in 2, for all of 3, for 5a, and for the cooperation part of 4b if they chose it. They can explain the rest aloud or in writing, each in their own words."
- Dana: Reading that line the night before a group session, I'd think every requirement outside those four discussions can be turned in on paper—which contradicts `req5`, where the Scout has to *show* countries on a world map. The next row mentions showing it to you, so tighten this sentence so it doesn't trip me up.
- Change: Replace `They can explain the rest aloud or in writing, each in their own words.` with `They can explain or describe the rest aloud or in writing, each in their own words, and each Scout still shows you the five countries on a map for 5c.`

### 2. "Scout executive" in the reorganized Watch-outs is still unexplained · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:33` "If what a Scout says suggests abuse or that they aren't safe, follow Youth Protection: report it to the local authorities and the Scout executive."
- Dana: You clarified "unit leader" on this page, which helped, but I still don't know who "the Scout executive" is or how I'd reach them in an emergency. A three-word gloss would keep a first-time counselor from guessing.
- Change: Replace `and the Scout executive.` with `and the Scout executive (the head of your local Scouting council).`

## What worked
- **Splitting *explain* from *discuss* across the guide:** `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:69` ("Each Scout has their own discussion with you for the two-country comparison in 2, for all of 3, for 5a, and for the cooperation part of 4b if they chose it.") and the matching rows on `req1`, `req2`, and `req4` give me a crisp standard for when a written answer can pass and when we need a real conversation.
- **Catching the state.gov trap on 7b:** `hugo/content/merit-badges/citizenship-in-the-world/counselor/req7/index.md:86` ("A human rights page on state.gov | It can serve 7a. For 7b they still need a news story, and the U.S. government isn't a foreign one.") is the exact edge case a diplomat would expect, since the State Department's annual human rights reports are the first thing a kid finds when they search.
- **Flagging the misleading official videos on 6c:** `hugo/content/merit-badges/citizenship-in-the-world/counselor/req6/index.md:66` ("They explain how to get a green card or become a citizen | Not what 6c asks, though two of its official videos cover it. It belongs with 2.") saves me from wondering why a Scout wandered into naturalization when I asked about passports and visas.

## Blind spot, set aside
- On the new 7b row (`req7/index.md:86`), I was tempted to point Scouts toward the State Department's Country Reports on Human Rights Practices as a primary source alongside a news story — set aside because 7b only asks for one news story from an international news organization, foreign government website, or foreign newspaper, not a diplomatic research paper.

## Still unanswered
- Until #363 is written and linked from the overview, I still don't know whether a Scout needs a Scoutmaster-signed blue card (or a Scoutbook connection) before our first session, or what I sign or click when the kid finishes.
- If two Scouts from my kid's troop ask to meet together and I'm registered only as a merit badge counselor, does having a parent of each Scout in the room satisfy Youth Protection, or do I need two registered troop leaders? (unverified)
