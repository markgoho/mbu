# Ines Okafor (progressive-educator) on emergency-preparedness

- Model: deepseek/deepseek-v4.1-flash-1214, Harness: claude-or
- Commit: 42d05556

## Findings re-checked

- **I1 — Resolved (declined; I accept).** The overview now says `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:79` "On these pages, an **Ask** line gives you a question to open the conversation. Not every requirement needs one." The shared anatomy limits Ask to requirements whose verbs ask for conversation or explanation; 4, 5 and 6 are *show*, so adding one would imply more than the text asks.
- **I2 — Resolved (declined; I accept).** The conflict rows still say "Accept either, and teach the newer one." (`req1/index.md:93`) and "Accept either if it wouldn't hurt anyone, and teach the difference." (`_index.md:89`). Requiring the Scout to justify a choice before acceptance would add a condition to an answer that already meets the text.
- **I3 — Resolved.** `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:108` now says "Pick three rows from different parts of the list, and ask the Scout to talk you through them. If one isn't their own thinking, they rework the chart and go over it with you again." Sampling across sections and sending the Scout back to rework addresses the copied-chart case.
- **I4 — Resolved.** `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:48` now says "If an answer goes against one, ask what could go wrong with it. If the Scout doesn't see the danger, tell them." The draw-out question is now the first move; the narrower gap in the fallback is finding 1 below.
- **I5 — Disagree with the decision to change only 1b.** The new row at `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:105` ("Ask which two more are closest to home.") is a good follow-up. But `req5/index.md:74` still reads "5a: Only two ways | Not met yet. It says three." and `req8/index.md:61` "8a: Three services covered | Not met yet. It's all four." The triage reason that the missing piece is already named does not hold for these two rows; neither names the missing way or service or asks a next question.
- **I6 — Not resolved (partial).** `_index.md:115` now adds "For 7a, ask who's in charge at a troop campout and who reports to whom. That's a chain of command." That is a useful scaffold for 7a. But 7b's community research and 10b's career research still have no younger-Scout entry point, and the older Scout at `_index.md:120` still gets only "Suggest a role in running the drill for 8d, or [Search and Rescue](/merit-badges/search-and-rescue/) next. Don't make the sign-off depend on it." with no depth question.
- **I7 — Resolved (declined; I accept).** `_index.md:110` "A guest who isn't a registered counselor for this badge can teach but can't sign off (7.0.3.2)." is about who may sign off, not how a guest session should run; the guide does not have to script that choice.
- **I8 — Resolved (declined; I accept).** An extra extension question on every requirement would move the pages away from their one decision, met or not yet, and blur the bar for counselors reading quickly.

## Verdict
Yes, I would use this guide and hand it on to the volunteers I train. The round-one changes make the copied-chart check and the younger Scout's way into 7a more concrete, and the new 1b follow-up turns a count into a question. The small things left in the changed lines are places where the guide still tells where it could ask.

## Findings

### 1. The safety fallback still stops at telling · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:48` "If the Scout doesn't see the danger, tell them."
- Ines: The new question about what could go wrong is the right opening, but the fallback ends with the Scout as audience. A Scout can nod after being told and never say the safer step back, so I still can't tell whether the correction landed.
- Change: "...If the Scout doesn't see the danger, tell them, then ask them to say the safer step in their own words."

### 2. "Teach why" gives away the reason · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req4/index.md:66` "Teach why a long wooden handle is better: it keeps hands away from the wire."
- Ines: The revised row still makes the counselor the explainer at the point where the Scout could supply the reason. A Scout who can say why a broom handle is safer owns the judgment; one who only heard it has a rule.
- Change: Replace with: "Ask why a long wooden handle is better; the Scout should say it keeps hands away from the wire. If they can't, tell them."

## What worked
- `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:105` "Ask which two more are closest to home." — the new follow-up makes "not met yet" send the Scout back to their own neighborhood.
- `hugo/content/merit-badges/emergency-preparedness/counselor/req1/index.md:108` "Pick three rows from different parts of the list, and ask the Scout to talk you through them. If one isn't their own thinking, they rework the chart and go over it with you again." — a check for thinking rather than recall, with rework instead of accusation.
- `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:115` "For 7a, ask who's in charge at a troop campout and who reports to whom. That's a chain of command." — an abstract system now starts in a Scout's own experience.

## Blind spot, set aside
- Add an Ask line to the show requirements 4, 5 and 6 (I1) — doesn't stand: the requirement's verb is *show*, and the shared anatomy uses Ask only where the text asks for conversation or explanation.
- Give every requirement an extra extension question (I8) — doesn't stand: the pages are a fast reference for a met/not-yet call, and extra prompts would blur that bar.

## Still unanswered
- For a younger Scout, what is enough of 7a beyond the troop campout chain: NIMS in plain words only, or local ICS too?
- If a Scout talks through the three sampled rows at `req1/index.md:108` but the other seven were copied, what does the counselor do?
