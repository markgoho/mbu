# Ines Okafor (progressive-educator) on cycling

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: f9ba4fbf

## Verdict
I'd use this guide and hand it to the volunteers I train: it starts from what the Scout has already done, turns "Not yet" into a next move, and lets the counselor learn alongside the Scout. I'd tell them to read requirements 1, 2 and the trail rules first, because those pages model how to teach, and to bring their own questions to requirements 4, 5 and the road test, which still read as checklists. With that one caveat it's a guide I'd recommend without hesitation.

## Findings

### 1. The skill pages list what to look for and never open a question · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req5/index.md:20` "Mounting | Brakes held so the bike doesn't roll. A leg over, then one pedal up and ready."
- Ines: This table, the ones in requirement 4, and the road-test table in 6a1 tell me what to look for and never ask anything of the Scout; the only question on requirement 5 is the finger-count scan check, which is a test rather than a conversation. You start requirements 1, 2, 3 and the trail rules from an open question, and those pages show how much better that works — here the Scout's own experience of riding never gets into the room.
- Change: Add an **Ask** line to each:
  - 4: **Ask:** "When did your bike last let you down? What did you notice first, and what would you check now?"
  - 5: **Ask:** "Which part of riding feels least steady to you? Show me, and tell me what makes it hard."
  - 6a1: **Ask:** "Ride this street in your head. Where would you rather not be, and what will you do there?"
  Keep the Situations rows as follow-ups.

### 2. "Borrow one" cuts against the adaptive cycles the overview allows · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req4/index.md:84` "4c: The bike has no derailleur | The text names derailleurs, so they need another bike for that part. Borrow one."
- Ines: The overview says a handcycle, recumbent or tricycle is a fine manually powered cycle, but a Scout whose everyday adaptive cycle has no derailleur (or is single-speed in requirement 5) is simply told to borrow one. For that Scout borrowing a standard bike may be impossible or unsafe, and the counselor gets no sign of the route you already wrote for this.
- Change: Add: "If the Scout rides an adaptive cycle and can't borrow one with a derailleur (or with gears), don't press it; see A Scout with a disability (overview) and take 4c (or 5's shifting) to the council advancement committee." Put the same pointer on `req5/index.md:42`.

### 3. "Different Scouts" draws age only for the younger Scout · minor
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:122` "**A younger Scout.** Short sessions, and short rides first. Small hands may struggle with a tight tire: coach as much as you like, but the Scout does it."
- Ines: You list the quiet, the nervous, the strong and the disabled, but the only age note is for the younger Scout. A 17-year-old who has never ridden much, or who reads slowly or loses focus, has nothing to look up, though you want this to work for an 11-year-old and a 17-year-old alike.
- Change: Add two bullets:
  - **An older Scout new to riding.** Same bar, but let them set the routes and the pace, and ask what they want out of the badge rather than prescribing short sessions.
  - **A Scout who reads slowly or loses focus.** Say each part aloud and let them show it; the ride report can be told to you (6).

### 4. The Scout never assesses their own work · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req5/index.md:46` "They can do everything except one | Work on that one. Record the rest as you go, so nothing has to be repeated."
- Ines: The record is yours, and at no point on the skills pages does the Scout judge their own riding. Self-assessment is where feedback starts to move learning forward, and here it is left out of the conversation.
- Change: Put a question before the verdict: on 5, "Before I tell you, which one felt best, and which would you change?"; on 6a1, "Before I say how that went, what would you keep and what would you do differently?" Then say what you saw. The record stays yours; the thinking becomes shared.

### 5. Nothing for the Scout who wants more · minor
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:125` "The talk can go further: "How would you lead a group of new riders on this road?" Don't make the sign-off depend on it."
- Ines: This is the one place the guide assumes a Scout might want more than the bar, and it is reserved for the strong rider as an aside. A Scout who catches the cycling bug on the six rides finishes with a sign-off and nowhere to go, when your own Done asks that the Guide leave them wanting to know more.
- Change: Add a short optional "If the Scout wants more (never part of sign-off)" line or overview block, using threads already in the guide: read the League's Rules of the Road (requirement 1, line 36), help at a community bike shop (overview line 112), enter or volunteer at a local tour (requirement 6, 6a3b), or teach a friend to check a bike.

## What worked
- `hugo/content/merit-badges/cycling/counselor/req1/index.md:9` — "Start with a ride they've already been on: what nearly went wrong? Most of 1a will come out of that story." Learning starts from the learner's own experience.
- `hugo/content/merit-badges/cycling/counselor/req1/index.md:81` — "1b: Quick answers with no detail | Hand over a first aid kit: "I slid on gravel. Here's my elbow." Naming the treatment isn't showing it." It separates recitation from understanding with something the Scout can do.
- `hugo/content/merit-badges/cycling/counselor/req2/index.md:52` — "You disagree about a law | Look at the source together. If you were wrong, say so." The counselor is a learner too, and the page models that.

## Blind spot, set aside
- The "You can't ask for" and "Expect" blocks on every page (e.g. `req1/index.md:11`, "**You can't ask for:** a first aid certificate…") read like the "met when" fences I mistrust; I'd rather let a willing Scout keep going. — Set aside: those restate Guide to Advancement 10.1.2.0, no more and no less, and they fence extras off sign-off, not off conversation (see `req4/index.md:99`, "Ask, "What will happen when you pump that up?"").
- I'd accept a Scout walking me through first aid (1b) without lifting a hand. — Set aside: the requirement says "Show that you know", which the site's verb rule treats as doing it while you watch; the guide already allows walking through where the steps are rest and water, not hands (`req1/index.md:27`).

## Still unanswered
- The overview says to pair Scouts up so "one works on the bike, the other reads the checklist, then they swap" (`_index.md:111`). What should the watching Scout be asked to notice and tell their partner, so the waiting half of the pair is learning too?
