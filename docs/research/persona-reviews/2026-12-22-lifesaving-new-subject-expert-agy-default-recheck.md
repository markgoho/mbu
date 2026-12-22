# Dana Reyes (new-subject-expert) on lifesaving

- Model: Gemini, Harness: agy
- Commit: 4604706d
- Expertise: Aquatics director and Red Cross Lifeguarding / CPR/AED instructor trainer with 15 years running municipal pools and certifying lifeguards.

## Findings re-checked

- **D1** (Swimmer test not defined) — **resolved**. `_index.md:54` now links to Safe Swim Defense, summarizes the exact 100-yard test and float, and tells me the person in charge can run it at my pool.
- **D2** (Blue cards and Scoutbook not explained) — **disagree with the decision**. I get that blue cards and Scoutbook belong on the shared `/counselors/` pages, not repeated in every badge guide. Still, `_index.md:27` only links to Evaluating Requirements, which doesn't explain them either, so a brand-new counselor still walks into session one not knowing what a blue card looks like, how to log into Scoutbook, or whether the Scoutmaster signs something first. Leaving it unlinked here until that shared page exists keeps a real blocker open.
- **D3** (Safe Swim Defense training and health form not named) — **resolved**. `_index.md:31` points to `my.scouting.org` for Safe Swim Defense training, and `_index.md:53` names Scouting's Annual Health and Medical Record.
- **D4** (Who is the buddy of a lone Scout) — **resolved**. `_index.md:52` now states—and clearly labels as this guide's reading—that the parent can be the buddy if they swim too and have passed the swimmer test.
- **D5** (Bee stings under sea-sting treatment) — **resolved**. `req17/index.md:36` now separates marine stings from bee and wasp stings on shore with the right first aid for each.
- **D6** (Stride jump with a float; chest-deep jumps) — **resolved**. `req8/index.md:39` fixes the float position and scissor snap on the stride jump, and `req8/index.md:43` separates Safe Swim Defense's chest-deep minimum from the guide's advice to save jumps for deep water.
- **D7** (16a blurs breaths and CPR) — **resolved**. `req16/index.md:16-18` clearly states CPR with breaths for lay responders and accepts the pulse-check distinction between rescue breathing and CPR.
- **D8** (Can 3 to 7 be done before Swimming) — **resolved**. Both the stage plan (`_index.md:77-78`) and the judgment-call rows (`_index.md:107-108`) now align: start with 16 and 17 while waiting on Swimming, and earlier work on 3 to 15 is the counselor's call once 1 and 2 are done.
- **D9** ("This person isn't breathing") — **resolved**. `req13/index.md:9` now says "this person may not be breathing."
- **D10** (Vise grip needs a caution) — **resolved**. `req15/index.md:40` adds the hand-placement caution (jaw, never the throat) and notes that the head splint is easier to keep in line.
- **D11** (25-meter pool count) — **resolved**. `req2/index.md:39` now gives 15 lengths (about 410 yards) and two lengths (about 55 yards).
- **D12** ("Both arms straight") — **resolved**. `req13/index.md:32` now reads "Tows with the rescuer's arm and the person's arm both straight."

## Verdict
This revision is a big step up—the aquatics safety details, the swimmer test summary, and the first aid fixes make this a guide I trust and would use on deck. The only thing holding me back from handing it to another brand-new counselor without a quick phone call is the missing paperwork piece (blue cards and Scoutbook) and a tiny gap on which part of the health form parents need to bring.

## Findings
### 1. Annual Health and Medical Record is named without a link or which parts apply · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:53` "Scouting's Annual Health and Medical Record does it, and many Scouts already have one on file with their unit."
- Dana: When I look up the Annual Health and Medical Record, I immediately run into Parts A, B, and C, and I don't know if I'm supposed to ask a parent for a doctor-signed physical just to swim at my local pool. A link to the form and one phrase on which part covers a day swim would save me from asking parents for the wrong paperwork.
- Change: Link "Annual Health and Medical Record" to Scouting America's form page and clarify that only the self-reported health history is needed for a local pool session, not a doctor's exam (unverified: whether Parts A and B alone satisfy Safe Swim Defense for a non-overnight merit badge swim).

### 2. Sea urchins are listed under Cause but dropped from Treat · polish
- Where: `hugo/content/merit-badges/lifesaving/counselor/req17/index.md:36` "**Cause:** jellyfish, rays, sea urchins, and bees or wasps on shore.<br>**Prevent:** find out what lives there, obey the signs, and shuffle your feet where there are rays.<br>**Treat:** out of the water. In the sea: vinegar for most jellyfish, hot water for rays. On shore: get a bee's stinger out fast, wash, use a cold pack."
- Dana: The rewrite fixed the bee-sting error cleanly, but now sea urchins sit in the Cause line with no treatment listed—hot water works for both stingrays and sea urchins.
- Change: Replace `"hot water for rays."` with `"hot water for rays and sea urchins."`

## What worked
- Giving counselor qualifications its own heading right up top made me feel immediately grounded as a Red Cross instructor: `hugo/content/merit-badges/lifesaving/counselor/_index.md:31` (`"The pamphlet says a Lifesaving counselor must have current Safe Swim Defense training. You can take it online at [my.scouting.org](https://my.scouting.org/)."`).
- The swimmer test summary in `hugo/content/merit-badges/lifesaving/counselor/_index.md:54` (`"It's 100 yards: jump in feetfirst over your head, swim 75 yards in a strong stroke and 25 of a resting backstroke, with a sharp turn and no stops, then rest by floating. The person in charge can run it at your pool."`) gives me the exact standard in two lines without sending me hunting.
- The updated standard in `hugo/content/merit-badges/lifesaving/counselor/req16/index.md:18` (`"If they were taught to check for a pulse, this also meets it: breaths alone for someone with a pulse who isn't breathing, and CPR for someone with neither."`) bridges professional lifeguard training and lay-responder CPR cleanly.

## Blind spot, set aside
- On the updated `req2/index.md:38` ("Being tired isn't a reason to refuse"), I still wanted to require a Scout to finish the 400 yards looking fresh enough to tow someone right after — set aside because the requirement as written only asks for a continuous 400-yard swim with 50 strong, good-form yards of each stroke, not leftover stamina.

## Still unanswered
- How do I actually sign off a completed requirement or record a partial—what does a blue card look like, how do I access Scoutbook, and does the Scout's Scoutmaster have to approve anything before we begin?
