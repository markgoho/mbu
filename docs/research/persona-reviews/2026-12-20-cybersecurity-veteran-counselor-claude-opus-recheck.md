# Hank (veteran-counselor) on cybersecurity, re-review

- Model: claude-opus-5-5, Harness: claude
- Commit: c321e74b

## Findings re-checked
- **H1** (6c4 key): resolved. `req6/index.md:35` "You don't need one." The counselor keeps no key, and a parent stays in the loop. See finding 5 for one leftover clause.
- **H2** (special-needs referral): resolved. `_index.md:82` "This badge isn't required for Eagle, so if a requirement can't be met as written, another badge is the answer."
- **H3** (MBU as a mill): resolved. `_index.md:65` "you can sign off only what each Scout explains and shows you personally".
- **H4** (9b video call): resolved. `req9/index.md:26` "9b says visit. If the Scout can't get to one, 9a is the other option."
- **H5** ("shown" on every 5c task): not resolved. `_index.md:52` and `req5/index.md:29` are right now. But the watch-out at `_index.md:33` still says "For 5c1 and 5c3, the Scout shows the setting with the password hidden." 5c1 is the one task where the guide says the Scout's word is enough, and the watch-out is the first thing a counselor reads. See finding 1.
- **H6** (requirement change mid-badge): not resolved on the page. I agree with moving it to #363. A guessed topic number would be worse than no row.
- **H7** (4e1 cutoff): resolved. `req4/index.md:67` "4e1 says recent. Ask for a newer one; don't set a cutoff."
- **H8** (8b, 8c approval): resolved. `req8/index.md:14-15` and the new row at `:24`.
- **H9** (3a one type): resolved. `req3/index.md:35` "you can't require one."
- **H10** (4f "a dozen"): resolved. `req4/index.md:57` "There's no set count".
- **H11** (worksheets, prior work): resolved. `_index.md:68-69`, cited and consistent with the Evaluating page.

## Verdict
This round fixed nearly everything I raised, and most of the fixes use the wording I'd have used myself. One line in the watch-outs still contradicts the 5c ruling, and one clause in the 6c4 row no longer follows from its own ruling. Fix the watch-out and I'd hand this link to a new counselor.

## Findings
### 1. The watch-out still has 5c1 "shown" · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:33` "For 5c1 and 5c3, the Scout shows the setting with the password hidden."
- Hank: `req5/index.md:29` rules that only 5c2, 5c3, 5c7 and 5c4 are shown, and that for 5c1 the Scout's word is enough. A counselor who reads the watch-outs first will ask to watch a 5c1 password change, which adds to the requirement.
- Change: "For 5c2 and 5c3, the Scout shows you with codes, passwords and the vault hidden."

### 2. A buddy on a video call: the watch-out and the virtual row disagree · minor
- Where: `_index.md:32` "In person or online, a parent, another adult or the Scout's buddy is present"; `_index.md:67` "a parent or another adult on the call"
- Hank: One line says a buddy is enough online, and the other says an adult has to be on the call. I'd want the stricter rule for video (**unverified**: check the Guide's topic and the digital Youth Protection guidance before ruling either way).
- Change: On line 32, write "In person, a parent, another adult or the Scout's buddy is present; online, a parent or another adult is on the call. An adult is copied on every message (7.0.3.1)."

### 3. The new 4e Ask doesn't fit 4e2 · minor
- Where: `req4/index.md:53` "**Ask:** "What would you have done if it happened to you?""
- Hank: That works for a breach in the news, but a Scout who chose a film has nothing to answer, and 4e2 asks how realistic the film was. With one Ask for two options, half the Scouts get the wrong question.
- Change: "**Ask:** 4e1: "Who was hurt by it, and how?" 4e2: "What did the film get right, and what was just for show?""

### 4. 5c8: "the Scout's word" conflicts with the Evaluating page on lists · minor
- Where: `req5/index.md:29` "for the rest, the Scout's word that it's done is enough"
- Hank: 5c8 says to make a checklist of five things. The Evaluating page says that for a list you look at "the list … itself". A counselor who has read both pages won't know whether to look at the checklist.
- Change: "…and 5c4 says show the results. For 5c8, look at the checklist; for the rest, the Scout's word that it's done is enough."

### 5. 6c4: "if the message comes to you" when you have no key · polish
- Where: `req6/index.md:35` "If the message comes to you, do it on a call with a parent present, or have it encrypted to the parent's key too"
- Hank: The row just said I don't need a key, and without one nobody can send me an encrypted message. As written, the clause only makes sense for a counselor who chose to make a key.
- Change: "If you do make a key and the message comes to you, …"

### 6. The overview's 5c row leaves out the Mac · polish
- Where: `_index.md:42` "An iPhone has no virus scan to run (5c4)."
- Hank: `req5/index.md:46` says a Mac has no scan button either. Families plan their three tasks from the overview row, so the Mac belongs there too.
- Change: "An iPhone has no virus scan to run, and a Mac needs a free scanner (5c4)."

## What worked
- `req1/index.md:13` "'View' asks for nothing more: no summary, no questions about it." This is the verb rule stated outright, where the counselor needs it.
- `req8/index.md:21` "8b and 8c ask that it happened, not for a report, so the Scout's word meets them." It's short and correct, and it stops counselors from adding to the requirement.
- `req2/index.md:32` "A Scout who still says looking is fine hasn't met 2b yet: say what's missing and come back to it." The ruling is grounded in 2b's own words, and I'd defend it at a roundtable.

## Blind spot, set aside
- I'd still like every 5c task shown to me. It doesn't stand: the guide now rules the other way, and finding 1 exists to make that ruling consistent.
- I'd like the counselor to see the parent's permission for 1a, 4e2 and 5c. It doesn't stand: the requirements ask for permission, not proof of it.

## Still unanswered
- Does 10.1.2.0 (`_index.md:82`) cover Scouts with special needs, or does the general Evaluating page cite it only for "as written"? I'd check whether section 10 has its own topic.
- Is 7.0.3.1 the right citation for no one-on-one contact, for virtual counseling and for the 6c4 parent rule? It's also cited on the Evaluating page for photos of projects.
- For 5c9 on a network the Scout doesn't own, is the Scout's word that the owner agreed enough?
- At an MBU, can the class itself be the approved group for 8c?
