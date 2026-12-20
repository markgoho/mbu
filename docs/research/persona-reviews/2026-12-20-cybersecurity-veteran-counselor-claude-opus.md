# Hank (veteran-counselor) on cybersecurity

- Model: claude-opus-5-5, Harness: claude
- Commit: 1cf50fae

## Verdict
It's tight, it's fast, and the requirement pages tell me the traps faster than my own binder does. The phone-versus-computer split on 5c and the iPhone that has no scan to run are new to me. I wouldn't hand it to a new counselor yet. A few rulings go past the text: the PGP key, the 9b video call, "shown" on every 5c task, and the special-needs referral. The MBU row also reads like an invitation to run a merit badge mill.

## Findings
### 1. 6c4: the counselor's missing key costs the Scout an option · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req6/index.md:35` "You'll need your own key; if you'd rather not make one, the Scout can choose another option."
- Hank: 6c4 says share your public key "with others (and your counselor)" and send an encrypted message. The Scout can send it to another Scout, so the counselor doesn't need a key. "Do ONE" is the Scout's choice, and a counselor who won't take part shouldn't take that choice away.
- Change: "You don't need a key of your own: the Scout shares their public key with you and swaps keys with someone else, such as another Scout or a parent, to send the encrypted message. If they send it to you, copy a parent (7.0.3.1)." Also make line 27 match: "public key shared with you; keys swapped with others".

### 2. Special-needs referral for a badge that isn't Eagle-required · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:72` "If a requirement can't be met as written, send the family to the council advancement committee."
- Hank: As I understand the Guide, alternative requirements through the council are for Eagle-required badges (**unverified**), and line 26 says this badge isn't one. A new counselor reading this line will promise a family something the council can't give.
- Change: "If a requirement can't be met as written, the requirements can't be changed for this badge; talk with the family about choosing another badge." Check the topic in section 10 of the Guide before citing it.

### 3. The MBU row sells a one-day badge · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:58` "Most of 1–7 can be done in a day if every Scout has a device they're allowed to change."
- Hank: That's the merit badge mill pitch. 4b ("find out how it works"), 6a ("Research and explain") and 5c8 are research done before the session, and 5c needs a parent's permission for each Scout. Every Scout also has to discuss and show to you personally, and with thirty Scouts in the room that takes most of the day.
- Change: "In a day you can teach most of 1–7, and you can sign off what each Scout explains and shows you personally. 4b, 6a and 5c8 need research done beforehand; 1a, 4e2 and 5c need a parent's permission; 8b and 8c need a group. Record the rest as a partial on the blue card or in Scoutbook (7.0.3.3)."

### 4. 9b: the guide rules that a video call is a visit · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req9/index.md:26` "A live call with people at the organization, set up with a parent, lets the Scout ask about roles the way a visit would"
- Hank: The requirement says "Visit," and this row rules a call meets it with no citation. Then it hedges with "If in doubt". Pick one position. Either cite where the Guide allows a virtual visit (**unverified**) or don't rule.
- Change: "9b says visit. If the Scout can't get to one, 9a is the other option." If there's a Guide topic that allows virtual visits, cite it and keep the call.

### 5. "Shown" is more than 5c asks for · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:45` "The 5b2 update and the 5c tasks are shown on the Scout's device"; `req5/index.md:31` "the change made, with the password itself hidden"
- Hank: 5c says "do THREE … and discuss." Only 5c2, 5c3 and 5c7 say demonstrate, and 5c4 says show the results. A counselor who insists on watching a 5c1 password change, a 5c8 checklist being made, or a 5c9 fix is adding to the requirement.
- Change: On line 45, write "The 5b2 update, and the 5c tasks that say demonstrate or show (5c2, 5c3, 5c4, 5c7), are shown on the Scout's device…". On req5 line 29, change "What each one shows you" to "What to look for". For 5c1, write "what makes a password strong and why, and that they set one (their word is enough)."

### 6. No row for a requirement change mid-badge · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:26` "there's no clock: a Scout can finish it in a few sessions"
- Hank: This badge was rewritten recently (the data is dated 2026-03-29). I'll see Scouts with partials from the old version: different numbering, no C.I.A. triad. The guide doesn't say which version they finish under.
- Change: Add a judgment call, "The Scout started under the old requirements | [the Guide's rule on finishing under the old or new version, with the topic number]." The topic number is **unverified**, so look it up rather than guessing it.

### 7. 4e1: "the last year or two" is the counselor's standard · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req4/index.md:64` "Ask for one from the last year or two; there are plenty."
- Hank: The requirement says "recent" and doesn't define it. Putting a date range on it is the kind of thing I hear at roundtable from counselors who add to requirements.
- Change: "4e1 says recent. If it's clearly old news, ask for a newer one; don't set a cutoff."

### 8. 8b and 8c: troop and patrol don't need approval · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req8/index.md:14` "a competition with a group you approved"; line 15 "a presentation to a group you approved"
- Hank: The text names "your troop, school" (8b) and "your patrol, troop" (8c). Only "another group" needs your approval. As written here, a counselor could refuse a Scout who presented to his own patrol.
- Change: Line 14: "with their troop, school, or another group you approved". Line 15: "to their patrol, troop, or another group you approved".

### 9. 3a: phone, tablet and laptop treated as one type · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req3/index.md:35` "'My phone, my tablet, my laptop' are all personal devices. Ask for a system someone else depends on."
- Hank: I'd argue this one at roundtable. "Types of computer systems" doesn't say "systems others depend on." Asking for one is fair coaching, but it's wrong as a ruling.
- Change: "Ask what makes them different to protect. If the Scout can say why each needs protecting in its own way, it's met. A system others depend on makes a stronger answer, but you can't require one."

### 10. 4f: "a dozen or more" will become a quota · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req4/index.md:55` "A dozen or more lines is typical."
- Hank: A new counselor reads "typical" as "minimum." Thin is the real test, and line 55 already says it with "phone, laptop."
- Change: Cut the sentence. Keep "A list that's only 'phone, laptop' is thin; ask about accounts, apps and the home network."

### 11. No rows for worksheets or prior work · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:59` "Sitting through the class doesn't meet it."
- Hank: This badge gets a lot of downloaded worksheets, and plenty of Scouts did CyberPatriot or a school unit before they started. Both are covered on the general Evaluating Requirements page, but not here, where the counselor is looking.
- Change: Add two judgment calls. "A filled-in worksheet | Fine as notes, but it doesn't replace discussing or showing, and you can't require one (7.0.4.8)." "Did a competition or class before starting the badge | Your call (7.0.0.3); 8b still needs a group, and every 'show' happens in front of you."

## What worked
- `req2/index.md:13` "Naming the three points alone doesn't." Short, correct, and the ruling every counselor needs.
- `req5/index.md:48` "5c5 and 5c6 need a computer with a command line or task view… 5c1, 5c2, 5c3, 5c7 and 5c8 all work on a phone." Combined with line 52, "An iPhone has no scan to run", this is the thing my binder didn't have.
- `_index.md:76` "Never ask for a password, a recovery code or a login, and never sign in to a Scout's account or take control of their device." Every new counselor needs this.

## Blind spot, set aside
- I'd want more than "Their word is enough" for the 1a video (`req1/index.md:13`). It doesn't stand: the requirement says view it with permission and asks for no proof, so asking for any is adding to it.
- My instinct is to make every Scout change a password in front of me for 5c1. It doesn't stand: 5c says do and discuss, which is why finding 5 points the other way.
- I'm still uneasy about screen-share demonstrations (`_index.md:60`). It doesn't stand: the guide puts Youth Protection in place, and the Guide allows virtual counseling.

## Still unanswered
- Is 7.0.3.1 the right topic for virtual counseling and for copying a parent on email (`_index.md:60`, `req6/index.md:35`)? The same topic is cited for photos of projects on the Evaluating page. I'd check all three citations.
- At an MBU, can the class itself be the approved group for 8c, and does the counselor's approval of it need to be written down?
- When a 5c9 vulnerability turns up on a network the Scout doesn't own, does the counselor need to see the owner's permission, or is the Scout's word enough?
