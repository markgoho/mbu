# Hank Albrecht (veteran-counselor) on swimming

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 2129abc5

## Verdict
This one knows the pool: depth, the wall, the racing breaststroke, the partial from camp. I'd use it, and I'd hand it on once four rulings are fixed, because in those spots it isn't "as written, no more and no less." The worst is the group session on 1b, which would have a new counselor signing blue cards for Scouts who covered three concerns out of ten.

## Findings
### 1. Group session on 1b lets a Scout through on a few of the ten · blocker
- Where: `hugo/content/merit-badges/swimming/counselor/req1/index.md:86` "give one health concern to each pair to explain to the rest. Then ask each Scout about a few that weren't theirs."
- Hank: Line 22 of the same page says "'Including' means all ten count," and then this row signs off one plus a few. That's how a merit badge mill works, and every Scout has to do it personally (7.0.3.2).
- Change: "Good for both parts. Pairs can each start one health concern, but every Scout has to join in on all ten (7.0.3.2). Keep a checklist by name, and pick up what a Scout missed before you sign 1b."

### 2. The disability row trims the requirement · major
- Where: `hugo/content/merit-badges/swimming/counselor/req3/index.md:49` "Judge the parts of the stroke their body can make."
- Hank: That tells a counselor to drop the parts a Scout can't do, which is changing the requirement. The overview says the opposite at line 120: "The requirements themselves can't be changed."
- Change: "How the Scout moves in daily life is how they do it here (10.1.2.2), so the stroke may look different. It still has to be that stroke, in good form for how this Scout moves. If they can't do one of the five, don't skip it: see [Different Scouts](/merit-badges/swimming/counselor/#different-scouts) for the other badges and the council's alternative."

### 3. 7c makes a Scout start over for resting · major
- Where: `hugo/content/merit-badges/swimming/counselor/req7/index.md:44` "If they need a long rest, start over when they're ready."
- Hank: Requirement 4 says "continuously" and 7c doesn't, so wiping out good dives over a rest is adding to it. It also pushes a tired kid to hurry back under, on the page that warns about blackouts.
- Change: "Fine, and safer. The text sets no limit on the rest between dives. Let them breathe calmly until they're ready, then carry on with the count."

### 4. Work done before the swimmer test is waved through · major
- Where: `hugo/content/merit-badges/swimming/counselor/req2/index.md:41` "Your call. The text expects the test first. If you'd have been happy with the work in the other order, you can accept it now, once they've passed."
- Hank: The text doesn't "expect" it, it says "Before doing the following requirements, successfully complete" the test. No topic is cited for the discretion, and I'd get an argument over this at roundtable.
- Change: "The text says the test comes **before** 3 to 9, so give it first. If something was done out of order, give the test now, then have them show or explain that piece again. If they have the skill, it's quick." If the owner keeps the discretion, label it "This guide's reading" and limit it to the talks (6d and 9).

### 5. No minimum crew for the commonest case · major
- Where: `hugo/content/merit-badges/swimming/counselor/_index.md:48` "That includes a Scout who comes alone with a parent. Plan who the buddy is before the day."
- Hank: Most of my Scouts come one at a time with a parent, and this table asks for a person in charge, rescuers, a lookout and a buddy. A new counselor can't tell from it how many people to line up, or which jobs can double.
- Change: Add a row: "One Scout and a parent | Book a pool with lifeguards on duty, which covers the rescuers. Bring a buddy who has passed the swimmer test, and a lookout who isn't you while you're teaching or judging. For 5b you also need a helper and a practice victim." Check whether the parent can be the lookout, and say so.

### 6. 5a's rank overlap is missing · minor
- Where: `hugo/content/merit-badges/swimming/counselor/_index.md:91` "A line rescue done for First Class | It uses the same rescue as 5b."
- Hank: Good catch on First Class, but the reaching and throwing rescues in 5a are also done for Second Class, as I recall it (**unverified** here). Scouts will ask about that one just as often.
- Change: Check the current rank requirements, then widen the row: "Rescues done for a rank | Second Class covers the same ground as 5a, and First Class the same as 5b. Where the text matches, you can accept it once you're satisfied they remember it (4.2.3.6)."

### 7. Who may counsel this badge comes too late · minor
- Where: `hugo/content/merit-badges/swimming/counselor/_index.md:53` "Your own background matters too. The Guide asks Swimming counselors for current or past certification as an aquatics instructor"
- Hank: This is the first thing I'd ask a new Swimming counselor, and it sits in a paragraph under a table about lookouts. "Matters too" makes it sound optional.
- Change: Make it the first watch-out: "**Check that you qualify.** Swimming counselors need current or past certification as an aquatics instructor from Scouting America, or as an instructor from the American Red Cross or YMCA, or similar experience your council approves (7.0.1.1)."

### 8. The tender stands, then sits · minor
- Where: `hugo/content/merit-badges/swimming/counselor/req5/index.md:32` "stands braced, and pulls both in steadily"
- Hank: Line 72 says "sitting or kneeling with feet braced, helps a lot." A literal-minded counselor will refuse the kid who sat down.
- Change: Line 32: "feeds out the line without tangles, braces (standing, kneeling or sitting), and pulls both in steadily"

### 9. The site's own history in a ruling · polish
- Where: `hugo/content/merit-badges/swimming/counselor/req5/index.md:66` "An older version of our Scout's guide described it as a throw, so a Scout may arrive with that idea."
- Hank: I don't need to know what your website used to say. The first two sentences settle it.
- Change: Delete that sentence.

## What worked
- The booking advice is worth a page in my binder: "**Clear water 7 to 10 feet deep** does everything."
- It holds the line where counselors get soft: "They can do it from kneeling, but not standing | Not yet. The text says 'standing'. Record the partial and keep practicing."
- It catches the pamphlet arguing with the requirement: "The requirement says 'in any order', and that wins."

## Blind spot, set aside
- I'd want written notes on the ten health concerns — the verb is "discuss", and a worksheet can't be required (7.0.4.8).
- I don't care for doing 1, 6d and 9 on video — the guide cites 7.0.4.12, which allows it with cameras on and a parent present.
- I'd have every Scout recite the eight points of Safe Swim Defense — 1a says "review", so that would be adding to it.

## Still unanswered
- With one Scout, can the parent be the buddy or the lookout, and does the parent need to pass the swimmer test to do it?
- 6c doesn't say "in the water." If a Scout has shown HELP and huddle properly on deck, may a counselor accept it, or does the guide's reading settle it?
- If a camp partial is more than a year old, does the Scout need a new swimmer test only to go back in deep water, or does requirement 2 itself stay signed?
