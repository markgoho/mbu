# Theo (information-designer) on cybersecurity, re-review

- Model: Claude Opus 5.5 (claude-opus-5-5), Harness: claude
- Commit: c321e74b
- Screenshots: the capture in `docs/research/persona-reviews/raw/shots/cybersecurity/` stops after req5, so there are no tiles for req6, req7, req8 or req9. I reviewed those four pages from source only. Run `scripts/capture-pages.sh cybersecurity` again before signing off on T2 and T9.

## Findings re-checked
- **T1** (device facts in three places): **resolved.** The facts are now in one line in the overview's 5c row (`_index.md:42`, `overview-phone-03.png`) and one line in the 5c block (`req5/index.md:36`). The Judgment calls row now points back to them ("see what works on which device, above", `_index.md:71`) instead of repeating them.
- **T2** ("For all of N"): **resolved in source, not checked on screen.** req3 and req4 use `children="false"` and render "For all of requirement 4" (`req4-desktop-01.png`, `req4-phone-01.png`). req7, req8 and req9 no longer set it, so `expect.html:20` gives them "Reasonable to expect". There are no tiles to confirm 7–9.
- **T3** (Watch-outs last): **resolved.** Watch-outs now comes straight after the intro, and "Never one-on-one" is the first thing the eye hits below it (`overview-desktop-01.png`).
- **T4** (choices as a split): **resolved.** It's now qa rows, which stack cleanly at 390px (`overview-phone-03.png`). On desktop there's a new spacing problem; see finding 4.
- **T5** (Situations order and ids): **resolved on req4 and req5** (`req4-desktop-03.png`, `req5-phone-07.png`). **Not resolved on req6**, which the triage says was fixed: the rows run 6c1, 6c4, 6b (`req6/index.md:34-36`), and "6c4 and your own key" breaks the "id: label" pattern the other rows use. Put 6b first and relabel it "6c4: You have no key of your own". This goes back to triage.
- **T6** (5c restates nine items): **resolved for 5c.** Four "where to take care" bullets now sit beside the nine-item box (`req5-desktop-02.png`). 6c, 8 and 9 still restate their menus; see finding 2.
- **T7** (bold Ask): **resolved.** Every Ask has the bold lead, for example "**Ask:** 'Which item on your list worries you most?'" (`req4-desktop-03.png`).
- **T8** ("Requirement N of M" twice): **declined, and I don't contest it.** The owner approved it in an earlier round. It still shows in both places (`req4-desktop-01.png`, `req5-phone-07.png`).
- **T9** (blank band): **resolved in source, not checked on screen.** The first-child rule at `style.html:52` now outranks the rule on `:51`, so it should win. The pages that showed the band (req6–9) have no tiles.
- **T10** (hub count, search): moved to #379, so I didn't re-check it.

## Verdict
The fixes I asked for landed, and the overview now reads in the right order: rules, then choices, then the plan. What's left is the new conventions reaching every page, not just the two the round fixed. Ids and requirement order in Situations stop at req5, and the "only the items that need care" rule stops at 5c. I'd hand it on once those match.

## Findings
### 1. Situations ids and order stop at req5 · minor
- Where: `req1/index.md:35-38` "The Scout has no social media", "The Scout opens a private account…", "The parent didn't watch it too", "'First aid' stops at 'take a break'"; also `req3/index.md:35-36`, `req8/index.md:21-24`, `req9/index.md:26` "A video call instead of a visit"
- Theo: req1's rows cover 1b, 1b, 1a and 1c in that order, and none is tagged, so a counselor looking at 1a can't scan for it. That's the problem T5 fixed on req4, now on the next page over. On req9, one row starts "9a covers…" and the next doesn't say 9b, so the label column runs on two conventions.
- Change: On any page with more than one block, start each row about one sub-requirement with its id, and put the rows in requirement order. req1: "1a: The parent didn't watch it too" first, then "1b: The Scout has no social media", "1b: The Scout opens a private account to show you", "1c: 'First aid' stops at 'take a break'". req3: "3a: Three systems that are really one kind", "3b: The Scout recites the triad…". req9: "9a: Only some of the list is covered", "9b: A video call instead of a visit". req8: "8b, 8c: You weren't there", "8c: The presentation has no demonstration", "8b: The Scout wants to compete alone online". Add the rule to the counselor-guide skill so new guides start this way.

### 2. 6c, 8 and 9 still restate their menus · minor
- Where: `req6/index.md:25-28` "**6c1** a message encrypted and decrypted in front of you…"; `req8/index.md:13-15` "**8b** a competition with their troop, school, or another group you approve, designed by the Scout or on an existing platform"; `req9/index.md:13-14` "**9b** a visit, the different roles there, and how people got their knowledge"
- Theo: 5c now keeps only the items that need care, but the next three menus still say each official item twice: once in the gray box, once beside it. On 8b the expectation is the official sentence with the words reordered, so the eye reads it twice for nothing. The lines that do add something ("Interest isn't required", `req9/index.md:16`) get lost among the restatements.
- Change: Apply the 5c rule. On 6c, keep only "**6c4** the counselor needs no key of their own; see Situations" and "**6c1** a breakable code is fine if the weaknesses are described". On 8, cut the bullets and keep "One option, the Scout's choice. 8b and 8c ask only that it happened." On 9, keep "One option" and the "Interest isn't required" line.

### 3. The 5c device line has no lead · polish
- Where: `req5/index.md:36` "On a phone: 5c1, 5c2, 5c3, 5c7, 5c8. On a Chromebook, also 5c5…" (`req5-desktop-02.png`)
- Theo: It sits as plain prose between the care bullets and the Ask, so the eye takes it for more of the expectation. It's the one line a counselor looks up before the session.
- Change: "**Which device:** a phone does 5c1, 5c2, 5c3, 5c7 and 5c8; a Chromebook also 5c5 (Task Manager, Search + Esc); 5c6 needs a computer with a command line; an iPhone has no virus scan to run."

### 4. On desktop, the short ids in "What the Scout chooses" sit far from their answers · polish
- Where: `_index.md:41-45` "4e |", "5c |", "6c |" (`overview-desktop-02.png`: "6c", "8" and "9" sit about 280px left of their text)
- Theo: The qa label column is set for sentence-length labels (`style.html:37`, `flex:0 1 16rem`). With two-character labels, the eye has to cross a gap to pair the label with its row. On a phone they stack, so this only shows on desktop.
- Change: **Proposal**: add a compact modifier to `mbc/qa` (for example `{{< mbc/qa compact="true" >}}`) that gives `dt` a narrow basis, such as `flex:0 0 4rem`. Use it here, and anywhere else the labels are ids.

## Proposed structure
- **Hub (/counselors/)**: unchanged from round one. Its job is to send a counselor to the basics or to one badge's guide. Count and search are in #379.
- **Badge overview**: its job is to plan the sessions and know the cross-cutting rules before session one. Its current order is right: intro, Watch-outs, What the Scout chooses (compact qa rows with the device line), A plan that works, Requirements at a glance, Judgment calls, Different Scouts.
- **Requirement page**: its job is to decide met or not met for one requirement, mid-session.
  - Head
  - Lede, only when it adds something
  - "You can't ask for", when there's a real risk
  - Pairs in requirement order. Menus (5c, 6c, 8, 9) list only the items that need care, then a bold **Which device:** line where it applies, then a bold **Ask:**
  - Situations in requirement order, each row tagged with its id when the page has more than one block
  - "Requirement N of 9" and Previous/Next

## What worked
- Watch-outs straight after the intro: "**Never one-on-one.** In person or online, a parent, another adult or the Scout's buddy is present" is the first bold line on the page (`overview-desktop-01.png`).
- The req4 Situations, read alone, are now a sub-requirement index: "4b: The answer only names the malware", "4d: The Scout shows a real phishing email" … "4f: The Scout wants to hand you the list" (`req4-desktop-03.png`).
- The stem label now says what it covers: "For all of requirement 4" above "All six parts, each discussed with you" (`req4-phone-01.png`). There's no number clash with "six".

## Blind spot, set aside
- The device line now appears on the overview and again on req5 (`_index.md:42`, `req5/index.md:36`). That doesn't stand as a finding: the overview copy is for planning and the req5 copy is for mid-session, and that split is the one I asked for in T1.

## Still unanswered
- Will the new conventions (ids in Situations, the care-only menu, bold leads) go into `docs/agents/counselor-guide.md`? If so, does Personal Management, the reference guide, get the same pass, so the next guide copies the right pattern?
- Can req6–9 be captured again before merge? T2 and T9 are fixed only on the evidence of the source.
