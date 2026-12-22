# Theo Park (information-designer) on citizenship-in-the-world

- Model: Claude Opus 5.6, Harness: claude
- Commit: 777ff936
- Screenshots: I opened 47 of the 111 tiles, picked to cover what changed. The rest I checked in source only.

## Findings re-checked
- **T1** (no jump to an option on 4 and 7): resolved. The line sits right after "You can't ask for" and fits the first phone screen on both pages (`req4-phone-01.png`, `req7-phone-01.png`). Every link target matches its heading in source; I couldn't click them. The two reference links I suggested for 4 weren't added: finding 2.
- **T2** (sub-heading size): not resolved. I accept keeping a shared style out of this PR, but not leaving it without an issue: finding 1.
- **T3** (numbers before names; choices listed twice): resolved for the plan, which now names 2 to 6 (`overview-desktop-02.png`). I accept the declined reorder: the other guides also put the plan before "Requirements at a glance".
- **T4** (thirteen judgment calls in one list): resolved in structure. The three groups are the right ones, but they're hard to see because of T2.
- **T5** (verdict isn't first): resolved for the rows I quoted (`req2-desktop-03.png`, `req7-desktop-06.png`). Three other rows still bury it: finding 4.
- **T6** (reference headings without numbers): resolved. Both wrap cleanly at 390px (`req3-phone-03.png`, `req5-phone-03.png`).
- **T7** (glossary width): not resolved (`req2-desktop-02.png`). I accept the reason, and it can share T2's issue.
- **T8** (safety rules split up): resolved. The two now sit together and fit one phone screen (`overview-phone-02.png`).
- **T9** (UN and UNICEF said three times): resolved. It's one row plus the expectation (`req4-desktop-05.png`).
- **T10** (opening doesn't add up): resolved. "Two parts need more" matches what follows (`overview-phone-01.png`).
- **T11** (long tile note): resolved. It's three lines, the same as Citizenship in the Nation beside it (`counselors-desktop-01.png`).
- **T12** (hub header spacing): not resolved (`counselors-phone-01.png`). I accept the reason: it's a theme fix.

## Verdict
I'd use this and hand it on now; nothing left should hold the merge. The jump line gets a counselor to the right option from the first screen. The main thing left is shared: group headings still look like the rows beneath them, and this round added three more.

## Findings
### 1. The new group headings look like rows · minor
- Where: `overview-phone-08.png`, "Work done somewhere else" directly above "Work done before the Scout met you"; `hugo/layouts/partials/mbc/style.html:84` "font-size:1.125rem;line-height:1.5rem"
- Theo: Two bold lines of the same size, both starting "Work done". The grouping is there, but my eye reads it as a row with no answer.
- Change: In this PR, rename the group to "Credit from somewhere else". Open one issue for the shared styles: Subtitle size (1.25rem/1.625rem) for these headings, which DESIGN.md already assigns to "sub-headings in an article", plus the glossary width (T7) and the hub header (T12).

### 2. Requirement 4's jump line skips its reference lists · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req4/index.md:13` "**Jump to situations:**"
- Theo: Mid-conversation I'm as likely to need what Interpol does as a ruling. Those facts start about five phone screens down (`req4-phone-05.png`, `req4-phone-06.png`), and nothing at the top says they exist.
- Change: Add a second line: "**Jump to facts:** [4b: The five terms](#4b-the-five-terms) · [4c: What each organization does](#4c-what-each-organization-does)".

### 3. The far-from-home row answers two questions · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req7/index.md:124` "Not met as written: the text says "in your area". It sets no distance, so a day trip fits, and where the edge falls is your call."
- Theo: It opens with a no, then a yes, then "your call". I'm not questioning the ruling, only that I can't get it from the first words.
- Change: Split it, keeping the ruling. "A festival a day trip away | Counts. The text says "in your area" and sets no distance, so where the edge falls is your call." and "A festival on a family trip far from home | Not met. It isn't in their area."

### 4. Three rows still bury the verdict · polish
- Where: `req1/index.md:23` "That's the first half. Not met yet."; `req7/index.md:70` "Those are on a State Department website (travel.state.gov), so they count if there's an issue in them"; `req7/index.md:81` "It can serve 7a. For 7b they still need a news story"
- Theo: Most rows around them now open with the ruling, so these three stand out.
- Change:
  - Line 23: "Not met yet. That's the first half. Ask…"
  - Line 70: "Counts if there's an issue in them, such as why Americans are warned not to visit a place. Those pages are on a State Department website (travel.state.gov)."
  - Line 81: "Not met for 7b, which needs a news story, and the U.S. government isn't a foreign one. It can serve 7a."

### 5. The prerequisites link can land closer · polish
- Where: `req7/index.md:59` "[Prerequisites done before an event](../#judgment-calls)"
- Theo: The row now has its own group heading, but the link still goes to the top of the section.
- Change: Point it to `../#events-and-groups`.

## Proposed structure
- **Hub** (job: get a counselor to the right guide): no change to the order.
  1. Title and intro, with space below (shared theme fix)
  2. Counseling basics
  3. Eagle-required guides
  4. Other guides
  5. The note on sources
- **Overview** (job: plan the badge and settle questions that cross requirements): keep the shared order.
  1. Summary
  2. Watch-outs, safety first
  3. What the Scout chooses
  4. A plan that works
  5. Requirements at a glance
  6. Judgment calls in three groups
  7. Different Scouts
  - **Proposal**: larger group headings, in every guide at once.
- **Requirement page** (job: decide whether this requirement is met)
  1. One line of orientation
  2. "You can't ask for"
  3. Jump lines on 4 and 7: situations, then facts where there are any
  4. Official text beside what's reasonable to expect
  5. Reference facts, numbered
  6. Situations, grouped, verdict first

## What worked
- "**Jump to situations:** 7a: Website · 7b: News story · 7c: Visit" (`req7/index.md:13`) uses plain links and needs no new component.
- The plan can be read on its own: "U.S. citizenship and two other countries (2), the world event and foreign country (3)" (`_index.md:54`).
- The 7e rows can be scanned by first word alone: "Not met.", "Counts.", "Counts if they went to see it." (`req7-desktop-06.png`).

## Blind spot, set aside
- I'd still put "Requirements at a glance" before the plan. — Every guide shares the order, and a counselor who uses two guides gains more from sameness.
- I'd make the jump line a row of buttons. — That's a new component, and the links already work as a list.
- I'd cut "The Scout describes both" from the 4c expectation, since a row says it again. — A counselor may read only one of the two.

## Still unanswered
- After a jump on a phone, does the heading clear the sticky "Counselor guide pages" bar? Still screenshots can't show that, so someone should tap one link on 4 and one on 7.
- Which judgment calls will move to a shared page, and is there an issue for it?
