# Ines (progressive-educator) on cybersecurity

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: c321e74b

## Findings re-checked

- **I1 — resolved.** `hugo/content/merit-badges/cybersecurity/counselor/req1/index.md:13` now reads "Their word is enough. "View" asks for nothing more: no summary, no questions about it." The recall gate is gone. I agree with the owner's ruling against an Ask; asking would add to View.
- **I2 — resolved.** `hugo/content/merit-badges/cybersecurity/counselor/req5/index.md:38` adds **Ask:** "What does this protect you from, and what doesn't it?" for the three chosen tasks. It turns the checklist into a conversation; the fit for 5c5 and 5c8 is Finding 2 below.
- **I3 — resolved.** `hugo/content/merit-badges/cybersecurity/counselor/req2/index.md:32` now says "A Scout who still says looking is fine hasn't met 2b yet: say what's missing and come back to it." The boundary is clear; one phrase drops personal values (Finding 3).
- **I4 — resolved.** `hugo/content/merit-badges/cybersecurity/counselor/req4/index.md:57` says "There's no set count: a younger Scout's list is shorter. If it stops at "phone, laptop", ask about accounts, games and the home network." Length is no longer the measure.
- **I5 — resolved.** `hugo/content/merit-badges/cybersecurity/counselor/_index.md:81` adds **An older Scout** with driving, work, banking and college, a connected car, a job or school account, a bank app, and "Ask what they'll protect on their own in a year."
- **I6 — resolved for 4e; I agree with the 6c decline.** `hugo/content/merit-badges/cybersecurity/counselor/req4/index.md:53` adds "What would you have done if it happened to you?" For 6c, 6c3 and 6c4 have no discussion verb (and 6c1 and 6c2 already ask the Scout to describe or explain), so a block Ask would add to them.
- **I7 — resolved; I agree with the decline.** `hugo/content/merit-badges/cybersecurity/counselor/req8/index.md:21` says "8b and 8c ask that it happened, not for a report, so the Scout's word meets them." Since 8b and 8c ask only that it happened, reflection questions would add a discussion the requirements don't ask for.
- **I8 — disagree with the decision.** The guide still points only the "already hacking" Scout onward (`hugo/content/merit-badges/cybersecurity/counselor/_index.md:80` "Point them at 8b's competitions, where breaking in is the point."). Length is a layout reason, not a teaching one: one Judgment calls row or one sentence in Different Scouts would give every Scout who finishes curious somewhere to go, and the skill can still be revisited.

## Verdict

I'd use this guide and hand it on now: the recall gate, the line count and the missing questions are gone, and 2b and 5c now tell a counselor what to do when a Scout is close but not there. The 5c discussion is nearly there; one clarifying sentence and two follow-up questions would finish it. I'd still add one onward pointer for the Scout who finishes curious without being the one who's hacking.

## Findings

### 1. "For the rest, the Scout's word that it's done is enough" leaves the discussion optional on its face · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req5/index.md:29` "Only 5c2, 5c3 and 5c7 say demonstrate, and 5c4 says show the results; for the rest, the Scout's word that it's done is enough. Where to take care:"
- Ines: The sentence before says each task is discussed with you, but this clause is the one that sticks: 5c1 asks the Scout to describe, and 5c5, 5c6 and 5c9 ask for a discussion, so "enough" can read as enough for the whole task rather than just for showing it.
- Change: "Only 5c2, 5c3 and 5c7 say demonstrate, and 5c4 says show the results. For the other five, the Scout does the task on their own and tells you it's done; the discussion still happens for every task."

### 2. The one 5c Ask does not reach 5c5's "what surprises you" or 5c8's checklist · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req5/index.md:38` "**Ask:** "What does this protect you from, and what doesn't it?""
- Ines: The question works well for a setting or a tool, but 5c5 asks the Scout to discuss what they see and what surprises them, and 5c8 asks for a checklist of five things they chose; "this" has no clear referent by 5c8, and a Scout can finish 5c5 without ever being asked what surprised them.
- Change: Add to the "Where to take care" list: "**5c5** ask what surprised them in the process list; **5c8** ask which five they chose and why." Keep the block Ask for the other tasks.

### 3. The 2b situation row drops "personal values" · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req2/index.md:32` "2b asks the Scout to explain why the situation needs good judgment and how the Scout Law guides them."
- Ines: The expectation block above includes "the Scout Law and their own values," and the requirement says both; this line, which a counselor reaches for when a Scout is stuck, names only the Scout Law, so an answer that leaves out personal values can look complete.
- Change: "2b asks the Scout to explain why the situation needs good judgment and how the Scout Law and their own values guide them."

## What worked

- `hugo/content/merit-badges/cybersecurity/counselor/_index.md:66` "Teaching the group is fine: start from the group's own devices and stories, and let Scouts show each other a setting." — starts from the learners' own experience and makes thinking visible.
- `hugo/content/merit-badges/cybersecurity/counselor/_index.md:78` "A short answer may be the whole answer: ask for one example before deciding it's thin." — a formative stance that works for an 11-year-old and a 17-year-old.
- `hugo/content/merit-badges/cybersecurity/counselor/req2/index.md:32` "A Scout who still says looking is fine hasn't met 2b yet: say what's missing and come back to it." — says what to do when a Scout is close but not there.

## Blind spot, set aside

- The pull to add an Ask after 1a ("no summary, no questions about it") — 1a's verb is View; a question after it would add to the requirement, and the owner ruled it out.
- The "met when" expectation blocks still feel a little like checklists — each states the requirement's own boundary and most sit beside an open question; they keep a counselor from adding to requirements, so they stand.

## Still unanswered

- For a Scout with a physical disability, `hugo/content/merit-badges/cybersecurity/counselor/_index.md:82` says an explanation or discussion can be spoken, written or typed, but not whether directing the steps while a parent operates the device meets a requirement that says "show" or "demonstrate" (5b2, 5c2, 5c3, 5c7, 6b).
- In a mixed-age group in one sitting — `hugo/content/merit-badges/cybersecurity/counselor/_index.md:51` has the first session cover 1–3 for everyone — which of the one-version questions go to an 11-year-old and which to a 17-year-old? The older Scout bullet gives starting points, not question variants.
