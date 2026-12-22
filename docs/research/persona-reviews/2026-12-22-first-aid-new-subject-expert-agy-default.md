# Dana Reyes (new-subject-expert) on first-aid

- Model: Gemini, Harness: agy
- Commit: 72671d65
- Expertise: Paramedic with fifteen years in EMS, counseling her first merit badge.

## Verdict
I'd use this guide tonight before meeting the Scout—the clinical content is solid, the "You can't ask for" guardrails stop me from accidentally running an EMT class, and the pamphlet-versus-current-guidelines tables save a lot of grief. Before I'd hand it to another first-time counselor from my station, though, it needs to explain the actual Scouting sign-off mechanics (blue cards, Scoutbook, partials) and fix one unsafe line on giving an inhaler for cold-exposure chest pain.

## Findings
### 1. Missing startup and sign-off mechanics for a first-time counselor · major
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:83` "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: I've never seen a blue card filled in and I don't know what recording a partial actually looks like, so this leaves me guessing what I sign and when. Neither this overview nor the Evaluating Requirements page it links to tells me whether the unit leader signs something first or how to close out the badge when the kid finishes.
- Change: Add a short "How sign-offs work" block (or link to a general counselor page on running a session and signing off) near the top of `_index.md`: explain that the Scout starts with a blue card or a Scoutbook connection from their unit leader (Scoutmaster), that you initial completed requirements as you go ("a partial" if they aren't done yet), and that you sign the final completion once every requirement is met.

### 2. Unsafe inhaler advice for cold-exposure chest pain · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req11/index.md:26` "11e. Chest pain in the cold | Pain or pressure in the chest while shoveling, skiing or hiking in cold air. Stop, get warm, rest, and call 911 as for a heart attack. If the person has asthma, their inhaler."
- Dana: Giving albuterol to someone having cardiac chest pain just because they also have asthma is clinically wrong—it speeds up the heart and can worsen ischemia. Cold air can trigger asthma tightness or a heart attack, and Scouts need to know the inhaler is only for known asthma symptoms like wheezing, not cardiac chest pressure.
- Change: Replace `"If the person has asthma, their inhaler."` with `"If it's their known cold-triggered asthma (wheezing or shortness of breath, not crushing chest pain), help them use their own inhaler—if there's any doubt, treat it as a heart attack and call 911."`

### 3. "The pamphlet" is cited everywhere but never explained or linked · major
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:82` "Use the pamphlet as your reference, and bring in a nurse, an EMT or an instructor to help."
- Dana: Almost every page tells me to accept "the pamphlet's" answer when it differs from my training, yet the overview never says what the pamphlet is or where to read it. If a Scout quotes a step I haven't seen in EMS, I need to be able to check the official *First Aid* pamphlet myself the night before we meet.
- Change: In `_index.md:25`, add a link to the official pamphlet right beside the Scout guide link: `"The official reference for Scouts is the [First Aid merit badge pamphlet](https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets/First%20Aid.pdf)."`

### 4. Contradiction between leaving the shoe on and checking distal circulation · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req8/index.md:62` "Lower leg or ankle | Both sides, from mid-thigh to past the heel. For an ankle, a pillow or rolled blanket works. Leave the shoe on."
- Dana: Line 42 tells me to require a check of "feeling, warmth and color before and after" on every splint, which is proper distal CMS. You can't check toes for warmth or color through a hiking boot, so the page contradicts itself without telling me what the standard is when the shoe stays on.
- Change: Update `req8/index.md:62` to: `"Lower leg or ankle | Both sides, from mid-thigh to past the heel. For an ankle, a pillow or rolled blanket works. Leave a laced boot on if removing it would move the injury—loosen the laces if it swells, and have the Scout explain how they'd check distal circulation if the toes were visible."`

### 5. "Look, listen and feel" in 1d isn't flagged as an older guideline · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req1/index.md:36` "- **Evaluate:** see if the person responds, open the airway, and look, listen and feel for breathing for no more than 10 seconds"
- Dana: The American Heart Association dropped "look, listen, and feel" years ago in favor of scanning the chest for normal breathing for no more than 10 seconds. Because pages 3, 4, 7, and 13 carefully flag where the pamphlet and current training diverge, presenting "look, listen and feel" here without a note makes me unsure whether I can pass a Scout who just scans the chest.
- Change: Update `req1/index.md:36` to: `"- **Evaluate:** see if the person responds, open the airway, and check for normal breathing for no more than 10 seconds (scanning the chest, or the pamphlet's 'look, listen and feel'—accept either)"`

### 6. Requirement 4b and 4c "met when" boxes omit prevention (and 4b omits signs) · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req4/index.md:18` "Gloves on, bleeding stopped with pressure, the wound washed with clean water, then covered. They know what infection looks like: more redness, swelling, warmth or pus."
- Dana: Requirement 4 asks for signs, first aid, and prevention for 4a, 4b, and 4c, and 4a includes prevention in its box while 4b drops both signs and prevention and 4c drops prevention. When I'm scanning this in five minutes the night before a session, I rely on each box to give me the full standard.
- Change: Add signs and prevention to `4.b` (`"Signs of minor bleeding (oozing or steady slow flow), gloves on, bleeding stopped with pressure, washed with clean water, then covered, plus signs of infection and prevention such as gloves, closed-toe shoes and safe knife handling."`) and add a prevention bullet to `4.c` (`"- Prevention: safe handling of sharp tools, power equipment and glass"`).

### 7. Unexplained Scouting jargon in safety and counseling notes · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:33` "report it to the local authorities and the Scout executive."
- Dana: As a brand-new counselor, I don't know who the "Scout executive" is or how to reach them if a kid discloses something unsafe, and later pages drop "unit leader," "Tenderfoot," and "First Class 7b" without context. Plain-English parentheticals would keep me from having to Google Scouting titles while preparing.
- Change: Define terms on first use: in `_index.md:33`, write `"the Scout executive (the head of your local Scouting council—save the council office number before your first session)"`; in `_index.md:98`, write `"the unit leader (Scoutmaster)"`; and in `req2/index.md:49` and `req10/index.md:50`, add `"(an earlier Scout rank)"`.

### 8. No sample questions on Requirement 10 · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req10/index.md:15` "- **Move** when staying is more dangerous: fire, smoke, water, traffic, a rockfall. Or when you can't give lifesaving care where they are."
- Dana: The `Ask:` prompts on the other pages are how I keep myself from lecturing a 12-year-old, but Requirement 10 has none at all—even on 10a and 10b, which are judgment discussions.
- Change: Add `**Ask:** "Your friend twists an ankle on a dry trail with clear weather. Do you move them or wait? What if a grass fire is moving your way?"` to `10.a`, and `**Ask:** "Two of you need to move an awake Scout with a hurt leg 50 yards over rocks. What changes if they're unconscious?"` to `10.b`.

### 9. Aspirin reference in 7b omits chewing and basic contraindications · polish
- Where: `hugo/content/merit-badges/first-aid/counselor/req7/index.md:62` "Aspirin | Pamphlet: two 81 mg tablets, if the 911 operator advises it. Red Cross: two to four 81 mg tablets or one 325 mg, if they're awake, can swallow and are allowed to take it. Accept either."
- Dana: "Allowed to take it" is vague, and the cheat sheet leaves out chewing the aspirin (which is why it acts fast in an MI) and checking for an aspirin allergy or active bleeding. I wouldn't hold a Scout to a pharmacology list, but my reference table should be clinically tight.
- Change: Update `req7/index.md:62` to: `"Aspirin | Pamphlet: two 81 mg tablets, if the 911 operator advises it. Red Cross: two to four 81 mg (or one 325 mg) non-coated tablets, chewed, if they're awake, can swallow, and have no aspirin allergy or bleeding reason not to. Accept either."`

### 10. Burn care in 3b should state plainly not to pull off stuck clothing · polish
- Where: `hugo/content/merit-badges/first-aid/counselor/req3/index.md:34` "Stop the burning, take off rings and loose clothing nearby, cool under cool running water, then cover loosely."
- Dana: "Loose clothing nearby" implies leaving melted fabric alone, but pulling stuck clothing off a burn is one of the most common bystander mistakes I see on calls. Saying it outright makes sure neither the Scout nor a non-medical counselor glosses over it.
- Change: Replace `"take off rings and loose clothing nearby"` with `"take off rings and loose clothing nearby (never pull off clothing stuck to the burn)"`.

## What worked
- Explicit permission to accept either current guidelines or the pamphlet, backed by side-by-side differences tables (`hugo/content/merit-badges/first-aid/counselor/_index.md:77`: `"The answer matches the pamphlet but not your training, or the other way round | Accept either. First aid guidance changes, and the *First Aid* pamphlet, the Red Cross and the American Heart Association don't match on every point. Teach the difference."`).
- Clear Youth Protection and two-deep rules that catch a trap a new counselor would miss (`hugo/content/merit-badges/first-aid/counselor/_index.md:29`: `"Registering only as a merit badge counselor doesn't make you one of the two"`).
- Anticipating the exact question a working paramedic has on Requirement 15b (`hugo/content/merit-badges/first-aid/counselor/req15/index.md:47`: `"15b: You're the EMT or paramedic | They can interview you. Nothing in the text rules it out."`).

## Blind spot, set aside
- Wanting the Scout to demonstrate a jaw thrust for a suspected neck injury (`req1/index.md:70`) or hit a full 2-inch click on the CPR manikin (`req7/index.md:74`) — the requirement sets the standard, not an EMS skills check, and a counselor cannot add to it as written.
- Wishing "discuss" requirements like shock (`1f`) or mental health (`12`) had a short quiz to make sure the Scout retained it — the requirement asks for a discussion, and adding a quiz violates the as-written rule (`7.0.4.8`, `10.1.2.0`).

## Still unanswered
- When the Scout emails me (copying a parent) asking to start, what blue card or Scoutbook step has to happen before our first meeting, and how do I physically sign off each requirement as we go?
- If I hold current paramedic/BLS/ACLS provider cards but not a current Red Cross or AHA CPR *instructor* card, does Scouting America still require the Scout to take a separate CPR class for 7d, and how do I verify that a school or camp instructor was currently certified?
