# Theo (information-designer) on hiking

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 29e68419

## Verdict
I'd use the requirement pages and hand them on: official text, what's reasonable to expect, then situations is a scan path I can learn once. The overview is doing two jobs, getting a counselor started and storing requirement 4 rulings, and the second one hides answers from the page where people will look for them. Fix that split and point requirement 4's jump line at its own checklist, and the structure is sound.

## Findings

### 1. Requirement 4 rulings live on the overview, with no pointer from requirement 4 · major
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:65` "## Hikes that count for something else"; also `_index.md:83` "Hikes from before the Scout met you"
- Theo: Both are "does this hike count?" questions, and there's a page with a heading called "Which miles count". I'd look there, find nothing about Camping or earlier hikes, and conclude the guide doesn't cover it.
- Change: Move the "Hikes that count for something else" section to `req4/index.md` as an h3 group after "Which miles count", and move the "Hikes from before the Scout met you" row into "Plans and approval". Leave one line on the overview: "A hike used for another merit badge, or done before you met the Scout? See [requirement 4](/merit-badges/hiking/counselor/req4/#hikes-that-count-for-something-else)."

### 2. The jump line skips the most important section on the page · major
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:13` "**Find a situation:** [plans and approval](#plans-and-approval), [which miles count](#which-miles-count), [stops and days](#stops-and-days)."
- Theo: The page opens by saying my part comes before each hike, then gives me links to everything except the list I use before each hike. On a phone, that checklist doesn't start until the third tile (`req4-phone-03.png`).
- Change: "**Jump to:** [before you approve a plan](#before-you-approve-a-plan), [plans and approval](#plans-and-approval), [which miles count](#which-miles-count), [stops and days](#stops-and-days)." Add the new group from finding 1 if it moves.

### 3. The overview buries its way in to the requirement pages · minor
- Where: `overview-phone-06.png` (the "Requirements at a glance" list); `_index.md:50` "Talk over 3, because the training starts now. Start 1 and 2."
- Theo: The session plan talks in bare numbers before the page has told me what 1, 2 and 3 are. On a phone the list that explains them is on the sixth of 13 tiles, and the only earlier route is a closed "Counselor guide pages" control.
- Change: Move "Requirements at a glance" above "A plan that works". In the plan, name the requirement at first use: "Talk over getting in shape (3), because the training starts now. Start first aid (1) and hiking practices (2)."

### 4. The session plan gets the only boxes on the page, and they don't hold together · minor
- Where: `overview-desktop-02.png` (four cards in a row, "Last session" alone on the next); `_index.md:57` "This is a suggestion, not a rule."
- Theo: The eye hits the boxes first, and they hold the one section that's optional. Five stages wrap four and one, so the sequence breaks, and second labels such as "Finish" and "The long day" add nothing to the olive line above them.
- Change: Use the existing `mbc/qa` rows with the stage as the label: "First session | Settle how plans get approved. …" and so on, dropping the second label. It then matches "Settle these before the first hike". Changing the timeline component itself would be a **proposal**.

### 5. Group headings look the same as row labels · minor
- Where: `req4-desktop-03.png` ("Which miles count" above "9.5 miles"); `hugo/layouts/partials/mbc/style.html:84` "font-size:1.125rem;line-height:1.5rem"
- Theo: The heading that names a group and the label of the first row under it are the same size and weight, so only the gap tells them apart. Someone scrolling requirement 4 for "Stops and days" can go straight past it.
- Change: Set the h3 to the design system's Subtitle size, 1.25rem/1.625rem. DESIGN.md already gives that size for "sub-headings in an article", so this restores a rule. It affects every counselor guide.

### 6. "Accept either" rulings are styled as a glossary · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req1/index.md:66` "Accept either."; `hugo/layouts/partials/mbc/style.html:70` "A glossary: reference, not rulings."
- Theo: These four items tell me what to accept, which is a ruling, but they get the quiet reference style. The same kind of content should look the same, and rulings are rows everywhere else in this guide.
- Change: Switch this block from `mbc/terms` to `mbc/qa`, and make the lead sentence do more work: "Sources disagree on these. Accept either answer."

### 7. Trail courtesy is filed under the wrong heading · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req2/index.md:50` "Who gives way"; `req2/index.md:51` "On a road"
- Theo: The heading says "The principles and the code", and these two are neither. They support courtesy and safety in 2a, so a counselor checking 2a has no reason to look here.
- Change: Split the block. Put "## Trail manners for 2a" with these two entries first, then "## The principles and the code for 2b and 2c" with the other eight.

### 8. The "five-line version" isn't shown in lines · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req2/index.md:35` "The five-line version below is enough."; `req2-desktop-03.png`, where the Outdoor Code runs on as one paragraph
- Theo: I'm sent to look for five lines and find a sentence-shaped block. A Scout may well read this aloud from my screen, so the layout matters.
- Change: Give the Outdoor Code its own short sub-section after the principles, as a blockquote with one line per phrase: "As an American, I will do my best to: / Be clean in my outdoor manners. / Be careful with fire. / Be considerate in the outdoors. / Be conservation minded."

### 9. "Judgment calls" is ten rows in no visible order · minor
- Where: `overview-desktop-04.png` and `overview-desktop-05.png`; `_index.md:80` "## Judgment calls"
- Theo: Earlier work, camp, worksheets, pamphlet errors and age 18 all sit in one run. Requirement 4 groups its situations, and the overview should too.
- Change: Add three h3 groups: "Work done elsewhere" (partial, First Aid badge, merit badge university, summer camp), "Proof and paperwork" (did it happen, worksheet, pamphlet) and "Timing" (requirements changed, close to 18).

### 10. A link label that doesn't say what's behind it · polish
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:34` "[Requirement 4](/merit-badges/hiking/counselor/req4/#before-you-approve-a-plan) lists what to look for."
- Theo: The link goes to a specific checklist, but the label promises a whole page. It's the best shortcut on the overview and it's undersold.
- Change: "Use the [checklist before you approve a plan](/merit-badges/hiking/counselor/req4/#before-you-approve-a-plan)."

### 11. Two hub tiles share nearly the same house icon · polish
- Where: `counselors-desktop-01.png`, Citizenship in the Community and Family Life
- Theo: An icon should help me recognize a badge, and here two badges get a house. Hiking's walker does the job well.
- Change: Keep the house for Family Life and give Citizenship in the Community a civic glyph, such as a town hall, from the same icon set.

### 12. The hub won't hold up at 140 guides · polish
- Where: `counselors-phone-01.png` to `counselors-phone-03.png` (14 guides fill most of three screens); `hugo/content/counselors/_index.md:4` "The basics answer the questions every counselor has, for any merit badge."
- Theo: One column of tiles is fine for 14 badges, but at 140 it's a very long scroll with no way to filter. DESIGN.md already builds index pages from a search field plus link tiles, and this one has only the tiles.
- Change: **Proposal:** add the search field to the hub's page head, scoped to counselor guides, before the "other badges" section grows. It isn't a Hiking fix and shouldn't hold up this guide.

## Proposed structure

**Hub (/counselors/):** gets a counselor to the right badge guide.
- Title and a short lede
- Search field (**proposal**)
- Counseling basics
- Badge guides: Eagle-required, then other badges
- The note on sources

**Badge overview:** gets a counselor ready for the first session.
- What decides how long the badge takes, and what these pages cite
- Watch-outs
- Settle these before the first hike
- Requirements at a glance
- A plan that works, as rows
- Judgment calls for the whole badge, in three groups, with one line pointing to requirement 4 for "does this hike count?"
- Different Scouts

**Requirement page:** settles whether this Scout has met this requirement.
- One line on timing, then "You can't ask for"
- A jump line when the page is long, including any checklist
- Official text beside what's reasonable to expect
- Checklist or reference material, headed with the sub-requirement it serves
- Situations, grouped under h3 headings when the list is long

## What worked
- The official text beside "Reasonable to expect" is a real comparison, so the side-by-side layout earns its place. It also survives the phone, where each block keeps its label (`req2-phone-03.png`).
- "**You can't ask for:** a certain pace, a certain trail, hills, a loaded pack" (`req4/index.md:11`) sits in the same place on all five requirement pages and answers a whole class of questions in one line.
- The hub tile note, "five long hikes, each with a plan you approve first" (`_index.md:9`), tells me the shape of the badge and my job in it before I click.

## Blind spot, set aside
- The official requirement is repeated in full, including "10-mile hike #1" to "#4" — a counselor who lands mid-guide from a search needs the exact words in front of them.
- A hike cut short is covered on both the overview (`_index.md:44`) and requirement 4 (`req4/index.md:78`) — one is advice to give in advance and the other is a ruling afterward, so each belongs where it is.
- I'd like the official text to stay in view beside long expectations, because the left column runs empty in `req2-desktop-01.png` — that changes the component, and nobody fails the task without it.

## Still unanswered
- What does the "Counselor guide pages" control look like when it's open on a phone? Every tile shows it closed, and it's the main wayfinding there.
- Do the gray official boxes and hairlines still separate clearly in the dark theme? There are no dark screenshots.
- How does a counselor get from a badge guide back to the hub? The breadcrumb goes through Merit Badges, and I saw no link to /counselors/ itself in the tiles.
