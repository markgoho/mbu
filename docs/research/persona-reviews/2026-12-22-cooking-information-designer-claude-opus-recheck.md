# Theo (information-designer) on cooking

- Model: claude-opus-5-6, Harness: claude
- Commit: d1e7d10a
- Tiles: I opened 32 of the 122, not all of them: the whole desktop overview, the first seven phone tiles of it, and a sample of the changed sections elsewhere. I read the source of every guide page.

## Findings re-checked

- **T1: resolved on the cards, with one leftover.** The three cards say "Make and serve", and the totals are right (16 planned, nine made). The old wording survives in the requirement 5 summary; see finding 1.
- **T2: resolved.** Fire and stoves now sits under Situations, and the overview link goes to its new anchor.
- **T3: resolved.** Every reference heading names its requirement. The 5h heading is still slightly off; see finding 3.
- **T4: resolved.** Equipment, Temperature and Foods are labeled in all ten rows, and they hold up on a phone (`req3-phone-04.png`).
- **T5: decision accepted.** The authoring doc puts "What to listen for" in `mbc/qa`, and being the same across badges matters more than my preference on one page.
- **T6: resolved in part.** The "4d:" to "4f:" labels are on the meal rows, and the method rows are covered by their heading. The heading-size **proposal** wasn't answered: "4d to 4f: The meals" still looks the same as a row label (`req4-desktop-04.png`). It's shared styling, so I'd log it with T12 and not hold this guide.
- **T7: resolved.** Card titles match the rail, and each card ends in a link.
- **T8: resolved.** The final session now says what happens in it.
- **T9: decision accepted.** The double-counting row is gone. The partial row is one line and appears in every guide.
- **T10: resolved.** Three short bullets replace the wall (`overview-phone-02.png`).
- **T11: decision accepted.** "Meals to cook" works. "Getting Started" is shared, so it should be fixed for all guides at once.
- **T12: decision accepted.** It's shared code and doesn't belong in this change.

## Verdict
I'd use this guide and hand it on now; nothing left would send a counselor the wrong way. The cards now lead somewhere, and I can find a fire ban by reading headings alone. What's left is small: one summary line that still says "cook", and an official note that doesn't look official.

## Findings

### 1. The requirement 5 summary still says "cook" for the snack and dessert · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req5/index.md:6` "Plan and cook four meals, a snack and a dessert outdoors for a group"; also `req5/index.md:5` "planned and cooked outdoors"
- Theo: This line shows in Requirements at a glance (`overview-desktop-04.png`), below a card that now says "Make and serve". The page itself says of the snack and dessert, "Neither has to be cooked."
- Change: Glance: "Plan four meals, a snack and a dessert, make and serve them outdoors for a group, and lead the clean-up." Description: "Four meals, a snack and a dessert planned, made and served outdoors for a group of youth, with clean-up and Leave No Trace."

### 2. The official note doesn't look official · minor
- Where: `_index.md:43` "**Repeating Meals or Menus:** The meals prepared for Cooking merit badge requirements 4, 5, and 6"; `overview-desktop-02.png`, `overview-phone-03.png`
- Theo: Everywhere else in this guide, Scouting America's words sit in a gray box. Here they're indented plain text with bold lead-ins, much like the site's own watch-outs just above.
- Change: **Proposal:** give a quoted official note the same gray box as the requirement text. Until then, end the lead-in with "Here it is, word for word:".

### 3. The 5h heading leaves out the Outdoor Code · polish
- Where: `req5/index.md:62` "## The seven principles in a camp kitchen (5h)"; `req5/index.md:72` "The Outdoor Code | Be clean in my outdoor manners"
- Theo: The heading promises seven and the list has eight rows. The last one is a different code that 5h also asks for, and it reads like an eighth principle (`req5-desktop-03.png`).
- Change: "Leave No Trace and the Outdoor Code in a camp kitchen (5h)".

### 4. The first plan card now holds too much · polish
- Where: `_index.md:87` "Check that the Scout has talked with their unit leader, such as the Scoutmaster, about starting the badge."
- Theo: It's now the longest card by far, and it stretches its row so the other three are half empty or more (`overview-desktop-03.png`). The one real gate, the unit leader talk, is buried in the middle.
- Change: Move the gate to a line above the plan: "Before anything else, check that the Scout has talked with their unit leader, such as the Scoutmaster, about starting the badge. If not, that comes first (7.0.0.3, 7.0.3.0)." The card keeps the rest.

### 5. "Everything else" doesn't say what's in it · polish
- Where: `req5/index.md:90` "### Everything else"
- Theo: That was my suggestion, and it's weak. Six of its 13 rows are about 5d, so a counselor who sees "5d: Fire and stoves" may think 5d is finished.
- Change: "5a to 5h: Plans, meals and clean-up".

### 6. "The note says so" doesn't say which note · polish
- Where: `req5/index.md:101` "Fine. The note says so."
- Theo: The link to that note is in the other group, well above. Someone who jumps to this row can't tell what it means.
- Change: "Fine. The [note above requirement 1](../#the-note-above-requirement-1) says the meals can be on different trips."

## Proposed structure

- **Hub** (`/counselors/`). Job: get a counselor to the right badge guide. No change from my first review.
- **Overview.** Job: plan the badge and settle questions that cross requirements.
  1. What the badge is and your part in it
  2. Watch-outs
  3. The official note (**proposal:** in the gray box)
  4. Three places to cook, with links
  5. The unit leader check, then the plan
  6. Requirements at a glance
  7. Judgment calls, in their four groups
  8. Different Scouts
- **Requirement page.** Job: decide whether this requirement is met.
  1. One line on how it runs, then "You can't ask for"
  2. Official text beside what's reasonable to expect
  3. Reference lists, each named for its requirement
  4. Situations, grouped when long (**proposal:** group headings a step larger than row labels)

## What worked
- The cards now earn their place: matching labels make them a real comparison, and "[Requirement 5 in full](req5/)" (`_index.md:69`) makes them a way in.
- "**Equipment:** a pot and a burner. **Temperature:** a full, rolling bubble" (`req3/index.md:47`). I can check an answer while the Scout is still talking.
- Judgment calls are in four named groups, such as "### Events and timing" (`_index.md:121`), so I can skip to mine.

## Blind spot, set aside
- "Nobody was asked at the time" appears on both 4f and 5f in nearly the same words — a counselor lands on one page or the other, so each needs its own answer.
- The full note makes the overview longer, about a screen on a phone — it binds the Scout, and quoting it whole is safer than quoting pieces.

## Still unanswered
- Is there anything a counselor can print or keep open at a session, or is the full page the only form?
- Where does a counselor find the older requirements? The overview still says only "The numbers may not match this guide" (`_index.md:127`).
