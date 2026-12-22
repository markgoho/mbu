# Theo (information-designer) on emergency-preparedness, re-review

- Model: Opus 5.6, Harness: claude
- Commit: 42d05556
- Read: all 11 guide pages in source, and 39 of the screenshot tiles, chosen from the pages that changed (overview, 1, 2, 4, 5, 6, 8). I did not open the tiles for the hub or for 3, 7, 9 and 10.

## Findings re-checked

| Id | Answer |
|---|---|
| T1 | **Resolved.** There is one section, and early starts now sit in the first stage. Keeping the OKs as a list is right. The merge left one gap: finding 1 below. |
| T2 | **Resolved.** "**3a:** the checklist, always" can't be misread. |
| T3 | **Resolved.** The line is on the first phone screen of both pages (`req1-phone-01.png`, `req8-phone-01.png`). One label on 8 needs work: finding 3. I said Camping had this exact line, but its label is "Find a situation:". The wider label is right here, because these links go to more than situations. |
| T4 | **Resolved.** The rows run 1b1 to 1b21, and the groups follow that order. |
| T5 | **Resolved.** The links name their content. One sits under the wrong promise: finding 2. |
| T6 | **Resolved.** Both links name the entry, and "If a Scout may not be safe" is now third. |
| T7 | **Resolved.** |
| T8 | **Resolved.** On `req5-phone-04.png`, each symbol and its meaning share a line. |
| T9 | **Not resolved here; I agree with moving it.** `req1-phone-03.png` still says "For all of requirement 1b". Listing the 21 twice would be worse. The triage gives no issue number for it. |
| T10 | **Not resolved here; I agree with moving it.** "At home" still looks like "1b1. Stovetop or oven fire" (`req1-phone-05.png`). It needs an issue number too. |
| T11 | **Resolved.** 4, 5 and 6 all say "Keeping practice safe", and the last row on 5 has its ids. |
| T12 | **Not resolved here; I agree with moving it.** The long entries still run wide on `req6-desktop-01.png`. It needs an issue number too. |

## Verdict

I'd use this and hand it on without a warning now. The overview gives me one plan instead of three, and the two longest pages have a way in. What's left is small, and none of it should hold up the merge.

## Findings

### 1. The plan never says when to go over the home work · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:49` "You go over it together afterward."
- Theo: Every other discussion has a session, but 1b, 2 and 3 only get "afterward". "Last sessions" lists 7, 8 and 10, so someone planning from the cards will miss the biggest conversation in the badge.
- Change: Cut that sentence from "At home", and start "Last sessions" with: "Go over the chart and the family's work (1b, 2, 3). Talk over 7 and 8a, go through the plan and pack (8b, 8c), review the project (8d) and finish with 10."

### 2. "Accept either" points to an answer the page doesn't accept · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:89` "Accept either if it wouldn't hurt anyone, and teach the difference. The likely ones are … [towels, ice and wading](req4/#situations)." Against `req4/index.md:81` "They need to show a reach or a throw from shore."
- Theo: Scanning, I read "accept either" and then "ice", and the ice row says the opposite. The link also lands at the top of Situations, while ice and wading are in the second group.
- Change: "Accept either if it wouldn't hurt anyone, and teach the difference. The likely ones are [lightning and tornadoes](req1/#where-the-pamphlet-and-newer-advice-differ), [how much water to store](req2/#checklists-for-2c), [a towel on a live wire](req4/#4a-and-4b-wires-and-carbon-monoxide) and [wading in](req4/#4c-and-4d-fire-and-water). Crawling out on ice is the exception: the Scout [shows a rescue from shore](req4/#4c-and-4d-fire-and-water)."

### 3. Two links on 8 both seem to lead to 8a · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req8/index.md:13` "[what to listen for in 8a](#what-to-listen-for-in-8a), [duties, plan and pack](#8a-to-8c-duties-plan-and-pack)"
- Theo: 8a is about duties, so I can't tell these two apart. The second goes to situations, and the label doesn't say so.
- Change: "**Find it on this page:** [the four services in 8a](#what-to-listen-for-in-8a), [situations for 8a to 8c](#8a-to-8c-duties-plan-and-pack), [what counts as a project in 8d](#8d-what-counts-as-a-project)."

### 4. 3b is tucked inside 3a's bullet · polish
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:45` "**3a:** the checklist, always, because the current pamphlet doesn't have one. **3b:** the five family activities."
- Theo: The list is there to be scanned by number, and on `overview-phone-03.png` the "3b" lands at the end of a line, mid-bullet.
- Change: Two bullets:
  - "**3a:** the checklist, always, because the current pamphlet doesn't have one"
  - "**3b,** if the Scout picks it instead of 3a: the five family activities"

### 5. 5a doesn't point to its own table · polish
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req5/index.md:21` "**Send a message:** symbols on the ground, or body signals"
- Theo: The new table earns its place, but on a phone it starts after 5b and 5c. This line is where I'd want it.
- Change: "**Send a message:** [symbols on the ground](#ground-symbols), or body signals"

## Proposed structure

**Hub:** gets a counselor to the right badge. Unchanged in this round, and I have no new suggestion.

**Overview:** gets a counselor ready for the first session, then settles questions that cross requirements. The order is right now.
- Intro
- Watch-outs
- A plan that works: the OKs, then the four stages, with the review of 1b, 2 and 3 given a session
- What you see, and what you take on trust
- What the Scout chooses
- Requirements at a glance
- Judgment calls
- Different Scouts

**Requirement page:** answers "is this enough?" with the Scout in front of you. Keep the order as it is.
- Context, then "You can't ask for"
- "Find it on this page", on the longest pages only
- Official text beside what's reasonable to expect
- Reference
- Keeping practice safe, where there's something to practice
- Situations
- **proposal**, already moved to shared work: larger group headings (T10), a label option for `mbc/expect` (T9), and the measure on `mbc/terms` (T12)

## What worked

- "Then start what depends on other people: a project or drill to join (8d), how the community prepares (7b) and, for 10a, someone to interview." (`_index.md:48`) The slow items now sit in the stage where I'd act on them.
- "**Find it on this page:** [which box it goes in](#which-box-does-it-go-in), [the 21 emergencies](#what-to-listen-for-in-1b)" (`req1/index.md:13`) It costs three lines on a phone and saves me about eight screens.
- "The pamphlet has a drawing on page 77." (`req6/index.md:23`) That answers my question about the blanket fold without adding an image.

## Blind spot, set aside

- I'd like "Find it on this page" on 2 and 4 as well — they're shorter, their Situations already have group headings, and a line on every page would stop marking the long ones.
- Five short symbols in full-width rows leave a lot of white on desktop (`req5-desktop-02.png`) — it's the shared compact row, and it works on the phone, where this page gets used.

## Still unanswered

- Where are T9, T10 and T12 tracked? The triage says "Moved" but names no issue, and all three affect every guide.
