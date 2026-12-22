# Theo (information-designer) on hiking

- Model: Claude Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 91884acc
- Note: I ran one shell command, a directory listing of the screenshots, before keeping to file reads as instructed. It changed nothing.

## Findings re-checked

- **T1: resolved.** Both sets of rulings are on requirement 4, with one pointer left on the overview. Finding 1 is about where that pointer lands.
- **T2: resolved.** The checklist is now the first jump link, and all five links show on the first phone screen (`req4-phone-01.png`).
- **T3: resolved.** "Talk over getting in shape (3)" works without the list. I accept keeping the section order the same across guides.
- **T4: resolved.** Four stages fit one row (`overview-desktop-02.png`). "Finish" under "Last session" still adds nothing, but that belongs to the shared component.
- **T5: not resolved.** I agree it's shared and shouldn't hold up this PR. The overview now has three of these headings too, so it matters more, and the triage says "reported" without an issue number.
- **T6: resolved.** The rulings are rows, and "Accept either answer" comes before them.
- **T7: resolved.** "Trail manners for 2a" says what it holds and which requirement it serves.
- **T8: resolved.** It reads as five lines on desktop. Finding 6 is a small phone leftover.
- **T9: resolved.** The three groups are easy to tell apart, and every row is in the right one.
- **T10: resolved.** The link names the checklist.
- **T11: not resolved.** The two houses are still there (`counselors-desktop-01.png`). I agree it's shared, but it needs an issue number.
- **T12: not resolved.** The hub is unchanged. I agree it's shared, and it was a proposal, but it needs an issue number too.

## Verdict
Yes, I'd use this guide and hand it on. The overview now gets a counselor started, and requirement 4 answers "does this hike count?" in one place. What's left is small, and nothing here should block the merge.

## Findings

### 1. The "Does a hike count?" pointer lands at the top of a long list · minor
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:66` "are all on the [requirement 4 page](/merit-badges/hiking/counselor/req4/#situations)"
- Theo: It names specific questions, then drops me above all of them. On a phone, Situations starts in `req4-phone-05.png` and the "another badge" answer is in `req4-phone-12.png`.
- Change: "**Does a hike count?** Requirement 4 covers [hikes from before you met](/merit-badges/hiking/counselor/req4/#plans-and-approval), [short and split hikes](/merit-badges/hiking/counselor/req4/#which-miles-count), and [hikes used for a rank or another badge](/merit-badges/hiking/counselor/req4/#hikes-that-count-for-something-else)."

### 2. The page ends on the old rule, and it looks current · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:107` "However, these hikes cannot be used to fulfill requirements of other merit badges."; `req4-desktop-06.png`, `req4-phone-13.png`
- Theo: A skimmer sees an indented official-sounding "cannot", which is the opposite of the ruling two rows up. The Cooking row also sits between that ruling and the note it calls "(below)".
- Change: Move the Cooking row above the Camping row. Then start the paragraph at line 105 with a label: "**The older note, no longer in the requirements.** It was in the [2023 requirements book], after requirement 5. It isn't on the [current page], and this guide found no announcement either way:" Keep both existing links.

### 3. Requirement 4's opening question is buried · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:33` "Start with "Walk me through the day. Why this route?" and let the Scout talk."
- Theo: The overview teaches me to look for a bold label when I want an opening question. Here it's the third sentence of a plain paragraph, so I'd skip to the rows and start inspecting.
- Change: Keep it out of the expectation block, as the triage decided, but give it its own paragraph just above the rows: "**Start with:** "Walk me through the day. Why this route?" Let the Scout talk, then ask about anything below that hasn't come up. They can answer out loud, and don't have to write it in."

### 4. An "accept either" ruling is still inside a glossary entry · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req2/index.md:44` "For bikes, posted rules often have the rider yield, and the pamphlet has hikers step aside. Accept either."
- Theo: This is the T6 problem again on another page. Three rules and a ruling share one entry, and the ruling comes last.
- Change: End "Who gives way" after the horses. Add a row to Situations: "2a: Who yields, the hiker or the bike? | Accept either. Posted rules often have the rider yield, and the pamphlet has hikers step aside."

### 5. Two moved or restyled rows don't stand alone · polish
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:56` "The same rule."; `hugo/content/merit-badges/hiking/counselor/req1/index.md:69` "Altitude sickness"
- Theo: People land on one row, so "the same rule" points at something they haven't read. On requirement 1, two rows in the same style are now both labeled "Altitude sickness".
- Change: Delete "The same rule." and start with "A written plan that a leader or parent approved before the start can count". Rename the requirement 1 row "Altitude: rest first, or go down".

### 6. The Outdoor Code's lines blur on a phone · polish
- Where: `req2-phone-05.png`, where "best to:", "manners." and "outdoors." wrap to the same left edge as the real lines
- Theo: Five lines look like eight, and nothing shows where each one starts. That's a nuisance for a Scout reading aloud from the screen.
- Change: Inside the blockquote, keep the opening line and make the four "Be…" lines a bulleted list, so wrapped words hang under their own line.

## Proposed structure

**Hub (/counselors/):** gets a counselor to the right badge guide.
- Title and lede
- Search field (**proposal**, T12)
- Counseling basics
- Badge guides: Eagle-required, then other badges
- Note on sources

**Badge overview:** gets a counselor ready for the first session. Keep the current order.
- What decides how long the badge takes, then watch-outs
- Settle these before the first hike
- A plan that works, then requirements at a glance
- Judgment calls: direct links for "does a hike count?", then the three groups
- Different Scouts

**Requirement page:** settles whether this Scout has met this requirement. Keep the current order.
- Timing, "You can't ask for", and a jump line on long pages
- Official text beside what's reasonable to expect
- Checklist or reference, with any opening question on its own labeled line
- Situations, holding every "accept either" ruling that isn't in a "sources differ" block

## What worked
- "**Jump to:** [before you approve a plan](#before-you-approve-a-plan)" (`req4/index.md:13`) puts the counselor's main job first.
- "Work done elsewhere", "Proof and paperwork" and "Timing" (`_index.md:68`, `:77`, `:85`) are plain labels that say what's behind them.
- "Trail manners for 2a", "The Seven Principles for 2b" and "The Outdoor Code for 2c" (`req2/index.md:41`, `:48`, `:60`) make the headings alone a usable map of the page.

## Blind spot, set aside
- The designee rule appears on the overview and in three requirement 4 rows. Each answers a different question, and a counselor may land on any one of them.
- I'd still turn the session plan into rows. That changes a pattern every guide shares, and four cards now work.

## Still unanswered
- Which issues track T5, T11 and T12?
- What does the "Counselor guide pages" control look like when it's open on a phone? Every tile still shows it closed.
- Do the gray official boxes and hairlines hold up in the dark theme? There are still no dark screenshots.
- How does a counselor get from a badge guide back to /counselors/? I still see no link in the tiles.
