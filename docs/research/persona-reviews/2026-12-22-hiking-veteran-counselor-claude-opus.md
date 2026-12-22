# Hank Albrecht (veteran-counselor) on hiking

- Model: Opus 5.6 (claude-opus-5-6), Harness: claude
- Commit: 29e68419

## Verdict
I'd use this, and the requirement 4 page is better than my binder. I'd hand it to a new counselor once two things are fixed: it enforces a note that isn't in the current requirements, and it can't decide who a designee is. The rest are small corrections.

## Findings
### 1. Enforces a rule that isn't in the current requirements · major
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:71` "No announcement that it was dropped turned up, so this guide goes by it." and `:76` "Don't count both."
- Hank: As written, no more and no less, and you tell me yourself the note isn't on the current page. A new counselor will refuse a Scout's Cooking or Camping hike on the strength of a 2023 book, and I'd argue that at roundtable.
- Change: Whether the note is still in force is **unverified**, so don't rule on it. Suggested: "The current requirements don't include this note. Tell Scouts about it early and suggest separate hikes, so the question never comes up. If a Scout has already used a hike for both, don't refuse it on the note alone. Ask your council advancement committee." Reword the rows at lines 75–77 to match.

### 2. "Designee" has two definitions · major
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:41` "This guide reads it as an adult you name"; `:83` "this guide reads that adult as a designee"; `hugo/content/merit-badges/hiking/counselor/req4/index.md:54` "If you hadn't, it's your call."
- Hank: First it's somebody I name, then it's any parent or leader who said yes before I ever met the Scout. Two counselors reading this will rule differently on the same hike.
- Change: State one rule at line 41 and point the other rows to it: "Name your designee at the first session. The text doesn't say who picks them, so if a leader or parent approved a written plan before the start, this guide counts that too, even if you hadn't named them." At `req4:54`, replace "it's your call" with "this guide accepts it".

### 3. The two-meal row doesn't give a ruling · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:86` "If they sat down for two real meals, that isn't as written."
- Hank: So does the hike count or not? On a 20-miler that runs ten hours before stops, this will come up, and the Scout should hear it before the hike.
- Change: End the row with "so that hike doesn't count." Add a line to "Before you approve a plan": "Meals: one meal stop. On the 20-mile day, plan the rest as snacks at short rests."

### 4. "The 20-mile hike as two 10s" can be read two ways · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:70` "No. It's one hike on one day, so it counts once."
- Hank: Is the Scout claiming one 20 as two of the 10s, or splitting the 20 over two outings? I've been asked both, and this answers only the first.
- Change: Use two rows. "One 20-mile hike counted as two 10-mile hikes | No. It's one hike on one day, so it counts once." "Two separate 10-mile hikes counted as the 20 | No. The 20 miles have to be continuous."

### 5. The trek plan leaves out the gear list · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:89` "The Scout can hand in one plan before the trek if it shows each day's route and lunch."
- Hank: The requirement names three things, and you've listed two. A counselor who scans only this row will approve a plan with no clothing and equipment list.
- Change: "…if it shows each day's route and lunch, and a clothing and equipment list that covers the trek."

### 6. "In person" is the wrong phrase · minor
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:86` "Each Scout still explains, shows and discusses in person (7.0.3.2)."
- Hank: Your own watch-outs allow video, and your general page says "personally" for this same topic. A new counselor will read this as face-to-face only.
- Change: "Each Scout still explains, shows and discusses personally (7.0.3.2)."

### 7. The requirement-change row doesn't help · minor
- Where: `hugo/content/merit-badges/hiking/counselor/_index.md:91` "The distances may not match this guide."
- Hank: Don't match how? Line 67 says the 2023 book has "the same requirement 4 that's in force today", so I can't tell which Scouts this row is for.
- Change: Say which older version had different distances and what they were. If you can't source that, cut the sentence and keep "Ask which version they have, and use that text."

### 8. The grounds for withholding approval are scattered · minor
- Where: `hugo/content/merit-badges/hiking/counselor/req4/index.md:91` "If the Scout isn't ready for it, say so, and don't approve it yet."
- Hank: I know counselors who'd turn "isn't ready" into a fitness test, or make every Scout do the 20 last. The page says elsewhere that neither is required, but not in this row.
- Change: "Allowed, but it's the hardest one. Ask how they've prepared and where they could stop early. Hold approval for a specific safety problem, and say what would fix it. Don't hold it because the 10s aren't done."

## What worked
- It gives the hard ruling and tells you how to say it: "The right decision, and it doesn't count. Say so in that order." (`req4/index.md:78`)
- The measuring question gets a usable answer: "If the map says 10 and an app says 9.7, that's a measuring difference: go by the planned route." (`req4/index.md:68`) That one wasn't in my binder.
- It catches the one-day badge: "The hikes and reports happen elsewhere, so expect to record a partial" (`_index.md:86`).

## Blind spot, set aside
- I'd want a GPS track or a signed log for every hike. The requirement asks for a plan and a report, and the guide rightly says you can't require a track.
- I'd want requirement 3's conditioning plan in writing, with a training log. The text says "develop a plan", not a written one.
- I'd rather see first aid face to face than on a call. The guide allows video, and the Scout can still show it on camera.
- I've always told Scouts that a hike counts for one badge only. That's my habit, and it isn't a reason to enforce a note the current text doesn't have.

## Still unanswered
- Is the note about other merit badges still in force? Someone should ask National or the council, because the guide only infers it.
- I'd check these topic numbers before handing this on, since the general counseling page doesn't cite them: 7.0.4.3, 7.0.4.5, 7.0.4.12, 9.0.4.0, 10.1.2.2 and 10.1.2.6. All are **unverified** here.
- If a Scout repeats each line after the counselor (`req2/index.md:64`), is that "recite" as written, or a help that belongs under special needs? The guide says it counts but doesn't say why.
