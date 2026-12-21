# Hank Albrecht (veteran-counselor) on citizenship-in-the-community

- Model: claude-opus-5-6, Harness: claude
- Commit: 4c2c274e

## Verdict
This is close to as written, no more and no less, and it catches most of what I've watched go wrong on this badge. I'd use it, but I wouldn't hand it on until the approvals, the evidence for prerequisites and the double-counting rows agree with each other. Those are the three things a new counselor will get asked at their first MBU.

## Findings
### 1. The MBU row asks for evidence the requirement pages say you can't demand · major
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:64` "ask for some evidence they were done (7.0.3.2)"; `req3/index.md:33` "None is required. The Scout's word meets 3a"; `req7/index.md:45` "You can't require one."
- Hank: At the event table, one page tells me to ask for evidence and another says the Scout's word is enough. A new counselor will turn a Scout away for lacking a signed log and point to line 64.
- Change: "If the event lists them as prerequisites, ask each Scout what they did and when. A note or log helps, but you can't require one; if you have questions, check with an adult who was there (7.0.3.1). Still hold 3b, 4c and 7c's discussion with each Scout." If 7.0.3.2 does call for evidence at group events (**unverified**), say so in the req3 and req7 rows too.

### 2. No ruling on eight hours done without the counselor's approval · major
- Where: `req7/index.md:40` "If they had started the badge but hadn't met you yet, accepting the hours is your call (7.0.0.3)."
- Hank: 7c says "With your counselor's and your parent or guardian's approval, contact the organization", and this row never mentions approval. It's the commonest case on this badge: the Scout shows up with the hours done and nobody asked.
- Change: Add a row: "7c: The Scout contacted the charity or did the hours before you approved it | 7c needs your approval and a parent's, but doesn't say 'in advance'. If you'd both have approved the organization, you can approve it now. The hours still have to come from while the Scout was working on this badge."

### 3. After-the-fact approval is stated as settled · major
- Where: `req4/index.md:42` "If you and the parent would have approved it, approve it now."; `req5/index.md:24` "You can approve it now"
- Hank: I'd get an argument on this at roundtable. "With your counselor's… approval, interview" reads to plenty of us as approval first, and the row gives no topic number, so the new counselor has nothing to stand on.
- Change: Present it as a judgment and show the reasoning: "Your call. 3a says 'approved in advance'; 4b doesn't. If you and the parent would both have approved it, you can approve it now. For the next one, ask first." Use the same wording for 5 and 7c, and list it as a ruling.

### 4. The double-counting row is looser than the site's own rule · major
- Where: `_index.md:67` "The same public meeting can count here and for Communication, if the Scout does what each badge asks (4.2.3.6)."
- Hank: Your Evaluating page says one activity covers two requirements "Only if they match exactly and have the same purpose (4.2.3.6)." Communication wants notes and an objective report; this one wants the Scout to take a side. Same topic number, two different answers.
- Change: Read 4.2.3.6 again and make both pages say the same thing. My recollection is that the topic discusses public meetings for these badges (**unverified**). If it doesn't clearly allow this, write: "These two requirements ask for different things, so don't assume one meeting covers both. See 4.2.3.6."

### 5. How many places 2a needs is unclear · major
- Where: `req2/index.md:18` "look for two or more in each, where the community has them"; `req2/index.md:43` "The Scout can't locate what isn't there. The other places in the group are enough."
- Hank: The first line lets two parks cover 2a3. The second implies a trail is needed if the town has one, so two counselors would sign off differently from the same page.
- Change: Pick one reading and say it for 2a3, whose text is "Parks, playgrounds, recreation areas, and trails". For example: "2a3 lists four kinds of places. Look for each kind the community has. In 2a1, 'such as' makes the buildings examples." List it as a ruling.

### 6. Nothing on a partial from another counselor · minor
- Where: `_index.md:66` "Work done before the Scout met you"
- Hank: This badge produces partials by design, and the approvals make them awkward. The new counselor will wonder whether to approve the interview or charity all over again.
- Change: Add a row: "A partial from another counselor | Accept what's signed off. Declining 'should be rare' (7.0.3.3). If the last counselor approved the interview, movie or organization, don't make the Scout ask again."

### 7. The MBU row leaves out the movie · minor
- Where: `_index.md:64` "The meeting (3a), the interview (4b) and the eight hours (7c) happen outside a classroom."
- Hank: The movie needs approval from the counselor and a parent, and it eats two hours of a class day. At an MBU nobody has met the counselor beforehand, so who approves 4b, 5 and 7c?
- Change: Add: "Requirements 4b, 5 and 7c also need your approval and a parent's, so send families your answers before the event if you can."

### 8. The order rule is incomplete · minor
- Where: `_index.md:55` "The requirements can be done in any order, except that 3b follows the meeting and 7c's discussion follows the hours."
- Hank: The interview has to be with the branch found in 4a, and the hours are for the organization picked in 7b. "Any order, except" tells a new counselor those don't matter.
- Change: "The numbered requirements can be done in any order. Inside 3, 4 and 7, each step builds on the one before it."

### 9. No row for a charity that falls through · minor
- Where: `req7/index.md:38` "Not met yet. The hours are for the organization chosen in 7b."
- Hank: That's right as written, but I've seen a food pantry close after a Scout's fourth hour. The page doesn't say what happens next.
- Change: Add: "7c: The organization can't take the Scout any more | They can choose another, look into it for 7b, get the approvals and do eight hours there. Hours at the first one don't carry over, because the eight are for one organization."

### 10. Nothing on what the counselor sees for 7b · minor
- Where: `req7/index.md:18` "a website and a talk with a volunteer would do"
- Hank: 7b says "find out more" and names nothing to hand over. Some counselors will ask for a report, and others will never check.
- Change: Add: "7b asks for no product. Ask which sources they used; their word is enough."

## What worked
- `req3/index.md:39` "3a is met. 3b isn't, because it asks for an issue **from the meeting** where different opinions were expressed." That's the hard case on this badge, split correctly.
- `req7/index.md:42` "The hours already counted for a rank or another badge" is a question I get constantly, and most guides skip it.
- `req4/index.md:44` "The Scout asked, and that's what 4b requires." The Scout isn't failed for an official's poor answer.

## Blind spot, set aside
- I'd want a signed log for the eight hours — 7c doesn't ask for one, and the guide is right that I can't require it.
- I'd want notes from the public meeting — 3a says attend, and 3b asks only for an explanation.
- I don't care for an interview by email — 4b doesn't say how the interview happens, so my preference can't be added.
- I'd rather watch the presentation myself — requirement 8 says "your counselor or a group", and the Scout chooses.

## Still unanswered
- Does 4.2.3.6 flatly bar counting service hours twice, as `req7/index.md:42` says, or does it leave room where requirements match? **Unverified**; I'd read the topic before quoting it.
- Does 7.0.4.12 cover both the two-leader rule and cameras on for video calls (`_index.md:32`, `req8/index.md:29`)? The Evaluating page doesn't list it among its sources. **Unverified.**
- If a Scout walks into a council meeting and leaves after five minutes, did they attend? The guide bars a set number of minutes but doesn't take up that case.
