# Dana Reyes (new-subject-expert) on citizenship-in-the-world

- Model: Gemini Neon, Harness: agy
- Commit: 3fa2db9e
- Expertise: U.S. Foreign Service Officer with fifteen years in the State Department across consular, political, and economic posts.

## Verdict
I would use this guide the night before my first session—the foreign-affairs content is surprisingly accurate, and the "You can't ask for" lines keep me from turning this into a State Department oral exam. I'd still have to text the Scoutmaster before I hand it on, though, because it assumes I already know how blue cards, partials, and Scoutbook work. Fix the first-time counselor paperwork gap and a handful of small legal and policy slips, and I'd happily share it with another diplomat.

## Findings
### 1. Never explains what I sign, when, or how blue cards and Scoutbook work · major
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:68` "Expect to record some partials, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: A Scout just emailed me asking to start, and I have never seen a blue card or logged into Scoutbook. Neither this page nor Evaluating Requirements tells me whether the Scout needs a Scoutmaster's signature before we meet, how to record a partial, or what I actually sign when the kid finishes.
- Change: Add a link in the opening paragraph (next to Evaluating Requirements) to a general counselor page on blue cards, Scoutbook, and partials—or add a short "How signing off works" note in the overview covering what happens before the first session, how to sign a partial, and how to sign off the completed badge.

### 2. Assumes I already know Scouting titles and where the pamphlet comes from · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:88` "Talk with the unit leader and parents about what helps. If a requirement can't be met as written, send the family to the council advancement committee."
- Dana: The overview drops "unit leader," "Scout executive," "council advancement committee," and "merit badge pamphlet" without explaining who those people are or whether I'm supposed to buy the pamphlet before the session. I'm trying not to embarrass myself in my first meeting, and those terms send me hunting through Google.
- Change: Clarify in plain words on first use—e.g., "the unit leader (usually the Scoutmaster)," "the council advancement committee (through the troop's Scoutmaster)"—and link to the official merit badge pamphlet PDF when first mentioning it on line 76.

### 3. Requirement 2 lumps citizen-only duties with laws that apply to everyone here · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req2/index.md:29` "Required by law | Obeying the law, paying taxes, serving on a jury when called, testifying when ordered to. Most men aged 18 to 25 must also be registered with Selective Service."
- Dana: Two lines earlier the table carefully separates rights only citizens have from rights nearly everyone here has, then it drops that distinction for duties. Serving on a jury is citizen-only, whereas non-citizens living in the U.S. also obey the law, pay taxes, testify, and—for male permanent residents and even undocumented men 18 to 25—register with Selective Service.
- Change: Add a brief note to line 29: "Serving on a jury is required of citizens only; obeying the law, paying taxes, testifying when ordered, and Selective Service registration also apply to many non-citizens living here."

### 4. Visa definition in 6c sets up the exact misconception the Q&A has to undo · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req6/index.md:28` "- **Visa:** permission from the country you're going to, for a purpose such as a visit, school or work"
- Dana: Anyone who has adjudicated visas knows a visa doesn't grant entry—it gives you permission to travel to a port of entry and ask to be admitted. Telling me the standard is "permission from the country you're going to" sets up the exact misunderstanding that line 65 then has to correct.
- Change: Replace line 28 with `- **Visa:** permission from the country you're going to to travel there and request entry for a purpose such as a visit, school or work`.

### 5. "You can't ask for: ... the parts of the State Department" conflicts with 6b · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req6/index.md:11` "**You can't ask for:** the names of ambassadors or cities, the parts of the State Department, how to apply for a passport, or to see anyone's passport or visa."
- Dana: Requirement 6b literally asks the Scout to describe the Bureau of Global Public Affairs, which is a bureau inside the State Department. Telling me I can't ask for "the parts of the State Department" makes me second-guess whether I can even ask which agency it belongs to.
- Change: Replace `the parts of the State Department` with `the State Department's org chart or bureaus outside 6b`.

### 6. Requirement 5b says not to ask for definitions, then tells me to check if two terms mean the same thing · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req5/index.md:11` "**You can't ask for:** definitions of the five types, a colored map or a legend, a set list of types, capitals, or leaders' names."
- Dana: On line 57 the Q&A tells me that if a Scout names "democracy" and "republic" and "they really mean the same thing to the Scout, ask for another." I can't tell whether the two terms mean the same thing to the kid without asking what they mean by them, so those two instructions pull against each other.
- Change: Qualify line 11 as `definitions of all five types` and add to line 57: `You don't quiz definitions, but if two names sound like duplicates, ask "How are those two different to you?"`

### 7. "Ask; a yes is enough" doesn't say whether I ask the Scout or the parent · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req7/index.md:15` "- **A parent's or guardian's permission** for both. Ask; a yes is enough."
- Dana: What's the standard here—can I take the Scout's word that their parent approved, or do I need to hear it from the parent directly? In a one-on-one session the parent is sitting right there, so it's easy, but if a Scout emails me finished work or shows up at a group session, I don't know whether asking the kid counts.
- Change: Replace `Ask; a yes is enough.` with `Ask the Scout—or the parent, if they're present or on the email thread; a yes is enough, and no written form is required.`

### 8. The "day trip" rule on 7e reads like official policy instead of site advice · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req7/index.md:120` "A festival on a family trip far from home | Not as written: \"in your area\" is a limit, though no distance is set. A day trip is fine."
- Dana: If a Scout attended a cultural festival while visiting relatives out of state, this tells me not to pass it—yet it admits "no distance is set" and then invents a "day trip" cutoff. I can't tell whether that cutoff comes from Scouting America or is just the site's own reading of "in your area."
- Change: Make clear it's a judgment call, not a hard rule: `The text says "in your area," with no distance set. A local event or day trip clearly fits; if it was on a trip far from home, use your judgment or have the Scout pick another option.`

### 9. CARE's current full name doesn't match the official requirement text · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req4/index.md:60` "CARE | A private aid group that fights poverty and brings emergency relief, with a focus on women and girls."
- Dana: The requirement still prints CARE's pre-1993 name ("Cooperative for American Relief Everywhere"), while CARE's own website says "Cooperative for Assistance and Relief Everywhere." A Scout who actually does the reading may ask if they found the right group.
- Change: Add a short parenthetical to line 60: `(The requirement uses its older name; CARE now stands for Cooperative for Assistance and Relief Everywhere.)`

## What worked
- **Debunking the embassy myth and splitting ICJ from ICC:** `hugo/content/merit-badges/citizenship-in-the-world/counselor/req6/index.md:49` ("A common belief, but it isn't. It's the host country's land, and that country's officials can't enter without permission.") and `req4/index.md:79` ("The International Court of Justice hears disputes between countries. The International Criminal Court, a separate body, tries people for crimes such as genocide.") immediately made me trust the author's subject-matter accuracy.
- **Clear Youth Protection warning for counselor-only registration:** `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:32` ("Registering only as a merit badge counselor doesn't make you one of the two") is the exact rule I would have gotten wrong on my own if two Scouts from the troop asked to meet together.
- **Concrete "Ask:" prompts that fit a 12-year-old:** `hugo/content/merit-badges/citizenship-in-the-world/counselor/req6/index.md:23` ("Which of these would you call if you lost your passport in Rome? If your company wanted to sell tractors in Kenya?") gives me a way to check understanding in thirty seconds without lecturing.

## Blind spot, set aside
- I wanted 6a to require explaining bilateral accreditation (*agrément* and presenting letters of credence) and diplomatic inviolability under the Vienna Convention — set aside because the requirement only asks "how a government is represented abroad" and "how the United States government is accredited to international organizations," and adding bilateral treaty mechanics would go beyond the requirement as written.
- I felt 4b ("a sentence can be enough for each" of the five trade terms) was thin and wanted the Scout to trace how currency appreciation actually shifts a current-account deficit — set aside because the requirement asks the Scout to "observe a current issue" and "explain what you have learned," not pass an international economics exam.
- I initially pictured preparing a short slideshow on diplomacy and quizzing the Scout afterward for the "discuss" requirements — set aside because `evaluating-requirements` makes clear that *discuss* means a back-and-forth conversation, not a lecture and quiz.

## Still unanswered
- When the Scout emails me to start, do I need to verify that their Scoutmaster signed a blue card (or connected us in Scoutbook) before our first session, or can we just meet?
- If two Scouts from my kid's troop ask to work on the badge together and I'm only registered as a merit badge counselor, does having a parent of each Scout there satisfy Youth Protection, or do I need two registered troop leaders in the room? (unverified)
- When I sign off the last requirement, where do the blue card's parts go—or what button do I click in Scoutbook—so the Scout actually gets credit for Eagle?
