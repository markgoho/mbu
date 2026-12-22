# Dana Reyes (new-subject-expert) on swimming

- Model: Gemini Neon (Medium), Harness: agy
- Commit: 2129abc5
- Expertise: Aquatics director and American Red Cross Water Safety Instructor (15 years teaching strokes, lifeguarding, and water safety).

## Verdict
I would use this guide to prep for my water sessions—the stroke breakdowns, safety watch-outs, and "You can't ask for" lines save me from over-testing the kid. I wouldn't hand it to another brand-new counselor without a quick phone call first, though, because it never explains how blue cards, Scoutbook, or partials work, and it leaves a few safety and standard calls fuzzy. Once those gaps are tightened up, it's a five-minute read I'd keep in my pool bag.

## Findings

### 1. Blue cards, Scoutbook, and how to record a partial are never explained · major
- Where: `hugo/content/merit-badges/swimming/counselor/_index.md:93` "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: I've never seen a blue card and I don't know what Scoutbook looks like, so telling me to "record a partial" doesn't tell me what I actually sign, when I sign it, or whether the Scout is supposed to bring paperwork from their Scoutmaster. I don't want to look clueless in the first meeting.
- Change: Add a short "Paperwork" block in `_index.md` (or link to a general `/counselors/` page that explains it): "The Scout's unit leader (Scoutmaster) gives them a signed blue card or starts the badge in Scoutbook before you begin. When a Scout finishes a requirement, initial and date it on the blue card (or mark it in Scoutbook)—that's a **partial**. When every requirement is done, sign the card to complete the badge." (Verify exact unit-leader/Scoutbook procedure against the Guide to Advancement—unverified.)

### 2. Safe Swim Defense's eight points aren't listed, yet 1a tells me to teach the rule names · major
- Where: `hugo/content/merit-badges/swimming/counselor/req1/index.md:78` "\"Someone checks the bottom first\" is the safe-area rule in plain words. Tell them the name."
- Dana: I'm new to Scouting, so I don't have the eight Safe Swim Defense rule names memorized, and the overview only lists six of them under casual labels. If I'm prepping the night before, I shouldn't have to click out to scouting.org just to find out what the eight points are called.
- Change: Add a compact bulleted list of all eight official Safe Swim Defense points right above "What to listen for in 1a" in `req1/index.md` (and match those names in `_index.md` under "Before anyone gets in").

### 3. Staffing a one-Scout session under Safe Swim Defense isn't worked out · major
- Where: `hugo/content/merit-badges/swimming/counselor/_index.md:44` "A buddy for everyone | That includes a Scout who comes alone with a parent. Plan who the buddy is before the day."
- Dana: One Scout emailed me with a parent copied, and I'm trying to do the headcount: I can't be the lookout while I'm teaching, so the parent has to watch from deck—which leaves nobody in the water to be the Scout's buddy, let alone the helper and practice victim for 5b. Tell me who can legally fill each role when only one kid signs up.
- Change: Add a short "If you're working with one Scout" note under "Before anyone gets in" in `_index.md` spelling out who can serve as buddy, lookout, helper, and practice victim (for example, whether the counselor can be the Scout's buddy, whether a parent/sibling who passes the swimmer test can fill in, or recommending pairing up with another Scout from the troop for the water days).

### 4. Requirement 2 contradicts the overview on whether the swimmer test must come first · major
- Where: `hugo/content/merit-badges/swimming/counselor/req2/index.md:39` "They did some of 3 to 9 before the test | Your call. The text expects the test first. If you'd have been happy with the work in the other order, you can accept it now, once they've passed."
- Dana: The overview (`_index.md:71`) told me the swimmer test is the one order the requirement text sets, and Evaluating Requirements says "as written, no more and no less." Telling me here that it's "your call" to waive the order leaves me unsure what the real standard is.
- Change: Reconcile `_index.md:71` and `req2/index.md:39`. Either state clearly that because requirement 2 says "Before doing the following requirements," water work in 3–8 must be done after passing the swimmer test (while noting 1 and 9 are dry-land talks, or citing the exact Guide to Advancement rule if counselors truly have discretion to waive "before").

### 5. Breaststroke "Not yet" treats the pamphlet's preference as a requirement rule · major
- Where: `hugo/content/merit-badges/swimming/counselor/req3/index.md:43` "3d: A racing breaststroke | Not yet. The pamphlet says a \"vigorous, bobbing stroke as used in competition\" isn't good form for this badge."
- Dana: The requirement text just says "Demonstrate the breaststroke using good form," not "recreational resting breaststroke as described in the pamphlet," and elsewhere the guide tells me the requirement text beats the pamphlet. Asking me to hold back a swim-team kid whose competitive breaststroke is technically clean blurs the line between official requirement and the site's advice.
- Change: Clarify in `req3/index.md:43` whether holding back a racing breaststroke is a requirement rule or this guide's reading of the pamphlet—for example: "This guide's reading: the pamphlet teaches a resting breaststroke with a long glide rather than a 'vigorous, bobbing stroke as used in competition.' Ask a swim-team Scout to show a controlled, gliding breaststroke; if you accept clean competitive form, note that the requirement text itself only asks for 'good form.'"

### 6. Line rescue step 3 puts the rescuer behind the victim without explaining how to stay out of reach · major
- Where: `hugo/content/merit-badges/swimming/counselor/req5/index.md:48` "The rescuer swims out, watching the victim, goes around and behind them, and gets the line into their hands."
- Dana: In water rescue, swimming right up to a panicked swimmer empty-handed to put a rope in their hands is how you get grabbed, which clashes with "stays out of the victim's grasp" right above it. If the idea is to arc around them so the trailing line sweeps into their reach—or to push them a rescue float on the line—say that explicitly.
- Change: Replace step 3 in `req5/index.md:48` with: "3. The rescuer swims out watching the victim, stays out of arm's reach, and gets the line to them—either by swimming in an arc so the line sweeps within the victim's reach, or by pushing a float attached to the line—while calling 'Grab the rope!'"

### 7. Jellyfish sting guidance accepts rubbing alcohol without flagging that it is outdated · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req1/index.md:66` "What goes on a jellyfish sting | The pamphlet: vinegar, alcohol, or a baking soda paste."
- Dana: Current Red Cross first aid warns against putting alcohol on a jellyfish sting because it can trigger unfired nematocysts to release more venom. I'm fine not penalizing a Scout who read it in the pamphlet, but putting "Accept either answer" without flagging that alcohol is outdated could mislead a kid.
- Change: In `req1/index.md:66`, add one sentence: "Don't penalize a Scout who cites the pamphlet, but let them know current Red Cross guidance advises against alcohol (which can trigger more stinging cells) and recommends vinegar or hot-water immersion instead."

### 8. Safe Swim Defense training and the health history form aren't linked or named · minor
- Where: `hugo/content/merit-badges/swimming/counselor/_index.md:41` "An adult 21 or older who took Safe Swim Defense training in the last two years and accepts responsibility for the swim."
- Dana: I took Youth Protection Training when I registered, not Safe Swim Defense, and I don't know where to take it or how long it takes. Same for "health history" (`_index.md:45`)—is that a specific Scouting form I need to ask the parent for before pool day?
- Change: In `_index.md:41`, note where to take Safe Swim Defense (e.g., online through Scouting America's training portal, if accurate—unverified) and in `_index.md:45`, name the form the person in charge collects (e.g., the Annual Health and Medical Record, if that's what Safe Swim Defense requires—unverified) or say clearly that a parent-signed health note is enough.

### 9. "First Class" is unexplained jargon, and verifying an earlier swimmer test isn't explained · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req2/index.md:38` "They passed it at camp, or for First Class | Accepting earlier work is your call if they did it as a registered Scout (7.0.0.3), and this guide suggests you do."
- Dana: I don't know what "First Class" is or how I'm supposed to verify that a Scout actually passed a swimmer test within the last year before I let them into deep water. Since Safe Swim Defense makes swimmer status a safety rule, I need to know what proof to look for.
- Change: Add "(a Scouts BSA rank)" after "First Class" on first mention (`_index.md:86` and `req2/index.md:38`), and add one line on how to confirm a prior swimmer test (e.g., a signed rank requirement in the Scout's handbook/Scoutbook, a camp swim card, or confirmation from their unit leader—or just retesting on the spot if there's any doubt).

### 10. Swimmer test jump says "no pushing off the bottom" without addressing 7-to-8-foot pools · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req2/index.md:26` "The jump | They go right in, come up, and swim. No ladder, no dive, and no pushing off the wall or the bottom."
- Dana: When a five-foot-tall kid jumps feetfirst into a seven- or eight-foot pool, their toes will almost always tap the bottom before they level off. Saying flatly "no pushing off the bottom" could make a new counselor restart a Scout who simply touched bottom on entry.
- Change: Change `req2/index.md:26` to: "They go right in, level off, and start swimming—no ladder, no dive, and no pushing off the wall or springing off the bottom to gain momentum. Lightly touching the floor on a feetfirst jump in a 7- or 8-foot pool is normal."

## What worked
- `hugo/content/merit-badges/swimming/counselor/_index.md:31` "If merit badge counselor is your only registration, you aren't one of those two: you need two **others**" — I would have assumed I counted as one of the two adults, so catching this before I booked a group session is huge.
- `hugo/content/merit-badges/swimming/counselor/req1/index.md:55` "If someone goes still underwater, get them out, call 911, and start CPR with breaths if they aren't breathing." — Getting rescue breaths right for hypoxic/drowning arrest (instead of hands-only CPR) immediately built my trust in the medical content.
- `hugo/content/merit-badges/swimming/counselor/req7/index.md:35` "One or two breaths before going under, never a run of fast, deep ones. Stop a Scout who does that and explain why: it can cause a blackout." — Calling out shallow-water blackout right on the surface-dive page, and allowing a few calm breaths between dives in 7c (`req7/index.md:45`), is exactly what I teach as an aquatics director.

## Blind spot, set aside
- I wanted to require the Scout to show sidestroke on both sides and hold a clean rhythmic breathing pattern for a full 25 yards on front crawl in requirement 3 — set aside because "good form" doesn't require both sides or a set distance, and I can't raise the standard to my WSI/swim-team bar.
- I wanted to time the Scout in the HELP and huddle positions for a minute in 6c to make sure they can stay stable — set aside because requirement 6c sets no time, and adding one would violate "as written, no more and no less."
- I wanted to have the Scout demonstrate first aid skills in 1b rather than just talk through them — set aside because the verb is *discuss*, not *demonstrate*, and discussing isn't a lecture-and-quiz or a practical exam.

## Still unanswered
- What do I actually do with the Scout's blue card or Scoutbook account at the first meeting, after a partial, and when I sign off the finished badge?
- Where do I take Safe Swim Defense training before our first pool day, and how long does it take?
- If I have an active Red Cross Water Safety Instructor certification, do I still need to file anything with the council before I counsel Swimming, or was that already checked when I registered?
