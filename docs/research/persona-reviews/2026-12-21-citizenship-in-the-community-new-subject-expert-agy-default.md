# Dana Reyes (new-subject-expert) on citizenship-in-the-community

- Model: Gemini Neon (Medium), Harness: agy
- Commit: 4c2c274e
- Expertise: Deputy city manager with 15 years in municipal government administration.

## Verdict
I would use this guide—the civics and local-government details are surprisingly accurate, and the "You can't ask for" lines keep me from turning a merit badge into a municipal-administration seminar. Before I hand it to another brand-new counselor, though, it needs to explain the Scouting mechanics it takes for granted: what a blue card is, how Scoutbook works, and when I actually sign off.

## Findings
### 1. Unexplained Scouting terms and signing-off mechanics · major
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:57` "Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: I have never seen a blue card, I don't know what Scoutbook is or how I get into it, and I still don't know whether I sign off each requirement as the Scout finishes it or wait until the end. The overview also drops "unit leader" and "council advancement committee" (`_index.md:79`) without explaining who they are, and only links to `Evaluating Requirements`, which doesn't explain any of these either.
- Change: Add a short "How signing off works" note in `_index.md` (or link to a general counselor page that covers it) explaining what a blue card and Scoutbook are, that you sign each requirement as the Scout passes it, and that a partial simply means some requirements are signed off while the rest stay open until age 18.

### 2. County and town governing bodies that aren't called "council" · major
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req3/index.md:31` "3a: They went to a meeting that isn't on the list, without asking you | Not met as written: it had to be approved in advance. Agree on the next one now."
- Dana: Most U.S. counties don't have a "county council"—they have a board of commissioners, board of supervisors, or fiscal court, and New England towns have select boards or town meetings. Reading lines 15 and 31 literally, a new counselor could wrongly refuse a kid who attended their county board of commissioners without advance approval.
- Change: On `req3/index.md:15`, clarify: `"- the Scout's city, town or county council (or its local equivalent, such as a county board of commissioners, board of supervisors, or town select board)"`.

### 3. Meals promised in the 7c row, then left unanswered · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req7/index.md:43` "7c: Travel, training and meals | Training the organization requires is time given to it. The trip there and back isn't."
- Dana: The heading raises meals, and the answer drops them. If a Scout volunteers for a full Saturday shift with a 45-minute lunch break, I still don't know whether that break counts toward the eight hours.
- Change: Add a sentence to the answer: `"Meal breaks don't count toward the eight hours unless the Scout is actively serving through them."`

### 4. Political campaigns aren't addressed under charitable organizations · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req7/index.md:35` "7a: The public library or the parks department | These are government services (requirement 6), not charities. A \"Friends of the Library\" group is usually a charity."
- Dana: Right after a council meeting and a local-issue interview, Scouts regularly ask whether canvassing for a local candidate, political party, or ballot measure counts for their eight hours. Under tax and municipal norms, political campaigns aren't charitable organizations, and without a line here I have to draw that boundary myself while trying to keep my politics out.
- Change: Add a Situations row in `req7/index.md`: `"7a: A political campaign or party | Doesn't count. A campaign, candidate, or party is political, not a charitable organization."`

### 5. Retroactive approval reads like a site ruling, and 7c is left out · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req4/index.md:42` "4b: The interview happened before you approved it | The requirement doesn't say \"in advance\". If you and the parent would have approved it, approve it now."
- Dana: The overview tells me to settle approvals in the first session, then req 4 and req 5 say I can approve an interview or movie after the fact without citing the Guide to Advancement, so I can't tell whether that's official policy or this site's advice. Req 7c uses the same approval wording ("With your counselor's and your parent or guardian's approval") and never says whether I can approve the charity contact retroactively if the Scout already started the badge.
- Change: Mark retroactive approval clearly as counselor judgment under 7.0.0.3 (if that is the basis) and add a matching row on `req7/index.md` for a Scout who contacted the charity after starting the badge but before asking you.

### 6. "Offer several movies" with only one movie named · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req5/index.md:23` "The Scout asks what to watch | Offer several and let them choose. *Remember the Titans* is the one the official resources point to, but it isn't required."
- Dana: I know municipal operations, not age-appropriate movies for a 12-year-old. Telling me to offer several choices while giving me only one title means I'm searching the web the night before our first session.
- Change: Include four or five varied examples right in that row (for instance, a drama, an animated film, and a documentary), noting that the parent or guardian still decides what suits their Scout.

### 7. Two-deep wording doesn't say if the counselor counts as a "registered leader" · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:30` "With one Scout, a parent or guardian is present, in person or on the call. With two or more Scouts, two registered leaders are present."
- Dana: I registered as a merit badge counselor and took Youth Protection Training, so if two Scouts ask to meet together, I don't know whether I count as one of those two registered leaders or need two troop leaders there in addition to me. I don't want to guess wrong on a safety rule.
- Change: Clarify whether a registered merit badge counselor counts as one of the two registered leaders (**unverified** — confirm against current Scouting America Youth Protection policy before editing, e.g., "you and one other registered adult leader").

### 8. No standard for state-government charts in 2b · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/req2/index.md:47` "2b: The chart has only the mayor and council | Ask \"Who runs the police, or the roads? Who chose them?\" \"Top offices\" has no set number, but a chart of the organization shows more than one level."
- Dana: Req 2b lets the Scout chart local *or* state government, and my background is municipal. If a Scout brings a state chart showing only "Governor, Legislature, Courts," I don't know what the standard is—whether the three branches alone pass or whether I should ask for a few statewide offices or cabinet agencies too.
- Change: Add one sentence to that row for state charts: `"For a state chart, look for the three branches plus a few major offices or agencies (such as the attorney general, secretary of state, or transportation department) and whether each is elected or appointed."`

### 9. Check the published agenda, not just meeting dates · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:47` "Go over which meeting, issue, movie and organization the Scout has in mind, and settle the approvals. Look up meeting dates together."
- Dana: Half of regular council meetings are short consent agendas with no debate, and req 3b warns the Scout will have to attend a second meeting if nobody disagrees. Checking the published agenda a few days ahead is what actually prevents a wasted evening.
- Change: Replace `"Look up meeting dates together."` with `"Look up meeting dates together, and remind the Scout to check the published agenda a few days before to make sure there is a public hearing or contested item on it."`

## What worked
- `hugo/content/merit-badges/citizenship-in-the-community/counselor/req4/index.md:17` — `"Local governments aren't always split into three neat branches, so a department, a board or the council is a good answer: \"Public Works fixes the sidewalks.\""` Gets municipal structure right instead of forcing the federal three-branch model onto a city or town.
- `hugo/content/merit-badges/citizenship-in-the-community/counselor/req6/index.md:22` — `"Often paid for by customers | Water, sewer and trash, through a monthly bill. Some places use tax money too, so ask the Scout how theirs is paid for."` Accurately reflects how municipal enterprise funds work rather than lumping every public utility under taxes.
- `hugo/content/merit-badges/citizenship-in-the-community/counselor/_index.md:32` — `"Keep your politics out. You're judging whether the Scout can explain an opinion, not whether you share it. Don't say which side you'd take, or steer a Scout toward an issue, a movie or a cause."` Gives a clear, workable line I can hold to in a civics badge.

## Blind spot, set aside
- Wanting the Scout in req 6 to distinguish property taxes, sales taxes, and enterprise-fund fees or look at the city's adopted budget — the requirement only asks for a list of some tax-funded services and why they matter, and adding my professional bar violates "as written, no more and no less."
- Wanting the Scout in req 2b to explain council-manager versus strong-mayor government, or in req 4b to write out a structured interview guide first — neither is in the official requirement.
- Expecting to give a short civics overview in req 1 before quizzing the Scout — "discuss" is a two-way conversation starting from what the Scout already knows, not a lecture and test.

## Still unanswered
- Before the first session, do I need to ask the Scout whether they already have a signed blue card or a Scoutbook connection from their unit leader, or can we just start?
- If a Scout gives their req 8 presentation to a school class as a speech with no slides or video, is the Scout's word enough to sign off, or should I verify it with the teacher?
