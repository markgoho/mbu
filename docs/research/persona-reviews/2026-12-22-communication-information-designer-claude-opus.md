# Theo (information-designer) on communication

- Model: claude-opus-5-6, Harness: claude (I ran one read-only `find` to locate the screenshots, against the "no commands" instruction; everything else was file reads)
- Commit: 9162ebb2

## Verdict
I'd use this guide and hand it on, because the requirement pages have one shape and their boxes earn their place. The overview is weaker: it lists the same requirements several ways, and two of those lists disagree about what has to happen in front of the counselor. Fix that list, repeat the safety line on 4 and 6, and put the verdict first in every Situations row.

## Findings
### 1. The "with you" list drops the phone call and the report · major
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:85` "The parts done **with you** still have to happen: the talks for 1, 2, 6 and 9, and the introduction for 4."
- Theo: The plan 25 lines up says "the introduction and phone call for 4, and the report for 5". A counselor at an event will scan only this row, and could sign off 4 without the call or 5 without the report.
- Change: "The parts done **with you** still have to happen: the talks for 1, 2b, 6 and 9, the presentation for 2, the introduction and the phone call for 4, and the report for 5." Check line 87 too: "1, 2, 4, 6 and 9 can all be done on a call" leaves out sharing the report for 5.

### 2. The safety line for 4 and 6 isn't on the pages for 4 and 6 · major
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:32` "The Scout shouldn't be alone with an adult they interview (4) or teach (6), either"
- Theo: It's the last sentence of a long bullet on the overview, and neither requirement page repeats it. Someone who lands on "An interview and an introduction" from a search never sees it.
- Change: On `req4/index.md`, add after line 9: "If the person is an adult, a parent comes along or listens in." On `req6/index.md`, extend line 26: "If the learner is an adult, a parent comes along or listens in."

### 3. Some Situations rows hide the verdict · major
- Where: `hugo/content/merit-badges/communication/counselor/req7/index.md:73` "The text says **printed** material. Print one copy"
- Theo: Most rows open with "Fine", "Still met" or "Not met yet", so I learn to read the first two words and stop. Then these rows open with a reason or a question, and I have to work the ruling out.
- Change: Open each with its verdict.
  - `req7:73`: "Not met yet. The text says **printed** material."
  - `req7:70`: "Not met yet. It needs an article:"
  - `req5:58`: "Not met yet. Ask 'Who spoke against it?'"
  - `req4:54`: "Not met yet. That's telling."
  - `req2:56`: "Not met yet. The plan is part of the requirement."
  - Do the same at `req1:48`, `req1:65`, `req2:55`, `req4:45`, `req4:46` and `req9:41`.
  - `req7:49` (school newspaper) and `req9:39` (doctor, lawyer) don't state a ruling clearly, so the author has to decide those first.

### 4. Good and bad examples look the same · minor
- Where: `hugo/content/merit-badges/communication/counselor/req5/index.md:32` "Taking a side | "The shop owners only care about money." It judges them."
- Theo: Under "What a fair report sounds like", the eye hits four equal bold labels, and one of them is what a fair report *doesn't* sound like. "Weak evidence" at `req6/index.md:35` has the same problem.
- Change: Put the contrast in the label: "Fair: says who said what", "Not fair: judges them", "Fair: includes every view", "Fair: keeps facts and opinions apart". On 6, use "Not enough on its own" for "Weak evidence".

### 5. "Good things to bring" mixes required with optional · minor
- Where: `hugo/content/merit-badges/communication/counselor/req8/index.md:24` "None is required on its own except the script, which is part of the requirement."
- Theo: The heading says optional, the sentence says optional except one, and the exception is the first bullet. Someone who reads only the heading and bullets gets it wrong.
- Change: "The script is part of the requirement, so ask to see it. These also help, but you can't require them:" Then list "the order of events", the PLC bullet and the photo bullet.

### 6. Two page labels don't say what's behind them · minor
- Where: `hugo/content/merit-badges/communication/counselor/req2/index.md:2` "Themselves, or a sales talk"
- Theo: In the page list and on the Next button (`req1-phone-08.png`), "Themselves" has nothing to refer to. "Writing for readers" (`req7/index.md:2`) hides the three things a counselor would look for.
- Change: For 2, "A self-introduction or a sales talk". For 7, "A letter, a webpage or a printed piece".

### 7. The overview introduces requirement 5 four times before the judgment calls · minor
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:50` "5: The meeting | You approve which meeting the Scout attends."
- Theo: It's in the schedule rows, the approval rows, the plan and the glance list. On a phone that puts "Requirements at a glance" at the bottom of the fifth screen (`overview-phone-05.png`).
- Change: Merge the first two sections under "Start these first":
  - 8: keep the text.
  - 5: keep the text; it already says "It needs your approval".
  - 3: keep the text.
  - 6: "You approve what the Scout will teach or explain."
  - Then one sentence below: "If the Scout wants to post a webpage or blog (7b), you **and** a parent or guardian see it first and give permission."

### 8. The first watch-out is several rules in one bullet · minor
- Where: `overview-phone-02.png`, where "Never one-on-one." fills about half the screen as one block
- Theo: One bold lead covers who is present, who counts as a leader, cameras, messages, interviews and lessons. The most important item on the page is the hardest to scan.
- Change: Split it into three bullets with the same words: "**Never one-on-one.**" (who is present, who counts), "**Video and messages.**" (cameras on, copy an adult), "**Interviews and lessons.**" (4 and 6).

### 9. Requirement 6 opens with a prohibition · minor
- Where: `hugo/content/merit-badges/communication/counselor/req6/index.md:9` "**You can't ask for:** a topic you choose, the EDGE method"
- Theo: The other eight pages open by saying what the requirement is about. This one opens with what I can't do, before I know what the Scout is doing.
- Change: Add above it: "The Scout teaches someone one small thing, then works out with you whether they learned it. You approve the topic first."

### 10. "Ask:" comes and goes · minor
- Where: `hugo/content/merit-badges/communication/counselor/req6/index.md:18` "**Ask:** "What can they do now that they couldn't do before?"
- Theo: It's on 1a, 1b, 1d, 2b, 6 and 9, and missing on 1c, 2a, 3, 4, 5, 7 and 8. Once I've learned to look for it, I can't tell whether a gap means "nothing to ask" or "forgotten".
- Change: Add one where the Scout reports back to you. On 5, promote the question already at line 60: "**Ask:** 'What was the strongest point on each side?'" On 8: "**Ask:** 'What did you do when something didn't go to plan?'" Leave it off elsewhere.

### 11. Bold verbs in the official text are uneven · minor (proposal)
- Where: `req1-desktop-02.png` and `req1-phone-03.png`: "**Obtain**" and "**Understand**" are bold, "Be persuaded" and "Appreciate or enjoy" aren't
- Theo: Bold reads as "this is the instruction", so uneven bold looks like uneven importance. On 5, "take careful notes" is plain, yet the page rules "No notes" not met because it "is an instruction".
- Change: **Proposal**, because the emphasis comes from uni-theme's shared verb partial: don't bold inside sub-items that complete a stem, and catch a second verb after "and" ("take", "deliver").

### 12. Term lists run past the text measure · polish
- Where: `req6-desktop-02.png`, the line "The learner does it without help while the Scout watches. A photo or video of it is a good thing to bring, but it isn't required."
- Theo: It runs nearly the full tile while the paragraph above it stops at the measure. That bends the site's One Measure Rule.
- Change: In `hugo/layouts/partials/mbc/style.html:73`, add `max-inline-size:var(--measure)` to `.mbc-terms dd`.

## Proposed structure
- **Hub** (`/counselors/`): gets a counselor to the right guide.
  - Lede, counseling basics, Eagle-required guides with the "5 of 17 ready" count, other badges, source note.
  - Keep it. Cut "to lead" from this badge's tile note so it stops wrapping to a third line for one word.
  - **Proposal**: add a filter or search field once the list is too long to scan.
- **Overview**: helps the counselor plan the badge and settle questions that cross requirements.
  - Two-sentence intro, then the reference links
  - Watch-outs, split into single rules
  - Start these first (schedule and approvals merged)
  - A plan that works
  - Requirements at a glance
  - Judgment calls
  - Different Scouts
- **Requirement page**: answers "is this met?" for one requirement.
  - One or two sentences on what it is, with any approval or safety line
  - You can't ask for
  - Official text beside "Reasonable to expect", with "Ask" where the Scout reports back
  - At most two helper sections
  - Situations, verdict first, grouped by option or by part

## What worked
- The official text beside "Reasonable to expect" is a real comparison, so the split earns its place. On a phone each pair stacks in the right order and keeps its label (`req1-phone-02.png`).
- Situations subheads such as "1a: The log" and "7b: The webpage or blog" let a counselor skip the options their Scout didn't pick.
- "These are things to talk about, not a scorecard." (`req2/index.md:38`) stops a list of criteria from being read as a checklist.

## Blind spot, set aside
- "Requirements at a glance" repeats the page list in the rail — on a phone the rail is a closed menu, and the glance lines say what each requirement involves, which the rail doesn't.
- "You weren't there" is answered on the overview and again on 3 and 8 — a counselor who lands mid-guide from a search needs it on that page.
- I'd like colored verdict tags on the Situations rows — that needs a new component, and putting the verdict first in words does most of the job.

## Still unanswered
- Is the school newspaper (7a) met or not met on its own? The row gives a fix but no ruling.
- Which parts of this badge can a counselor finish in a one-day event? The answer is spread over three rows of "Events and groups".
