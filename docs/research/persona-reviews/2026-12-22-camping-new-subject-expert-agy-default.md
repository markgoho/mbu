# Dana Reyes (new-subject-expert) on camping

- Model: Gemini, Harness: agy
- Commit: dc807c77
- Expertise: Backcountry guide with fifteen years leading wilderness trips.

## Verdict
I'd use this guide—the backcountry facts are mostly right, the "You can't ask for" guardrails keep me from turning a merit badge into a guide course, and the night-counting breakdown in requirement 9 is clear. I'd still have to call the Scoutmaster before my first session because the guide never explains how blue cards or Scoutbook work, and its two-deep leadership bullets seem to contradict each other for someone who is only registered as a counselor. Fix the paperwork gap, the two-deep wording, and one bad cold-weather cotton call, and I'd gladly hand this to another new counselor.

## Findings

### 1. No explanation of how to start, sign off, or record a partial · major
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:106` `"Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."`
- Dana: I've never seen a blue card or logged into Scoutbook, and neither this overview nor the linked Evaluating Requirements page tells me what I sign, when I sign it, or whether the Scoutmaster has to approve the Scout starting first. I can't walk into the first meeting knowing how the paperwork works without calling someone for help.
- Change: Add a short link in the opening paragraph of `_index.md` to a counselor basics page on starting and signing off (or add a compact "How signing off works" block) explaining what a blue card and Scoutbook are, what a partial is, that you sign off requirements as the Scout finishes them, and what happens when the last one is done.

### 2. Contradictory-sounding two-deep rule for a counselor-only adult · major
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:29-30` `"With two or more Scouts, two registered leaders are present (7.0.3.1). ... Being registered only as a merit badge counselor doesn't make you one of the two leaders"`
- Dana: Reading those two bullets back-to-back leaves me stuck: I'm registered only as a merit badge counselor, so if two Scouts want to meet me together, do I count as one of the two registered leaders or do we need two *other* leaders there? I don't want to guess wrong on Youth Protection on day one.
- Change: Clarify line 30 so it explicitly applies to unit outings—e.g., `"Being registered only as a merit badge counselor doesn't make you one of the two leaders on a unit outing, and it doesn't let you stay overnight with a unit..."`—and state in line 29 whether a registered counselor counts as one of the two registered adults during a group session (confirm against the Guide to Advancement / Barriers to Abuse, **unverified** here).

### 3. Misleading cold-weather cotton advice in 5a · major
- Where: `hugo/content/merit-badges/camping/counselor/req5/index.md:61` `"5a: Cotton on the cold-weather list | Ask what happens when it gets wet. A dry cotton shirt to sleep in isn't a mistake."`
- Dana: In cold weather, a cotton sleep shirt *is* a mistake—you still sweat in your sleeping bag and brush against tent condensation, and damp cotton pulls heat out of you all night. Giving cotton a pass on a cold-weather list undercuts the whole point of teaching layering.
- Change: Replace the second sentence with: `"In warm weather a dry cotton shirt to sleep in is fine; in cold weather, steer them toward wool or synthetic sleep layers too, since sweat and tent condensation still dampen clothes inside a bag."`

### 4. Liquid-fuel stove safety in 8a2 skips fueling and pressure hazards · minor
- Where: `hugo/content/merit-badges/camping/counselor/req8/index.md:15` `"- **8a2** Liquid fuel: fill it away from flames, never open or refill it hot, and expect a flare when it's lit"`
- Dana: The real burns with white-gas stoves happen when a kid overfills the fuel bottle, cracks a pressurized bottle without venting it slowly, or lights it right over a fuel spill. "Expect a flare" makes a priming flare sound like something you just shrug at instead of something you control.
- Change: Replace line 15 with: `"- **8a2** Liquid fuel: fill outdoors away from flames, leave air space in the bottle, wipe up spills and move away before lighting, release pressure before opening, never refill hot, and prime carefully so any flare stays controlled"`

### 5. Req 3 defines declination without saying whether the Scout must use it · minor
- Where: `hugo/content/merit-badges/camping/counselor/req3/index.md:13` `"They take a bearing from the map with a compass, or find the campsite in the GPS or app and match it to the map."` (and line 22 `"Declination | The angle between true north and magnetic north. It depends on where you are."`)
- Dana: Declination is sitting right there in the vocabulary box, so I'm left guessing what the standard is. Do I require a 12-year-old to convert true north to magnetic north to sign off 3a, or is taking a straight bearing off the map enough?
- Change: Add a Situations row on `req3/index.md`: `"3a: Declination | Worth pointing out if it's large where you live, but don't hold up sign-off over the math unless they're actually navigating by it in the field."`

### 6. First-session plan doesn't say what to ask the Scout to bring · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:46` `"First session | Count and choose | Add up the nights so far (9a). Look at the unit's calendar together: which campout will the Scout plan for (2, 4a, 7), who could they help (4b), and which two adventures are possible (9b)? Start on 1."`
- Dana: A Scout just emailed me asking to start, and this tells me to add up nights and check the troop calendar in session one—which only works if I tell them to bring those things before they walk in. A quick note on what to ask for in my reply email would save an awkward first meeting.
- Change: Add a short line right below the timeline (or in the first row): `"Before the first meeting, ask the Scout (copying a parent) to bring a list of their campouts so far, the troop calendar, and their blue card if their unit uses paper ones."`

### 7. Unexplained Scouting jargon in the overview and req 9 · minor
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:116` `"a camporee, an Order of the Arrow weekend, a patrol campout"` (also `_index.md:77` `"a Webelos unit"` and `req9/index.md:48` `"district, council, Order of the Arrow"`).
- Dana: I know backcountry camping, not Scouting terms—I didn't know what a camporee, Order of the Arrow, or a Webelos unit was until I hit page 4. Dropping those without a three-word gloss makes me feel like I missed a prerequisite manual.
- Change: Add brief plain-English glosses on first use, e.g., `"a camporee (a multi-troop campout), an Order of the Arrow weekend (Scouting's honor society), a patrol campout"` and on `_index.md:77` `"a Webelos unit (fourth-grade Cub Scouts)"`.

### 8. Req 10 omits the Scout Oath, Scout Law, and what "Scout spirit" means · minor
- Where: `hugo/content/merit-badges/camping/counselor/req10/index.md:13` `"Then how **Scout spirit, the Oath and the Law** apply to camping and to outdoor ethics. A few honest examples are enough."`
- Dana: On requirements 2 and 5d you put the exact lists right on the page so I wouldn't blank out, but here I'm supposed to discuss Scout spirit, the Oath, and the Law without any of them printed. My kid only joined last year—I don't have all twelve points memorized yet.
- Change: Add a compact `mbc/terms` block on `req10/index.md` with the Scout Oath, the twelve points of the Scout Law, and one line defining Scout spirit (living the Oath and Law in everyday life).

### 9. Req 8c gives no standard for what to listen for on food protection · minor
- Where: `hugo/content/merit-badges/camping/counselor/req8/index.md:34` `"- A talk about protecting food from all three: weather, animals and contamination"`
- Dana: Every other technical requirement gives me a quick cue for what a solid answer covers so I don't over-teach or miss something basic. Here I have to guess how deep to go on food contamination and animal storage for a 12-year-old.
- Change: Expand line 34 to: `"- A talk about protecting food from all three: weather (sealed bags or bins, kept off the ground), animals (bear hangs, canisters, or locked vehicles—never in tents), and contamination (cold food kept cold, raw meat separate, clean hands and surfaces)"`

### 10. Missing `Ask` lines on req 3 (and req 4, 7, 9) despite the overview's promise · polish
- Where: `hugo/content/merit-badges/camping/counselor/_index.md:86` `"On these pages, an **Ask** line gives you a question to open a conversation."` (absent on `req3/index.md`, `req4/index.md`, `req7/index.md`, `req9/index.md`).
- Dana: I rely on those **Ask** lines the night before a session to translate my adult guiding instincts into a question a 12-year-old can answer. Requirement 3 has a great one buried down in Situations (`"What will you see on your left just before camp?"`) instead of up top where I look first.
- Change: Promote an `**Ask:**` line into `mbc/expect` on `req3/index.md` (e.g., `"Cover the blue dot—looking at the contour lines, where is the climb steepest, and what will you see just before camp?"`) and add one to `req7/index.md` (e.g., `"It starts pouring five minutes down the trail—show me how you get your rain jacket without dumping your pack"`).

## What worked
- **Current, accurate wilderness first aid in 1c.** No outdated myths—`hugo/content/merit-badges/camping/counselor/req1/index.md:43` (`"**No cutting, sucking, ice or tourniquet.**"`) and `req1/index.md:53` (flagging the 100-foot vs. 20-foot lightning-distance difference between the pamphlet and Guide to Safe Scouting) immediately gave me confidence that someone checked the facts.
- **Clear "You can't ask for" guardrails on every page.** Lines like `hugo/content/merit-badges/camping/counselor/req8/index.md:8` (`"**You can't ask for:** a stove the Scout owns or lights for you, a gourmet meal, a nutrition chart, or an outdoor lunch eaten halfway up a trail."`) stop me from holding a 12-year-old to my backcountry-guide bar.
- **Straight talk on the 4-night gray area in 9a.** `hugo/content/merit-badges/camping/counselor/req9/index.md:64` (`"A four-night trip | **Your call.** ... Decide once, tell the Scout early, and use the same answer for everyone."`) tells me exactly where the rules leave room for judgment instead of pretending there's a single official answer.

## Blind spot, set aside
- Wanting the Scout in 8d to actually cook and eat the trail meal *on a trail* and light a stove in front of me for 8a — doesn't stand because 8a only asks the Scout to explain safety procedures, and 8d asks for a trail meal on a lightweight stove while camping, not a specific location.
- Wanting to inspect the Scout's pack myself for 5e instead of taking the Scoutmaster's word — doesn't stand because 5e explicitly assigns that inspection to the Scoutmaster, and the counselor doesn't control every step of the process.
- Wanting to require a paper topo map and compass in 3 instead of letting a Scout use a phone GPS app — doesn't stand because 3 explicitly lets the Scout choose one of the three tools.

## Still unanswered
- What do I actually sign when a Scout finishes a requirement or the whole badge—a paper blue card, Scoutbook, or both—and does the Scoutmaster need to approve the Scout starting before we meet?
- If two Scouts want to work on the badge with me at the same time, do I count as one of the two registered leaders, or do I need two *other* registered leaders in the room?
