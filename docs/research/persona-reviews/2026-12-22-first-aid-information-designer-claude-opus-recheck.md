# Theo (information-designer) on first-aid

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: 36733bd8
- Basis: every page's source, plus 33 of the screenshot tiles, chosen from the pages that changed (none for page 5). The requirement 12 tiles I opened still show the older opening ("If a Scout says they've felt this way themselves"), so I judged that page from the source.

## Findings re-checked

- **T1**: resolved. The urgent row is first and linked from the top of the page. The new wording raises finding 1 below.
- **T2**: resolved. "Describe the following:" and "Do ONE of the following:" both show, each with its own note (`req12-desktop-01`, `req15-phone-01`).
- **T3**: resolved on 3, 4, 5, 6, 11 and 13. The three lead-ins hold up on a phone (`req3-phone-05`). Leftovers are in findings 2, 3 and 5.
- **T4**: resolved. The kit has a slot, and 1c, 1d and 1e are done, not discussed.
- **T5**: not resolved here, and I agree with the decision. It belongs in the shared theme.
- **T6**: resolved. Each of the four group names says what's behind it.
- **T7**: resolved. It has the same heading and position on all six pages, linked from the overview. Two entries don't match the pattern (finding 6).
- **T8**: resolved.
- **T9, T10, T12**: resolved. "What to gather" now reads as a packing list.
- **T11**: resolved. The 8e rows match the rows above them and carry their numbers.
- **T (h3 size)**: disagree with the decision. The rule is in this repo, at `hugo/layouts/partials/mbc/style.html:84`, and the four new overview groups depend on it (finding 4).

## Verdict
I'd use this guide and hand it on once the first row on the mental health page is split. The rows on 3, 5, 6, 11 and 13 can now be scanned with a Scout in front of me. What's left is mostly small mismatches between pages.

## Findings

### 1. The link for "being hurt" lands on a row that doesn't name it · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req12/index.md:9` "or about being hurt, stop the badge work and go to the first row"; `:50` "The Scout talks about hurting themselves or others, or you're worried about them"
- Theo: The opening sends two different emergencies to one row, and the label names only one. For abuse, the eye hits "tell the parent" first and the exception three sentences later.
- Change: Say "go to the first two rows" in line 9, and split line 50:
  - "The Scout talks about hurting themselves or others, or you're worried they might | Stop the badge work. Stay with them, with the parent or another leader there, and tell the parent. Call or text 988 together, or call 911 if the danger is now. If telling the parent might put the Scout at risk, use the next row."
  - "The Scout says someone is hurting them, or you suspect abuse | Stop the badge work. Don't probe, and don't promise to keep it secret. Follow [Youth Protection](https://www.scouting.org/training/youth-protection/): report it to the local authorities and the Scout executive. Call 911 if the danger is now."

### 2. Two conditions still share a row on page 6 · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req6/index.md:29` "cold shock: gasping and fast breathing on hitting cold water. Drowning: often silent"; also `:30` (`req6-desktop-02`)
- Theo: Page 6 says "both count" for 6d, 6f and 6g, but 3g, 11a and 11b get a row per condition and these don't. In 6g the lightning and live-wire advice are opposites inside one line.
- Change: Split 6f into "6f. Cold water shock" and "6f. Drowning", and 6g into "6g. Lightning strike" and "6g. Electric shock", each with the three lead-ins. 6d can stay whole, because its first aid is mostly shared.

### 3. The same lead-in has two styles · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req7/index.md:20` "**Signs:**"; `req9/index.md:25` "**Signs:**"; compare `req4/index.md:16` "*Signs:*"
- Theo: On six pages italic marks the part and bold marks the warning. On 7b and 9b bold marks the part, so the code I just learned stops working.
- Change: Use `*Signs:*` and `*First aid:*` in 7b and 9b.

### 4. Group headings look like row labels · minor
- Where: `overview-phone-11`: "Earlier work" above "The Scout already has a first aid or CPR card", at the same size and weight; `hugo/layouts/partials/mbc/style.html:84` "font-size:1.125rem"
- Theo: The new groups are right, but on a phone only white space says "Earlier work" is a heading. A counselor scrolling fast will read it as an empty row.
- Change: **Proposal** (affects every counselor guide): set that rule to `font-size:1.25rem;line-height:1.625rem`, the existing subtitle size in DESIGN.md.

### 5. The 8a to 8c rows don't mark their parts · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req8/index.md:52` "Swelling, bruising, a wobbly joint. It can hide a fracture" (`req8-phone-06`)
- Theo: Each row runs together what's hurt, the signs and what can go wrong, which are separate asks in 8a, 8b and 8c. Next to the tidied 8e rows, it's now the odd one out.
- Change: Use lead-ins here too. For the sprain: "*What's hurt:* ligaments, which join bone to bone, stretched or torn at a joint.`<br>`*Signs:* swelling, bruising, a wobbly joint.`<br>`*Can go wrong:* it can hide a fracture, or leave the joint loose for good." Leave out the third line for strain, muscle tear and tendon rupture, because 8c doesn't name them.

### 6. Two "differ" entries break the pattern · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req11/index.md:39` "An old teaching. The 2024 guidelines don't find it better"; `req13/index.md:29`, where no "Accept either." follows the heading (`req13-desktop-02`)
- Theo: The heading promises two sides, and page 11 never says which one is the pamphlet's. On 13 the ruling is at the end of the paragraph, while the other five pages open with it.
- Change: On 11, start with "Pamphlet:" and what it says, then "2024 guidelines: no better than other ways of warming." If the pamphlet doesn't teach it, move the entry to Situations. On 13, add "Accept either." under the heading and end the entry with "Teach the newer one."

### 7. Eleven 7d rows in one run · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req7/index.md:78` "7d: You aren't a CPR instructor" through `:88` "7d: They tire after a minute"
- Theo: This round added rows, and now the "7d" prefix no longer helps me find mine. Seven are about who taught the CPR and four are about the demonstration.
- Change: Under Situations, add three h3 headings: "Who taught the CPR (7d)" for lines 78 to 84, "The CPR demonstration (7d)" for 85 to 88, and "The rest of 7" for 77, 89 and 90.

### 8. Two openings say the same thing twice · polish
- Where: `hugo/content/merit-badges/first-aid/counselor/req15/index.md:9` "The Scout picks one." and `:14` "The Scout picks it." (`req15-phone-01`); `req12/index.md:11` "Otherwise it's all talking." and `:16` "Nothing is demonstrated."
- Theo: I asked for the second line in each pair, so this one is partly mine. Both now fall within one phone screen or so.
- Change: On 15, start line 9 at "Stations and crews are busy". On 12, start line 11 at "Let the parent or guardian know the topic before the session."

## Proposed structure

**Hub.** Its job: get a counselor to the right badge guide. No change from my first review.
1. Title and one-line lede
2. General rules for every badge
3. Badge guide tiles

**Overview.** Its job: plan the badge and settle questions that cross requirements. The current order is right; keep it.
1. Intro and watch-outs
2. What sets the schedule, the plan, what to gather, what the Scout chooses
3. Requirements at a glance
4. Judgment calls in four groups, with a larger h3 (**proposal**)
5. Different Scouts

**Requirement page.** Its job: decide, with the Scout in front of you, whether this requirement is met.
1. Setup that the boxes below don't repeat, then "You can't ask for:"
2. The opening line, then official text beside "Reasonable to expect"
3. What to listen for: one row per condition, italic lead-ins, bold only for warnings and must-haves
4. Where the pamphlet and current training differ: "Accept either.", then both sides named
5. Situations: urgent rows first, with h3 groups when one letter has a long run

## What worked
- The lead-ins changed how the long pages read. "*First aid:* **turn off the power before touching the person.**" puts the part and the warning where the eye lands.
- "Fit these in at any time: 12, the teaching for 14, and 15." The timeline now shows only things that have a place in the order.
- The linked page numbers in "The pages for 3, 4, 6, 7, 11 and 13 list the ones most likely to come up" give the pamphlet question one obvious way in.

## Blind spot, set aside
- Splitting 3g into four rows makes the longest page longer. — Each row is now one thing to check, and that matters more than length.
- I'd still like a three-column table for signs, first aid and prevention. — It needs a new component, and the lead-ins do the job.

## Still unanswered
- "Plan on several sessions" is how many, and about how long is each one?
- What can I print or carry to a practice station?
- With a group at stations, how do I track which Scout has shown which item? "Note the letters that are done" helps with one Scout, not eight.
