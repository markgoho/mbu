# Dana Reyes (new-subject-expert) on first-aid

- Model: Gemini, Harness: agy
- Commit: 36733bd8
- Expertise: Paramedic with fifteen years in EMS, counseling her first merit badge.

## Findings re-checked

- **D1** (Blue card and sign-off steps unexplained) — **not resolved**: Moving this to a general counselor page (#363) makes sense because it isn't First Aid-specific, but until that page exists and `_index.md` links to it, a first-time counselor still hits "record a partial, on the blue card or in Scoutbook" with no explanation of how to start or sign off a badge.
- **D2** (11e: inhaler for chest pain) — **resolved**: `req11/index.md:27` now limits the inhaler to someone with asthma who is wheezing and states plainly that chest pain or pressure is treated as a heart attack.
- **D3** ("The pamphlet" never named or linked) — **resolved**: `_index.md:25` links directly to the official *First Aid* pamphlet PDF and clarifies that "the pamphlet" refers to it.
- **D4** (Shoe stays on, but check circulation) — **resolved**: `req8/index.md:62` now explains loosening the laces instead of contradicting the distal check (with one small wording slip flagged below).
- **D5** ("Look, listen and feel" is older teaching) — **resolved**: `req1/index.md:36` now accepts either watching the chest or "look, listen and feel."
- **D6** (4a to 4c leave out signs or prevention) — **resolved**: `req4/index.md` now lists signs, first aid, and prevention consistently for 4a, 4b, and 4c, and moves infection signs to "Worth teaching."
- **D7** (Scouting terms) — **resolved**: `_index.md:33` explains the Scout executive, `_index.md:131` explains the unit leader, and the rank references make sense in context.
- **D8** (No Ask on 10a, 10b) — **resolved**: `req10/index.md:18` and `req10/index.md:25` now have practical `Ask:` prompts.
- **D9** (Aspirin: chewing, allergies) — **resolved**: `req7/index.md:70` now covers chewing, uncoated tablets, allergies, blood thinners, and stomach problems.
- **D10** (Clothing stuck to a burn) — **resolved**: `req3/index.md:34` now explicitly says "Leave anything stuck to the burn."
- **D (open)** (Paramedic with a provider card; checking an instructor) — **resolved**: `req7/index.md:79` clearly distinguishes a provider card from an instructor card, and `req7/index.md:81` addresses checking the instructor (one minor clarity tweak flagged below).

## Verdict
I'd use this guide tonight and hand it on to another paramedic or EMT at my station—the clinical fixes are solid, the pamphlet-versus-guidelines sections are easy to find from the overview, and the CPR instructor rule no longer leaves me guessing about my provider card. Only three small rough edges came in with the edits, and the one about rescue breaths for drowning after a hands-only CPR class is the one worth tightening before a Scout hits it.

## Findings
### 1. Hands-only CPR class creates a dead end at 6e and 6f for non-instructor counselors · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req6/index.md:43` "Hands-only CPR meets 7d, but a drowned person needs air, so for 6e and 6f the Scout shows breaths on the manikin too."
- Dana: `req7/index.md:79` tells me my paramedic provider card doesn't let me teach CPR, only an instructor can, yet this row requires a Scout who took a hands-only class to show rescue breaths on a manikin for 6e and 6f. I don't know whether I'm allowed to coach them through rescue breaths myself for requirement 6 or if I have to send the kid back to a second CPR class—and the overview's session plan never warns me to steer them toward a class that includes breaths in the first place.
- Change: In `_index.md:38`, add `"Pick a class that includes rescue breaths if you can—6e and 6f need breaths for drowning."` And in `req6/index.md:43`, state what to do if the Scout only learned hands-only CPR (whether the counselor can show them rescue breaths for 6e/6f or whether an instructor must teach that part too).

### 2. Instructor verification wording is slightly stricter than intended · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req7/index.md:81` "7d: How do you check the instructor? | Ask who taught the class and for which organization. A card or a word from the instructor is plenty."
- Dana: Saying "a card or a word from the instructor" makes it sound like I have to ask the kid for a certificate or a note from their school gym teacher before I can pass them. If the Scout's own answer about who taught the class is enough, say that plainly so I don't hold up a sign-off waiting on paperwork.
- Change: Replace `"A card or a word from the instructor is plenty."` with `"The Scout's answer is enough; you don't need a card or a note, though either is fine if they have it."`

### 3. Wiggling toes checks motor function, not feeling · polish
- Where: `hugo/content/merit-badges/first-aid/counselor/req8/index.md:62` "A shoe can stay on: loosen the laces, and check feeling by asking them to wiggle their toes."
- Dana: Wiggling toes checks movement (motor), not feeling (sensation)—a patient can still move their toes while having numbness or tingling from a tight splint or swelling. It's a tiny fix that keeps the distal neurovascular check clinically accurate.
- Change: Replace `"and check feeling by asking them to wiggle their toes."` with `"and check feeling and movement by asking if their toes feel numb or tingly and whether they can wiggle them."`

## What worked
- The updated cold-exposure chest pain guidance is clinically sharp and safe (`hugo/content/merit-badges/first-aid/counselor/req11/index.md:27`: `"Someone with asthma who's wheezing can use their own inhaler, but chest pain or pressure is treated as a heart attack."`).
- Calling out the provider-card versus instructor-card distinction directly saves working clinicians from violating the CPR teaching rule (`hugo/content/merit-badges/first-aid/counselor/req7/index.md:79`: `"7d: You're a nurse or paramedic with a current provider card | A provider card isn't an instructor card. Someone with an instructor card does the teaching."`).
- Grouping the judgment calls and linking all six pamphlet-difference sections from the overview makes night-before prep much faster (`hugo/content/merit-badges/first-aid/counselor/_index.md:88`: `"The pages for [3](req3/), [4](req4/), [6](req6/), [7](req7/), [11](req11/) and [13](req13/) list the ones most likely to come up."`).

## Blind spot, set aside
- Wanting the 7b aspirin note (`req7/index.md:70`) to insist that Scouts specify *chewing* non-enteric-coated aspirin rather than swallowing it — the Red Cross wording accepts "chew or swallow," and a paramedic's pharmacology standard shouldn't become an extra bar for a 12-year-old.

## Still unanswered
- Until #363 is written and linked from `_index.md`, how do I handle the blue card or Scoutbook connection before the first session and when signing off partials?
- If a Scout took a hands-only CPR class from a certified instructor, am I allowed to teach them rescue breaths myself for 6e and 6f, or does 7.0.1.1 require a CPR instructor for that too?
