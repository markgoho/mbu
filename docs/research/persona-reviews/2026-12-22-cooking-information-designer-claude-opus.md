# Theo (information-designer) on cooking

- Model: claude-opus-5-6, Harness: claude
- Commit: c7374d99

## Verdict
I'd use this guide and hand it on: every requirement page does one job, with the official words on the left and what to expect on the right. The trouble is in the summary layer, where the overview cards say "Cook" for things the requirement pages say needn't be cooked. After that it's labels: reference lists and rulings look alike, and several headings don't say which requirement they serve.

## Findings

### 1. The overview cards say "Cook" where the pages say "prepare" · major
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:58` "**Cook:** all six"; `_index.md:65` "**Cook:** 2 of the meals and the snack"; `_index.md:72` "That's nine meals, two snacks and two desserts."
- Theo: `req5/index.md:42` says of the snack and dessert, "Neither has to be cooked", and requirement 6 needs only one cooked meal. A counselor who stops at the card could turn down trail mix or a sandwich, and "nine meals" is also the number *planned* in requirement 4 alone.
- Change: Use "**Make and serve:**" on all three cards. Replace line 72 with "In all, the Scout makes and serves nine meals, two snacks and two desserts. The planning covers more: 16 meals."

### 2. Rulings on 5d are split between two lists · major
- Where: `req5/index.md:75` "## Fire and stoves"; `req5/index.md:87` "## Situations"
- Theo: Both lists hold rulings on 5d, but only the second has "5d:" labels. Someone scanning Situations for a fire ban goes through every 5d row and never learns the answer was one heading up (`req5-desktop-04.png`).
- Change: Put both under "Situations", as requirement 4 does, with sub-headings "5d: Fire and stoves" and "Everything else". Update the `req5/#fire-and-stoves` link at `_index.md:42` to the new anchor.

### 3. Reference headings don't say which requirement they serve · minor
- Where: `req1/index.md:60` "## Facts to check against"; `req2/index.md:48` "## Two models, both fine"; `req2/index.md:76` "## The ten label words"; `req5/index.md:62` "## Seven principles, in a camp kitchen"
- Theo: "What to listen for in 1b" tells me where I am, and these don't. On a phone the list is several screens below the requirement it supports (`req2-phone-05.png` to `req2-phone-08.png`).
- Change: "Facts to check for 1c and 1e", "Amounts for 2a: two models, both fine", "The ten label words in 2e", "The seven principles in a camp kitchen (5h)".

### 4. The 3a answers run three facts together · minor
- Where: `req3/index.md:46` "Dry heat all around, in an oven. Set the oven and let it heat up. Biscuits, cookies, chicken."
- Theo: The page asks for equipment, temperature control and a food, then gives all three unlabeled in one line, ten times over. I have to parse each row while a Scout is talking.
- Change: Label the parts in the existing rows: "**Equipment:** an oven. **Temperature:** set it and let it heat up. **Foods:** biscuits, cookies, chicken."

### 5. Reference facts look the same as rulings · minor
- Where: `req1/index.md:53` and `req3/index.md:45` use `{{< mbc/qa >}}`; `req1/index.md:62` "{{< mbc/terms >}}"
- Theo: First aid facts and cooking methods get the same ruled rows as Situations, while the food safety facts right below get a plain list (`req1-desktop-03.png`). Same kind of content, two looks on one page.
- Change: Use `mbc/terms` for "What to listen for in 1b" and "in 3a", and keep `mbc/qa` for situations and rulings.

### 6. Requirement 4's group headings don't stand out, and 4d is in two groups · minor
- Where: `req4/index.md:71` "### 4d: What counts as a method"; `req4/index.md:84` "### 4d to 4f: The meals"; `req4-desktop-04.png`
- Theo: The group heading is the same size and weight as the bold row labels under it, so the eye reads one long list. The rows also drop the "4d:" labels that the other requirement pages use.
- Change: Keep the groups and add the requirement label to each row, such as "4e: No adult has told you". **Proposal:** make sub-headings in Situations a step larger than row labels in `style.html:84`.

### 7. The three cards don't lead anywhere, and their names don't match the pages · minor
- Where: `_index.md:49` `title="4: At home"`; `_index.md:56` `title="5: Outdoors"`; `_index.md:63` `title="6: On the trail"`
- Theo: These are the most noticeable boxes on the overview and they look like ways in, but nothing in them is a link. The rail calls the same pages "Cooking at home", "Camp cooking" and "Trail and backpacking meals".
- Change: Use the page names as card titles, and end each card with a link, such as "[Requirement 5 in full](req5/)".

### 8. The last step of the plan is a string of codes · minor
- Where: `_index.md:82` "5f and 5h, 6e and 6f, and 7."
- Theo: Every other stage says what happens. This one makes a new counselor open three pages to find out what the final session is for.
- Change: "Talk about the camp meals (5f, 5h) and the trail meals (6e, 6f). Then the career or hobby (7)."

### 9. The overview repeats itself and the general page · minor
- Where: `_index.md:105` "They don't count here, and these don't count there."; `_index.md:108` "Accept what's signed off. Declining should be rare (7.0.3.3)."
- Theo: The first is the double-counting rule from line 41, said twice on one page. The second is already on Evaluating Requirements (`hugo/content/counselors/evaluating-requirements/index.md:81`), and copying general rows into every badge won't hold up across 140 guides.
- Change: Cut both rows. Open Judgment calls with: "For partials and other general questions, see [Evaluating Requirements](/counselors/evaluating-requirements/)."

### 10. The first watch-out holds five rules · minor
- Where: `_index.md:32` "**Never one-on-one.** With one Scout, a parent or guardian is present, in person or on the call."
- Theo: The bold label covers the first two rules, and then come registration, overnight stays, cameras and messages. On a phone it's a wall of 13 lines (`overview-phone-02.png`).
- Change: Split it in three: "**Never one-on-one.**" for who is present, "**Calls and messages.**" for cameras and copying an adult, and "**Going on the campout.**" for registration and overnight stays.

### 11. Two rail group names need work · polish
- Where: `_index.md:6` `group_title: "Getting Started"`; `req4/index.md:3` `group_title: "Cooking"`
- Theo: A group called "Cooking" inside the Cooking guide, just below a page called "Cooking basics", tells me nothing. "Getting Started" also breaks the site's sentence case rule beside "What to know first" and "Looking ahead".
- Change: "Meals to plan and cook" and "Getting started".

### 12. Verb bolding marks words that aren't the task · polish
- Where: `req4-desktop-01.png`, where 4a ends "needed to prepare and **serve** these meals"; `req6-desktop-01.png`, where 6b does the same
- Theo: Bold verbs tell the counselor what the Scout must do. In 4a and 6b the task is a list, and nobody serves anything yet.
- Change: **Proposal:** let the verb highlighter skip a verb that follows "needed to prepare and".

## Proposed structure

- **Hub** (`/counselors/`). Job: get a counselor to the right badge guide.
  1. Title and one-sentence lede
  2. Counseling basics
  3. Eagle-required guides, with the "8 of 17 ready" count
  4. Other badge guides
  5. The policy note
  - **Proposal:** add the design system's search field once the list outgrows a screen or two.
- **Overview.** Job: plan the badge and settle questions that cross requirements.
  1. What the badge is and your part in it
  2. Watch-outs, one rule per bullet
  3. The two rules outside the numbered list
  4. Three places to cook, with page names and links
  5. A plan that works
  6. Requirements at a glance
  7. Judgment calls specific to Cooking, with a link out for general ones
  8. Different Scouts
- **Requirement page.** Job: decide whether this requirement is met, during or just after a session.
  1. One line on how the requirement runs (requirement 7 has none)
  2. "You can't ask for"
  3. Official text beside what's reasonable to expect
  4. Reference lists, each named for its requirement, in one plain style
  5. Situations, every row labeled, grouped when the list is long

## What worked
- The side-by-side pairs earn their place, because this is a real comparison. They also survive the phone: each gray box is followed by its own "Reasonable to expect" label (`req1-phone-02.png`).
- "**You can't ask for:** an overnight trip, a set distance, written recipes, freeze-dried food, or two hot meals" (`req6/index.md:11`). It has the same place and wording on all seven pages, before anything else can mislead.
- Situation labels sound like the moment itself: "5g: "The cook doesn't do dishes"" (`req5/index.md:101`). I can find my problem without reading the answers.

## Blind spot, set aside
- The official text is repeated in full on every page, and 4a and 5a fill most of a phone screen — a counselor may land mid-guide from a search and needs the exact words there.
- "Reasonable to expect" repeats on every block on a phone — once the columns stack, the label is what separates official wording from the site's.
- I'd like the six plan stages drawn as a connected line, since they wrap four and two on desktop — that's a new component, and the order still reads correctly.

## Still unanswered
- Is there anything a counselor can print or keep open at a session, or is the full page the only form?
- When a Scout is on an older version of the requirements, where does the counselor find the old numbering? The overview says only that "The numbers may not match this guide" (`_index.md:117`).
