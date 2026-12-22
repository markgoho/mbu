# Dana Reyes (new-subject-expert) on family-life

- Model: Gemini, Harness: agy
- Commit: 78a9328d
- Expertise: Licensed Marriage and Family Therapist (LMFT) with fifteen years working with adolescents and families.

## Verdict
I would use this guide—the subject matter is sound, the boundaries around family privacy are spot on, and the "met when" standards keep me from turning a Scout's badge into a clinical intake. I wouldn't hand it to another brand-new counselor without a few warnings, though: it never explains how to actually sign off a blue card or use Scoutbook, it leaves a real gap on handling safety disclosures when a parent is sitting in the room, and a few of its 90-day chore rules read like official policy when they aren't.

## Findings
### 1. Safety disclosure guidance misses the parent in the room · major
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:34` "If what a Scout says suggests abuse or that they aren't safe, follow [Youth Protection](https://www.scouting.org/training/youth-protection/): report it to the local authorities and the Scout executive, who heads your local council. If someone may hurt themselves, call or text 988."
- Dana: In mandated reporting, you never confront a caregiver or announce a report in front of them because it can put the kid in immediate danger the moment they leave—and this badge puts a parent right in the room with you. Also, if a kid discloses suicidal ideation, calling 988 alone isn't enough: you don't leave the kid alone, and you bring in a safe adult or emergency services immediately.
- Change: Add after the Scout executive sentence: "If a parent or guardian is in the room when a safety concern about home comes up, stay calm, do not confront them or say you are making a report, and report it privately right after the session. If a Scout says they might hurt themselves, do not leave them alone: bring in their parent or guardian right away (unless home is the danger) and call or text 988 or call 911."

### 2. Blue cards, Scoutbook, partials, and unit leaders are never explained · major
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:62` "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: I've never seen a blue card filled in, I don't know how Scoutbook works, and I don't know if I sign off requirements as we go or wait until day 90. The guide also tells me to contact the "unit leader" (`_index.md:72`) and "council advancement committee" (`_index.md:89`) without saying who they are or linking to a basics page that covers the paperwork.
- Change: In the overview's second paragraph, link to general counseling pages covering blue cards/Scoutbook, signing off partials, and the unit leader's role—or add a short "Paperwork" note explaining what a partial is, when to sign off each requirement, and that the unit leader is the Scoutmaster.

### 3. First-session plan skips what to tell the Scout beforehand · major
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:53` "First session | Start the clock | Look over the chore list and how the Scout will keep the record (3). Discuss 1. Talk about how to run a family meeting (6a), and trade ideas for the two projects."
- Dana: A kid just emailed me asking to start, and this jumps straight into reviewing a chore list and discussing an outline without telling me what to ask them to bring—or whether they need a unit leader's sign-off before we meet (unverified). I'd walk into the first meeting not knowing if we're building the outline together or if I was supposed to assign prep work in my reply.
- Change: Add a "Before we meet" step at the top of the timeline: copy a parent on your reply, confirm the Scout has started the badge with their unit leader (unverified), and let them know they can bring a draft chore list (3) and a rough outline (1) or sketch both during the first session.

### 4. 90-day chore rulings aren't separated from official requirements · major
- Where: `hugo/content/merit-badges/family-life/counselor/req3/index.md:40` "Days when the chores stopped altogether aren't part of the 90, so the Scout adds them at the end."
- Dana: The official text only says "do them for 90 days" and "keep a record of how often," yet this line forces a kid who goes to summer camp to add days at the end—while line 41 lets a kid in two homes keep the calendar running during off-weeks, and line 42 says a replacement seasonal chore needs a brand-new 90 days. I can't tell which parts are Scouting policy and which are this site's advice, and I don't want to delay a kid's sign-off by months over a rule I wasn't supposed to add.
- Change: Separate requirement text from guidance and align both rows with "as written": for camp or illness, say "The clock doesn't restart. Note the gap on the record; if chores stopped for a stretch, adding those days at the end is a simple way to be sure they put in 90 days." For seasonal chores, say "If a seasonal chore ends partway through, swapping in another regular chore for the remaining days is reasonable—naming it broadly ('yard work') up front avoids the issue."

### 5. Retroactive approval on requirement 4 contradicts "as written" without explanation · major
- Where: `hugo/content/merit-badges/family-life/counselor/req4/index.md:41` "They finished it before you approved it | Your call (7.0.0.3). Approval belongs at the start. If a parent agreed beforehand and you would have approved it too, you can accept it."
- Dana: The whole guide hammers "as written, no more and no less" and calls requirement 4 the one place my approval is required. Telling me I can accept an already-finished project under `(7.0.0.3)`—without explaining how prior-work discretion interacts with an explicit approval requirement—leaves me unsure whether passing it breaks the rules.
- Change: Clarify what 7.0.0.3 covers: "The Guide to Advancement (7.0.0.3) leaves prior work to the counselor's judgment. Because requirement 4 explicitly calls for your approval up front, explain that for next time; if a parent agreed beforehand and the project clearly meets the four checks above, you may accept it, or plan a new one if it doesn't."

### 6. Privacy boundary and "look ahead" advice pull in opposite directions · minor
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:77` "Look ahead with the parent, guardian or unit leader to anything that may hurt."
- Dana: Watch-outs (`_index.md:32`) tells me not to ask who lives at home or why, and then this line tells me to "look ahead" with the parent or unit leader for divorce, death, or foster care. Without a sample script, a new counselor can easily ask an intrusive question that crosses the boundary you just set.
- Change: Replace with: "In your first email to the parent, guardian, or unit leader, open the door without prying: 'This badge talks about family and parenting—please let me know if there's anything I should be sensitive to before we meet.'"

### 7. Two-adult rule is unclear when a parent shouldn't be the second adult · minor
- Where: `hugo/content/merit-badges/family-life/counselor/_index.md:31` "With one Scout, a parent or guardian is present, in person or on the call. With two or more Scouts, two registered leaders are present (7.0.3.1)."
- Dana: This reads as if a parent or guardian is the only allowed second adult for one Scout, which is tough when home is the hard part—and it doesn't say whether a Scout bringing a buddy suddenly triggers the "two or more Scouts" rule requiring two *other* registered leaders besides an MBC-only counselor (unverified).
- Change: State whether another registered adult can serve as the second adult for a single Scout (unverified—confirm against current Youth Protection rules) and spell out that if you are registered only as a merit badge counselor, meeting with two or more Scouts requires two other registered leaders present.

### 8. "Hardly ever done" doesn't give a clear standard for requirement 3 · minor
- Where: `hugo/content/merit-badges/family-life/counselor/req3/index.md:43` "One chore was hardly ever done | There's no pass mark. But if they stopped it partway, it wasn't done for 90 days. Ask how often it was meant to happen, and what the record shows."
- Dana: "No pass mark" and "stopped it partway" leave me staring at a chart where a kid took out the trash four times in 90 days wondering what's the standard. I need a plain rule of thumb for what counts as stopping versus doing a chore at its regular pace.
- Change: Replace with: "There's no percentage pass mark—some chores are weekly or biweekly. You're checking that the Scout kept doing the chore on its regular schedule across the 90 days rather than dropping it for weeks at a time."

## What worked
- `hugo/content/merit-badges/family-life/counselor/req5/index.md:24` `"Approval | 4 needs yours and a parent's. 5 needs none."` and `hugo/content/merit-badges/family-life/counselor/req6/index.md:52` `"The pamphlet's list has chores on it and leaves out the Scout Oath and Scout Law (6b1)."` — Calling out where the pamphlet disagrees with the current requirements saved me from enforcing outdated rules on my very first Scout.
- `hugo/content/merit-badges/family-life/counselor/req6/index.md:38` `"If the Scout wants to tell you more, listen. If they don't, stop there."` — Giving me three exact, non-intrusive questions for 6b protects family privacy and keeps me firmly in the counselor role rather than drifting into therapy.
- `hugo/content/merit-badges/family-life/counselor/req2/index.md:38` `"The Scout says they don't matter to anyone | Slow down. Don't argue them out of it, and don't hurry past it."` — That is clinically sound guidance; rushing to cheer a kid up invalidates them, and this handles a vulnerable moment with real care.

## Blind spot, set aside
- Wanted to introduce Baumrind's parenting styles (authoritative, authoritarian, permissive) in requirement 7 and family systems concepts (roles, boundaries, interdependence) in requirement 1 — the official requirements only ask for the Scout's own understanding, and `req7/index.md:11` rightly forbids requiring a named parenting style.
- Felt uncomfortable accepting another counselor's partial without checking the Scout's understanding myself (`_index.md:68`) — the Guide to Advancement (7.0.3.3) requires accepting signed-off partials; the counselor does not retest.
- Tempted to turn requirement 6a into a mini-workshop on active listening and "I-statements" before signing off — "discuss" means a back-and-forth conversation, not a lecture and quiz (`evaluating-requirements/index.md:39`).

## Still unanswered
- How do I physically sign off a requirement—on a paper blue card at each meeting, in Scoutbook, or both—and do I need anything from the Scoutmaster before starting?
- If I'm registered only as a merit badge counselor and a Scout brings a buddy to our session, do I need two *other* registered leaders present?
- When a Scout is in a difficult home situation and their parent is sitting right next to them during requirement 7, how do I handle that safely if the Scout can't speak freely?
