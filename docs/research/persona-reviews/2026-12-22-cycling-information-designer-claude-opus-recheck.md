# Theo (information-designer) on cycling, re-review

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: 1aaa92a9
- Process: I ran one read-only `find` to locate the screenshots, against the "do not run commands" instruction. Nothing was edited, and the rest used file tools.
- Coverage: I viewed every tile, but the req6 captures still stop early. Phone ends in "6a1: The road safety test" (`req6-phone-17.png`) and desktop ends at "No dates" (`req6-desktop-09.png`). I judged the rest of that page from source. I had no diff, so I took what changed from the triage tables.

## Findings re-checked

- **T1: resolved.** The labels now have a full column (`req6-desktop-06.png`) and stack cleanly on a phone (`req6-phone-14.png`).
- **T2: resolved.** "**Find a situation:**" lists all seven groups (`req6/index.md:15`), and each link matches a current heading. I checked them in source and didn't click them.
- **T3: resolved.** The trail skills and test have their own group (`req6/index.md:152`), and the shared rows sit under "Every test with you" (line 134).
- **T4: resolved.** The first paragraph now names the first aid, bike work, riding skills, safety test and trail skills, and links to the full list (`_index.md:26`).
- **T5: resolved.** Requirement 4 uses ruled rows, and the sub-heading no longer looks like a term (`req4-desktop-02.png`, `req4-desktop-03.png`).
- **T6: resolved.** "the official note, quoted in the overview" says where the link goes (`req6/index.md:20`).
- **T7: resolved.** The row names the bullet and the heading it's under (`_index.md:117`).
- **T8: resolved.** "6a1: Setting it up" comes before the table (`req6/index.md:42`). Requirement 5 now has the opposite order: see finding 4.
- **T9: resolved.** Main highways has its own heading, and 6a2 links to it (`req6/index.md:31`, `:116`). 6b5 still needs the link: see finding 5.
- **T10: resolved.** "Only the road test (6a1a) has them ride both" reads in one pass (`req2/index.md:49`).
- **T11: declined, and I accept that.** Camping has the same section, and First Aid has a close equivalent, so matching them is the better consistency.
- **T12: resolved.** "Only one order is fixed" (`_index.md:76`).
- **T (structure): I agree with reporting it.** The timeline still wraps four and two (`overview-desktop-02.png`, `overview-desktop-03.png`), but that's a shared component. With the new links, I no longer think separate road and trail pages are needed.

## Verdict
I'd use this guide and hand on all of it, including requirement 6. The broken table is gone, and a counselor can now reach the right group from the top of the longest page. What's left is small: one row in the wrong group, a few missing links and some uneven patterns.

## Findings

### 1. Switching options is filed under unusual bikes · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:205` "They switch from road to trail, or back"
- Theo: This row is about which finished rides still count, but it's last under "Bikes that aren't standard", behind a link that says "other bikes". Nobody with that question will look there.
- Change: Move it to "6a2 and 6b4: The six rides and the report". On the overview (`_index.md:50`), link "They can switch" to that group.

### 2. The buddy bullet doesn't link to the buddy answers · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:19` "Usually that's another youth of the same sex, or a group of three."
- Theo: "Usually" sounds like advice, but line 127 says a ride with a mixed pair doesn't count. The only link here leaves the site, so the consequence is easy to miss.
- Change: "**A buddy on every ride.** Another youth of the same sex, a group of three, or their own parent or guardian ([Guide to Safe Scouting](https://www.scouting.org/health-and-safety/gss/gss01/)). A solo ride or a mixed pair doesn't count: see [the buddy](#the-buddy)."

### 3. 6b2 has no link to its "What to look for" rows · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:69` "You're there, on a trail, with a parent or two leaders."
- Theo: 6a1 and 6b1 both link to their rows, but 6b2 doesn't, though three of the rows are for it. On a phone they're about four screens further down (`req6-phone-09.png`, `req6-phone-13.png`).
- Change: Add at the end: "See [what to look for](#6b1-and-6b2-what-to-look-for)."

### 4. "Setting it up" comes after the checklist on requirement 5 · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req5/index.md:31` "## Setting it up"; `req5-desktop-02.png`
- Theo: Requirement 6 now puts setup before what to look for, which is the order the counselor works in. Requirement 5 does it the other way around.
- Change: Move "Setting it up" above "What to look for" on requirement 5.

### 5. 6b5 names main highways without the link · polish
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:85` "They can link trail systems by road, but not on a main highway."
- Theo: The road half links to the definition and the trail half doesn't. A trail counselor may never read 6a2.
- Change: "…but not on a [main highway](#main-highways)."

### 6. The overview sends you to the wrong place for the road test question · polish
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:91` "any coaching question is in the opening lines"
- Theo: That's true on 4 and 5. On 6 the question is under "6a1: Setting it up" (`req6/index.md:44`).
- Change: "Where the Scout shows you something instead, any coaching question is in the opening lines or under "Setting it up"."

### 7. The first plan card has become a to-do list in a paragraph · polish
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:68` "Check that the pair [fits the rule]"; `overview-desktop-03.png`
- Theo: It carries about eight separate jobs in small type and leaves the cards beside it half empty. The buddy check and the law homework are the easiest to miss and the costliest.
- Change: Cut the card to "Hazards (1a), and clothing and gear (3). Choose road or trail, a bike and a buddy." Under the timeline, add "**Before they leave the first session:**" with four bullets: the buddy pair [fits the rule](/merit-badges/cycling/counselor/req6/#the-buddy); they'll look up the bike laws (2) before bike day; trails are agreed (6b4); they know what the ride report needs.

## Proposed structure

**Hub (`/counselors/`).** Its job is to get a counselor to the right guide. No change.
1. Counseling basics
2. Eagle-required guides, with the count
3. Other badge guides
4. The policy note
- **Proposal, still open:** a filter or search field before the list grows toward 140.

**Badge overview.** Its job is to plan the badge and show what must be seen in person. Keep the order.
1. What sets the length, and what you must see
2. No electric bikes, then watch-outs
3. Road or trail
4. The plan, with a short first-session list under it (finding 7)
5. See it, or take it on evidence
6. Requirements at a glance
7. Judgment calls, then Different Scouts
- **Proposal, still open:** a three-column timeline for six-step plans.

**Requirement page.** Its job is to settle whether this requirement is met.
1. Setup lines, then "You can't ask for"
2. Jump links, on long pages only
3. Official text beside what's reasonable to expect
4. Setting it up, where there's a live test, always before the next item (finding 4)
5. What to look for, as ruled rows
6. Situations, grouped by sub-requirement on long pages

## What worked
- The two link lines on requirement 6 do different jobs and say so: "**Jump to:**" for the parts of the page, "**Find a situation:**" for a question.
- "Every test with you" states the shared rules once, so the road and trail groups hold only what's specific to them.
- The handlebar rows separate by what the counselor can see on the bike: "older stem that slides up and down" and "newer stem clamped to the fork".

## Blind spot, set aside
- I'd like the seven situation links as a compact menu, not a sentence — that needs a new component, and the sentence works at both widths.
- The mixed-pair rule is now in the plan, the expectation and the Situations — a counselor may land on any of them, and missing it costs a Scout a ride.

## Still unanswered
- Will counselors use requirement 6 on a phone at the roadside? If so, should the "What to look for" rows also print as a one-page checklist?
- Can the capture script reach the end of requirement 6? Its last two Situations groups haven't been seen as rendered in either round.
