# Theo (information-designer) on cycling

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: f9ba4fbf
- Process: I read the first files with read-only shell commands, against the "do not run commands" instruction. Nothing was edited, and the rest was read with file tools.
- Coverage: I viewed every tile, but the req6 captures stop early. Phone ends in "The six rides and the report" and desktop in "The long ride", so I judged the rest from source.

## Verdict
I'd use this guide, and I'd hand on the overview and requirements 1 to 5 today. Requirement 6 needs work first: one table is visibly broken, and the page is too long for its four jump links. The official-text-beside-expectation pairs earn their place on every page.

## Findings

### 1. The "Which rides count" labels are crushed into a sliver · major
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:103` "{{< mbc/qa compact="true" >}}"; `req6-desktop-06.png`, `req6-phone-13.png`, `req6-phone-14.png`
- Theo: "Lots of short rides that add up" runs five lines deep beside a one-line answer, with most of the row empty. The compact style is meant for short labels such as requirement ids, and this is the table a counselor will look up most.
- Change: Use `{{< mbc/qa >}}` with no `compact`, like every other table in the guide.

### 2. Requirement 6 is too long for its four jump links · major
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:13` "[which rides count](#which-rides-count), [situations](#situations)"; the phone capture runs past 17 tiles
- Theo: One "situations" link drops you at the top of 42 rows in five groups. A counselor asking about the 50-mile ride has to scroll past the buddy, the road test and the six rides.
- Change: Keep the first line and add a second: "**Situations:** [the buddy](#the-buddy), [the safety test](#6a1-the-road-safety-test), [the six rides and the report](#6a2-and-6b4-the-six-rides-and-the-report), [the long ride](#6a3-and-6b5-the-long-ride), [other bikes](#bikes-that-arent-standard)." Update the safety test anchor if finding 3 is taken.

### 3. The trail safety test has no Situations group · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:127` "### 6a1: The road safety test"
- Theo: A trail counselor scans the headings, finds nothing for 6b1 or 6b2, and assumes there's no advice. Yet "They tell you how they'd do it" and "Another adult tested them, or they sent a video" are questions for both options.
- Change: Rename the group "6a1, 6b1 and 6b2: The safety test". Put the shared rows first and prefix the road-only rows "6a1:", as the long-ride group already does.

### 4. The overview gives two different lists of what you must see · minor
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:26` "You do have to be there for the bike inspection (4), the riding skills (5) and the safety test in 6."; line 81 "(6a1, or 6b1 and 6b2). Also the first aid in 1b that's done by hand."
- Theo: The first paragraph gets the most reading, and it leaves out the hands-on first aid and the trail handling skills. Someone who plans from it will be short.
- Change: "You do have to see the hands-on first aid (1b), the bike work (4), the riding skills (5) and the test in 6, plus the trail skills if they choose trails. [The full list](#see-it-or-take-it-on-evidence) is below."

### 5. "What to look for" looks different on requirement 4 · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req4/index.md:50` "{{< mbc/terms >}}"; `req4-desktop-02.png`, compared with `req5-desktop-01.png`
- Theo: Requirements 5 and 6 use ruled rows for this content, but requirement 4 uses a loose stack. There the sub-heading "4b and 4c: Fit, brakes and shifting" looks the same as the term "Saddle" under it, so the levels collapse.
- Change: Use `mbc/qa` for both lists under "What to look for" on requirement 4 (lines 50 and 62). Keep `mbc/terms` for plain reference.

### 6. The e-bike link says "official page" but goes to our overview · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:18` "by [the note on the official page](/merit-badges/cycling/counselor/#no-electric-bikes)"
- Theo: The label promises scouting.org and the link lands on this guide. That blurs the line between official wording and ours.
- Change: "**No e-bikes.** See [the official note, quoted in the overview](/merit-badges/cycling/counselor/#no-electric-bikes)."

### 7. "Special needs" points to a heading that doesn't say that · minor
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:115` "See [special needs](#different-scouts) if there's a disability."
- Theo: You click "special needs", land on "Different Scouts", and the item you want is the last of five bullets. The label should match what the eye finds.
- Change: "You can't. If there's a disability, see "A Scout with a disability" under [Different Scouts](#different-scouts)."

### 8. Route preparation comes after the scoring table · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:52` "Before you start, ride or drive the route yourself."
- Theo: This is the first thing to do and the last thing in the section, with no heading. Requirement 5 gives the same kind of content its own "Setting it up" heading.
- Change: Move it above the "6a1: What to look for" table under "### 6a1: Setting it up".

### 9. "Not on main highways" adds nothing where it stands · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:29` "**Not on main highways**"; line 112 ""Main highway" isn't defined. Our reading:"
- Theo: The bullet repeats the official text beside it, while the useful part sits far down the page with no link. It's the same thing said twice, and the answer is somewhere else.
- Change: "**Not on main highways.** The text doesn't define them; see [our reading](#which-rides-count)."

### 10. The left-turn row is hard to parse · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req2/index.md:49` "this guide wants the other too only for the road test (6a1a)"
- Theo: I read it three times. It also says "this guide wants" for something the official text of 6a1a asks for.
- Change: "That's one good way. Riding both kinds of left turn is only for the road test (6a1a). Here, ask how someone would turn from the lane; an explanation is enough."

### 11. Source conflicts get a section on one page and rows on the others · polish
- Where: `hugo/content/merit-badges/cycling/counselor/req1/index.md:65` "## Where the sources differ"
- Theo: Helmet age (requirement 3), bar height (4) and distance from parked cars (6) are the same kind of content, and all sit in Situations. Two items don't earn a main heading here.
- Change: Make them two Situations rows: "1b: Scrape or pluck a stinger" and "1b: Where to hold a snakebitten limb". Start each answer "Accept either."

### 12. "Only two things have a set order" describes one thing · polish
- Where: `hugo/content/merit-badges/cycling/counselor/_index.md:74` "Only two things have a set order: in the road option the long ride comes after the six rides, and in the trail option it does too."
- Theo: I went looking for the second thing. It's the same rule for both options.
- Change: "Only one thing has a set order: the long ride comes after the six rides, on road or trail."

## Proposed structure

**Hub (`/counselors/`).** Its job is to get a counselor to the right badge guide. Keep it as it is for now.
1. Title and lede
2. Counseling basics
3. Eagle-required guides, with the count
4. Other badge guides
5. The policy note
- **Proposal:** add a filter or search field before "other badges" grows toward 140.

**Badge overview.** Its job is to help the counselor plan the badge and know what they must see in person.
1. What sets the length, and what you must see
2. No electric bikes
3. Watch-outs
4. Road or trail (a real comparison, so the split stays)
5. The plan
6. See it, or take it on evidence
7. Requirements at a glance
8. Judgment calls
9. Different Scouts
- **Proposal:** the six plan cards wrap four and two on desktop (`overview-desktop-02.png`, `overview-desktop-03.png`), which weakens the sequence. A three-column timeline would give two even rows.

**Requirement page.** Its job is to settle whether this requirement is met.
1. One or two lines of setup, then "You can't ask for"
2. Jump links, on long pages only
3. Official text beside what's reasonable to expect
4. Setting it up, where there's a live test
5. What to look for, always as ruled rows
6. Situations, grouped by sub-requirement on long pages
- For requirement 6, keep one page with items 3 to 5 repeated inside each option, then "Which rides count", then shared Situations.
- **Proposal:** if it still feels long after findings 2 and 3, try separate road and trail pages. That changes the one-page-per-requirement pattern.

## What worked
- The pairs put the official text and the expectation side by side, and they hold up on a phone because the label repeats: "Reasonable to expect" (`req4-phone-02.png`).
- "**You can't ask for:**" is in the same place on all six pages, so the limit is read before the detail.
- The road and trail cards are a true comparison with matching facts and a bold total: "**150 miles.**" and "**52 miles.**"

## Blind spot, set aside
- The seven rides' distances appear on the overview, in the official text and again in the expectation — a counselor may land on requirement 6 from a search, so the repetition helps.
- I'd like met / not yet markers on the Situations rows — that needs a new component, and most answers already open with the ruling ("Fine", "Not yet", "Not met").
- The right half of the 6a1 pair is mostly empty on desktop (`req6-desktop-02.png`) — it's the cost of quoting the official text in full, and the link to "what to look for" covers it.

## Still unanswered
- Does a counselor running only the trail option ever need the road half of requirement 6, or would they rather not see it?
- Will counselors use this page on a phone at the roadside? If so, should the "What to look for" tables also print as a one-page checklist?
