# Theo (information-designer) on cybersecurity

- Model: Claude Opus 5.5 (claude-opus-5-5), Harness: claude
- Commit: 1cf50fae

## Verdict
I'd use this guide and hand it on. The requirement page type does its job: the gray official box beside "Reasonable to expect", then Situations rows, is easy to scan, and it looks the same on all nine pages. What needs fixing is where things sit, not the components. The device question is asked on the overview but answered at the bottom of page 5, the most important watch-out is the last thing on the overview, and the stem label says "For all of 8" on a requirement where the Scout does one of three.

## Findings
### 1. The overview asks the device question, but the answer is on page 5 · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:34` "Ask which three early: some need a computer, not a phone." and `:44` "Ask which 5c tasks … and what device they'll use."; the answer is at `req5/index.md:48` "5c1, 5c2, 5c3, 5c7 and 5c8 all work on a phone." and `:52` "An iPhone has no scan to run"
- Theo: The first-session plan tells me to ask about the device, but which tasks work on which device is the sixth-to-last row of page 5's Situations (`req5-phone-09.png`). Before the first session I'd have to open three places: the card, the Judgment calls row "The Scout has no computer of their own", and req5. That's one fact said three times, and only the last says it in full.
- Change: Put the full line in the overview's 5c entry and in req5's 5c block, and cut the "phone or Chromebook" Situations row: "Works on a phone: 5c1, 5c2, 5c3, 5c7, 5c8. Needs a computer: 5c5, 5c6. 5c4: not on an iPhone."

### 2. "For all of N" sits on a one-of-three requirement and on pages with only one block · minor
- Where: `req8/index.md:10-11` `{{< mbc/expect path="8" >}}` "One option, the Scout's choice." renders "For all of 8" (`req8-desktop-01.png`); also `req7/index.md:10` and `req9/index.md:10`, both labeled "For all of 7/9"; `req4/index.md:12-13` gives "For all of 4" then "All six parts"
- Theo: The label is set in `hugo/layouts/shortcodes/mbc/expect.html` by whether the path is top level, not by what it means. On 8 and 9 "For all of" contradicts "Do ONE", and on 7 there is nothing else on the page for it to cover. On 4, "4" next to "six" makes me stop to work out which number is the requirement.
- Change: In `expect.html`, use "For all of N" only when sub-requirement blocks follow on the page. Otherwise use "Reasonable to expect". On 3 and 4, "For all of requirement 4" also reads unambiguously.

### 3. On the overview, Watch-outs comes last, after everything else · minor
- Where: `_index.md:76` "**Their passwords stay theirs.** Never ask for a password, a recovery code or a login…"
- Theo: The one rule that stops a counselor doing harm in session two is on the last screen of a nine-screen phone page (`overview-phone-08.png`), below Different Scouts. The thing that matters most on the page gets the least weight.
- Change: Move Watch-outs to just after the intro, before "What the Scout chooses". If the anatomy in `docs/agents/counselor-guide.md` keeps it last, at least add one line to the intro: "Never ask for a Scout's password or sign in to their account (see Watch-outs)."

### 4. "What the Scout chooses" is a split, but the cards aren't a comparison · minor
- Where: `_index.md:32-39` `{{< mbc/split >}}` "Three of nine: requirement 5c" | "One of each: 4e, 6c, 8 and 9"
- Theo: Two boxes side by side ask to be compared, but this is a list of five choice points, and the second card names them only by position ("A news story or a film, one of four cryptography tasks…"). On a phone they become two stacked boxes (`overview-phone-02.png`).
- Change: Use one `mbc/qa` list with a row per choice, which also gives finding 1 a home: `4e | a news story or a film (film needs a parent's OK)`, `5c | three of nine; ask which early. Phone: 5c1–3, 5c7, 5c8`, `6c | one of four`, `8 | one of three; 8b and 8c need a group`, `9 | research or a visit`.

### 5. Situations rows aren't in requirement order or tagged with their sub-requirement · minor
- Where: `req4/index.md:63-67`, rows in the order 4f, 4e1, 4e2, 4b, 4d ("The Scout shows a real phishing email")
- Theo: A counselor looking at 4b doesn't know a 4b row exists five phone screens down (`req4-phone-02.png` vs `req4-phone-07.png`). Some labels carry the id ("The 4b answer only names the malware") and some don't ("The film is rated beyond what you'd show"), so you can't scan the label column for one sub-requirement.
- Change: Put rows in requirement order and start any row about one sub-requirement with its id: "4e2: The film is rated beyond what you'd show", "4d: The Scout shows a real phishing email". Do the same on req5 ("5b2: The device is up to date…").

### 6. The 5c bullets repeat the nine official items · minor
- Where: `req5/index.md:31-39` "**5c4** a scan run and its results", "**5c7** a backup made to a computer or the cloud", "**5c8** a checklist of five things the family can do"
- Theo: The gray box lists nine items and the expectation lists the same nine again. On a phone that's about five screens of 5c (`req5-phone-06.png` to `req5-phone-08.png`), and the lines that add something (the password kept hidden, the vault kept private, the owner's permission) are lost among the restatements. `docs/agents/counselor-guide.md` says to add bullets "only for the sub-items that add something."
- Change: Keep 5c1, 5c2, 5c3, 5c6 and 5c9, and cut 5c4, 5c5, 5c7 and 5c8. Add the device line from finding 1. **Proposal**: a per-item row component for menus of options (official item | what it shows | works on), which would also serve 6c, 8 and 9.

### 7. "Ask:" looks like the rest of the expectation text · polish
- Where: `req1/index.md:15` `Ask: "What's one thing from the video you'd tell a younger Scout?"` (the same pattern is on every requirement page)
- Theo: The conversation opener is the line a counselor reads aloud, but it's set exactly like the expectation prose above it. "Shown to you:" and "You can't ask for:" already get a bold lead.
- Change: `**Ask:** "What's one thing…"` throughout, and add it to the bold-lead convention in the skill.

### 8. "Requirement N of 9" appears twice, once in the page head · polish
- Where: `req1-desktop-01.png` (under the title) and `req1-desktop-02.png` (above Previous/Next)
- Theo: The same thing is said twice, and the head copy bends DESIGN.md's Same Head Rule (breadcrumb, title, flag, tabs; page facts go in the body). The rail and the glance list already number each page "1. Staying safe…".
- Change: Drop the line from the head and keep the one at the foot. If the head needs a "you are here" marker, put the number in the title, "1. Staying safe online and off", to match the rail.

### 9. Pages without a lede start with a blank band · polish
- Where: `req7-phone-01.png`, `req8-phone-01.png`, `req9-phone-01.png`, `req6-desktop-01.png`: an empty strip above the first gray box. Pages with a lede (`req3-phone-01.png`) don't have it.
- Theo: `hugo/layouts/partials/mbc/style.html:52` (`.req-content>.mbc-pair:first-child{…padding-block-start:0}`) is meant to remove this. It doesn't seem to apply, so something probably renders before the pair. This is a layout check, not a content change.
- Change: Find out what comes first in `.req-content` on these pages and make the first-child rule match it.

### 10. The hub's count floats away from its heading, and the hub won't hold many guides · polish
- Where: `counselors-desktop-01.png` "1 of 17 ready" is right-aligned about 1000px from "Badge guides: Eagle-required". "Badge guides: other badges" has no count.
- Theo: At 1440px the eye never connects the count to the heading. At 140 badges, "other badges" becomes one long unsorted grid of link tiles with no search.
- Change: Put the count on the line under the heading, as on phone (`counselors-phone-01.png`). Add the same count to "other badges". **Proposal**: once the hub passes about 20 guides, add a search field to the page head, as DESIGN.md already specifies for index pages.

## Proposed structure
- **Hub (/counselors/)**: its job is to send a counselor to the basics or to one badge's guide.
  - Title and lede, then a search field (**proposal**, once guides outnumber a screen)
  - Counseling basics
  - Badge guides: Eagle-required, with its count under the heading
  - Badge guides: other badges, with its count, alphabetical
  - The source note
- **Badge overview**: its job is to plan the sessions and to know the rules that cut across requirements before session one.
  - Intro: what's shown, how many sessions, and the one hard rule (passwords)
  - Watch-outs
  - What the Scout chooses, as rows, with device notes
  - A plan that works (timeline)
  - Requirements at a glance
  - Judgment calls
  - Different Scouts
- **Requirement page**: its job is to decide met or not met for one requirement, mid-session.
  - Head: breadcrumb, numbered title, flag, tabs
  - Lede, only when it adds something
  - "You can't ask for", when there's a real risk
  - Pairs in requirement order (official box and expectation, ending in a bold **Ask:**)
  - Situations in requirement order, with ids
  - "Requirement N of 9" and Previous/Next

## What worked
- The pair layout keeps the official wording and the site's wording visibly apart, and stacks cleanly at 390px: gray box, then the small "Reasonable to expect" label, then the expectation (`req4-phone-02.png`). The design system's rule that official wording sits in the one gray box holds on every page.
- The glance lines do real work on the overview, for example `req5/index.md:6` "Three defenses explained, an update shown, and three of nine security tasks done and discussed." On a phone, where the page list is collapsed, that line tells the counselor what the bar is before they click.
- The hub tile's meta line, "9 requirements · much of it shown on a device" (`counselors-desktop-01.png`, from `_index.md:9` `tile_note`), says what kind of badge it is in five words.

## Blind spot, set aside
- On desktop, "Requirements at a glance" repeats the left rail's nine titles. This doesn't stand: each row adds the bar in one sentence, and on a phone the rail collapses into "Counselor guide pages", so the glance list is the only visible map.
- The official requirement text appears in full on every page, even where the expectation follows it closely (req7). This doesn't stand: a counselor arriving from search needs the exact wording beside the ruling.

## Still unanswered
- "Different Scouts", "Virtual counseling" and "Group instruction" will be mostly the same text across 140 overviews. Should the shared part live once in the /counselors/ basics, with each badge keeping only its own lines?
- Should the anatomy in `docs/agents/counselor-guide.md` change for every guide, starting with Personal Management (Watch-outs moved up, Situations in requirement order, bold **Ask:**), or does Cybersecurity break from the reference guide?
