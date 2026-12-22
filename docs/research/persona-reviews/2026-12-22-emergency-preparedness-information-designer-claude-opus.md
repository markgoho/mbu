# Theo (information-designer) on emergency-preparedness

- Model: Opus 5.6, Harness: claude
- Commit: fcb1f7ba

## Verdict

I'd use this guide and hand it on: the requirement pages are a page type I can learn once and then scan ten times. The overview is the weak part, because its two scheduling sections disagree about what comes first. Requirement 1 needs a way in, since on a phone it's eleven screens with the answers at the bottom.

## Findings

### 1. Two scheduling sections that disagree · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:50` "Start these early:" and `:66` "The two systems and the community (7), the troop's duties, plan and pack (8a, 8b, 8c), the project (8d) and careers (10)."
- Theo: The card tells me to start 7b and 10a early, then the plan first mentions both in "Last sessions". The intro (`:26`) lists the slow things as well, so I get the schedule three times and have to reconcile it myself.
- Change: Make it one section, "A plan that works", with the two cards folded into the stages:
  - **First session, "Talk and choose":** "Discuss 1a. Settle what needs your OK: the checklist for 3a or the five activities for 3b, any other checklist for 2c or 8c, and a method for 1b that isn't a chart or a spreadsheet. Ask about First Aid (9). Start looking for a project (8d), local information (7b) and, for 10a, someone to interview."
  - **Hands-on session:** "4, 5 and 6, at a troop meeting or a campout. You need helpers for 4 and 6." Requirement 4 asks for "someone playing the victim" (`req4/index.md:14`), but the plan names helpers only for 6.
  - **Last sessions:** "Talk over 7 and 8a, go through the plan and pack (8b, 8c), review the project (8d), and finish with 10."

### 2. The one OK that's always needed reads as optional · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:46` "**2c, 3a, 8c:** the checklist, if it isn't in the pamphlet"
- Theo: Three requirements share one condition, but `:103` says the pamphlet "doesn't have a home safety checklist for 3a". Someone scanning the card will think 3a is covered, and that's the one that never is.
- Change: Split the line, or carry the same split into the merged plan:
  - "**3a:** the checklist, always. The pamphlet doesn't have one."
  - "**2c, 8c:** the checklist, if it isn't the pamphlet's"

### 3. Requirement 1 has no way in · major
- Where: `req1-phone-09.png`: the "Situations" heading first appears near the bottom of the ninth of eleven phone screens. Before it come 21 rows of emergencies and the pamphlet differences.
- Theo: This page does two jobs: judging the chart, and looking up one emergency. The only wayfinding is a "below" link inside 1b, and nothing points to Situations.
- Change: Use the line Camping already has on requirement 9, after "You can't ask for": "**Find it on this page:** [which box it goes in](#which-box-does-it-go-in), [the 21 emergencies](#what-to-listen-for-in-1b), [pamphlet or newer advice](#where-the-pamphlet-and-newer-advice-differ), [situations](#situations)." Requirement 8 runs ten phone screens and should get the same line, pointing to 8a, 8a to 8c, and 8d.

### 4. The 21 emergencies are numbered but not in number order · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:65` "1b15. Avalanche or rockslide", followed by `:71` "1b14. Wildland fire" and, last of all, `:83` "1b10. Chemical spill or release"
- Theo: The number is what the eye hits first, so I scan by number, and it runs 9, 15, 14, 16 to 21, then 10 to 13. A counselor holding a chart marked "1b10" will look in the wrong place.
- Change: Put the rows in official order and let the groups follow it: "At home" (1 to 4), "On the road, in the backcountry and on the water" (5 to 9), "Public and industrial" (10 to 13), "Outdoors, weather and earth" (14 to 21).

### 5. A pointer to lists that aren't there · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:104` "The pages for [1](req1/), [2](req2/) and [4](req4/) list the ones most likely to come up."
- Theo: Only page 1 has a heading for this. On 2 it's one entry called "How much water", and on 4 it's scattered through Situations, and a link that just says "2" doesn't tell me what I'm going there for.
- Change: Name the content: "The likely ones are [lightning and tornadoes](req1/#where-the-pamphlet-and-newer-advice-differ), [how much water to store](req2/#checklists-for-2c), and [towels, ice and wading](req4/#situations)." In the watch-out at `:34`, link "requirement 4" and "requirement 5" instead of the bare digits.

### 6. Directions by position · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req2/index.md:58` "See the last [watch-out](../#watch-outs) if the Scout may not be safe." and `req6/index.md:50` "See the last line of [Different Scouts](../#different-scouts)."
- Theo: "Last" breaks as soon as someone adds a bullet, and the link drops me at the top of the list. The first one is also the most serious watch-out on the page, and it sits sixth of six.
- Change:
  - Move "If a Scout may not be safe" to third, where Camping has it.
  - On req2: "Don't probe. If the Scout may not be safe, follow [If a Scout may not be safe](../#watch-outs)."
  - On req6, answer in the row: "Talk with the unit leader and the parents. If it can't be met as written, the family goes to the council advancement committee. See [A Scout with special needs](../#different-scouts)."

### 7. The key to "Ask" doesn't match the pages · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:94` "Requirements where the Scout shows you something don't have one."
- Theo: 3b, 8b and 9 have no Ask line either, and none of them is a "show" requirement. A key that's wrong three times makes me think something is missing.
- Change: Use Camping's sentence: "On these pages, an **Ask** line gives you a question to open the conversation. Not every requirement needs one."

### 8. The ground code is a list set as a sentence · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req5/index.md:44` "**V** need help. **X** need medical help. **N** no. **Y** yes. An arrow: going this way."
- Theo: This is what I'd check while looking at sticks on the grass, phone in hand. On `req5-phone-04.png` the "N" ends one line and its meaning starts the next.
- Change: Give it its own heading, "Ground symbols", and compact rows with the existing `mbc/qa compact="true"`: V, Need help; X, Need medical help; N, No; Y, Yes; Arrow, Going this way. Put the SOS, size and color advice in a sentence underneath with the FAA link.

### 9. 1b is labeled as if it had parts below it · minor
- Where: `req1-phone-03.png`: the 1b box is followed by the label "For all of requirement 1b", where 1a has "Reasonable to expect". Source: `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:25` `path="1.b" children="false"`
- Theo: Elsewhere that label means "this covers the parts that follow", and here no parts follow. The same content should have the same label.
- Change: **proposal**: let `mbc/expect` hide the sub-list without changing the label, for example with a `label` parameter, and show "Reasonable to expect" here.

### 10. Group headings look like the rows under them · minor
- Where: `overview-phone-08.png`: "What counts as an answer" sits above "The pamphlet doesn't match the requirements" in what looks like the same size and weight. `req1-phone-05.png` does it again with "At home" and "1b1. Stovetop or oven fire".
- Theo: The scan path depends on telling a group from an item, and here only a hairline and some space do that. I read the group heading as a question with no answer.
- Change: **proposal**, shared by every guide: set these h3s at the 1.25rem that DESIGN.md gives sub-headings in an article, instead of the 1.125rem override in `hugo/layouts/partials/mbc/style.html:84`.

### 11. One kind of section, two names · polish
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req6/index.md:29` "Doing it safely", against `req4/index.md:54` and `req5/index.md:51` "Keeping practice safe"
- Theo: These three pages make up one hands-on session, and I'd look for the same heading on each.
- Change: Rename the section on 6 to "Keeping practice safe". Also add the missing id at `req5/index.md:72`: "5a, 5b, 5c: The Scout describes them all and shows none".

### 12. Reference text runs past the measure · polish
- Where: `req4-desktop-03.png`: the entries under "Keeping practice safe" run the width of the tile, while paragraphs elsewhere stop well short. Source: `hugo/layouts/partials/mbc/style.html:73` `.mbc-terms dd{margin:0 0 .75rem}`
- Theo: DESIGN.md has a One Measure Rule for lines of text, and this component misses it. It shows most here because five of the ten pages use it.
- Change: Add `max-inline-size:var(--measure)` to `.mbc-terms dd`, as `.mbc-row dd` already has. It's a shared style, so it changes every guide.

## Proposed structure

**Hub:** gets a counselor to the right badge.
- Counseling basics
- Eagle-required guides
- Other guides
- Policy note
- No change needed for this badge

**Overview:** helps a counselor get ready for the first session, then settles questions that cross requirements.
- Intro: Eagle choice and sources, without the list of slow items
- Watch-outs, with "If a Scout may not be safe" third
- A plan that works: one section, with the OKs and early starts inside the stages
- What you see, and what you take on trust
- What the Scout chooses
- Requirements at a glance, with the corrected Ask key
- Judgment calls
- Different Scouts

**Requirement page:** answers "is this enough?" with the Scout in front of you.
- One or two lines of context
- You can't ask for
- "Find it on this page", on 1 and 8 only
- Official text beside what's reasonable to expect
- Reference, in official order
- Keeping practice safe, where there's something to practice
- Situations
- Previous and next
- **proposal:** larger group headings, and a label option for `mbc/expect`

## What worked

- "**You can't ask for:** a real wire, flame, smoke, water or ice, a swimming rescue, or CPR on a person." (`req4/index.md:11`) It's in the same place on all ten pages, so I learn to look for it.
- "You take the Scout's word | That the family met (2a), that they practiced the escape plan (2b)" (`_index.md:76`) Four rows sort the badge by what I have to do. This component earns its place.
- "**Prop:** any door. A tape line on the floor works too." (`req4/index.md:33`) It has a fixed label at the end of each rescue, so I can pack for the session by scanning.

## Blind spot, set aside

- "What the Scout chooses" says some of the same things as "Requirements at a glance" — one is for scanning choices and the other is for getting to a page, and Camping has the same pair.
- "Requirement 1 of 10" appears at the top and bottom of each page — someone arriving from a search needs the "you are here", and it costs one line.
- The four services in 8a want to be a grid of duties, training and safety — a table would be hard to read at 390px, and the stacked labels do work on a phone.

## Still unanswered

- Would a picture of the blanket fold (`req6/index.md:23`) do more than the 40-odd words there now? I couldn't fold it from the text alone.
- Does the pamphlet show the ground symbols on a page I could point to, as the guide does for body signals ("page 47")?
