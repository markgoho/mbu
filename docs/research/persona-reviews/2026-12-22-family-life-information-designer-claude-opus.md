# Theo (information-designer) on family-life

- Model: claude-opus-5-6, Harness: claude
- Commit: 78a9328d

## Verdict
I'd use this, and I'd hand it on once the safety link lands where it says it does. The requirement pages have a clear job and a good scan path: official text, what to expect, a question, then situations. The overview is where it sags, because it says the 90 days several times over and then runs 13 ungrouped judgment calls.

## Findings
### 1. The safety link drops you at the wrong thing · major
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:35` "**If a Scout may not be safe.** This badge can bring it up." It's reached from `req2/index.md:38` "follow the steps in [Watch-outs](../#watch-outs)", and from req1:40, req6:73 and req7:38.
- Theo: Someone following that link is worried about a child, and they land on "Never one-on-one" with the steps in the fourth bullet. On a phone that's most of a screen further down (`overview-phone-02.png` into `overview-phone-03.png`), and "Watch-outs" doesn't say what's behind it.
- Change: Take the bullet out of the list and give it its own heading, `### If a Scout may not be safe`, at the end of Watch-outs. Point all four links, and the one at `_index.md:89`, to `#if-a-scout-may-not-be-safe`, with the link text "If a Scout may not be safe". **Proposal:** use the design system's red safety callout for it.

### 2. Requirement 6 leans on a note it never shows · major
- Where: `hugo/content/merit-badges/family-life/counselor/req6/index.md:9` "the note in the requirement tells you to use discretion", and line 67 "The note says it will very likely take more than one."
- Theo: The page quotes 6a and 6b, but the note belongs to the parent requirement, so it appears nowhere (`req6-desktop-01.png`). The strongest official support for "don't pry" is cited and missing.
- Change: Add a block above 6a with the existing component: `{{< mbc/expect path="6" children="false" >}}Ask about the plan and the agenda, not about what the family said.{{< /mbc/expect >}}`. Then cut the last sentence of line 9 to "Nothing in 6b asks the Scout to tell you about it."

### 3. "What sets the schedule" says the same thing again, in boxes · minor
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:39-46` "At least five regular chores, done for 90 days, with a record of how often."
- Theo: A split invites comparison, and a waiting period and an approval aren't alternatives. The 90 days are already in the intro, the plan and the glance list, and on a phone this makes two boxes stacked above three more (`overview-phone-03.png`, `overview-phone-04.png`).
- Change: Cut the section and the split. Move what's unique into "A plan that works", under the timeline: "Two things set the pace. The 90 days (requirement 3) take longest, so start them first. The project in requirement 4 needs your yes; a short message with an adult copied is enough. The family project and meetings depend on when everyone is free, so ask about dates early."

### 4. Thirteen judgment calls with no way in · minor
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:64-80` "## Judgment calls"
- Theo: Running a session, prior work, siblings and turning 18 all sit in one flat list, about four phone screens long (`overview-phone-06.png` to `overview-phone-10.png`). Requirements 3, 4 and 6 already group their rows, so the longest mixed list is the one without help.
- Change: Use the same h3 groups. **Running a session**: parent in the room, what you can check, one-day university, group instruction. **Work that's already done or shared**: done before, one project for two, two Scouts, partial, worksheet. **Rules and timing**: you're the parent, pamphlet, requirements changed, close to 18.

### 5. Group headings look like the rows under them · minor
- Where: `hugo/layouts/partials/mbc/style.html:84` "font-size:1.125rem;line-height:1.5rem"; `req3-phone-02.png`, where "The list" sits above "Chores they already did"
- Theo: Same weight and nearly the same size, so the eye can't tell a group from a situation. DESIGN.md sets article sub-headings at 1.25rem, so this quietly bends the rule.
- Change: Set it to `font-size:1.25rem;line-height:1.625rem`, the Subtitle size. This affects every counselor guide, so check one other badge.

### 6. A real comparison, laid out as sentences · minor
- Where: `hugo/content/merit-badges/family-life/counselor/req5/index.md:24-28` "4 needs yours and a parent's. 5 needs none."
- Theo: This is the one place on the badge that is a true side-by-side, and it's the one place that doesn't use it. I have to pull the 4s and 5s apart in every row (`req5-desktop-01.png`).
- Change: Use the existing split with two cards. "Requirement 4: the Scout's own": the Scout does the work; you and a parent approve it; around the home; benefits the family; discussed with the family, then you. "Requirement 5: the family's": Scout and family do the work; no approval; anywhere; can benefit anyone; discussed with you.

### 7. Requirement 5's situations change topic without saying so · minor
- Where: `hugo/content/merit-badges/family-life/counselor/req5/index.md:33-47` "5b: "Everyone helped""
- Theo: There are 13 rows here, and the only grouping is a "5b:" prefix on the last three. Its neighbors, 4 and 6, have sub-headings.
- Change: Add three h3s. **Planning it**: rows 34–37 and 43. **Who took part**: rows 38–42. **The talk**: rows 44–46, keeping the 5b and 5c prefixes.

### 8. The three questions for 6b sit apart from 6b · minor
- Where: `hugo/content/merit-badges/family-life/counselor/req6/index.md:30-38` "Three questions are enough:"; `req6-desktop-02.png`
- Theo: Every other block ends in an **Ask**, and 6b doesn't. On desktop the right column is empty beside most of the seven topics, while the questions that belong there wait under a separate heading.
- Change: Move them into the 6b block after "the Scout's word is enough", as "**Ask:** "Did you go over the agenda with a parent or guardian first? How many meetings did it take? Did you get to all seven topics?" If the Scout wants to tell you more, listen. If not, stop there." Drop the section.

### 9. Bare numbers read as quantities · minor
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:53` "Discuss 1."; line 70 "Hear 2, and anything about a Scout's own home"; line 79 "3 can't be finished"; line 87 "1 and 7 can be discussed"
- Theo: In parentheses "(3)" works as a tag. As the subject or object of a sentence it stops me, more so on a page that also counts days, projects and Scouts.
- Change: Write "requirement" wherever the number is part of the sentence: "Discuss requirement 1", "Hear requirement 2", "requirement 3 can't be finished", "Requirements 1 and 7 can be discussed". Keep the parenthetical tags.

### 10. "You" means two people · minor
- Where: `hugo/content/merit-badges/family-life/counselor/req2/index.md:2-3` "Why you matter at home", "You and your family"
- Theo: Everywhere else in this guide "you" is the counselor. In the page list these labels read as if they're about me, or as if I'd wandered into the Scout's guide.
- Change: Title it "Why the Scout matters at home". Rename the group on requirements 1 and 2 to "The Scout and the family".

### 11. Five group labels for eight pages · polish
- Where: `hugo/content/merit-badges/family-life/counselor/req6/index.md:3` "Family meetings", directly above "The family meeting" in the page list (`overview-desktop-01.png`)
- Theo: A group of one that repeats its only item is the same thing said twice. It adds height to the list without helping anyone choose.
- Change: Put requirement 6 with 3, 4 and 5 under "At home". Leave 7 under "Parents and guardians", which at least adds the word "guardians".

### 12. Two houses on the hub · polish
- Where: `counselors-desktop-01.png`: Citizenship in the Community and Family Life both show a small house
- Theo: An icon is there for recognition, and in one row of four these two are close to identical. It gets worse as more of the 17 guides arrive.
- Change: In `hugo/data/badge-icons.json`, keep `house` for Family Life and give Citizenship in the Community an icon of a public building or a group of people, if the icon set has one.

## Proposed structure
- **Hub**: gets a counselor to the right guide.
  1. Title and one-sentence lede
  2. Counseling basics
  3. Eagle-required guides, with the "6 of 17 ready" count
  4. Other badge guides
  5. Source note
  - **Proposal:** a filter or search field once the list passes a few dozen guides.
- **Overview**: gets a counselor ready before the first session.
  1. What the badge asks, and links
  2. Watch-outs, ending in "If a Scout may not be safe" under its own heading
  3. A plan that works, including what sets the pace
  4. Requirements at a glance
  5. Judgment calls, in three groups
  6. When home is hard
  7. Different Scouts
- **Requirement page**: settles whether this requirement is met.
  1. One line of context, when there is something to say
  2. You can't ask for
  3. Official text beside what's reasonable to expect, ending in **Ask**
  4. One extra section only if the requirement needs it (approval in 4, the comparison in 5)
  5. What to listen for, on the discussion requirements
  6. Situations, grouped once there are about ten rows
  7. Previous and Next

## What worked
- The official text beside the expectation is a split that earns its place: "**Two approvals:** a parent's or guardian's, and yours" sits right next to the sentence it comes from (`req4-desktop-01.png`).
- "Check four things. If they're all there, say yes:" (`req4/index.md:23`). It's a numbered list because it's a checklist, and it's placed where the decision happens.
- Situation labels in the Scout's or counselor's own terms, such as "Nothing was written down" and ""It went well"". Read alone, they're a usable index, and most answers open with the verdict.

## Blind spot, set aside
- "You can't ask for" comes before the official text on every page, so the exclusions arrive before the rule. The other counselor guides use the same order, and a counselor who lands mid-guide benefits from a fixed place to look.
- Partials, worksheets and prior work are also covered in Evaluating Requirements. The rows here add details for this badge, and the repetition helps someone who never opens the general page.
- I'd like met, not yet and your call marked visually in the Situations rows. That needs a new component, and the opening words already do most of the work.

## Still unanswered
- Does 6b need a fourth question? `req6/index.md:32` says "Three questions are enough", but line 72 says who they'd turn to "is the part to be sure of", and none of the three asks that.
- Where does a counselor go to approve a project in the moment? The four checks are on the requirement 4 page, but the overview's plan says "Approve the project for 4" with no link to them.
