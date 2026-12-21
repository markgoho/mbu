# Dana Reyes (new-subject-expert) on citizenship-in-the-community

- Model: Gemini Neon (Medium), Harness: agy
- Commit: 57fb183c
- Expertise: Deputy city manager with 15 years in municipal government administration.

## Findings re-checked

- **D1**: resolved — Agreed with moving general blue card, Scoutbook, and signing-off mechanics to #363 so they live in the shared counselor pages rather than being repeated in every badge guide.
- **D2**: resolved — `req3/index.md:15` now covers local equivalents ("a board of commissioners, a board of supervisors, a select board"), and `req3/index.md:33` matches it.
- **D3**: resolved — "Meals" was dropped from `req7/index.md:54`, so the row no longer raises a question it doesn't answer.
- **D4**: resolved — `req7/index.md:39` now states plainly that a political campaign or party is not a charity and doesn't count.
- **D5**: resolved — `req4/index.md:43`, `req5/index.md:23`, and `req7/index.md:51` all frame retroactive approval as counselor judgment ("Your call") with the textual reason that only 3a says "in advance".
- **D6**: resolved — `req5/index.md:22` now lists four varied titles and notes none is required.
- **D7**: resolved — `_index.md:30` now states clearly that registering only as a merit badge counselor doesn't count as one of the two registered leaders.
- **D8**: resolved — `req2/index.md:53` adds a follow-up question for state charts without turning it into an extra checklist.
- **D9**: resolved — `_index.md:47` and `req3/index.md:9` both suggest checking the published agenda ahead of time for an item people will disagree about.

## Verdict
I would use this guide as it stands and hand it to another brand-new counselor. The revisions tightened every judgment call I stumbled on in the first draft—especially two-deep leadership, local governing-body names, and retroactive approvals—and the only things left in the changed text are two small alignment tweaks on the overview page.

## Findings

### 1. Video-call "cameras on" rule is missing from the overview watch-out · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:30` "With one Scout, a parent or guardian is present, in person or on the call. With two or more Scouts, two registered leaders are present, and registering only as a merit badge counselor doesn't make you one of the two. Copy an adult on every message (7.0.3.1, 7.0.4.12)."
- Dana: You cite 7.0.4.12 here for sessions on a call, but I don't learn that cameras have to stay on until I reach the bottom of `req8/index.md:29` ("A parent or guardian is present and cameras are on (7.0.4.12)"). If I run my first session on Zoom, I need that rule up front in Watch-outs.
- Change: Update the first sentence of `_index.md:30` to: `"With one Scout, a parent or guardian is present, in person or on the call (cameras on for video calls)."`

### 2. Overview approvals table doesn't mention local equivalents for "council" · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:38` "3a | The meeting, unless it's a city, town or county council, a school board or a local court session. Approve it **before** the Scout goes."
- Dana: `req3/index.md:15` now clarifies that a county board of commissioners, board of supervisors, or select board needs no advance approval, but the overview table I scan before session 1 still reads "city, town or county council" literally. Adding three words here keeps the two pages in sync.
- Change: Update `_index.md:38` to: `"3a | The meeting, unless it's a city, town or county council (or its local equivalent), a school board or a local court session. Approve it **before** the Scout goes."`

## What worked
- `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:30` — `"With two or more Scouts, two registered leaders are present, and registering only as a merit badge counselor doesn't make you one of the two."` Removes all guesswork on a safety rule that a new counselor could easily get wrong.
- `hugo/content/merit-badges/citizenship-in-the-community/counselor/req7/index.md:51` — `"7c: They contacted the charity, or did the hours, before you approved it | Your call. 7c asks for approval but, unlike 3a, doesn't say \"in advance\". If you and the parent would both have approved it, you can approve it now."` Makes it crystal clear what comes from the requirement text and what is counselor judgment.
- `hugo/content/merit-badges/citizenship-in-the-community/counselor/req2/index.md:21-24` — `"2a1 more than one government building, if the community has them. The three named are examples. / 2a2 all three: the nearest fire station, police station and hospital / 2a3 one of each kind the community has: a park, a playground, a recreation area and a trail. One place can be more than one kind. / 2a4 more than one point of interest"` Gives me an exact, workable standard for 2a without adding anything outside the requirement.

## Blind spot, set aside
- Wanting `req2/index.md:53` to list specific statewide offices (attorney general, secretary of state, transportation department) as a minimum bar for a state chart — the triage rightly declined a fixed list because 2b only asks for "top offices" and adding a list would add to the requirement.

## Still unanswered
- Before the first session, do I need to ask the Scout whether they already have a signed blue card or a Scoutbook connection from their unit leader, or can we just start? (Tracked under #363.)
