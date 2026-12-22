# Dana Reyes (new-subject-expert) on sustainability

- Model: Gemini (Medium), Harness: agy
- Commit: 0eb2c0e0
- Expertise: Environmental engineer and municipal sustainability director with 15 years in water, energy, waste, and life-cycle assessment.

## Verdict
I would use this guide the night before my first session—the "met when" checklists and **Ask:** prompts give me a real standard without making me guess how deep to go with a 12-year-old. I'd hold off on handing it to another new counselor until the sealed-battery mistake on 6c and the carbon-cycle error on 7b are fixed, and until it explains what a blue card and a partial actually are. Fix those and it's the exact crib sheet a first-time counselor needs.

## Findings
### 1. Unsafe and wrong advice on electronics batteries · blocker
- Where: `hugo/content/merit-badges/sustainability/counselor/req6/index.md:52` `"Electronics | Metals such as copper and gold can be recovered. Batteries come out and are recycled on their own."`
- Dana: Most phones, tablets, and laptops a kid picks for 6c have glued-in lithium-ion batteries; telling a counselor "batteries come out" risks a kid prying one loose and causing a fire. The battery fire warning sits on the overview page, not here where 6c actually happens.
- Change: Replace line 52 with `"Electronics | Metals such as copper and gold can be recovered. Removable batteries come out for battery recycling; devices with sealed lithium-ion batteries go whole to an e-waste drop-off, never the trash or recycling bin (they can catch fire if damaged). An adult handles old electronics."`

### 2. Carbon cycle described inaccurately in 7b · major
- Where: `hugo/content/merit-badges/sustainability/counselor/req7/index.md:74` `"7b: Nutrient | Carbon, nitrogen and phosphorus move from soil to plants to animals and back."`
- Dana: Plants don't get their carbon from soil—they pull CO₂ from the air—and nitrogen cycles heavily through the atmosphere too. One basic science mistake like this in the cheat sheet makes me wonder what else I need to fact-check before I sit down with the Scout.
- Change: Replace line 74 with `"7b: Nutrient | Carbon, nitrogen and phosphorus cycle among air, water, soil and living things—for example, plants pull carbon from the air and phosphorus from soil."`

### 3. Blue cards, Scoutbook, and partials are used without being explained · major
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:85` `"Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."`
- Dana: I've never seen a blue card filled in, I don't know what a "partial" is until it's dropped into a Q&A row, and neither this page nor Evaluating Requirements tells me what I sign at the first meeting versus the last one. I'm going to walk into my first session not knowing whether to ask the kid for a paper card or log into Scoutbook.
- Change: Add a short "Paperwork and signing off" section to `_index.md` (or link a dedicated `/counselors/` page) explaining in a few lines what a blue card and Scoutbook are, who starts the record before the first session (**unverified** — confirm against the Guide to Advancement), what a partial is, and what you sign when a requirement or the whole badge is done.

### 4. Outdoor Code, Oath, Law, and Leave No Trace aren't provided on 8b · major
- Where: `hugo/content/merit-badges/sustainability/counselor/req8/index.md:70` `"They don't know the Outdoor Code | Read it together. It's four short lines. Then ask which one they already do at home."`
- Dana: I didn't grow up in Scouting, so I don't know the Outdoor Code or all twelve points of the Scout Law either. Telling me to "read it together" without putting those four lines on the page—or linking to the Oath, Law, Outdoor Code, and Leave No Trace Seven Principles—leaves me hunting across scouting.org the night before the meeting.
- Change: Print the four-line Outdoor Code on `req8/index.md` and link directly to Scouting America's pages for the Scout Oath, Scout Law, and Leave No Trace Seven Principles.

### 5. Contradiction on whether 3c's two weeks must be consecutive · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req3/index.md:40` `"This guide reads that as 14 days in a row."` (and line 79: `"The family went away for the weekend | They add those days at the end."`)
- Dana: Line 40 sets a clear standard—"14 days in a row"—and then line 79 breaks it for a weekend trip. If a Scout asks me at our first meeting whether a family trip resets their two-week log, I can't tell which line wins.
- Change: Change line 40 to `"This guide reads that as 14 days at home, in a row except for days the family is away (add those at the end)."`

### 6. Wastewater treatment and sanitary sewers missing from 2b vocabulary · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req2/index.md:47` `"Stormwater | Rain that runs off streets and roofs. In many towns it goes to a stream untreated."`
- Dana: For a kid on city water drawing where water goes after the drain (2b), the key distinction is that indoor drains go to a sanitary sewer and a wastewater treatment plant while street drains carry stormwater straight to a creek. Defining stormwater and septic systems without mentioning municipal water and wastewater treatment leaves out the most common household path.
- Change: Add a row to `Words that come up` on `req2/index.md`: `"Water and wastewater treatment | One plant cleans river or well water before it reaches the tap; a separate plant cleans sewage from household drains before it goes back to a river or bay."`

### 7. "You can't ask for the United Nations definition" clashes with requirement 1 · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/req1/index.md:12` `"**You can't ask for:** the United Nations definition, a set number of ways to help, or proof that they've started."`
- Dana: The requirement printed right under this line ("fulfilling the needs of current generations without compromising the needs of future generations") *is* the 1987 UN Brundtland definition. Telling me I can't ask for it right above text that quotes it made me stop and reread twice.
- Change: Replace `"the United Nations definition"` with `"a memorized textbook or UN definition"` so it aligns with the Q&A on line 24.

### 8. Vague health risk on lowering water-heater temperature · polish
- Where: `hugo/content/merit-badges/sustainability/counselor/req5/index.md:83` `"Lowering the hot-water temperature | A listed example. An adult makes the change. A fair risk is that germs can grow if the tank is kept too cool."`
- Dana: "Germs" undersells a real building-water hazard—*Legionella* bacteria can grow when a storage tank sits below 120°F, and a family trying 5c should know the actual floor.
- Change: Replace `"that germs can grow if the tank is kept too cool"` with `"that bacteria such as *Legionella* can grow if a tank is kept below 120°F"` (keeping the pass standard the same so the Scout doesn't have to name the bacteria).

## What worked
- `hugo/content/merit-badges/sustainability/counselor/_index.md:30` `"If merit badge counselor is your only registration, you aren't one of those two: you need two **others**"` — I would never have guessed my counselor registration didn't count toward two-deep leadership for a group; that one line prevents a serious mistake.
- `hugo/content/merit-badges/sustainability/counselor/_index.md:32` `"You need the Scout's findings, not the bill, the address or what the family pays."` — Clear, practical boundaries on household privacy (and politics right below it) in a badge where both come up immediately.
- `hugo/content/merit-badges/sustainability/counselor/req7/index.md:37` `"**Ask:** \"At which stage could someone make the biggest difference?\""` — The **Ask:** line on every requirement translates adult sustainability concepts into concrete questions a 12-year-old can actually answer.

## Blind spot, set aside
- I wanted to require the Scout to cover the triple bottom line (environment, economy, equity) in 1 (`req1/index.md:26`) and quiz them on all eight energy sources in 5a (`req5/index.md:20`) — set aside because the requirements don't ask for either, and adding my professional bar violates "no more and no less."
- I wanted to reject a compost-only plan in 3c (`req3/index.md:77`) because composting is waste diversion rather than source reduction — set aside because the official pamphlet treats composting as part of cutting food waste, and the guide already gives me the EPA Wasted Food Scale to teach prevention without blocking sign-off.
- I wanted to steer the Scout toward the hands-on household options (2a water bills, 3c food-waste audit) instead of letting them pick research options — set aside because "Do ONE of the following" is the Scout's choice, not mine.

## Still unanswered
- What should I ask the Scout to bring to our very first meeting—a signed blue card, a Scoutbook connection, or nothing at all—and do I need to check in with their Scoutmaster before we start?
- When we finish only requirements 1 and 2 in a session, where do I actually sign or record that progress so it counts if the Scout later finishes with someone else?
