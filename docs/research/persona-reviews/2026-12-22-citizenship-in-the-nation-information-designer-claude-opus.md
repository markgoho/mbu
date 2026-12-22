# Theo (information-designer) on citizenship-in-the-nation

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: f2e66ac0

## Verdict
I'd use this guide and I'd hand it on. Each page type has one job, and the requirement pages put the official text and the bar side by side, which is the comparison a counselor came for. What slows me down is the lower half of each page: reference and rulings swap costumes from page to page, and the verdict in each row is the quietest thing in it.

## Findings

### 1. The verdict is the quietest word in the row · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req5/index.md:29` "Five episodes on one Saturday | Not met. That's one day."; also `req5-desktop-02.png`
- Theo: I scan the bold situations and find mine, then have to read prose to learn whether it's yes or no. In that tile "Fine", "Not met" and "Not met as written" all sit in the same plain weight.
- Change: Where an answer opens with a verdict, bold it: `**Not met.** That's one day.`, `**Fine.** It's still that day's news.`, `**Your call.** The requirement asks for approval…`. Apply it on all eight pages, and leave rows that open with a question to ask as they are.

### 2. Reference and rulings wear the same clothes, on some pages · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req4/index.md:19` "## What to listen for" uses ruled `mbc/qa` rows, while `req3/index.md:39` "## Checks to listen for" uses the unruled `mbc/terms` list; compare `req4-desktop-01.png` and `req3-desktop-02.png`
- Theo: The same kind of content looks different on neighboring pages. On 2 and 4 the examples look exactly like the Situations below them, so the eye can't tell "examples" from "rulings".
- Change: Use `mbc/terms` for the listening examples on req2 and req4. The component's own note calls it "reference, not rulings" (`hugo/layouts/partials/mbc/style.html:70`).

### 3. Group headings in Situations look like row labels · minor
- Where: `req5-desktop-01.png`: "The five days" sits directly above "They missed a day" in what looks like the same size and weight; `hugo/layouts/partials/mbc/style.html:84` sets that heading to `font-size:1.125rem`
- Theo: Read alone, the bold text is one flat list. On the phone (`req7-phone-06.png`), "7a: A historic place" reads like a situation with its answer missing.
- Change: **Proposal** (shared style, affects every guide): set these headings at the design system's Subtitle size, 1.25rem/1.625rem.

### 4. The title of 7 describes only some of its options · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req7/index.md:2` "Two places that belong to the nation"
- Theo: One of the four options is research with no visit, and another can be a state capitol. This label appears in the rail, the glance list and Previous/Next, so it's doing wayfinding work and pointing slightly wrong.
- Change: `title: "Two of four: places and a monument"`. In `_index.md:9`, use `tile_note: "five days of news, two of four places or research, a letter"`.

### 5. Two things called "Overview" · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:8` `nav_title: "Overview"`; `req5/index.md:32` "see the [overview](../#different-scouts)"; `req1-desktop-01.png` shows an Overview tab and an Overview rail item together
- Theo: The tab goes to the badge and the rail item goes to the counselor guide. "See the overview" makes me guess which, and it doesn't say what I'll find there.
- Change: Name the destination in the links: `see [A Scout with special needs](../#different-scouts)` and `see [Prerequisites done before an event](../#judgment-calls)`. Renaming the rail item to "Start here" is a **proposal**, since every guide should match.

### 6. "What the Scout chooses" is labeled with bare numbers · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:40` "5 | Watching the national evening news, or reading the main stories…"; `overview-phone-03.png`
- Theo: The boldest thing in each row is a digit, and this section comes before the list that says what the digits mean. On the phone that digit also takes over a quarter of the row's width.
- Change: Use words, and drop `compact="true"`: `5. The news`, `6. The speech`, `7. Two of four`, `8. The letter`.

### 7. Six checks, promised as rows but not drawn as rows · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req3/index.md:41` "Examples, not an answer key. One in each row is enough."
- Theo: There are no rows on the screen (`req3-desktop-02.png`), only six short stacked entries. The counselor is ticking off six directions, and nothing says that six is the count.
- Change: "Examples, not an answer key. There are six directions, and one example of each is enough."

### 8. Reference lists run past the reading measure · polish
- Where: `req3-desktop-02.png`: "Override a veto with two-thirds of both houses…" runs nearly the full width of the tile, well past the intro paragraphs on other pages
- Theo: The site has one line length for text, and this list quietly ignores it. `.mbc-row dd` is capped, but `.mbc-terms dd` at `hugo/layouts/partials/mbc/style.html:73` isn't.
- Change: Add `max-inline-size:var(--measure)` to `.mbc-terms dd`. It's a shared style, so it touches every guide, but it applies an existing rule and isn't a redesign.

### 9. Suggested speeches are buried in sentences · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req6/index.md:31` "Martin Luther King Jr., "I Have a Dream" (1963). Franklin D. Roosevelt, asking Congress to declare war on Japan (1941)."
- Theo: This is a pick list, and the overview tells counselors to send families one. As run-on lines I can't scan it or copy it.
- Change: Under each of the three labels, use a plain bulleted list with one speech per line: speaker, title, year.

### 10. The glance line for 6 loses the reader · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/req6/index.md:6` "Choose a speech you approve, then explain who, when, why, what and what it means to the Scout."
- Theo: "Why, what and what it means" makes me read it twice, in the one list built for reading once.
- Change: "Choose a speech you approve. Explain its author, its times, its message and its importance, and pick a line that means something to them."

### 11. "Requirement N of 8" is the same thing said twice · polish
- Where: `req2-desktop-01.png` under the title, and `req2-desktop-02.png` above Previous and Next
- Theo: The one at the bottom earns its place beside Previous and Next. The one in the head bends the site's own rule that page-specific facts are "never in the head" (`docs/research/persona-reviews/raw/shots/DESIGN.md:310`).
- Change: **Proposal** (affects every guide): either remove the line from the head, or record it in DESIGN.md as an exception for people who land mid-guide.

### 12. One rail heading breaks sentence case · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-nation/counselor/_index.md:6` `group_title: "Getting Started"`
- Theo: The rail reads "Getting Started", then "The Constitution", "How the nation works" and "News and speeches". The design rules ask for sentence case in rail group titles.
- Change: `group_title: "Getting started"`, and the same in the other guides.

## Proposed structure

**Hub (/counselors/)**: gets a counselor to the right guide.
1. Title and one-sentence lede
2. Counseling basics
3. Badge guides: Eagle-required, with the "3 of 17 ready" count
4. Badge guides: other badges
5. The note on which source wins

**Proposal**: add the index-page search field once the list outgrows a screen or two. Four guides don't need it, but 140 would.

**Overview**: helps a counselor plan the badge and settle questions that cross requirements.
1. What the badge involves, and the between-session work
2. Watch-outs
3. What the Scout chooses, labeled in words
4. A plan that works
5. Requirements at a glance
6. Judgment calls, with verdicts in bold
7. Different Scouts

**Requirement page**: answers "is this enough?" for one requirement.
1. One line of advice, only when there is something to say
2. You can't ask for
3. Official text beside what's reasonable to expect, with a question to ask
4. Reference, always in the `mbc/terms` treatment
5. Situations, always in the ruled rows, with verdicts in bold and visible group headings (**proposal**, finding 3)
6. Position, Previous and Next

## What worked
- The side-by-side pair is a real comparison. In `req7-desktop-01.png`, "**Visit** a place that is listed…" sits beside "A visit in person to a place on **either** list", and on the phone each pair stacks in the right order with its label repeated.
- "**You can't ask for:**" opens every requirement page in the same place and the same words, so by the second page I know where to look (`req5/index.md:9`).
- Boxes are rare, so they mean something. The gray box is always the official text, the plan is the only set of cards, and no heading carries a decorative icon (`overview-desktop-02.png`).

## Blind spot, set aside
- "Requirements at a glance" repeats the rail, so cut it. The rail is collapsed on a phone, and the list adds a line saying what each requirement asks.
- The official text is already on the Requirements tab, so don't restate it. A counselor who lands on one page from a search needs it there, and it is half of the comparison.
- "Reasonable to expect" is small and muted, so make it a proper heading. The bold lead-ins below it carry the scan path, and a bigger label would repeat five times on page 3.

## Still unanswered
- On a phone, does the "Counselor guide pages" control show which page I'm on when it's opened? The screenshots only show it closed.
- Can a counselor link to a single situation, such as "They missed a day", to send to a parent or another counselor?
- Is there a print or one-page view for a counselor at an event with poor signal?
