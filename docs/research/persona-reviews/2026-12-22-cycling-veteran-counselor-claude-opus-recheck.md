I've finished reading the changed pages; here is Hank's re-review.

# Hank (veteran-counselor) on cycling

- Model: Claude Opus 5.6, Harness: claude
- Commit: f2221ca5

## Findings re-checked

- **H1:** resolved. The rule is quoted and linked, and the answer follows from it. See finding 3 on where a Scout first hears it.
- **H2:** resolved. The 4e expectation, the Situations row and the Scout's guide now agree.
- **H3:** resolved. Limit screws and what stays dry are teaching, not sign-off.
- **H4:** resolved. The trail rows are there. I'd argue with one of them (finding 1).
- **H5:** resolved. The fixed order is in bold, and the early long ride has its own row.
- **H6:** resolved. The Scout looks up the laws before bike day.
- **H7:** resolved.
- **H8:** resolved.
- **H9:** resolved.
- **H10:** resolved.
- **H11:** resolved.
- **H12:** resolved.
- **H (open), adults on the rides:** not resolved. The answer is there, but it has no source and its last line goes too far (finding 4).
- **H (open), where the parent stands:** resolved.
- **H (open), switching options:** resolved, though the example doesn't fit (finding 5).
- **H (open), blue card:** not in the triage under my name, but resolved. The unit leader now comes first, and the event row explains the partial.

## Verdict
Nearly everything I marked is fixed, and fixed the way I'd say it at roundtable. I'd use it today. I'd hand it to a new counselor once the walking-the-rocks row and the stem bolt line are put right.

## Findings

### 1. Walking the tracks is fine, but walking the rocks isn't · major
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:160` "This test is about riding, though, so find an easier patch."; `hugo/content/merit-badges/cycling/counselor/req6/index.md:55` "Walking across is right when the angle is bad or it's wet."
- Hank: 6a1e says "Cross railroad tracks properly" and 6b2c says "Cross rocks, gravel, and roots properly". Same words, two answers, and the one that holds a Scout back rests on "about riding", which isn't in 6b2c.
- Change: "6b2c: They walk the rocks | The text says 'cross', not 'ride', so walking a patch that's too hard for them is crossing it properly. Invite them to ride an easier patch too, but don't hold the sign-off for it. This is our reading." If the owner keeps the current reading, say plainly "Not yet", and explain why the tracks are different.

### 2. The stem bolt advice is wrong for an older bike · major
- Where: `hugo/content/merit-badges/cycling/counselor/req4/index.md:52` "The bolt on top sets the steering bearings, so leave it alone."
- Hank: That's true of the newer stems. On the older stem that slides up and down, named in the same row, the top bolt is the one you loosen to move the bars. A counselor reading this would stop a Scout who's doing 4b correctly.
- Change: Split the row in two:
  - "Handlebars, older stem that slides up and down | Loosen the bolt on top, move the stem, tighten it again. Don't raise it past its limit mark."
  - "Handlebars, newer stem clamped around the fork | Height changes only with spacers or a different stem. They can say so, and show how to straighten and tighten the bars with the bolts on the side. The top bolt sets the steering bearings, so leave it alone."

### 3. A rule that costs a ride is missing where people look first · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:19` "Usually that's another youth."; `hugo/content/merit-badges/cycling/guide/req6a.md:17` "All rides for Requirement 6 must be done using the Scouting America buddy system."
- Hank: The mixed pair now loses the ride, but the counselor finds that out over a hundred lines down. The Scout's guide never says it at all.
- Change: In the expectation: "Usually that's another youth of the same sex." In the first session: "Who's the buddy, and does the pair fit the rule?" Add the same sentence to the Scout's guide in `req6a.md` and `req6b.md`.

### 4. "A parent riding along settles it" goes too far · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:131` "If two Scouts want to ride on their own, the parents decide, and they should check with the unit leader first. A parent riding along settles it."
- Hank: With two Scouts, one parent is one adult, and one of those Scouts isn't theirs. Every other policy line here has a source. This one doesn't, and I'd want to see it (**unverified**).
- Change: Cite the rule that lets the parents decide, or label it as your reading. Replace the last sentence with: "The simplest answer is the Scout's own parent as the buddy, just the two of them."

### 5. The switching example isn't a ride anyone would have · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:205` "An 8-mile ride on a trail you approve does. One on a street doesn't."; `hugo/content/merit-badges/cycling/counselor/_index.md:50` "the two can't be mixed"
- Hank: The shortest road ride is 10 miles, so a Scout leaving the road option has no finished 8. And the overview tells the new counselor the options can't be mixed, so they may never look for this row.
- Change: "Allowed, but they finish everything in the new option. A finished ride counts only if it meets that option's text. A 10-mile road ride on a rail trail can count as one of the 8s if you approve the trail. One on a street can't." In the overview: "They can switch, but they can't finish with some of each."

### 6. The Scout's flat steps stop short after the tire is off · polish
- Where: `hugo/content/merit-badges/cycling/guide/req4.md:135` "slip the other side of the tire off the rim too, so the tire comes all the way off"
- Hank: The later step still says "Push the tire bead back onto the rim", as if one side had never left. A Scout following along has a bare rim and no step for it.
- Change: Before the new tube goes in, add: "If the tire is all the way off, put one side back on the rim first."

## What worked
- The buddy row now gives the rule, the answer and the fix in one place: "A third youth or the Scout's own parent fixes it."
- The early long ride is settled without wasting the miles: "It can count as one of the six, if it meets that text."
- The new openers stay in their lane: "Both are coaching, not part of the sign-off."

## Blind spot, set aside
- I'd make every Scout recite what must stay dry before I signed 4d — the text asks for the points that need lubrication, and nothing else.
- I'd rather retest a safety test another counselor signed — a signed partial is accepted, and the page says so.

## Still unanswered
- If a mixed pair rode before anyone told them the rule, is there any room for judgment, or do all those miles go? The row reads as no room. I can live with that, but a new counselor will be asked.
- What rule covers two Scouts riding with no adult along, outside a unit activity?
