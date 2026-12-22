# Ines Okafor (progressive-educator) on emergency-preparedness

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: fcb1f7ba

## Verdict
Yes, I would use this guide, and I would hand it on to the volunteers I train. Its best pages start from the Scout's own home and troop and make the Scout's thinking visible, and the Different Scouts section gives an 11-year-old and a 17-year-old something real to work from. I would add one margin note: where a Scout is doing rather than talking, or where two sources disagree, ask before telling.

## Findings

### 1. Show requirements get no opening question · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:94` "On these pages, an **Ask** line gives you a question to open the conversation. Requirements where the Scout shows you something don't have one."
- Ines: Showing is a performance; it doesn't by itself make thinking visible. The guide tells me I need no opening question for 4, 5 or 6, so a Scout can act out the steps — or recite the line in 4 — and I have nothing to open the reasoning with.
- Change: Delete the second sentence and add an **Ask** line to 4, 5 and 6. For 4: "Which of these four would you most likely meet in real life? What would you do first, and why?" For 5: "If you were lost with only what's in your pockets, which signal would you try first, and why?" For 6: "What would you change about that stretcher for a heavier person, or if you had one fewer helper?"

### 2. Where sources conflict, the guide has the counselor teach · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:91` "Accept either, and teach the newer one." and `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:104` "Accept either if it wouldn't hurt anyone, and teach the difference."
- Ines: At the exact moment a Scout's answer meets newer safety advice, the guide hands the thinking to me. That turns a genuine open question — which advice would you trust, and why? — into a lecture after the fact.
- Change: Accept either only after the Scout can say what the newer advice protects them from. Replace both lines with: "Accept either, then ask which the Scout would trust for their own family, and why. If they can't see the risk in the older advice, correct it and have them revise that row."

### 3. Two rows treated as proof of understanding the whole chart · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:106` "1b: The chart looks copied, or written by an AI tool | Don't accuse. Pick two rows and ask the Scout to talk you through them. If they can, it shows understanding. If they can't, it doesn't yet."
- Ines: A Scout who can explain two rows has shown understanding of two rows, not of ten emergencies. If those are the easy ones, a copied or AI-written chart can still pass as the Scout's own.
- Change: Sample rows from different sections, including one the Scout found hard, and ask: "Which row are you least sure about? Talk me through that one, and tell me why you put each action where you did." If any sampled row isn't theirs, have them rework those rows and show you again before signing off.

### 4. Safety corrections are told, not drawn out · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:46` "These are the points that keep someone alive, not a script. Correct the Scout if the answer goes against one."
- Ines: The reference points are useful, but "correct" is the whole method here. When a Scout is partway right, I want to ask what could go wrong with their answer before I fix it, so the correction comes from their thinking rather than mine.
- Change: Add one line: "Ask what could go wrong with the answer; if the Scout still doesn't see the danger, correct it and ask them to say the safer step in their own words."

### 5. "Not met yet" stops at the count · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:103` "1b: Eight emergencies | Not met yet. It says ten."; `hugo/content/merit-badges/emergency-preparedness/counselor/req5/index.md:63` "5a: Only two ways | Not met yet. It says three."; `hugo/content/merit-badges/emergency-preparedness/counselor/req8/index.md:59` "8a: Three services covered | Not met yet. It's all four."
- Ines: These rows give the gate and stop. When a Scout is one short, the formative move is a question that sends them back to think, not just a restatement of the number.
- Change: Add a next question to the rows that lack one. For example: "Which two more from the list are closest to home, and why?" / "Which missing signal would you add first?" / "Which of the four services would your troop most likely be asked for, and what would you need to learn?"

### 6. Age guidance stops at 1b · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:130` "**A younger Scout.** Start 1b with one emergency they know, such as a kitchen fire, and fill in all five aspects together. Then let them do the rest." and `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:135` "The bar to sign off is the same. Suggest a role in running the drill for 8d, or [Search and Rescue](/merit-badges/search-and-rescue/) next. Don't make the sign-off depend on it."
- Ines: The only concrete age scaffold is for 1b. An 11-year-old facing 7a's NIMS and ICS, 7b's community research or 10b's career research gets no entry point, and the 17-year-old gets only a recommendation to try another badge.
- Change: Add one concrete entry for each abstract task: for 7a, ask who is in charge at a school assembly or troop event and build the chain from there; for 7b, start with the town website and one adult they know; for 10b, start with a job they have watched someone do. For an older Scout, add a depth question such as "Where would your town's plan fail first, and what would you change?"

### 7. A guest "can teach" leaves the Scout listening · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:125` "A guest who isn't a registered counselor for this badge can teach but can't sign off (7.0.3.2)."
- Ines: Bringing in a firefighter or emergency manager is a gift, but "can teach" makes the Scout an audience. The learner should be the one asking and carrying the questions.
- Change: Replace with: "A guest can teach but can't sign off. Have the Scout bring two or three questions from 1b or 4 and show the guest what they've already worked out; the guest answers what the Scout couldn't find."

### 8. Conversations end once the Scout has met the requirement · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:94` "an **Ask** line gives you a question to open the conversation." and `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:29` "Pick a few and go deeper; you don't need to go through every box."
- Ines: The opening questions are strong, but once a Scout answers fully there is no planned follow-up that extends the thinking. "Go deeper" is the only invitation, and leaving the Scout wanting to know more is left to chance.
- Change: Add one optional extension question per requirement, marked as extra and not part of sign-off — for example, "What would you want to find out next about how your town handles this?" This keeps the fast reference intact while modeling a formative follow-up for a complete answer.

## What worked
- `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:36` "Accept any box the Scout can give a reason for. What you're looking for is five different ways of thinking, not the right label."
- `hugo/content/merit-badges/emergency-preparedness/counselor/req7/index.md:51` "Then ask them to say it their own way."
- `hugo/content/merit-badges/emergency-preparedness/counselor/req2/index.md:19` "**Ask:** "What did your family disagree about, or not know? What did you decide?""

## Blind spot, set aside
- "Telling you isn't enough" in 4 should accept a clear spoken explanation, because explaining is how I can tell the Scout understands — doesn't stand: the requirement's verb is *show*, and the guide cites 10.1.2.0 while already letting a phone-call rescue be acted out.
- The "You can't ask for" lists and terse "Not met yet" rows are too checklist-like and should be replaced by open prompts throughout — doesn't stand: those limits keep counselors from adding requirements, and the terse situations are the fast reference I undervalue.

## Still unanswered
- If a Scout can talk through the two sampled rows but not the other eight, is the 1b chart met, or should the Scout rework the rest with me?
- What is the planned extension question for a Scout who answers an Ask line fully and is ready to move on?
