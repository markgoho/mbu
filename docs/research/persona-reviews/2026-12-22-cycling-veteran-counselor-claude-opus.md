# Hank (veteran-counselor) on cycling

- Model: Claude Opus 5.6, Harness: claude
- Commit: f9ba4fbf

## Verdict
I'd use this one, and the "Which rides count" table is going in my binder. I wouldn't hand it to a new counselor until the mixed buddy pair ruling is settled and requirement 4 stops asking for things that aren't in the text. Most of the rest is as written, no more and no less.

## Findings

### 1. The guide states a buddy rule, then waives it · major
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:121` "The current rule says a pair can't be mixed." and "We'd accept it, because nobody rode alone."
- Hank: Requirement 6 says "Using the Scouting America buddy system", so the buddy rule is part of the requirement. You can't tell me the pair broke the rule and then sign the ride, and there's no citation in the row for me to check (**unverified**).
- Change: Quote and link the exact rule in this row. If it does bar a mixed pair, either drop "We'd accept it" or give the reason the ride still meets the text. If it's only advice, write: "The current guidance is [quoted words]. The ride counts. Plan a third youth or a parent for the next one."

### 2. Half a tire removal is accepted, and the page disagrees with itself · major
- Where: `hugo/content/merit-badges/cycling/counselor/req4/index.md:94` "Accept it. The text says "removing the tire", but the pamphlet recommends taking off one side"; `hugo/content/merit-badges/cycling/counselor/req4/index.md:39` "tire off, tube replaced or patched, tire back on"
- Hank: The overview says that when the pamphlet differs, "The requirement wins." Here the pamphlet wins, and I'd argue that at roundtable.
- Change: "Only one side of the tire came off | Good way to change a tube on the road. The text says 'removing the tire', so have them slip the other side off too. It takes a minute." If the owner keeps the current reading, put it in the 4e expectation as well, so the two agree.

### 3. Requirement 4 picks up extra questions · major
- Where: `hugo/content/merit-badges/cycling/counselor/req4/index.md:35` "They also know what must stay dry."; `hugo/content/merit-badges/cycling/counselor/req4/index.md:29` "and what the limit screws are for"
- Hank: 4d says show the points that need lubrication, and 4c says show how to adjust. Keeping oil off the discs is good teaching, but a Scout who can't recite it has still met 4d.
- Change: In 4d: "They point to each one. It isn't only the chain: see the list. Teach what must stay dry, but don't hold the sign-off for it." In 4c: "**Shifting:** how to fine-tune a derailleur with the cable adjuster. Limit screws are worth teaching, not required."

### 4. The trail tests have no hard cases · major
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:127` "### 6a1: The road safety test"
- Hank: The road test gets eight situations, and the trail skills and trail test get none. The first Saturday out there'll be no hikers to yield to and no roots on the trail, and the new counselor will be guessing.
- Change: Add "### 6b1 and 6b2: The trail skills and test" with rows such as:
  - "Nobody else is on the trail | Have the parent or a leader walk toward them as the hiker, or ride down as the other cyclist."
  - "No rocks, gravel or roots on this trail | All three are named. Use another trail or another day."
  - "They walk every obstacle | Met for 6b2b. The text allows it. For 6b2c, they still cross all three surfaces."

### 5. "The other way around still gets credit" can be read to cover the long ride · major
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:74` "A Scout who did it the other way around still gets credit."
- Hank: This comes right after the two orders that are fixed. A counselor skimming it could sign off a 50-miler ridden before the six, and no Situations row catches that.
- Change: "A Scout who rode before doing 4, 5 or the safety test still gets credit for those rides." In req6, add: "The long ride came before the six were done | It doesn't count as the long ride. The text says 'after'. It can count as one of the 25s (road) or 8s (trail) if it meets that text."

### 6. The plan does 4f before the Scout has covered the laws · minor
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:67` "Inspect, adjust and fix a flat (4)."; `hugo/content/merit-badges/cycling/counselor/req4/index.md:43` "They match the bike to the laws from requirement 2"
- Hank: Requirement 2 isn't until the third session. Follow this plan and every Scout leaves bike day with 4f open.
- Change: In the first session, add "Ask them to look up the state and local bike laws before bike day: they need them for 4f."

### 7. Helmet fit is held to more than the text asks · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req3/index.md:15` "why they wear one, and how they know it's the right size and fits"
- Hank: The verb is "Explain the importance of". Why a fitted helmet matters is the requirement, and how to check the fit is a second question.
- Change: "**The helmet:** why they wear one, and why it has to be the right size and fit. Checking the fit on their own helmet is a good way to teach it, not a condition."

### 8. Hands-on first aid is a reading, and it isn't labeled as one · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req1/index.md:27` "Where it's done by hand, such as cleaning a scrape or pulling a tick, they do it or act it out."
- Hank: "Show that you know first aid" can be read as showing the knowledge or showing the hands. I like your answer, but you label your readings everywhere else.
- Change: Add "The text doesn't say which way to show it, so this is our reading."

### 9. "With your counselor" leaves out the camp counselor · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:133` "Another adult tested them, or they sent a video | Not met."
- Hank: A Scout may come home from camp with 6a1 signed on a partial by another Cycling counselor. Your overview says accept it, and this row could make a new counselor refuse it.
- Change: "A parent or leader tested them, or they sent a video | Not met. It says 'with your counselor'. If another Cycling counselor signed it on a partial, accept that (7.0.3.3)."

### 10. The left-turn row is hard to follow · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req2/index.md:49` "That's one good way, and this guide wants the other too only for the road test (6a1a)."
- Hank: I read it three times. It's the requirement that wants both turns, not this guide.
- Change: "That's one good way. Ask how they'd turn from the lane too; an explanation is enough here. Only the road test (6a1a) has them ride both."

### 11. The eight-hour reading isn't labeled where it's stated · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:34` "in eight hours or less from start to finish"
- Hank: The label "Our reading" doesn't appear until line 163, but a Scout gets refused on this. I agree with the reading, so say it's yours up front and make sure the Scout hears it before the ride.
- Change: "One of the two, after all six rides, in eight hours or less. We read that as start to finish, stops included. Tell the Scout before they ride."

### 12. The worksheet question doesn't get at the comparison · polish
- Where: `hugo/content/merit-badges/cycling/counselor/req2/index.md:51` "Which of these surprised you?"
- Hank: The row says the comparison has to be talked over, then asks about something else. I've seen plenty of copied worksheets get past a question like that.
- Change: "Which of these is different for someone driving a car?"

## What worked
- The mileage table settles arguments I've had for years: "A 30-mile ride | One 25. It isn't two 15s, or a 10 and a 15."
- It names the merit badge mill problem without a lecture: "with ten Scouts and one bike, most of them only watched."
- It catches the e-bike before the miles are wasted: "Tell every Scout at the first session."

## Blind spot, set aside
- I'd want a GPS track or a signed log for every ride — the text asks for a report with dates, routes and interesting things seen, and nothing more.
- I don't care for a bike inspection over live video — the general page counts live video for "show" and "demonstrate", and this page already says in person is better.
- I'd want the ride report on paper — the general page says spoken and photographed reports count.

## Still unanswered
- Can two Scouts do a 25-mile ride with no adult along, or do Scouting's supervision rules apply to these rides? The guide covers the buddy but not this.
- On the street test with one Scout, how close does the parent have to be: riding along, following in a car, or waiting at the corner?
- If a Scout switches from road to trail partway through, can any finished rides count toward the other option?
- Where does the blue card start? The first session doesn't mention it, and this badge will sit as a partial for weeks.
