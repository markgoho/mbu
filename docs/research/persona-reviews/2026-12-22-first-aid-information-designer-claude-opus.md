# Theo (information-designer) on first-aid

- Model: Claude Opus 5.6 (`claude-opus-5-6`), Harness: claude
- Commit: 72671d65

## Verdict
I'd use this guide: each requirement page has one job, and the official words sit beside what to expect. I'd hand it on once the urgent row on the mental health page moves up and requirements 12 and 15 get their opening lines back. The long "What to listen for" rows also need visible parts, because I can't scan them with a Scout in front of me.

## Findings

### 1. The most urgent row on the page is second to last · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req12/index.md:51` "The Scout says they've felt this way themselves, or you're worried they do" (`req12-desktop-03`, `req12-phone-05`)
- Theo: This is the one row someone will look for in a hurry, and the scan path reaches it after "Two situations" and "Just get over it". Pages 3, 6, 10 and 15 put their un-numbered rows first; this page puts them last.
- Change: Move lines 51 and 52 to the top of Situations, above "12a: The Scout uses their own experience". Add to the intro: "If a Scout says they've felt this way, stop the badge work and go to the first row of Situations."

### 2. Requirements 12 and 15 lose their opening line · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req12/index.md:13` `{{< mbc/expect path="12.a" >}}` and `req15/index.md`, whose first official box is 15a (`req12-phone-01`, `req15-phone-01`)
- Theo: The official box on 12 starts "Reactions associated with at least three stressful situations", with no verb, because "Describe the following:" never appears. On 15 the missing line is "Do ONE of the following:", the most important words in that requirement.
- Change: Use the pattern from `req4/index.md:11`. Before 12a, add `{{< mbc/expect path="12" children="false" >}}` with "All four parts are described aloud. Nothing is demonstrated." Before 15a, add the same for path 15 with "One option, start to finish. The Scout picks it."

### 3. Signs, first aid and prevention run together · major
- Where: `hugo/content/merit-badges/first-aid/counselor/req3/index.md:43` "**All four.** Immersion foot: numb, tingling, pale, then red and swollen" (`req3-phone-05`, `req3-phone-06`); also `:33`, the rows on 5, 6, 11 and 13, and `req4/index.md:16-27`
- Theo: The requirement has three parts and the page says "Three things for each wound", then each row is one gray block. 3g packs four injuries into a single paragraph, and 4a to 4c each follow a different shape.
- Change: Start each part with the same plain lead-in, and keep bold for warnings such as "No cutting, sucking, ice or tourniquet." Split 3g into four rows and give 4a to 4c the same three lead-ins. For 3b: "Signs: superficial is red and painful; partial thickness blisters; full thickness is charred, white or leathery, sometimes with little pain. First aid: stop the burning, take off rings and loose clothing nearby, cool under cool running water, then cover loosely. No ice. Don't break blisters. Full-thickness burns, and larger ones or ones on the face, hands, feet or groin, need medical care. Prevent: take care around stoves and fires."

### 4. The plan has no slot for some of the work · major
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:61` "Discuss 1 and 2a. Agree on the kit checklist (2b)"
- Theo: The job of a plan is to place everything, and this one never says when the Scout shows the kit (2b1) or inspects one with you (2b2). It also says "Discuss 1", while `req1/index.md:9` says "Three parts (1c, 1d, 1e) are demonstrations".
- Change: First session: "Do 1, including the demonstrations in 1c, 1d and 1e, and discuss 2a. Agree on the kit checklist (2b), find the CPR class, and talk about what the Scout might teach (14) and which option they want for 15." Next sessions, add at the start: "The Scout shows you their kit (2b1), and you inspect another one together (2b2)."

### 5. The bold in the official text marks the wrong words · minor
- Where: `req13-phone-01` and `req13-phone-02`: "**Describe**" is bold, "show first aid for, and explain prevention" is plain, and "e. **Stroke**" is bold; also `req14-phone-01` "your skill, topic, and **plan**"
- Theo: What the eye hits first should be what the Scout does. Here it's one verb of three, plus a medical condition; the expectation text beside it bolds all three, which softens the damage.
- Change: **Proposal** (shared theme, `text/emphasize-verbs.html`): bold "show" before "first aid" and "explain" before "prevention", and leave "Stroke" as a whole item and "plan" after "topic, and" plain. The same stem appears in 3, 4, 5, 6 and 11.

### 6. Sixteen judgment calls in one unbroken list · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:78` "These apply across the badge." (`overview-desktop-05`, `overview-phone-09` to `overview-phone-13`)
- Theo: It's five phone screens with no wayfinding, and rulings about answers are mixed with paperwork. I'd have to read every label to learn whether my question is there.
- Change: Split it under four h3 headings: "What counts as an answer" (lines 81 to 86), "Earlier work" (87, 88, 91, 93), "Events and video" (90, 92), "You and the paperwork" (89, 94 to 96). On a phone, h3s and row labels look nearly alike (`req3-phone-05`), so a larger counselor h3 would help; that part is a **proposal**.

### 7. Pamphlet-versus-training differences have no fixed home · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:84` "The pages for 3, 4, 7 and 13 list the ones most likely to come up."
- Theo: They get a heading on 3 and 13, the last row of "Tourniquet facts" on 4, and two rows of "Numbers to check against" on 7. Pages 6 (`req6/index.md:39`) and 11 (`req11/index.md:42`) have them too, and the overview doesn't say so.
- Change: Use the heading "Where the pamphlet and current training differ" on 3, 4, 6, 7, 11 and 13, always just above Situations. Link the page numbers in the overview row and add 6 and 11.

### 8. "The right-hand side" isn't there · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req3/index.md:68` "The right-hand side is from the 2024 Red Cross and American Heart Association first aid guidelines"
- Theo: This component stacks a term over its answer, so there are no sides at any width (`req3-desktop-05`, `req3-phone-09`). I looked for a column that doesn't exist.
- Change: "Accept either. In each one, the second answer is from the 2024 Red Cross and American Heart Association first aid guidelines or the Red Cross website."

### 9. The Scout's choices sit under the schedule heading · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:49` "The Scout chooses:"
- Theo: Which kit to inspect and which stressful situations to describe don't set the schedule. It's a second topic hiding under the first one's heading.
- Change: Replace the line with the heading "## What the Scout chooses".

### 10. The supply list is a sentence after the plan · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:70` "What to gather: gloves, gauze, roller and elastic bandages"
- Theo: This is the one part of the overview I'd check off while packing, and it's set as a paragraph. It also trails a caveat about order, where nobody looks for a packing list.
- Change: Add the heading "## What to gather" and three bullets: "**Wounds:** gloves, gauze, a practice tourniquet"; "**Bandages, splints and carries:** roller, elastic and triangular bandages, splints and padding, a blanket, two strong poles"; "**CPR:** a manikin and, if you can get one, an AED trainer".

### 11. One kind of content, two treatments · minor
- Where: `hugo/content/merit-badges/first-aid/counselor/req8/index.md:46` "What to listen for in 8a to 8c" and `:58` "What to look for in 8e" (`req8-phone-05`, `req8-phone-06`)
- Theo: Both are lists to check a Scout against, but the first has ruled rows and the second has stacked terms. The change of component tells me the content changed, and it didn't.
- Change: Set the 8e list with `mbc/qa` and number its labels: "8e1. Finger", "8e1. Toe", "8e2. Forearm or wrist", "8e3. Upper leg", "8e4. Lower leg or ankle", "Any dislocation".

### 12. "Any time" is drawn as the last stage · polish
- Where: `hugo/content/merit-badges/first-aid/counselor/_index.md:65` "Any time | Talk, teach, explore" (`overview-desktop-02`, `overview-desktop-03`)
- Theo: A timeline says "in this order", and this item says the opposite. It also wraps alone onto a second row.
- Change: Take it out of the timeline and put it below as a sentence: "Fit these in at any time: 12, the teaching for 14, and 15."

## Proposed structure

**Hub.** Its job: get a counselor to the right badge guide.
1. Title and one-line lede
2. General rules for every badge
3. Badge guide tiles, each with its distinctive note

**Overview.** Its job: plan the badge and settle questions that cross requirements.
1. Two-sentence intro
2. Watch-outs
3. What sets the schedule (CPR class, people)
4. A plan that works, with every requirement placed
5. What to gather
6. What the Scout chooses
7. Requirements at a glance
8. Judgment calls, in four groups
9. Different Scouts

**Requirement page.** Its job: decide, with the Scout in front of you, whether this requirement is met.
1. One or two lines of setup, then "You can't ask for:"
2. The requirement's opening line whenever it carries an instruction
3. Official text beside "Reasonable to expect"
4. What to listen for, with signs, first aid and prevention marked
5. Where the pamphlet and current training differ, if they do
6. Situations: urgent and whole-requirement rows first, then in number order
7. Previous and next

**Proposal:** a larger counselor h3, so group headings stand apart from row labels on a phone.

## What worked
- The `expect` pair earns its place. "7b. **Describe** the symptoms and signs of a heart attack" sits against "**Signs:**" and "**First aid:**", and the pairing survives stacking on a phone.
- "**You can't ask for:**" is in the same spot on all 15 requirement pages, so I learn once where the limits are.
- Situations labels start with an address and a recognizable moment: "1c: The Scout tells you how to take off gloves". I can find my row without reading the answers.

## Blind spot, set aside
- The 17-item official list on page 3 repeats the row labels below it, which is the same thing said twice. — Someone landing there from search needs the official wording in full, and the rows shorten it.
- "Requirements at a glance" repeats the page list. — On a phone the page list is collapsed, and the glance rows say what each requirement asks for.
- I want a three-column table for signs, first aid and prevention. — It would be a new component that has to collapse on a phone anyway; consistent lead-ins do most of the work.

## Still unanswered
- "Plan on several sessions" is how many, and about how long is each one?
- What can I print or carry to a practice station, where I won't be scrolling a phone with gloves on?
- With a group at stations, how do I keep track of which Scout has shown which item?
