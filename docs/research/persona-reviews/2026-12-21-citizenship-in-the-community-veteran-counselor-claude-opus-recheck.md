# Hank Albrecht (veteran-counselor) on citizenship-in-the-community

- Model: claude-opus-5-6, Harness: claude
- Commit: 57fb183c

## Findings re-checked

"Verified" below means the triage says so. I read the repo, not the Guide.

- **H1: not resolved.** The MBU row is right now, but the rows it argued with weren't touched. `req3/index.md:35` still says "None is required. The Scout's word meets 3a" with no event exception, and `req7/index.md:56` doesn't mention one either. See finding 1.
- **H2: resolved.** `req7/index.md:51` covers both the contact and the hours, and gives the reason.
- **H3: resolved.** It's now "Your call" in 4b, 5 and 7c. Requirement 5 leaves out the reason; see finding 6.
- **H4: resolved.** `_index.md:69` and `evaluating-requirements/index.md:79` now agree: same event, but do everything each badge asks. I accept the triage's reading of 4.2.3.6.
- **H5: resolved.** Two counselors would now count 2a3 the same way.
- **H6: resolved.** It accepts the partial and doesn't ask for a second approval.
- **H7: resolved.** The row now says 4b, 5 and 7c need approval, and says to send answers before the event.
- **H8: resolved.** "Inside 3, 4 and 7, each step builds on the one before it" is right.
- **H9: resolved.** The hours ruling is right. One loose end on 7a is in finding 4.
- **H10: resolved.** "There's nothing to hand in" settles it.
- **H (open), left early: not resolved.** "No set length" is right, but the row then uses 3b to judge 3a. See finding 5.
- **H (open), 4.2.3.6 on hours and 7.0.4.12 on virtual: resolved**, on the triage's word that both were read.

## Findings

### 1. The evidence rule still depends on which page you open · major
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:65` "the Guide says not to assume they were done without some evidence (7.0.3.2)"; `req3/index.md:35` "None is required. The Scout's word meets 3a"; `req7/index.md:56` "You can't require one."
- Hank: At an MBU table, the overview wants evidence and requirement 3 says none is required. The new counselor still can't tell what to do with a Scout who has only their word.
- Change: Add to both rows: "At an event that lists this as a prerequisite, look for some evidence, of any kind (7.0.3.2)." In the overview row, say whether a Scout's own account of what they did and when is enough. List that as a ruling.

### 2. The two-leader rule cites topics that aren't its source · major
- Where: `_index.md:32` "registering only as a merit badge counselor doesn't make you one of the two. Copy an adult on every message (7.0.3.1, 7.0.4.12)."
- Hank: I'd look that up under those two numbers. The triage says the counselor part came from a Youth Protection FAQ, seen only in search results, so the page sends me to the wrong place (**unverified**).
- Change: Have a person open the FAQ and confirm the wording. Then cite it by name and link beside that sentence, and keep the topic numbers for what they do say.

### 3. The one-adult wording survives in the other two guides · major
- Where: `hugo/content/merit-badges/cybersecurity/counselor/_index.md:67` "a parent or another adult on the call"; `hugo/content/merit-badges/personal-management/counselor/_index.md:51` "with a parent or another adult in the room or on the call"
- Hank: The triage says both guides were fixed, and their Watch-outs were. These rows still tell a counselor that any one adult will do, and both cite 7.0.3.1 for it.
- Change: In both: "With one Scout, a parent or guardian is present. With two or more, two registered leaders are."

### 4. The replacement charity may not be one of the three · minor
- Where: `req7/index.md:48` "They can choose another one, look into it for 7b, get the approvals, and do eight hours there."
- Hank: 7b says to pick one of the organizations chosen for 7a. If the Scout goes to a fourth, somebody will ask whether 7a has to be redone.
- Change: "They can choose another of their three, or add a new one to the 7a list. Then look into it for 7b…"

### 5. The left-early row judges 3a by 3b · minor
- Where: `req3/index.md:36` "If they heard enough to do 3b, that's a good sign they attended."
- Hank: The verb is *attend*. A Scout who sat through an hour with no disagreement has met 3a, as line 47 says, but this row hints otherwise.
- Change: "The requirement sets no length, so 3a can be met. For 3b, they still need an issue they heard people disagree about."

### 6. The movie row gives no reason for late approval · polish
- Where: `req5/index.md:23` "Your call. If you and a parent or guardian would have approved it, you can approve it now"
- Hank: 4b and 7c both explain that only 3a says "in advance". A counselor who opens only this page gets the ruling without the argument.
- Change: "Your call. Requirement 5 asks for approval but, unlike 3a, doesn't say 'in advance'. If you and…"

### 7. The MBU row is six rulings in one paragraph · polish
- Where: `_index.md:65` "A one-day merit badge university"
- Hank: Everything in it belongs there, but I can't scan it with a line of Scouts at the table.
- Change: Split it in two: "A one-day merit badge university" for approvals, discussions and the partial, and "Prerequisites done before an event" for the evidence.

## Verdict
The rulings I argued with are mostly right now, and the approvals and double-counting rows would hold up at a roundtable. I'd use it today. I'd hand it on once the evidence rule reads the same on every page and the two-leader sentence points to its real source.

## What worked
- `_index.md:68` "If that counselor approved the interview, the movie or the organization, the Scout doesn't need to ask again." That saves a Scout a pointless second round.
- `req2/index.md:22` "one of each kind the community has: a park, a playground, a recreation area and a trail. One place can be more than one kind." It's firm on the text and sensible about small towns.
- `req7/index.md:51` "7c asks for approval but, unlike 3a, doesn't say 'in advance'." The reason is in the requirement's own words, so a new counselor can defend it.

## Blind spot, set aside
- I'd want to see something for 7b, even a page of notes — it says "find out more" and names no product, so the Scout's word stands.
- I'd make a Scout who left the meeting early go to another — 3a sets no length, and my idea of a proper visit can't be added.

## Still unanswered
- At a prerequisite event, is the Scout's own account "some level of evidence", or does it have to come from somewhere else?
- When a counselor teaches a class alone at an MBU, who are the two registered leaders, and who makes sure they're there: the counselor or the event?
