# Dana Reyes (new-subject-expert) on cybersecurity

- Model: Gemini (Medium), Harness: agy
- Commit: c321e74b
- Expertise: Principal security engineer with 15 years in cybersecurity, now counseling her first merit badge.

## Findings re-checked

- **D1** — resolved. `req6/index.md:35` no longer steers the Scout off 6c4 or tells the counselor to generate a key, and it gives a clean Youth Protection path (live call with a parent present, or encrypted to the parent's key too) if the message goes to the counselor.
- **D2** — resolved. `req5/index.md:45` now accurately notes that a Mac's built-in protection has no on-demand scan button and directs Mac users to a free scanner (with a parent's permission) or another 5c task.
- **D3** — not resolved. Moved to #363, which makes sense as a general `/counselors/` page rather than repeating it in every badge guide, but `_index.md:59` and `_index.md:78` still drop "blue card," "Scoutbook," "partial," and "unit leader" with no explanation or link for a first-time counselor until that issue lands.
- **D4** — resolved. `req1/index.md:26` now puts basic first aid directly into the 1c expect checklist alongside prevention.
- **D5** — resolved. `_index.md:30` adds the "Never one-on-one" watch-out right near the top of the overview.
- **D6** — resolved. `req6/index.md:17-19` now names Chrome's site-information icon alongside Safari/Firefox's padlock and updates the follow-up question to ask about HTTPS.
- **D7** — resolved. `req5/index.md:13` cleanly frames access controls as passwords, MFA, and permissions that check who you are and limit what you can reach.
- **D8** — resolved. Both `_index.md:40` and `req5/index.md:35` now note that a Chromebook can do 5c5 via Task Manager (`Search + Esc`).
- **D9** — resolved. `req4/index.md:55` removes the "dozen or more lines" count and states there's no set count.
- **D10** — resolved. `req8/index.md:14-15` and `:24` match the requirement text: troop/school (8b) and patrol/troop (8c) need no counselor approval.
- **D11** — resolved. `req9/index.md:26` drops the video-call substitution and states plainly that 9b says visit, with 9a as the alternative.
- **D12** — resolved. `_index.md:49` now lists "4 and 5" for Session 2.

## Verdict
I'd use this guide tomorrow and I'd hand it to another first-time counselor without hesitation—the technical errors are gone, the watch-outs sit right up front, and the requirement bars match the official verbs. There is just one leftover contradiction on the overview about which 5c tasks are shown on screen, plus a small mismatch on whether a buddy counts on a virtual call. Once the general counseling-mechanics page (#363) is linked from here, a brand-new counselor will have everything they need.

## Findings
### 1. Overview watch-out still says 5c1 is shown on screen · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:31` "For 5c1 and 5c3, the Scout shows the setting with the password hidden."
- Dana: The updated Session 2 timeline (`_index.md:49`) and `req5/index.md:28` both make clear that 5c1 isn't shown—only 5c2, 5c3, 5c4, and 5c7 are—and 5c2 (MFA) is the other task that needs codes kept hidden (`req5/index.md:31`). Leaving `5c1` in this watch-out could make me ask a kid to show their password-change screen when their word is supposed to be enough.
- Change: Replace `"For 5c1 and 5c3, the Scout shows the setting with the password hidden."` with `"For 5c2 and 5c3, the Scout shows how the authenticator or password manager works with codes and the vault hidden."`

### 2. "Never one-on-one" watch-out and "Virtual counseling" row disagree on buddies online · polish
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:30` "In person or online, a parent, another adult or the Scout's buddy is present, and an adult is copied on every message (7.0.3.1)."
- Dana: Line 30 says a Scout's buddy is fine "in person or online," but the "Virtual counseling" row at `_index.md:61` says "a parent or another adult on the call" with no mention of a buddy. As a new counselor, I can't tell whether two Scouts on a video call with me meets Youth Protection or if virtual calls specifically require a second adult (**unverified**).
- Change: Align `_index.md:30` and `_index.md:61`—for example, if virtual calls require a parent or another adult, change line 30 to `"In person, a parent, another adult or the Scout's buddy is present; online, a parent or another adult is on the call; and an adult is copied on every message (7.0.3.1)."` (or include a buddy in line 61 if Scouting policy allows it).

## What worked
- Clear, verb-faithful split on 5c demonstrations: `"Only 5c2, 5c3 and 5c7 say demonstrate, and 5c4 says show the results; for the rest, the Scout's word that it's done is enough."` (`hugo/content/merit-badges/cybersecurity/counselor/req5/index.md:28`) — saves me from over-demanding screen shares on tasks that don't ask for them.
- Practical PGP guidance that respects both Youth Protection and Scout choice: `"You don't need one. The Scout shares their public key with you and swaps keys with someone else, such as another Scout or a parent, to send the encrypted message. If the message comes to you, do it on a call with a parent present, or have it encrypted to the parent's key too, so the parent can read it (7.0.3.1)."` (`hugo/content/merit-badges/cybersecurity/counselor/req6/index.md:35`) — accurate cryptography and clean counseling mechanics in three sentences.
- Useful framing for older teens: `"- **An older Scout.** A 16- or 17-year-old may drive, work, bank or apply to college. Start there: a car's connected systems (useful for 7), a job or school account, a bank app. Ask what they'll protect on their own in a year."` (`hugo/content/merit-badges/cybersecurity/counselor/_index.md:77`) — gives me an immediate way to scale the conversation without adding to the requirements.

## Blind spot, set aside
- On `req1/index.md:14` (`"Their word is enough. \"View\" asks for nothing more: no summary, no questions about it."`), my instinct was to still ask the Scout one quick takeaway from the Digital Safety video to verify they actually watched it — set aside because `evaluating-requirements/index.md:47` explicitly states that "View" asks only that it happened, with no summary or quiz.

## Still unanswered
- Until #363 lands and is linked from `_index.md`, I still don't know what I physically sign or enter in Scoutbook after Session 1 versus at the end of the badge, or whether the Scout needs a Scoutmaster signature before our first session.
