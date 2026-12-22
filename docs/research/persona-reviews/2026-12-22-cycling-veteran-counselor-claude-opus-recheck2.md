# Hank (veteran-counselor) on cycling

- Model: Claude Opus 5.6, Harness: claude
- Commit: 1aaa92a9

## Findings re-checked

**First recheck**

- **H13:** resolved. Tracks and rocks now get the same answer, labeled as a reading. The "what to look for" row hasn't caught up (finding 1).
- **H14:** resolved. There's a row for each stem, and the warning about the top bolt is only on the newer kind. One practical step is missing (finding 3).
- **H15:** resolved. The rule is in the requirement 6 expectation, the first session and both option pages of the Scout's guide.
- **H16:** resolved. The parent line is gone, and the page says plainly that no rule was found. It still doesn't say what to do with the ride (finding 2).
- **H17:** resolved. A 10-mile rail trail ride is one a Scout would really have, and the overview now says they can switch.
- **H18:** resolved. The step is there, before the tube goes in. The patching steps have a gap of their own (finding 4).
- **H (open), miles already ridden by a mixed pair:** I accept the decision. No exception found means no exception offered.

**First round**

- **H1 to H12:** still resolved. Nothing in this commit undoes them.
- **H (open), adults on the rides:** resolved, through H16.
- **H (open), where the parent stands:** still resolved.
- **H (open), switching options:** resolved, through H17.

## Verdict
The two things I held out for are fixed, and I'd hand this link to a new counselor today. What's left is small, and none of it would lead anyone to refuse a Scout who earned it. The two stem rows are going in my binder.

## Findings

### 1. The rocks row allows walking, but the checklist above it doesn't · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:100` "Ready position, loose arms, a line picked ahead, and no hard braking or sharp turns."; `hugo/content/merit-badges/cycling/counselor/req6/index.md:160` "walking a patch that's too hard for them is crossing it properly"
- Hank: On the trail I'm looking at the checklist, and it describes riding only. The tracks row says right there when walking is fine; this one makes me hunt sixty lines down.
- Change: Add to the end of line 100: "Walking a patch that's too hard for them is fine too."

### 2. Two Scouts rode with no adult: does it count? · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req6/index.md:131` "We found no rule about two Scouts riding on their own outside a unit activity, so they ask their parents and the unit leader first."
- Hank: That's honest advice before the ride. But the Scout usually turns up with the report afterward, and a nervous new counselor may refuse it.
- Change: Add after that sentence: "If they've already ridden, the ride counts if the pair fits the buddy rule and the ride meets the text."

### 3. The older stem often won't move when the bolt is loose · minor
- Where: `hugo/content/merit-badges/cycling/counselor/req4/index.md:53` "Loosen the bolt on top, move the stem, tighten it again."
- Hank: On those stems the bolt pulls a wedge tight inside the fork, and the wedge stays stuck after the bolt turns. A new counselor will think the Scout did it wrong, or let them wrench on the bars.
- Change: "Loosen the bolt on top a few turns. If the stem is still stuck, tap the bolt down gently with a soft mallet to free the wedge inside. Move the stem, then tighten it again. Never raise it past its limit mark."

### 4. A Scout who patches never puts the tube back · polish
- Where: `hugo/content/merit-badges/cycling/guide/req4.md:139` "If replacing: Insert the new tube into the tire, starting at the valve."
- Hank: The patching step ends with pressing on the patch, and the next tube step is only for a new one. Both Scouts need it.
- Change: "Put the patched or new tube into the tire, starting at the valve. Tuck it neatly inside the tire all the way around."

## What worked
- The stem rows tell you which bike you're looking at before they tell you what to turn: "On this kind, the bolt on top sets the steering bearings, so leave it alone."
- The buddy rule reaches the Scout before the miles do: "A buddy pair can't be one boy and one girl: add a third youth, or ride with your own parent or guardian."
- The switching row settles it with a real ride: "A 10-mile road ride on a rail trail can count as one of the 8s if you approve the trail. One on a street can't."

## Blind spot, set aside
- I'd want to see every Scout ride at least one patch of rocks before I signed 6b2c — the text says "cross", and the page invites the ride without requiring it.
- I'd rather have the ride report in writing than told to me — the text says "make a report" and doesn't name a form.

## Still unanswered
- If a Scout walks all three surfaces in 6b2c, even an easy stretch of gravel, is that still "properly"? The row covers only "a patch that's too hard for them."
