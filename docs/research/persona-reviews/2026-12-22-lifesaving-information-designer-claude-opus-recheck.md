# Theo (information-designer) on lifesaving: re-review

- Model: Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 4604706d
- Read: all 18 guide pages. I looked at 15 of the new screenshot tiles, chosen from the overview and requirements 3, 8, 12, 13, 14 and 16. I did not look at the rest, or re-read the hub, the design rules or the component styles.

## Findings re-checked

- **1. Safety set-up after the skill:** resolved. Requirements 12, 13 and 14 all use "Keep it safe". On 14 the safety lead is the first thing on the phone screen (`req14-phone-01.png`), and on 12 the build-up now comes before the methods.
- **2. Plan and page disagree on 7:** resolved. The plan puts 7 at the pool, and the Ask line on 1 works anywhere. The new plan has a smaller mismatch with requirement 3 (finding 2 below).
- **3. Six rows under "eight rules":** resolved. The page says why there are fewer rows, and links to all eight.
- **4. Order of Situations rows:** resolved on 8, 11, 13, 14 and 16.
- **5. Rulings not first:** resolved. All three rows now open with "Not yet".
- **6. Orphan plan card:** resolved. Four cards sit in one row (`overview-desktop-04.png`), and "Each card here is a stage, not one session" answers my question. The merge I asked for has a side effect (finding 1 below).
- **7. Holds explained twice:** resolved.
- **8. 3c missing, mixed list:** resolved. "Place:" and "Person:" scan well. The pointer for 3c needs one more word change (finding 4 below).
- **9. "For all of requirement 14":** resolved. "A talk, then two dives (14a and 14b)" does the job without touching the shared label.
- **10. "Let go" signal:** resolved on 11 and 12.
- **11. Qualifications buried:** resolved. "Can you counsel this badge?" is the first heading on the page.
- **12. Two labels:** resolved for "You aren't an instructor". I accept the decision on "Clothes off, shirt tow": it's short, and the glance line explains it.

## Verdict

Yes, I'd use this and hand it on. Both of my major findings are fixed, and nothing new would stop a counselor or send them to the wrong answer. What's left is small wording and placement, some of it caused by changes I asked for.

## Findings

### 1. One plan card now carries most of the badge · minor

- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:81` "While they rest, talk through 3 and 7. Then the reaches and throws (4, 5), two rescues with a float (8), one with a shirt (9), and lead-and-wait (10)."
- Theo: "First swims" holds nine requirements and "Last swim" holds two, so the second card is a dense block beside three short ones (`overview-desktop-04.png`). Only "Rescues by hand" says to split it, so a counselor could plan all of "First swims" for one evening.
- Change: Keep four cards. Replace the text with: "Allow two or more sessions. **First:** the swimmer test if it's due, the 400 yards (2b), then drowning and choosing a rescue (3), and reaches and throws (4, 5). **Next:** aids (7), rescues with a float (8) and a shirt (9), and lead-and-wait (10). Choose a boat rescue to watch (6)."

### 2. Requirement 3 still says to start on dry land · minor

- Where: `hugo/content/merit-badges/lifesaving/counselor/req3/index.md:9` "Start it on dry land, then come back to it at the pool with what's really there."
- Theo: The plan's "On dry land" card no longer includes 3; it's now a talk between swims at the pool. The same phrase points to two different days.
- Change: "This is the judgment half of the badge. Talk it through on the pool deck while they rest, using what's really there."

### 3. The jump rules on requirement 8 sit below the jumps · minor

- Where: `hugo/content/merit-badges/lifesaving/counselor/req8/index.md:43` "No jumping from a height taller than the Scout. Save jumps for deep water"
- Theo: This is my old finding 1 on a page I didn't name. Someone scanning the bold entry names meets both jumps before the limit on them.
- Change: Move line 43 above the table, right after "The pamphlet says you don't have to test each one.", and open it with "**Before anyone jumps:**".

### 4. "The box above" points at the wrong box · polish

- Where: `hugo/content/merit-badges/lifesaving/counselor/req3/index.md:48` "For 3c, everything is in the box above."
- Theo: The only box on the page is the gray one with the official text (`req3-desktop-02.png`). The words you want are beside it, or under it on a phone, and they aren't boxed. I suggested "box", and I was wrong.
- Change: "3c has no list here. What to expect is next to its official text, above."

### 5. The swimmer test is hard to find from the plan · polish

- Where: `hugo/content/merit-badges/lifesaving/counselor/_index.md:55` "Swimmers only"; `_index.md:81` "The swimmer test if it's due"
- Theo: The row now explains the whole test, which is useful, but its label doesn't say so. The plan names the test, and a reader scanning back for those words won't see them in bold.
- Change: Rename the row "Swimmer test for everyone".

### 6. "Keep it safe" on 12 starts mid-thought · polish

- Where: `hugo/content/merit-badges/lifesaving/counselor/req12/index.md:19` "On the deck, slowly, so both know where the hands go."
- Theo: The old heading, "A safe way to build up", told you these were steps. Under the new heading the list has no introduction (`req12-phone-02.png`).
- Change: Add a line above the list: "Build up each escape in three steps:"

### 7. The safety line on 13 comes second · polish

- Where: `hugo/content/merit-badges/lifesaving/counselor/req13/index.md:11` "**The subject is holding their breath,**"
- Theo: On 12 and 14 safety is the first thing the eye hits. On 13 it follows a paragraph that ends with a sign-off note about calling 911 (`req13-phone-01.png`).
- Change: Swap the two paragraphs, so line 11 comes first.

## Proposed structure

**Hub.** Its job: get a counselor to the right badge guide. Unchanged by this commit, so my earlier outline stands.

**Overview.** Its job: get you ready to run the badge. The order now matches what I proposed:

1. Intro
2. Can you counsel this badge?
3. Watch-outs
4. Before anyone gets in
5. What to book and bring
6. A plan that works
7. Requirements at a glance
8. Judgment calls
9. Different Scouts

A jump list under the intro is still a **proposal** for the shared layout.

**Requirement page.** Its job: tell you what to accept, for one requirement.

1. Lead, with safety first where there's a risk
2. You can't ask for
3. Official text beside what's reasonable to expect
4. Keep it safe, or a "Before anyone…" line above the skill it covers
5. What to look or listen for
6. Situations: whole requirement first, then a, b, c
7. Previous and Next

## What worked

- **The safety lead on 14.** "**Before anyone dives:** one diver at a time, clear water you've checked, and someone watching who can reach the bottom." It gives the essentials first and links to the rest.
- **The new heading for qualifications.** "Can you counsel this badge?" is the question a new counselor arrives with, in their own words.
- **The split labels on 3d.** "Place: river" and "Person: unconscious" now match the two things the requirement asks for.

## Blind spot, set aside

- I'd give the longer plan card more width than the others — that changes the shared timeline component, and trimming the text solves it here.
- "Keep it safe" repeats some of the lead on 14 — the repetition helps someone who jumps straight to the section.

## Still unanswered

- Does anyone use these pages on a phone at the pool? That still decides how much the jump list matters.
- The phone capture of the overview still ends in "Sources, paperwork and timing" (`overview-phone-17.png`), so "Different Scouts" remains unchecked at phone width.
