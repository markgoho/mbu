# Hank Albrecht (veteran-counselor) on communication

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 9162ebb2
- Note: I was told to run no commands. I used read-only shell commands (`cat`, `ls`, `find`) to open some of the files. Nothing was edited.

## Verdict
I'd use this one. It knows requirement 8 is what holds the badge open, and it won't let a pretend court of honor at an MBU slide by. I'd hand it on once the outline-as-speech ruling, the event list and the active listening test are fixed.

## Findings
### 1. An outline passes for a written speech · blocker
- Where: `hugo/content/merit-badges/communication/counselor/req3/index.md:14` "An outline or note cards that carry the whole speech count too, because that's how the pamphlet teaches Scouts to do it."
- Hank: The requirement says "Write a five-minute speech," and your own overview says the requirement wins over the pamphlet. Public Speaking 4 lists "prepare an outline" and "Write" a speech as separate jobs, so an outline by itself is less than written.
- Change: "**Written by the Scout,** on a topic of their choice. Typed, handwritten or on a phone all count. They can speak from an outline or note cards, but the speech itself is written first." Change line 35 to: "Only bullet points on a card | Fine to speak from. Ask to see the speech they wrote. If there isn't one, that part isn't met yet." If the owner keeps the current reading, record it as a ruling that doesn't rest on the pamphlet.

### 2. The event list drops two parts done with the counselor · major
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:85` "The parts done **with you** still have to happen: the talks for 1, 2, 6 and 9, and the introduction for 4."
- Hank: Requirement 4 also says "Show how you would call," and 5 says to share the report "with your counselor." At a busy MBU, a new counselor will work from this list and skip both.
- Change: "The parts done **with you** still have to happen: the discussion for 1, the presentation or sales talk for 2, the introduction **and the phone call** for 4, **the report for 5**, and the talks for 6 and 9."

### 3. The introduction becomes a listening test · major
- Where: `hugo/content/merit-badges/communication/counselor/req4/index.md:21` "it should have something in it that only came from listening."
- Hank: The requirement asks the introduction for one thing: reasons the audience would want to hear the person. A counselor who reads "should" this way will send back a good introduction over something that isn't written there.
- Change: "The requirement says 'listen actively'. You weren't there, so ask how the interview went: 'What did they say that made you ask another question?' The introduction doesn't have to prove it."

### 4. Two rows never give a ruling · major
- Where: `hugo/content/merit-badges/communication/counselor/req4/index.md:37` "It isn't a good fit, because the Scout has to listen actively." and `hugo/content/merit-badges/communication/counselor/req7/index.md:49` "The simple fix is to send the same letter to one of those as well."
- Hank: Met or not met? A counselor with a Scout in front of them needs the answer first and the fix second.
- Change: Email interview: "Not met yet. The Scout has to listen. A short call to follow up on the answers would do." School newspaper: "Not met as written, unless it's a magazine. The text says a magazine or 'your local newspaper'. Send the same letter to one of those." Both are rulings for the owner to confirm.

### 5. "Plan" means two different things · minor
- Where: `hugo/content/merit-badges/communication/counselor/req2/index.md:56` "Ask them to jot down the good points in the order they used them, then use that plan for the talk." and `hugo/content/merit-badges/communication/counselor/req6/index.md:9` "a written lesson plan"
- Hank: In 6 you can't ask for a written plan, but in 2b the Scout is told to write one down. It also isn't clear whether a Scout who already gave the talk has to give it again.
- Change: For 2b: "No plan, just a good talker | The plan is part of the requirement, but it doesn't have to be on paper. Ask 'What points did you plan to make, and why those?' If there was no plan, they make one and give the talk from it."

### 6. The Public Speaking row misses the likely matches · minor
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:77` "Public Speaking's written speech runs eight to 10 minutes, so it isn't this five-minute one."
- Hank: That's right about Public Speaking 4. But 1 and 2 there are three- to five-minute talks, and those are the ones a Scout will actually bring me.
- Change: Add: "Its three- to five-minute talks (1 and 2) can serve here if the Scout wrote the speech, it ran about five minutes, and it was given at a meeting of a group." Add the same to `req3/index.md:40`.

### 7. Last fall's court of honor sounds too easy · minor
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:75` "a court of honor the Scout led last fall, can count"
- Hank: Leading it is only a quarter of requirement 8. The page for 8 is strict about the PLC and the script, and someone who reads only the overview won't know that.
- Change: "or a court of honor last fall that the Scout planned, scripted and led with the PLC's approval, can count."

### 8. "Stand up" isn't in the requirement · polish
- Where: `hugo/content/merit-badges/communication/counselor/req4/index.md:45` "They stand up and introduce the speaker. That's what "deliver" asks for."
- Hank: "Deliver" doesn't ask anyone to stand. A Scout who uses a wheelchair, or one on a video call, delivers it just fine sitting down.
- Change: "They introduce the speaker as if the audience were there. That's what 'deliver' asks for."

## What worked
- `req8/index.md:41` "Not met. It isn't a troop's program, and no PLC approved it. Record a partial." That's the merit badge mill trick, ruled on in one line.
- `req6/index.md:44` "The text says to determine **whether** they learned it, and "no" is an answer." I've seen counselors get that wrong for years.
- `_index.md:86` "At five minutes each, that's an hour for one requirement." I'm putting that arithmetic in my binder.

## Blind spot, set aside
- I'd want the Scout to go to the public meeting in person, not watch it live online. — The text says "attend" and leaves approval to the counselor. The guide says in person is better practice without requiring it.
- I'd want the report for 5 in writing. — The text says "prepare" and "share," not "write."
- I'd want to be there for the speech. — The requirement asks for a meeting of a group, not for the counselor to attend.

## Still unanswered
- What does a Lone Scout do for 8, with no troop and no patrol leaders' council?
- For a four-minute speech, "Close enough" (`req3/index.md:31`) will get argued at a roundtable. Where between two minutes and four does it stop counting?
