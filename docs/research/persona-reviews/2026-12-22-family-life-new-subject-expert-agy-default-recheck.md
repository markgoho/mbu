# Dana Reyes (new-subject-expert) on family-life

- Model: Gemini, Harness: agy
- Commit: 79899a26
- Expertise: Licensed Marriage and Family Therapist (LMFT) with fifteen years working with adolescents and families.

## Findings re-checked

- **D1** — **resolved.** `_index.md:36-42` now has its own "If a Scout may not be safe" section with clear, clinically sound steps: stay calm and don't confront or question a parent in the room, report right after the session, stay with a Scout who may hurt themselves, bring in the parent unless home is the danger, call or text 988 together, and call 911 for immediate danger.
- **D2** — **resolved** (deferral accepted). `_index.md:55` now clarifies "unit leader, such as the Scoutmaster," and moving blue cards, Scoutbook, and partials to a shared general page (#363) makes sense—though until that page ships, a brand-new counselor still hits those terms cold.
- **D3** — **resolved.** `_index.md:55` adds a concrete "Before you meet" step covering copying an adult, checking the unit leader conversation (7.0.0.3), what to ask the Scout to bring, and how to open the door with the parent.
- **D4, H2** — **resolved.** `req3/index.md:39-40` now distinguishes a missed day or week at camp (doesn't extend or restart the 90 days) from weeks of dropped chores, and explicitly marks the make-up rule as "This guide's reading."
- **D4 (second part)** — **resolved** (decline accepted). `req3/index.md:42` now gives the textual reason ("the text asks for at least five, done for 90 days") right alongside the broad-naming tip ("yard work"), so I can tell requirement from advice.
- **D5** — **resolved.** `req4/index.md:41` explains that the text asks for approval without saying "in advance" and ties it to prior-work discretion under 7.0.0.3, removing the tension with "as written."
- **D6** — **resolved.** `_index.md:55` and `_index.md:100` replace "Look ahead" with a single open, non-intrusive question ("anything I should be careful with?") that respects family privacy.
- **D7** — **resolved** (decline accepted). `_index.md:32` accurately states 7.0.3.1 for both one Scout and two or more, and already notes that registering only as a merit badge counselor doesn't count as one of the two registered leaders.
- **D8** — **resolved.** `req3/index.md:43` gives a workable standard—comparing the record against how often the chore comes up, with a concrete example ("four times in 90 days is right for something monthly, and not for taking out the trash").

## Verdict
I would use this guide now and hand it to another new counselor without hesitation—the safety steps, the 90-day chore standards, and the pre-meeting guidance all hold up. The only remaining friction in what changed is a tiny ambiguity in the "Before you meet" prompt, and the site-wide gap on blue cards and Scoutbook (#363).

## Findings
### 1. "Rough outline" in the first-reply prompt doesn't say what it's for · minor
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:55` `"Ask them to bring a chore list and a rough outline."`
- Dana: If I copy this into my first reply to a Scout, "a rough outline" doesn't tell them what to outline—and it sounds like homework they have to finish before we even meet. A brand-new counselor could easily send a confusing email or accidentally require prep work up front.
- Change: Replace with: `"Let them know they can bring a draft chore list (3) and a rough outline of what a family is (1), or sketch both in the first session."`

## What worked
- `hugo/content/merit-badges/family-life/counselor/_index.md:40` `"If home is the worry and a parent is in the room, stay calm. Don't question or confront the parent, and report as soon as the session ends."` — That is the exact safety boundary a mandated reporter needs when a caregiver is sitting right there.
- `hugo/content/merit-badges/family-life/counselor/req3/index.md:40` `"This guide's reading: the Scout makes up that time at the end, and doesn't start over."` — Labeling where the guide's judgment starts keeps me from mistaking helpful advice for official policy.
- `hugo/content/merit-badges/family-life/counselor/req4/index.md:29` `"5. If there are ladders, power tools, chemicals or electricity, the Scout can say how they'll stay safe and which adult will be there. If they can't, hold your yes until they can."` — Putting safety directly into the approval checklist gives me a concrete reason to pause before saying yes without inventing extra hoops.

## Blind spot, set aside
- Felt a twinge about letting the requirement 2 parent conversation happen right in the session (`req2/index.md:36`) because in therapy I'd usually coach a teen privately first — the requirement only asks for both conversations, the guide puts the Scout first, and keeping it optional avoids adding a rule.

## Still unanswered
- Until #363 lands, how do I physically fill out a blue card or record a partial in Scoutbook after the first session?
