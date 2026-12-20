# Ines Okafor (progressive-educator) on personal-management

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: cdcb4449

## Findings re-checked
- **I1 — not resolved.** The new `1b` Ask is the `1b3` question: `req1/index.md:25` "What else does your family need to pay for this year? How would saving for this fit around it?" The `1b1`/`1b2` plan discussions still have no open prompt, and `1c` has none. The new `1a` Ask is a yes/no question (see Finding 1).
- **I2 — resolved.** `req5/index.md:31` adds "The Scout recites a definition | Ask for an example..." and `req6/index.md:39` adds "The Scout names only the disaster | Ask..." The follow-ups are there.
- **I3 — not resolved.** `req4/index.md` has Asks for 4b, 4c and 4d but not 4a or 4e; `req7/index.md` has 7b and 7e but not 7a, 7c or 7d; `req5` and `req6` still have only the stem Ask. The triage's "Fixed" via D11 does not cover "one open question per sub-requirement."
- **I4 — resolved.** `_index.md:60` now says "start from the group's own examples, let Scouts explain a concept to a partner, and use the Ask lines to open the conversation."
- **I5 — resolved.** `req9/index.md:25-26` adds the "timeline has only two dates" and "description restates the goal" situations with follow-up questions.
- **I6 — not resolved, declined for now.** The only extension question is still `_index.md:72` for "An older Scout": "The conversation can go further: \"What would a car, college or a first job change in your next budget?\" Don't make the sign-off depend on it." I accept the length and authoring-skill reason for deferring.
- **I7 — resolved.** `_index.md:64` adds "A conversation turns to a worry at home | Don't probe; it isn't part of the badge. If what the Scout says suggests abuse or that they aren't safe, follow Youth Protection: report it to the local authorities and the Scout executive."

## Verdict
I would still use this guide and hand it to the volunteers I train: the group-instruction fix, the worry-at-home row and the new recitation follow-ups all make the teaching more deliberate. The uneven Ask coverage and the new closed 1a question are the main things that keep me from calling it fully formative. With the remaining Asks added and a couple of prompts opened up, this is a guide I'd trust a new counselor to teach from.

## Findings
### 1. The new 1a Ask is a closed question · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req1/index.md:16` "Ask: \"Would your family call this a big expense?\""
- Ines: A yes/no question gets a yes/no answer, so it doesn't make the Scout's thinking about "major" visible. It also sets the tone for the three discussions, which is exactly where a closed question hurts.
- Change: Replace it with an open question: "Ask: 'What would make an expense a major one for your family? What's an example?'"

### 2. The recitation follow-up for 5 is written for stocks only · minor
- Where: `hugo/content/merit-badges/personal-management/counselor/req5/index.md:31` "The Scout recites a definition | Ask for an example: \"What would that look like for a company you know?\""
- Ines: This is the right move, but "a company you know" only fits 5a. When a Scout recites a definition of life insurance, a CD or a savings bond, the follow-up is awkward and the counselor may skip it.
- Change: Make it general: "Ask for an example from their own life or a company they know: 'Where have you seen this work?'"

## What worked
- `_index.md:60` "start from the group's own examples, let Scouts explain a concept to a partner, and use the Ask lines to open the conversation." — the group class now has a teaching method, not just a prohibition.
- `req7/index.md:21` "Comparing their costs is good conversation, not part of 7b." — a clear line between learning and the requirement.
- `req9/index.md:17` "Ask: \"Which part of your plan is most likely to slip? If your budget came in at half, what would you cut?\"" — an open question that makes the Scout's thinking visible.

## Blind spot, set aside
- She would accept a spoken explanation or a video in place of requirement 1's written shopping strategy or requirement 9's written project plan — the requirement fixes the verb (written), and the guide is right to hold it; the pedagogy can shape the conversation, not the verb.

## Still unanswered
- How does a counselor run the group instruction the guide now describes — using the Ask lines and then hearing each Scout apart from the group — in a one-hour session without turning it into a lecture and a row of individual checks?
