# Ines Okafor (progressive-educator) on cooking

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: c7374d99

## Verdict
Yes, I would use this guide and hand it to the volunteers I train: it mostly treats the requirements as conversations to design, and it thinks harder about different learners than most badge guides do. Some fact tables and "can't ask for" boxes pull it back toward compliance, and four places tell the counselor to explain where the Scout could do the explaining, so I would pass it on with those spots marked. It works for an 11-year-old and a 17-year-old, though the age and ability advice lives only in the overview.

## Findings
### 1. 2.a has no opening question · major
- Where: `hugo/content/merit-badges/cooking/counselor/req2/index.md:16` "**five foods**, so 25 in all"
- Ines: 2.a asks for 25 foods, five amounts and five serving sizes, and the page gives a chart and the two models but no open question from the Scout's own kitchen. A Scout can read the chart back to me without showing whether they know what a serving looks like on their plate.
- Change: Add after the 2.a expect block: `**Ask:** "What did you eat yesterday? Which of these five groups was each food in? What would you add to one meal to get closer to the chart?"`

### 2. The counselor is told to teach where the Scout could explain · major
- Where: `hugo/content/merit-badges/cooking/counselor/req1/index.md:83` "don't hold it against them. Teach why not." (also `req1/index.md:79` "teach the longer time", `req1/index.md:80` "Teach five and five", `_index.md:99` "Accept either, and teach the newer one")
- Ines: In each of these places a thin or dated answer ends with the counselor explaining while the Scout listens, so the Scout never has to say why the older answer is wrong. That is the move the rest of the guide works hard to avoid.
- Change: Ask first, then confirm: at 1.c, `Ask "What could rinsing raw meat do to the sink and the salad?"`; at 1.b cooling, `Ask "Why might ten or twenty minutes be safer than five?"`; at 1.b thrusts, `Ask "What changed in the first aid guidance?"`; in the overview, `Ask "Which advice would you follow, and why?"`

### 3. The suggested plan opens with logistics, not the learner · minor
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:77` "Ask when the next campout and hike are."
- Ines: My first reply would ask what this Scout already cooks, what meals look like at home, and one thing they want to learn; the plan's first move is a calendar and two assignments. That pushes the Scout's experience to later pages instead of making it the way in to 2a, 3a and 4a.
- Change: Add to "Before you meet": `Ask what they already cook, what they eat at home, and one thing they'd like to learn to make; keep the answers for 2a, 3a and 4a.` Keep requirement 1 ahead of any cooking, and open the first session with 3a's `"Which of these have you done?"`

### 4. Learner adaptations stay in the overview · minor
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:132` "A quiet or nervous Scout. Start with the food: "Tell me about the best thing you made.""; `hugo/content/merit-badges/cooking/counselor/req2/index.md:50` "The amounts below are for someone who needs about 2,000 to 2,200 calories a day."
- Ines: The Different Scouts list has real strategies, but it lives only in the overview, so from req2 onward the guidance is one-size and never points me back to it. Nothing covers the in-the-moment case where a quiet Scout says "I don't know": no wait, no rephrasing, no offer of a choice.
- Change: Add a pointer at the top of each requirement page (`For a younger, older, nervous or disabled Scout, see Different Scouts in the overview`), and add to that section: `After you ask, wait. If the Scout says "I don't know," offer two possible answers to choose between, or ask them to show you the first step.`

### 5. Fact tables are answer keys without a probe · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req3/index.md:46` "Baking | Dry heat all around, in an oven. Set the oven and let it heat up. Biscuits, cookies, chicken."
- Ines: The tables are accurate and quick to scan, but they read as answer keys: a Scout can say "dry heat all around, in an oven" and nothing tells me whether that is recall or understanding. The good opening question in 3.a needs one line under the table to say what evidence of understanding sounds like.
- Change: Add under each "What to listen for" heading: `These are for you to check against, not to read to the Scout. Listen for a reason, a risk or an example from their own cooking; if they only give the definition, ask: "What would go wrong if the temperature was too low?"`

### 6. The plan has no closing move · minor
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:82` "Final session | Look back | 5f and 5h, 6e and 6f, and 7."
- Ines: The suggested plan ends by checking off the last requirements; only 7.b, and only if the Scout picks it, asks what they would make next. Nothing at the close invites a Scout who chose 7.a to keep cooking or points them to the Scout's guide linked on the overview.
- Change: Add to the Final session row: `Ask what they want to cook next and point them to the Scout's guide. If they chose 7.a, borrow 7.b's question: "What would you like to be able to make in a year?"`

### 7. "Diabetes" is too broad for a food-linked disease · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req1/index.md:39` "including a disease linked to food, such as celiac disease or diabetes"
- Ines: Leaving "diabetes" unqualified lets a Scout name type 1 diabetes as the food-linked disease in 1.d and get a nod. That blurs the distinction between what food does and does not cause, which is the understanding 1.d is after.
- Change: Change to "such as celiac disease or type 2 diabetes".

## What worked
- `hugo/content/merit-badges/cooking/counselor/_index.md:134` "**A Scout with their own allergy or medical diet.** They plan around it, and they're the expert." — the learner is treated as the knower.
- `hugo/content/merit-badges/cooking/counselor/req3/index.md:22` "**Ask:** "Which of these have you done? Tell me how you kept it from burning. Now pick one you've never tried. How would you?"" — starts from experience and extends it.
- `hugo/content/merit-badges/cooking/counselor/req5/index.md:102` "5h: They recite the seven | Ask "Which one was hardest to keep?" It asks how they **followed** them." — tells recitation from understanding.

## Blind spot, set aside
- I would accept a Scout telling me the steps of first aid for burns instead of acting them out — the requirement says "Show", and the guide's towel-and-pretend-supplies prompt lets them show without pressure, so holding the verb is right.
- The "Situations" tables and "can't ask for" boxes are compliance checklists; I would cut most of them — they keep the counselor to "as written, no more and no less", and most entries pair the verdict with a follow-up question; a counselor the night before needs the fast reference.
- I would cut the fact tables and keep only questions — a counselor needs something to check a Scout's answer against in the moment; the fix is a probe alongside, not removal.

## Still unanswered
- How do I run a mixed-age group session — an 11-year-old and a 17-year-old together — when one needs scaffolding and the other needs stretching?
- What can a counselor do when a Scout has no adult at home who can taste or verify the home meals, or whose family does not cook?
- How do I evaluate a cuisine or technique I don't know myself, when the guide says any cuisine works?
