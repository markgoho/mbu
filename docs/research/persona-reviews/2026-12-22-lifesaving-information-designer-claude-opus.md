# Theo (information-designer) on lifesaving

- Model: Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 19b2ae10

## Verdict

I'd use this and hand it on: the split between overview and requirement pages is right, and every requirement page answers "what can I expect?" in the same place. What I'd fix first is safety. On the pages where a Scout can get hurt, the set-up rules sit below the thing they apply to, and the plan sends you to do requirement 7 in the wrong place.

## Findings

### 1. Safety set-up comes after the skill it protects · major

- Where: `hugo/content/merit-badges/lifesaving/counselor/req14/index.md:30` "## Keep it safe"; `req13/index.md:38` "## Look after the subject"; `req12/index.md:29` "## A safe way to build up"
- Theo: On a phone, "Keep it safe" doesn't appear until the third screen of requirement 14 (`req14-phone-03.png`), and 14 is the only page I saw with no lead, so the eye hits "You can't ask for" first. The same kind of content has three different headings on three neighboring pages, so nobody learns to look for it.
- Change: Name all three sections "Keep it safe", and put the essentials in the lead.
  - Req 14, new lead: "**Before anyone dives:** one diver at a time, clear water you've checked, and someone watching who can reach the bottom. See [Keep it safe](#keep-it-safe)."
  - Req 13, add to the lead: "**The subject is holding their breath,** so keep each rescue short, and have help ready for the lift."
  - Req 12: move the build-up steps above "How each one works".

### 2. The plan and the requirement page disagree about where to do 7 · major

- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:78` "First meeting | On dry land | … Then talk through 3 and 7."; `req7/index.md:9` "Do this one at the pool."
- Theo: A counselor who follows the plan has finished 7 before opening the page that says to do it at the pool. Requirement 1 has a smaller version of this: it's planned for dry land, but its Ask line says "Look around this pool" (`req1/index.md:18`).
- Change:
  - Line 78: "Then talk through drowning and choosing a rescue (3)."
  - Line 80: "List the aids you can see at the pool (7), then two rescues with a float (8), one with a shirt (9), then lead-and-wait (10)."
  - Req 1 Ask: "Think of the pool you swim in. Which of the eight have you seen happening there?"

### 3. The overview shows six of "eight rules" and doesn't say so · minor

- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:43` "Scouting America's eight rules for any swim"; `req1/index.md:21` "## The eight points"
- Theo: The eye counts six rows under a sentence that promises eight, and the row names ("Rescuers", "Swimmers only") don't match the official names on requirement 1. It's the same thing said twice under two sets of labels, with no link between them.
- Change: After the first sentence on line 43, add: "The rows below are the ones that take arranging. All eight, with their official names, are in [requirement 1](/merit-badges/lifesaving/counselor/req1/)."

### 4. Situations rows have no fixed order · minor

- Where: `req16/index.md:56` "16a: "If they're blue""; `req14/index.md:50` "Discussion: "I'd keep diving until I found them""; `req8/index.md:55` "The same float both times"
- Theo: On 16, the 16a rows come last, after nine unprefixed rows; on 8, general rows sit both above and below the 8a and 8b rows. A counselor scanning at the pool can't tell where the rows for one part begin or end.
- Change: Use one order everywhere: rows for the whole requirement first, then a, b, c.
  - Req 8: move lines 55–59 above line 50.
  - Req 11: move lines 37–41 above line 33.
  - Req 13: move lines 56–58 above line 51.
  - Req 14: move the discussion row to the top.
  - Req 16: move the two 16a rows to the top.

### 5. Some answers don't give the answer · minor

- Where: `req12/index.md:43` "Shown in the shallow end | Good practice. The text says deep water."; `req12/index.md:40` "They fight at the surface | "Go down. They don't want to follow you.""; `req8/index.md:50` "They hand over the float and swim off | They stay close enough to help"
- Theo: The job of this section is a quick ruling, and most rows open with one ("Fine", "Not met", "Not yet"). These make the reader work it out, and the req 12 quote doesn't say who is speaking.
- Change: Put the ruling first.
  - "Good practice, but not yet. The text says deep water."
  - "Not yet. Tell them: "Go down. They don't want to follow you.""
  - "Not yet. They stay close enough to help, and keep talking until the person is safe."

### 6. The five-stage plan leaves one card alone on a second row · minor

- Where: `overview-desktop-04.png`: four plan cards in a row, with "Last swim" by itself underneath; `_index.md:75` "about six sessions of 90 minutes"
- Theo: The orphan card reads as an afterthought, though it holds two whole requirements. The intro says six sessions and the eye counts five cards, so it isn't clear whether a card is a session.
- Change: Go to four stages by joining the two swims with aids: "Swims 1 and 2 | From the edge, then with aids". Then add to line 75: "Each card is a stage, not a single session." Making the timeline balance five cards by itself would be a **proposal**.

### 7. Requirement 12 explains the two holds twice · minor

- Where: `req12/index.md:16` "For the two holds, the pamphlet says "suck, tuck, and duck""; `req12/index.md:24` "Front hold | Suck, tuck, duck."
- Theo: The same thing is said twice, one screen apart (`req12-phone-02.png`). The first copy also puts method inside the "Reasonable to expect" block, which should hold only the standard.
- Change: Cut line 16. Make line 24: "Front hold | "Suck, tuck, and duck": a quick breath, chin down and to the side with shoulders up, then go under. Most people let go right there. If they hang on, push up and away under their arms."

### 8. Requirement 3 has a gap and a mixed list · minor

- Where: `req3/index.md:65` "### 3d: What changes the rescue"; `req3/index.md:71` "Tired or distressed | They can hold what you give them."
- Theo: The headings go 3a, 3b, 3d, 3e, so a careful reader wonders what happened to 3c. Under 3d, places and people's conditions run together in seven rows, though the expectation above asks for **both** as separate things.
- Change:
  - Under "What to listen for", add: "3c is short enough that everything is in the box above."
  - Prefix the 3d rows: "Setting: pool", "Setting: lake", "Setting: river", "Person: tired or distressed", "Person: drowning", "Person: unconscious", "Person: hurt neck or back".

### 9. "For all of requirement 14" labels only the discussion · minor

- Where: `req14-desktop-01.png`: the label "For all of requirement 14" above "**Discusses** what they'd do if the person sinks"; `req14/index.md:11`
- Theo: On 8, 11 and 13 this label introduces rules that cover every part. Here it introduces one separate task, so a counselor could think the list applies to the dives.
- Change: Open the block with: "Three things: a discussion, then two dives (14a and 14b). For the discussion, the Scout says what they'd do if the person sinks before they get there:". A different label for this case would be a **proposal** for the shared component.

### 10. The "let go" signal is defined on only one page · minor

- Where: `_index.md:34` "Two taps works."; `req11/index.md:9` "Remind both partners of the "let go" signal."; `req12/index.md:9` "Both know the "let go" signal"
- Theo: Someone who lands on Escapes from search is told to use a signal the page never describes. This is the one fact they need before a hold starts.
- Change: On both pages, write "the "let go" signal (two taps)".

### 11. Your qualifications are filed under pool safety · polish

- Where: `_index.md:54` "**Your own background.** The pamphlet says a Lifesaving counselor must have current Safe Swim Defense training."
- Theo: This decides whether you can counsel the badge at all, but it's the last paragraph of a section about the day of the swim. Nobody checking their own standing will look there.
- Change: Give it its own heading right after the intro, "## Can you counsel this badge?", with the text unchanged.

### 12. Two labels don't stand alone · polish

- Where: `req16/index.md:39` "You aren't | Send the Scout to a class"; `req9/index.md:2` "Clothes off, shirt tow"
- Theo: In a scan of bold labels, "You aren't" says nothing without the row above it (`req16-phone-03.png`). "Clothes off, shirt tow" is an awkward thing to meet cold in the page list or on a Next button.
- Change: "You aren't an instructor"; and "Shedding clothes, towing with a shirt".

## Proposed structure

**Hub.** Its job: get a counselor to the right badge guide, or to the general rules.

1. One line on what these guides are
2. Search or filter by badge (**proposal**, shared by all guides)
3. Badge guides
4. Counseling basics and the policy note, together

**Overview.** Its job: get you ready to run the badge.

1. Intro: Eagle choice, and the three things that set the pace
2. Can you counsel this badge?
3. Watch-outs
4. Before anyone gets in, with a link to all eight points
5. What to book and bring
6. A plan that works, in four stages, naming requirements as well as numbering them
7. Requirements at a glance
8. Judgment calls, in the four groups it has now
9. Different Scouts

A jump list under the intro would help, because this page fills more than 17 phone screens. That's a **proposal** for the shared layout.

**Requirement page.** Its job: tell you what to accept, for one requirement, while the Scout is in front of you.

1. Lead: the one thing to know, with safety first where there's a risk
2. You can't ask for
3. Official text beside what's reasonable to expect
4. Keep it safe, where needed
5. What to look or listen for
6. Situations: whole requirement first, then a, b, c, each opening with the ruling
7. Previous and Next

## What worked

- **The limit comes first.** "**You can't ask for:** all six items on the list, a shepherd's crook, or a certain distance" (req 4) is near the top of the first phone screen. This component earns its place on every page.
- **The booking list is sorted by what you have to arrange.** "Distance | 25 feet from the edge for the throw (5), and 30 for the swimming rescues (8, 9, 11, 13)" (`_index.md:64`) turns 17 requirements into one call to the pool.
- **Requirement 17 is built from the requirement's own words.** Every row runs "**Cause:** … **Prevent:** … **Treat:**", so you can listen and check at the same time, and it holds up at phone width.

## Blind spot, set aside

- The official requirement text is repeated on every page, when it's already on the Requirements tab — someone arriving from search needs it beside the expectation, and the pairing is what makes the page work.
- I'd move "Requirements at a glance" to the top of the overview — the order is the same in every guide, and naming requirements in the plan solves most of the problem here.
- Group headings in "Judgment calls" look the same size as the row labels (`overview-phone-12.png`) — true, but it's a shared style already reported from the Hiking review, not a Lifesaving fix.

## Still unanswered

- Is a plan card meant to be one session or a stage? The page says "about six sessions" and shows five cards.
- Does anyone use these pages on a phone at the pool? If so, finding 1 and the jump list matter more than I've ranked them.
- The phone capture of the overview stops partway through "Judgment calls", so I haven't seen "Different Scouts" at phone width.
