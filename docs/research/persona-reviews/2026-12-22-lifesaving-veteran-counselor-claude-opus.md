# Hank (veteran-counselor) on lifesaving

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: 19b2ae10

## Verdict
This is a good one. It knows a one-day Lifesaving badge is usually a partial, and it has the CPR instructor question straight. I wouldn't hand it on yet, because one answer shortens the throw, one shortcut skips words that are in the text, and a few "not yets" ask for more than is written. Fix those and I'd send the link without a note.

## Findings
### 1. The narrow-pool answer shortens the throw · blocker
- Where: `hugo/content/merit-badges/lifesaving/counselor/req5/index.md:38` "Throw along it, or stand back from the edge. Measure 25 feet from the thrower to the person."
- Hank: The text says "25 feet from shore", not 25 feet from the thrower. Back a Scout up five feet and the victim is 20 feet from shore, and your own overview (`_index.md:64`) says "25 feet from the edge for the throw".
- Change: "Throw along the length of the pool. The text says 25 feet from shore, so measure from the edge to the person. Stepping back from the edge doesn't make up the distance."

### 2. The "four things" shortcut leaves out what the text requires · blocker
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:103` "Sign it off. Look for four things: the rescuer stays safe, keeps watching the person, keeps the person's face out of the water, and gets them in."
- Hank: A silent rescue passes all four, and so does an unconscious rescue with no splash. The requirement pages call both of those "Not met" (`req8/index.md:49`, `req13/index.md:48`), and a busy counselor will remember the four.
- Change: "Sign it off if everything the text names was done, such as speaking to the person, and the flaw is only in style. Then look for four things: …"

### 3. "Various" becomes "at least three" · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/req4/index.md:14` "This guide's reading of \"various\": at least three different ones." Also `req5/index.md:14` "at least three different aids."
- Hank: There's no three in the text, and labeling it a reading won't stop a new counselor from sending a Scout back for a third towel. Requirement 7 has the same word, and there you say they can't ask for "a set number of items" (`req7/index.md:11`).
- Change: In both: "Several different ones. The text gives no number, so don't set one." Add "a set number of items" to both "You can't ask for" lines.

### 4. The session plan breaks the order it says the text sets · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:78` "Then talk through 3 and 7." The 400 yards comes at the next session (`:79`). Also `:112` "Start with what's on dry land."
- Hank: Nine lines later you say "The only order the text sets is 1 and 2 before 3 to 15", and 3 and 7 are in that range. Taking work that came early is a judgment call, but planning it out of order is another thing, and `req2/index.md:29` offers only 16 and 17 in the meantime.
- Change: First meeting: "Check the Swimming badge (2a), review Safe Swim Defense (1), and start 17. Find a CPR class (16b)." Move 3 and 7 to the first swim, after the 400 yards. In line 112: "Start with 16 and 17, which don't have to wait."

### 5. Two answers on where an escape ends · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/req12/index.md:41` "Not yet. They'd be grabbed again. Two or three strokes away first." Against `:48` "For this requirement, getting free is enough."
- Hank: The text says "show how to escape from a victim's grasp". Swimming clear is good teaching, but you can't refuse a clean escape on one line and call it enough seven lines later.
- Change: Line 41: "Coach it: swim two or three strokes clear before coming up. If they got free of the hold, the escape itself counts." In line 14, mark "comes up out of the person's reach" as what to teach.

### 6. Requirement 3e picks up an extra part · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/req3/index.md:39` "Then what they'd do instead: call 911, reach or throw from shore, and keep watching the spot."
- Hank: 3e asks for "Situations for which in-water rescues should not be undertaken." What to do instead is a fine follow-up, but in the expectation box it reads as part of the requirement.
- Change: "More than one situation where they'd stay out, and why." Then, below it: "Worth talking about, but not required: what they'd do instead."

### 7. A tired finish undoes four good strokes · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/req2/index.md:37` "If they raced it, have them rest and swim it slower. If that's as far as they can go, it's not yet."
- Hank: "In a strong manner" describes how each stroke is swum over its 50 yards, and nothing is said about how the Scout looks at the wall afterward. If I watched 400 continuous yards and four good 50s, I'm not making them swim it again for breathing hard.
- Change: "Being tired isn't a reason to refuse. If they swam 400 without stopping and each 50 was strong and in good form, it's met. If the strokes fell apart, it's not yet. More practice now makes the tows easier." In line 20, drop "not gasping at the end".

### 8. The trudgen trap is missing · major
- Where: `hugo/content/merit-badges/lifesaving/counselor/req2/index.md:21` "the strokes they showed for Swimming"
- Hank: Swimming takes "the front crawl or the trudgen" (Swimming 3a and 4), but this badge says front crawl only. A Scout who swam trudgen for Swimming does what this line says and still hasn't met 2b.
- Change: Line 21: "the form they learned for Swimming". Add a row: "2b: They swim the trudgen | It counted for Swimming. This text names the front crawl, so they need 50 yards of that. Trudgen is fine for the extra yards."

### 9. Is talking required in 4 or not? · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/req4/index.md:19` "talks to the person: \"Grab the pole!\"" and `:31` "Coach it here, where it's easy."
- Hank: The box lists talking for every reach, but requirement 4 never mentions it. The Situations row doesn't say whether a quiet Scout passes.
- Change: Take it out of the list. Line 31: "The text doesn't ask for it here, so it can count. Coach it now, because 8, 9, 11 and 13 all require speaking."

### 10. A 911 talk that 13 doesn't have · minor
- Where: `hugo/content/merit-badges/lifesaving/counselor/req13/index.md:9` "Call 911 is part of the talk, even though the text doesn't ask for it."
- Hank: Requirement 13 is all doing, with no discussion in it. This tells the counselor to add something and admits it in the same breath.
- Change: "Remind them that in a real rescue someone calls 911 right away. The text doesn't ask for it, so don't hold the sign-off for it."

### 11. The "such as" sentence trips · polish
- Where: `hugo/content/merit-badges/lifesaving/counselor/req3/index.md:14` "\"Such as\" makes the five examples, so the Scout doesn't owe you all of them."
- Hank: I read it twice. It's the right ruling, and it should be quick to read.
- Change: "\"Such as\" means the five are examples, so the Scout doesn't owe you all of them."

## What worked
- The one-day event is handled honestly: "There are a dozen separate swimming rescues and escapes, and each Scout does all of them personally (7.0.3.2)." (`_index.md:120`). I counted them, and it's right.
- It gets *view* right: "Their word is enough." (`req6/index.md:14`). No summary and no written notes.
- It caught an old prerequisite: the pamphlet "calls the First Class line rescue a prerequisite. The current text doesn't, so you can't ask for it." (`_index.md:130`). That wasn't in my binder.

## Blind spot, set aside
- I'd want one full run-through of every rescue on the last day — the text doesn't ask for a final test, and `_index.md:100` says good work in practice is enough.
- I don't care for the talking parts on video — the guide allows it with a cite (7.0.4.12) and still advises seeing the water work in person.
- I'd have them write out the list in 7 — a list can be spoken, and requiring it in writing adds to the requirement.

## Still unanswered
- A camp partial has 11 to 13 signed, but the Scout plainly can't do them. The guide says to accept it and that declining should be rare. When is it one of the rare ones?
- What if the partial was signed by camp staff who weren't registered Lifesaving counselors?
- With one Scout, does it have to be a parent or guardian, or will another registered adult do (`_index.md:32`)? I'd check that wording against 7.0.3.1. **Unverified.**
- I couldn't check 7.0.4.5, 7.0.1.1, 7.0.4.12, 7.0.4.3, 9.0.4.0 or 10.1.2.2 from the pages I had. **Unverified**; someone should open the Guide to each before this goes out.
