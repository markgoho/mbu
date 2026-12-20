# Dana Reyes (new-subject-expert) on cybersecurity

- Model: Gemini (Medium), Harness: agy
- Commit: 1cf50fae
- Expertise: Principal security engineer with 15 years in cybersecurity, now counseling her first merit badge.

## Verdict
I'd use this guide to prep the night before—the requirement breakdowns, "Ask:" prompts, and security watch-outs give me a real standard for what a 12-year-old needs to show without me guessing. I wouldn't hand it to another first-time counselor yet because a few technical slips (macOS antivirus, Chrome's removed padlock, and PGP over CC'd email) and unexplained Scouting mechanics (blue cards, Scoutbook, in-person Youth Protection) would trip them up in the first session. Fix those and it's a guide I'd gladly pass along.

## Findings
### 1. 6c4 PGP email advice breaks parent visibility and contradicts Scout choice · blocker
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req6/index.md:35` "6c4 means trading email with you | Copy a parent on every message (7.0.3.1). You'll need your own key; if you'd rather not make one, the Scout can choose another option."
- Dana: If the Scout sends me a PGP-encrypted email and copies a parent, the parent only gets ciphertext they can't read—which defeats copying them unless the message is encrypted to the parent's key too or done live with the parent present. On top of that, Evaluating Requirements says the Scout chooses on "Do ONE of the following," so telling me to steer a kid off 6c4 just because I don't want to generate a key feels wrong.
- Change: Replace with: `"6c4 means trading email with you | Copy a parent on every message (7.0.3.1), and make sure the parent can read what's sent—either encrypt the test message to the parent's public key too, or run the key exchange and test message live with the parent present. Since 6c is the Scout's choice, be ready to generate a throwaway key pair if they pick it."`

### 2. 5c4 inaccurately says macOS has a built-in antivirus scanner to run · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req5/index.md:52` "Windows and macOS have one built in, and Android's Play Protect can run a scan. An iPhone has no scan to run, so pick another task."
- Dana: macOS's built-in protection (XProtect) runs silently in the background—there's no user-facing "Run a scan" button with results to show a counselor like Windows Defender has. If a Scout shows up on a MacBook expecting a built-in scanner, we're both stuck and I look like I don't know my own field.
- Change: Replace with: `"Windows has Microsoft Defender built in and Android has Play Protect. macOS's built-in XProtect runs silently in the background with no on-demand scan screen, so a Mac user will need a free on-demand scanner (with a parent's permission) or another 5c task. An iPhone has no scan to run, so pick another task."`

### 3. Scouting mechanics (blue card, Scoutbook, partials, unit leader) are assumed without explanation · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:58` "Record what's left as a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: I've never seen a blue card filled in, I don't have a Scoutbook account, and I don't know whether I sign off each requirement as we go or only at the end. Dropping "partial," "blue card," "Scoutbook," and later "unit leader" and "council advancement committee" (`_index.md:72`) with no explanation or link leaves a brand-new counselor guessing how to actually record the kid's work.
- Change: Link to a counselor-basics page on signing off (blue cards, Scoutbook, partials, and the unit leader's role) right next to the Evaluating Requirements link on `_index.md:25`, and add one plain sentence in the timeline on when you initial individual requirements versus the finished badge.

### 4. 1c "expect" checklist leaves out first aid · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req1/index.md:28` "- A few injuries and how to prevent them: eye strain (breaks, distance, brightness), repetitive strain (posture, breaks), and handling devices (heat, damaged batteries, cords)"
- Dana: Requirement 1c asks for "first aid and prevention," but the expect block only covers prevention—you don't see first aid mentioned until the last row of Situations (`req1/index.md:40`). If I skim this the night before, I'll forget to ask what the Scout would actually do for a minor burn, a strained wrist, or a swollen lithium-ion battery and sign off an incomplete requirement.
- Change: Update line 28 to: `"- A few injuries, how to prevent them, and basic first aid for each: eye strain (breaks, distance, brightness; resting eyes), repetitive strain (posture, breaks; rest and ice for a strained wrist), and handling devices (heat, damaged or swollen batteries, frayed cords; cool running water for a minor burn, don't touch a leaking battery)"`.

### 5. In-person Youth Protection setup isn't stated for regular sessions · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:60` "Virtual counseling | Fine with Youth Protection in place: a parent or another adult on the call, and an adult copied on every message (7.0.3.1)."
- Dana: The guide tells me to have a parent or another adult on virtual calls, copied on messages, and present for 5b2 and 5c (`_index.md:45`), but it never states the rule for a normal in-person first session on requirements 1–3. I know from Youth Protection Training not to meet one-on-one (**unverified** against the guide text), so I'm left unsure whether a parent has to sit at the table or if a buddy or another adult in the room is enough.
- Change: Add a bullet under "Watch-outs" (or a line at the top of "A plan that works") stating the in-person no-one-on-one requirement for every session and linking to the site's Youth Protection / running-a-session guidance.

### 6. 6b relies on the browser "padlock" icon, which Chrome removed · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req6/index.md:17` "**Shown to you:** the address starting with `https`, and the browser's connection or padlock details."
- Dana: Chrome—the browser most kids use—replaced the padlock with a site-information ("tune") icon back in 2023 specifically because people thought the padlock meant a site was trustworthy. Asking "A phishing site has a padlock too. So what does the padlock tell you?" (`req6/index.md:19`) when the Scout's browser doesn't show one makes the guide feel out of date.
- Change: Replace lines 17 and 19 with: `"**Shown to you:** the address starting with \`https://\` and the browser's site-information or connection-security details (the tune icon in Chrome, or a padlock in Safari or Firefox). The Scout should know it means the connection is encrypted, not that the site is honest."` and `"Ask: \"A phishing site uses HTTPS too. So what does that encrypted connection actually tell you?\""`

### 7. 5a blurs authentication (MFA) with access controls · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req5/index.md:13` "MFA or other access controls: proves it's really you."
- Dana: MFA is authentication (proving who you are), while access controls govern what an authenticated user or program is allowed to reach or do. Conflating the two teaches a Scout sloppy terminology right when they're learning the basics.
- Change: Replace with: `"Access controls (such as permissions, least privilege, and MFA): checks who you are and limits what you're allowed to access."`

### 8. 5c lumps Chromebooks with phones and implies they can't do 5c5 · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req5/index.md:48` "The Scout's device is a phone or Chromebook | 5c5 and 5c6 need a computer with a command line or task view. Steer them to tasks that work on their device: 5c1, 5c2, 5c3, 5c7 and 5c8 all work on a phone."
- Dana: Chromebooks have a built-in Task Manager (`Search + Esc`) that shows running apps and processes—and the official 5c5 resources even link to Chromebook Task Manager guides. Telling me to steer a Chromebook user away from 5c5 is inaccurate; it's only 5c6 (command-line open network connections) that doesn't work out of the box on a standard Chromebook.
- Change: Replace with: `"The Scout's device is a phone or Chromebook | A phone can do 5c1, 5c2, 5c3, 5c7 and 5c8. A Chromebook can also do 5c5 using its built-in Task Manager (Search + Esc), while 5c6 needs a computer with a command line."`

### 9. 4f puts an informal "dozen or more lines" benchmark inside the expect block · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req4/index.md:55` "A list of the Scout's own accounts, apps, devices and networks: every way someone could get at their information. A dozen or more lines is typical. A list that's only \"phone, laptop\" is thin."
- Dana: I can't tell whether "a dozen or more lines" is the standard I'm supposed to hold a Scout to or just a rough example. The overview itself notes that an 11-year-old may have no social media and only a game console (`_index.md:69`), so putting a count inside the expect box risks making me reject a younger Scout's complete list.
- Change: Replace `"A dozen or more lines is typical. A list that's only \"phone, laptop\" is thin."` with `"There's no set count—an 11-year-old's list will be shorter than a teenager's—as long as it goes past just 'phone, laptop' to cover their accounts, apps, games, and home network."`

### 10. 8b and 8c overstate what requires counselor approval · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req8/index.md:14` "- **8b** a competition with a group you approved, designed by the Scout or on an existing platform"
- Dana: The official wording already pre-approves the Scout's troop or school for 8b, and their patrol or troop for 8c—counselor approval is only for *other* groups. Writing "a group you approved" on both lines (`req8/index.md:14-15`) made me think I had to pre-approve a troop presentation.
- Change: Update lines 14–15 to: `"- **8b** a competition with their troop, school, or another group you approve, designed by the Scout or on an existing platform"` and `"- **8c** a presentation to their patrol, troop, or another group you approve, with at least one demonstration or hands-on activity"`.

### 11. 9b's video-call substitution reads like an ungrounded ruling · minor
- Where: `hugo/content/merit-badges/cybersecurity/counselor/req9/index.md:26` "A video call instead of a visit | 9b says visit. A live call with people at the organization, set up with a parent, lets the Scout ask about roles the way a visit would; a recorded video doesn't. If in doubt, the Scout can do 9a."
- Dana: Evaluating Requirements just drilled "as written, no more and no less" into me, and now this row says a live video call can substitute for "Visit a business or organization"—then hedges with "If in doubt, the Scout can do 9a." I can't tell whether virtual visits are an official Scouting allowance or just this site's opinion, so I don't know if I'm safe signing it off.
- Change: Cite the official policy if Scouting America permits virtual visits, or state plainly that "visit" is an in-person visit unless you're comfortable treating a live, interactive virtual tour as one—rather than mixing a ruling with a hedge.

### 12. Session 2 in the timeline leaves 5c out of its requirement list · polish
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:45` "Second session | Threats and defenses | 4 and 5a–5b. The 5b2 update and the 5c tasks are shown on the Scout's device, in person or by screen share with a parent or another adult present (7.0.3.1)."
- Dana: The first sentence lists "4 and 5a–5b," then the next sentence mentions showing "the 5c tasks," and Session 3 starts at 6. I had to re-read it to be sure where 5c belongs.
- Change: Change `"4 and 5a–5b."` to `"4 and 5."`

## What worked
- Concrete privacy boundaries for device demos: `"**Their passwords stay theirs.** Never ask for a password, a recovery code or a login, and never sign in to a Scout's account or take control of their device. For 5c1 and 5c3, the Scout shows the setting with the password hidden."` (`hugo/content/merit-badges/cybersecurity/counselor/_index.md:76`) — exactly the operational guardrail I'd want in place before looking at a kid's screen.
- Clear ethics line on unauthorized testing: `"The Scout says they'd test the insecure site \"to prove it\" | Ask whether they have the owner's permission. Testing someone's system without it is wrong and usually illegal, however good the intention. Point them at 8b's competitions."` (`hugo/content/merit-badges/cybersecurity/counselor/req2/index.md:33`) — nails authorization cleanly and redirects curiosity somewhere constructive.
- Clean, accurate plain-English breakdown of vulnerability, threat, and exploit: `"- **Vulnerability:** a weakness (an app that never checks the password length)"` (`hugo/content/merit-badges/cybersecurity/counselor/req4/index.md:17-19`) — people in tech mix these up all the time, and the follow-up question right below it ("Is a weak password a vulnerability, a threat or an exploit?") is a great check for understanding.

## Blind spot, set aside
- For `6a`, I wanted to require the Scout to distinguish symmetric from asymmetric encryption and name protocols like TLS or AES — set aside because `6a` only asks what kind of encryption is used and why it matters, and adding my professional bar violates "no more and no less" (`hugo/content/counselors/evaluating-requirements/index.md:14`).
- For `5c6`, I wanted the Scout to identify listening ports, PIDs, and remote IPs in the `netstat` output instead of picking one connection — set aside because `5c6` only asks them to view open connections and discuss the results, not do incident-response triage.
- For `3b` and `4a`, my instinct was to walk through a 15-minute mini-lecture on the CIA Triad and threat modeling before quizzing the Scout — set aside because `evaluating-requirements/index.md:40` makes clear that "discuss" is a back-and-forth conversation, not a lecture and quiz.

## Still unanswered
- When the Scout emails me to start, do they need their Scoutmaster's signature on a blue card (or a Scoutbook connection) before our first session, or can we just begin?
- What do I physically sign or enter in Scoutbook after Session 1 when they've finished requirements 1–3, versus when they finish the whole badge?
- For an in-person session, what exact Youth Protection setup do I need—does a parent have to sit with us at the table, or is meeting in a public room with another adult enough?
