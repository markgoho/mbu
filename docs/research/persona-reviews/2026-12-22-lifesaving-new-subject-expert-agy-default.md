# Dana Reyes (new-subject-expert) on lifesaving

- Model: Gemini, Harness: agy
- Commit: 19b2ae10
- Expertise: Aquatics director and Red Cross Lifeguarding / CPR/AED instructor trainer with 15 years running municipal pools and certifying lifeguards.

## Verdict
I would use this guide to plan my pool sessions—the safety watch-outs, the "You can't ask for" lines, and the realistic standards on the rescues are genuinely solid. I wouldn't hand it to another brand-new counselor without a few warnings, though, because it assumes you already know Scouting's swimmer test, health forms, blue cards, and Scoutbook, and it has a flat-out first aid mistake on insect stings. Fix those gaps and I'd happily pass it along.

## Findings
### 1. Scouting's "swimmer test" is required but never defined · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:49` "Everyone in deep water has passed the swimmer test in the last year. That includes the people playing victims, and a Scout who already has the Swimming merit badge."
- Dana: I run deep-water swim tests at my pool every week, so I know my facility's test, not Scouting's—and this guide tells me to run it on the first swim without ever saying what the test is or whether I'm allowed to give it. If I use my pool's 25-yard test by mistake, I'm breaking a safety rule I didn't know existed.
- Change: Add a short definition of the Scouting America swimmer test (or link directly to its criteria on scouting.org) and state who is allowed to administer it (unverified: whether the Safe Swim Defense supervisor can administer it directly).

### 2. Blue cards, Scoutbook, and first-meeting paperwork are never explained · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:101` "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: I have never seen a blue card filled in or logged into Scoutbook, and the only general page linked from this guide is Evaluating Requirements, which doesn't explain either one. I'm walking into my first meeting not knowing what paperwork the Scout is supposed to bring, whether their Scoutmaster has to sign something before we start, or where I physically sign off a requirement.
- Change: Next to the Evaluating Requirements link at `_index.md:27`, link to a general counselor page covering blue cards, Scoutbook, and unit leader approval—or add a brief "Paperwork and sign-offs" block to `_index.md`.

### 3. Safe Swim Defense training and "health history" assume Scouting knowledge · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:48` "Health history | The person in charge needs one for each swimmer, signed by a parent for anyone under 18, and asks about any recent illness or injury on the day."
- Dana: I took Youth Protection Training when I registered, not Safe Swim Defense, and I don't know if "health history" means a specific Scouting form or just a note from a parent. The guide tells me I must have current Safe Swim Defense training (line 52) and collect health histories before anyone gets in, without telling me where to take the course or which form to ask parents to bring.
- Change: Name and link the required health form (unverified: Scouting America Annual Health and Medical Record) at line 48, and add one line at line 52 saying where a new counselor takes Safe Swim Defense training (unverified: online via my.scouting.org) so they can complete it before session one.

### 4. Lone-Scout buddy rule collides with the two-registered-leaders rule · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:47` "A buddy for everyone | That includes a Scout who comes alone with a parent."
- Dana: A Scout emailed me with a parent to start, and now I'm stuck: if the kid needs a buddy in the water, can their parent be the buddy, and does the parent have to pass the swimmer test too? Line 31 says bringing a second Scout to play the victim means I suddenly need two other registered leaders on deck, so I don't know how to set up a compliant first swim for one Scout.
- Change: Add one sentence to `_index.md:47` clarifying who can serve as the buddy when a single Scout comes with a parent (and whether a parent in the water must pass the swimmer test), or when the counselor needs to arrange a troop-supported session with two registered leaders.

### 5. Bee and wasp stings are lumped under marine-sting treatment · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/req17/index.md:36` "Stings | **Cause:** jellyfish, rays, sea urchins, and bees or wasps on shore.<br>**Prevent:** find out what lives there, obey the signs, and shuffle your feet where there are rays.<br>**Treat:** out of the water. Vinegar or hot water, depending on the animal. Call 911 for trouble breathing or a swollen face."
- Dana: You don't put vinegar or hot water on a bee or wasp sting—you remove the stinger if it's still in the skin, wash with soap and water, apply a cold pack, and watch for anaphylaxis. Listing bees and wasps under Cause and then giving only marine-sting treatment under Treat is a flat-out first aid error, and one mistake like that makes me doubt the rest of the first aid table.
- Change: Replace the Treat line with: `**Treat:** out of the water. For marine stings, vinegar (most jellyfish) or hot water (rays, urchins), depending on the animal. For bees or wasps, remove the stinger, wash the area, and apply a cold pack. Call 911 for trouble breathing or a swollen face.`

### 6. Stride jump and jumping-depth advice is off for a float rescue · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/req8/index.md:39` "Stride jump | One big step out, arms wide, so the head stays up. For deep water from a low edge."
- Dana: In a float rescue, telling a kid to throw their arms wide on a stride jump makes them drop or lose control of the rescue tube or kickboard—with a tube it stays tucked under the arms, and you lean slightly forward and scissor-kick on entry to keep your head up. Also, line 43 ("No jumping... into water that's less than chest deep") implies chest-deep water is fine for jumping, which for a 12-year-old is too shallow for a stride or compact jump and risks ankle or knee injuries.
- Change: Replace line 39 with `Stride jump | One big step out, leaning slightly forward with the float held securely (under the arms for a tube) and legs scissored, then scissor-kick on entry so the head stays up. For deep water from a low edge.` Update line 43 to require deep water (at least 5 feet) for stride and compact jumps.

### 7. Requirement 16a standard blurs rescue breathing and CPR · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/req16/index.md:14-16` "- They tap and shout, and the person **doesn't respond** / - They look for breathing, and there's **none, or only gasping** / - That means call 911 and start. If they were taught to check for a pulse as well, that's fine."
- Dana: Requirement 16a asks how to recognize the need for both rescue breathing and CPR, and in lifeguarding and the pamphlet those have different triggers—rescue breathing is for a pulse with no breathing, while CPR is for neither. Saying "call 911 and start" doesn't even say what they start, and leaves me guessing whether a lay-responder answer (no pulse check, straight to CPR with breaths) passes both halves of 16a.
- Change: Replace line 16 with `- That means call 911 and start CPR with breaths. If they were taught to check a pulse—rescue breathing for a pulse without breathing, CPR for neither—accept that too.`

### 8. Contradiction on doing requirements 3–7 before finishing Swimming · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:93` "They want to start the rescues now and finish Swimming later | Start with what's on dry land. The text puts the badge and the 400 yards before the rescues for a reason: a tired rescuer is a second victim. This guide suggests holding the deep-water rescues until both are done."
- Dana: Line 79 just told me the text sets 1 and 2 before 3 to 15, and req 2 (line 29) says to work on 16 and 17 while waiting on Swimming—yet line 93 says "Start with what's on dry land" and only *suggests* holding the deep-water rescues. I can't tell if I'm allowed to sign off 3, 4, 5, 6, and 7 before they earn the Swimming badge or if that breaks the "as written" rule.
- Change: Align `_index.md:93` with `_index.md:79` and `req2/index.md:29`: state clearly that 16 and 17 can be done and signed off anytime, while 3 through 15 wait until 1 and 2 are finished (or state explicitly if dry-land discussion on 3, 6, or 7 is only for practice until 1 and 2 are done).

### 9. Unconscious-rescue intro assumes the victim isn't breathing · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/req13/index.md:9` "Here speed matters most, because this person isn't breathing."
- Dana: An unconscious swimmer at the surface might still be breathing—you don't know until you get them out and check. Telling Scouts flatly that an unconscious victim isn't breathing conflates unresponsive with not breathing.
- Change: Replace with `Here speed matters most, because this person may not be breathing and needs to be on a firm surface fast to check and start CPR if needed.`

### 10. Outdated spinal hold ("vice grip") listed without a safety note · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/req15/index.md:40` "Forearms along the chest and back (15c) | One hand steadies the chin and the other the back of the head. Our Scout's guide calls it a vice grip."
- Dana: It's spelled *vise* grip, and the Red Cross retired the head-and-chin support years ago because it's easy to press on the throat or lose alignment during a turnover. If a Scout shows up trying it from the Scout's guide, I want a heads-up to check their hand placement so nobody gets choked in practice.
- Change: Change `"vice grip"` to `"vise grip"` and add: `Watch that the front hand stays on the jawbone, never the throat; the head splint is easier to keep in line.`

### 11. 25-meter pool conversion adds an unnecessary extra length · polish
- Where: `hugo/content/merit-badges/lifesaving/counselor/req2/index.md:38` "2b: A pool that isn't 25 yards long | Measure it. In a 25-meter pool, 16 lengths and two for each stroke is a little over."
- Dana: Sixteen lengths of a 25-meter pool is 437 yards—almost 40 yards extra—when 15 lengths is already 410 yards. Telling a counselor to have a 12-year-old swim 16 lengths adds an extra length they don't owe.
- Change: Replace with `Measure it. In a 25-meter pool, 15 lengths (about 410 yards) covers the 400, and two lengths (about 55 yards) covers each 50.`

### 12. Ambiguous "both arms straight" in the wrist tow · polish
- Where: `hugo/content/merit-badges/lifesaving/counselor/req13/index.md:30` "Comes from the front, takes the wrist, and turns it so the person **rolls face up.** Tows with both arms straight."
- Dana: Since the Scout only took one wrist, "both arms straight" reads at first glance like the rescuer is holding on with both of their own arms rather than keeping the rescuer's towing arm and the victim's arm straight.
- Change: Replace `"Tows with both arms straight."` with `"Tows with the towing arm and the victim's arm straight."`

## What worked
- The "You can't ask for" lines on every requirement page saved me from accidentally importing lifeguard certification standards—for example, `hugo/content/merit-badges/lifesaving/counselor/req16/index.md:11` (`"**You can't ask for:** a CPR card, an AED demonstration, child or infant CPR, or a set number of minutes."`).
- The aquatic safety callouts are dead-on where it counts most, especially `hugo/content/merit-badges/lifesaving/counselor/_index.md:36` (`"**Breath-holding.** One or two calm breaths before going under, never a run of fast, deep ones. That can make a swimmer black out."`) and the two-tap release signal (`_index.md:33`).
- The session breakdown and gear checklist in `_index.md` are easy to scan the night before, and the pacing advice is spot-on: `hugo/content/merit-badges/lifesaving/counselor/_index.md:69` (`"Several short ones work better than one long day, because towing people is tiring."`).

## Blind spot, set aside
- I wanted to require a timed 400-yard swim, a full CPR/AED certification card, and a realistic struggling grip on the escapes (req 12) so I'd know the kid could handle real panic — set aside because the requirement as written is the standard, not my professional lifeguard bar, and I can't add rigor or compromise practice safety.
- I wanted to lecture through Safe Swim Defense (req 1), drowning scenarios (req 3), and injuries/illnesses (req 17) and give a quick verbal quiz at the end — set aside because "review" and "discuss" mean a two-way conversation, not a lecture and test.

## Still unanswered
- What exactly do I do at the end of a session to sign off completed requirements or record a partial—what does a blue card look like, how do I get into Scoutbook, and does the Scout's Scoutmaster need to approve anything before we start?
- Where do I take Safe Swim Defense training, what is Scouting's exact swimmer test, and am I allowed to administer the swimmer test myself at my pool?
