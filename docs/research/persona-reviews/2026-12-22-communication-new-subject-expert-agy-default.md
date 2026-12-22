# Dana Reyes (new-subject-expert) on communication

- Model: Gemini (Medium), Harness: agy
- Commit: 9162ebb2
- Expertise: Corporate communications director with 15 years in public relations, speechwriting, and media relations.

## Verdict
I'd use this guide the night before my first meeting—it stopped me from turning a 12-year-old's speech into a corporate coaching session and made most of the pass/fail standards clear. Before I hand it to another first-time counselor, though, it needs to explain the actual signing-off mechanics (blue cards, partials, Scoutbook) and tighten a few ambiguous rulings.

## Findings
### 1. Blue cards, partials, and Scoutbook are never explained · major
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:84` "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: I've never seen a blue card filled in, and I don't know what recording a partial looks like or whether I'm supposed to sign off each requirement as the kid finishes it. The only general page you link at the top doesn't explain the paperwork either, so I'm walking into my first meeting worried I'll look clueless.
- Change: Add a short "How sign-offs work" note on `_index.md` (or link to a general getting-started page that covers it): explain in two lines what a blue card and Scoutbook are, that you initial/record requirements as the Scout finishes them ("a partial"), and whether the Scout brings anything from their unit leader to the first meeting.

### 2. Oversimplified copyright rule on web content · minor
- Where: `hugo/content/merit-badges/communication/counselor/req7/index.md:34` "Photos and text from other sites need permission."
- Dana: That's not how copyright works, and I don't want to teach a kid a rule that's half-wrong. Public domain and Creative Commons images don't need permission if you follow the license and credit the source, and attribution matters just as much for a printed newsletter in 7c as it does for a webpage in 7b.
- Change: Replace line 34 with: `- **Whose work is it?** Copyrighted photos and text from other sites need permission. Public domain or Creative Commons material is fine with credit to the source.` Add a matching one-liner under 7c reminding the Scout to credit any photo they didn't take themselves.

### 3. Strict "two or more" count for teaching aids isn't flagged as advice · minor
- Where: `hugo/content/merit-badges/communication/counselor/req6/index.md:48` "Only one teaching aid | Not met yet. The text says \"aids\". What else did they use? The object itself, a sketch or a finished example all count."
- Dana: If a kid builds a solid five-slide deck to explain how bees make honey, telling them "not met yet" over a plural noun feels like the exact nitpicking the rest of the guide warns me against. If the site is taking a strict reading of "aids" (just like "at least two" for "ways" in 1a), tell me whether that's an official rule or your advice.
- Change: Clarify whether a single well-made aid can pass or, if you keep the two-aid bar, label it explicitly as a literal reading of the plural ("The requirement uses the plural *aids*, so look for at least two—even simple ones like a prop plus a sketch") rather than making it sound like a numbered quota.

### 4. Email or text interview leaves the standard unclear · minor
- Where: `hugo/content/merit-badges/communication/counselor/req4/index.md:37` "By email or text | It isn't a good fit, because the Scout has to listen actively. Suggest a short call to follow up on the answers."
- Dana: "Isn't a good fit" doesn't tell me what the standard is. If the Scout shows up with an email Q&A and asks me to sign off, am I saying "not yet" until they do a live follow-up, or am I allowed to pass it?
- Change: Replace with a clear ruling: `Not met yet. Email and text don't let the Scout practice active listening. Have them do a short live follow-up call (five minutes is enough) to ask about the answers.`

### 5. No clear bar for what counts as "the script" in requirement 8 · minor
- Where: `hugo/content/merit-badges/communication/counselor/req8/index.md:18` "3. **The script,** written by the Scout, and the program prepared: who does what, and when"
- Dana: In my world, a run-of-show ("who does what, and when") and an MC script (what you actually say to open, bridge, and close) are two different documents. On requirement 3 you gave me a clear test for whether bullet points count as a written speech, and I need that same standard here so I know whether a five-line agenda passes.
- Change: Add a row under `### The program` in `req8/index.md`: `Only an order of events, no spoken lines | Not met yet. The program is who goes when; the script is what the Scout plans to say to open, introduce each part and close. Bullet points or note cards work if you can follow what they'll say.`

### 6. Suggested session plan omits requirements and overloads session two · minor
- Where: `hugo/content/merit-badges/communication/counselor/_index.md:60` "Next session | Present to you | The presentation for 2, the introduction and phone call for 4, and the report for 5. Talk through 1, 6 and 9."
- Dana: Six requirements in one sitting—presenting, role-playing a phone call, reviewing a meeting report, and three separate discussions—is way too much for a 12-year-old, and the timeline forgets where we check the speech (3) and the writing piece (7) or assign 2 and 9. I'd rather have a realistic three- or four-meeting outline I can actually follow.
- Change: Split `Next session` into two lighter meetings (for example, Session 2 for 1, 2, 4, and 7; Session 3 for 3, 5, 6, and 9) and include 2 and 9 in `On their own` so every requirement appears where it's assigned and where it's checked.

### 7. Unexplained Scouting terms assume insider knowledge · minor
- Where: `hugo/content/merit-badges/communication/counselor/req6/index.md:42` "They taught it as a den chief or for a rank | One lesson can serve both, if it does everything this requirement asks (4.2.3.6)."
- Dana: I had to pause on "den chief," "court of honor" (`_index.md:75`), "patrol leaders' council" (`_index.md:42`, not defined until requirement 8), and "pack campfire" (`req8/index.md:38`). A brand-new counselor whose kid just joined doesn't have this vocabulary memorized yet.
- Change: Define each term in a few words on first use (e.g., "a court of honor (the troop's awards ceremony)", "the patrol leaders' council (the Scouts who plan the troop's program)", "a den chief (a Scout who helps lead younger Cub Scouts)").

### 8. Discussion questions are missing on five of the nine requirements · minor
- Where: `hugo/content/merit-badges/communication/counselor/req3/index.md:13` "{{< mbc/expect path=\"3\" >}}"
- Dana: The **Ask:** prompts on requirements 1, 2b, 6, and 9 are exactly what I need so I don't end up lecturing a 12-year-old, but 1c, 2a, 3, 4, 5, 7, and 8 don't have them. Having one good opening question on every page would let me prep in five minutes the night before.
- Change: Add one **Ask:** prompt inside each `mbc/expect` block that lacks one (e.g., on req 3: `**Ask:** "What was the one idea you wanted the room to remember, and where did you feel them paying attention?"`; on req 5: `**Ask:** "Which side was hardest to write up fairly?"`; on req 7: `**Ask:** "Who were you picturing reading this, and what did you want them to know or do?"`).

### 9. Career examples sound dated and miss modern communication roles · polish
- Where: `hugo/content/merit-badges/communication/counselor/req9/index.md:27` "Public relations and advertising | Press agent, copywriter, media planner, fund-raiser"
- Dana: Nobody in PR has been called a "press agent" in decades, and leaving out corporate communications, social media management, content strategy, and public information officers makes the field sound stuck in the 1970s.
- Change: Update line 27 to `Public relations and communications | PR specialist, corporate communications manager, spokesperson, copywriter, social media manager` and add `content strategist` or `UX writer` under Web and design.

## What worked
- The pamphlet-vs-requirement callouts immediately told me where to dial back my professional standards: `hugo/content/merit-badges/communication/counselor/req5/index.md:59` `"It's half a page | Fine. The pamphlet suggests one or two pages, and covering every agenda item. The requirement doesn't."`
- Separating coaching topics from the pass/fail bar kept me from turning the sales talk into a graded pitch: `hugo/content/merit-badges/communication/counselor/req2/index.md:39` `"These are things to talk about, not a scorecard. A talk that skips one still meets the requirement."`
- The sequencing tip for a shy kid is something I wouldn't have thought of on my own: `hugo/content/merit-badges/communication/counselor/_index.md:104` `"Put the requirements in order from small to large: present to you first, then teach one person, then speak to their own patrol, then lead the program. Notes are allowed every time. Say so early."`

## Blind spot, set aside
- Letting a Scout read their five-minute speech word for word (`req3/index.md:33`) feels wrong to a speechwriter — set aside because the requirement only says to write and give the speech, and I can't add delivery standards that aren't in the text.
- Having the patrol leaders' council instead of me approve the program in requirement 8 (`req8/index.md:45`) feels odd when I approve requirements 5 and 6 — set aside because the requirement explicitly gives that approval to the PLC, not the counselor.
- Signing off requirement 9 even when the Scout has my own field slightly wrong (`req9/index.md:46`) goes against my instinct to quiz them until they get it right — set aside because "discuss" is a conversation, not a test.

## Still unanswered
- Before the first session, does the Scout need their unit leader's signature on a blue card (or a Scoutbook connection), or can we just start?
- Under "Never one-on-one" (`_index.md:32`), if a second Scout joins our session and my counselor registration doesn't count as one of the two registered leaders, can both Scouts' parents sit in instead, or do I need two other registered leaders in the room?
