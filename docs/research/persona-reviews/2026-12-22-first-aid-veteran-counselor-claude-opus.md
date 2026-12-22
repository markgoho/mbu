# Hank Albrecht (veteran-counselor) on first-aid

- Model: Opus 5.6, Harness: claude
- Commit: 72671d65

## Verdict
I'd use this, and I'd hand it to a new counselor once four rulings are fixed. It catches the one-day badge, the worksheet and the counselor who adds requirements. But in a few places it lets one demonstration cover something it doesn't, and in one place it asks for more than the text does.

## Findings
### 1. 11e counts a demonstration that 7b doesn't have · blocker
- Where: `hugo/content/merit-badges/first-aid/counselor/req11/index.md:39` "the 7b demonstration can serve here"
- Hank: 7b says *describe*, so there is no 7b demonstration. A new counselor will take the talk from 7b and sign off a *show* in 11e.
- Change: "The first aid is much the same. 7b only asks the Scout to describe it, so here they show it: stop, sit the person down, warm them, and act out the 911 call. If they acted it out during 7b, that can serve. The Scout adds what the cold does."

### 2. Hands-only CPR gets counted for drowning · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req6/index.md:36` "One demonstration on a manikin, here or for 7d, covers them."
- Hank: `req7/index.md:75` accepts hands-only for 7d, and I agree. But this guide's own answers for 6e and 6f call for "CPR with breaths", so a hands-only 7d doesn't show that first aid.
- Change: "One demonstration on a manikin, here or for 7d, covers them if it includes breaths. If the Scout showed hands-only CPR for 7d, that still meets 7d, but 6e and 6f need breaths shown on the manikin too." Point to this row from `req7/index.md:75`.

### 3. The cold pack covers the stinger by talking · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req3/index.md:82` "One demonstration covers them, as long as the Scout says what's different about each."
- Hank: The difference with a bee sting is getting the stinger out, and that's first aid. The overview says telling me isn't enough, then this row lets them tell me.
- Change: "Fine for the cold pack. Any step that's different still gets shown, such as scraping out a pretend stinger. The Scout describes the signs and prevention for each." Make the same fix at `req6/index.md:16`, "The Scout says where it fits and what else they'd do."

### 4. 12c turns "or" into "and" · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req12/index.md:24` "covering danger to themselves **and** to others"
- Hank: The requirement says "themselves or others", and the overview's own rule is that with "or", one is enough to sign off. As written, this page holds a Scout back for something the guide says you can't.
- Change: "Several signs that someone might be a danger to themselves or others. Teach both, but don't hold the badge if the Scout covers only one. Such as:"

### 5. 4a to 4c promise three things and don't list them · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req4/index.md:12` "**describe** the signs, **show** the first aid, **explain** prevention"
- Hank: Then 4a gives no signs, and 4b and 4c give no prevention. 4b also says "They know what infection looks like", which the requirement doesn't ask for by name.
- Change: Add the missing pieces.
  - 4a signs: "blood from one or both nostrils, or running down the throat."
  - 4b signs: "a shallow break or scrape that oozes or bleeds slowly."
  - 4b and 4c prevention: "safe knife and tool handling, gloves, shoes, a clear work area."
  - Move infection to a "worth teaching" line.

### 6. The first session "discusses" three demonstrations · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:61` "Discuss 1 and 2a."
- Hank: 1c, 1d and 1e are demonstrations, and the requirement 1 page says so. Nobody following this plan will bring gloves or a patient, and no later session picks those parts up.
- Change: "Do 1 (1c, 1d and 1e are hands-on, so have gloves and a volunteer or manikin) and discuss 2a."

### 7. No rule for an answer that's outdated but not dangerous · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req5/index.md:33` "Show them, and have the Scout do the pair."
- Hank: "Keep them awake all night" on the concussion page gets "Teach it; don't fail them for it", yet the Scout taught thrusts alone has to do it over. The overview covers sources that differ and answers that are dangerous, and leaves out the old-but-harmless one.
- Change: Add an overview row: "The answer is out of date but wouldn't hurt anyone | Teach the current way, and don't hold the badge for it." Then either apply it to 5a or say why 5a is different.

### 8. Six Scouts, one stretcher · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req10/index.md:56` "The same stretcher can be taken apart and rebuilt."
- Hank: "Can be" reads as optional. At an MBU, that turns into one stretcher built once and six Scouts signed off.
- Change: "Take turns. Each one improvises the stretcher and leads a full carry. Reuse the same poles and blanket, but take it apart between Scouts."

### 9. "Four splints" is five · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req8/index.md:38` "Four splints: one for each line, and **both** a finger and a toe in 8e1."
- Hank: The ruling is right and the count is wrong. Somebody will stop at four.
- Change: "Five splints: a finger **and** a toe for 8e1, then one each for 8e2, 8e3 and 8e4."

### 10. The ER nurse is left as "your call" · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req15/index.md:54` "An emergency room nurse or a 911 dispatcher | Your call."
- Hank: The official resources for 15b include a video titled "An ER Nurse". That's a good reason to say yes and not leave two counselors in one district ruling differently.
- Change: "An emergency room nurse counts; the official resources for 15b include one. A 911 dispatcher is your call."

### 11. Two standards for rank work under one topic · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:88` "the earlier work can count if you're satisfied the Scout remembers it (4.2.3.6)"
- Hank: Evaluating Requirements cites the same topic for a different test: "if they match exactly and have the same purpose". Both may be in the Guide (**unverified**), but a new man needs to see them together.
- Change: "Where the requirements match exactly and have the same purpose, as 10c and 10d match First Class 7b, the earlier work can count if you're satisfied the Scout remembers it (4.2.3.6)." Check the wording against the topic.

## What worked
- The CPR line is drawn where I'd draw it: "You can watch and sign off the demonstration. You can't teach the CPR."
- The pamphlet and current training side by side, with "Accept either." That wasn't in my binder, and it will stop arguments over stingers and burn ointment.
- It says plainly what a one-day event gets you: "Expect to record a partial", and "watching one Scout splint doesn't count for the table".

## Blind spot, set aside
- I'd want seventeen separate demonstrations in requirement 3. — The text says show first aid for these wounds. It doesn't bar one demonstration for wounds treated the same way, as long as every different step is shown.
- I'd want to watch the Scout teach for requirement 14. — The text has them discuss the plan with me and then teach. It doesn't say I have to be there.
- I don't care for bandaging over video. — The guide allows live video and cites the Guide for it. My preference isn't a requirement.

## Still unanswered
- How many Scouts can one counselor honestly watch through 3 to 6 in a session, when each has to show every one personally?
- How should a counselor record a partial inside requirement 3, when a Scout has finished nine of the seventeen wounds?
- If a Scout learned CPR from an instructor two years ago, does that teaching still count, or is a new class needed?
