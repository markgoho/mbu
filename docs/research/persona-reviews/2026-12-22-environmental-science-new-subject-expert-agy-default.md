# Dana Reyes (new-subject-expert) on environmental-science

- Model: Gemini, Harness: agy
- Commit: e6f073fc
- Expertise: Environmental scientist and state watershed ecologist (15 years in field monitoring, habitat restoration, and environmental permitting).

## Verdict

I would use this guide tomorrow night before my first session, and I'd hand it to another scientist who just got talked into counseling. The science is surprisingly solid—it even catches traps like the California condor videos and the PM2.5 sticky-card myth—and the "You can't ask for" lines keep me from turning this into a college lab. What's missing is the basic Scouting paperwork: I still don't know what a blue card looks like, what I actually sign and when, or how Scoutbook fits in.

## Findings

### 1. Signing off, blue cards, Scoutbook, and "partials" are never explained · major
- Where: `hugo/content/merit-badges/environmental-science/counselor/_index.md:103` `"Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."`
- Dana: I have never seen a blue card filled in, and "partial" shows up three times on the overview without anyone telling me what it is or how I actually sign off requirements. Am I initialing requirements as the Scout finishes them, or only signing at the end, and how do I get into Scoutbook?
- Change: Add a short "Signing off" note in `_index.md` (and link to any general `/counselors/` page on blue cards and Scoutbook): *"The Scout brings a blue card signed by their Scoutmaster, or connects with you in Scoutbook. Initial each requirement as the Scout meets it—an unfinished badge with some requirements signed is called a **partial**. Sign the whole badge once all 11 are done."*

### 2. Unexplained Scouting mechanics in the overview · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/_index.md:67` `"First, check that the Scout has talked with their unit leader, such as the Scoutmaster, about starting the badge. If not, that comes first (7.0.3.0)."` (and line 108: `"One fills the Eagle requirement and the other goes toward the 21 (7.0.4.5)."`)
- Dana: How do I check that the Scout talked to their Scoutmaster—do I just ask the kid, or am I looking for a signature somewhere? And "goes toward the 21" assumes I already know how Eagle Scout badge counts work.
- Change: On line 67, add how to check (e.g., *"Ask the Scout, or look for the Scoutmaster's signature on their blue card or a connection in Scoutbook"*—**unverified** whether Scoutbook shows unit-leader approval). On line 108, write *"the other counts toward the 21 total merit badges needed for Eagle (7.0.4.5)."*

### 3. Requirement 6c contradicts itself on whether approval must come first · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/req6/index.md:36-38` `"In this order: 1. **Approval** from you and a parent or guardian"` vs. `hugo/content/merit-badges/environmental-science/counselor/req6/index.md:85` `"They went before asking you | If you and a parent would have approved it, you can approve it now."`
- Dana: I'm trying to tell what's an official rule and what's just your advice. Line 36 tells me approval has to happen first "in this order," and then line 85 says I can pass a visit that happened before they asked me.
- Change: Replace `"In this order:"` on line 36 with `"The usual order:"` and note on line 85 that retroactive approval is your call under 7.0.0.3, just as in 2a.

### 4. Listing "batteries" unqualified as hazardous waste in 7c · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/req7/index.md:54` `"What counts | Leftover products that can catch fire, react, explode, corrode or poison: oil-based paint, solvents, strong cleaners, pesticides, motor oil, batteries, propane cylinders."`
- Dana: Standard single-use alkaline batteries haven't had added mercury since the 1990s and aren't household hazardous waste in most states—EPA says they go in regular trash outside places like California. If a Scout puts AA alkalines on their list, I need to know whether to push back the same way you do for latex paint.
- Change: Replace `"batteries"` on line 54 with `"rechargeable, lithium, button-cell, or car batteries"`, and add a Situations row: `"7c: Ordinary AA or AAA alkaline batteries | In most states they aren't hazardous waste and go in regular trash. If the local program doesn't treat them as hazardous, suggest a lithium, rechargeable, or car battery instead."`

### 5. Requirement 4a accepts river/lake reports, but "What to listen for" only covers drinking-water CCRs · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/req4/index.md:47` `"The report | Water systems send customers one each year by July 1. EPA calls it a Consumer Confidence Report. It lists what was found, how much, and the legal limit, or MCL."`
- Dana: Line 70 says a local lake or river water quality report fits, which is great, but surface-water reports don't use drinking-water MCLs—they report dissolved oxygen, *E. coli*, turbidity, or nutrient levels against state water quality standards. If a kid brings a watershed report, the MCL explanation and "is there too much?" prompt won't quite match.
- Change: Add to line 47: *"If the Scout brings a river or lake report instead, it won't list MCLs—look for measures like dissolved oxygen, bacteria, or turbidity compared against state water quality standards."*

### 6. EPA's Superfund search page includes non-NPL sites · minor
- Where: `hugo/content/merit-badges/environmental-science/counselor/req5/index.md:69` `"National Priorities List | EPA's list of the sites that most need attention: more than 1,300 now, with over 460 others cleaned up and taken off. [EPA's search page](https://www.epa.gov/superfund/search-superfund-sites-where-you-live) finds them by place."`
- Dana: EPA's Superfund search tool returns lots of non-NPL removal and cleanup sites right alongside NPL sites. If I send a Scout there without warning them to check the NPL status, they can easily spend an evening researching a site I'll have to turn down on line 83.
- Change: Add to line 69: *"Check that the site's NPL status is Final or Deleted—the same search also lists non-NPL cleanup sites that don't meet 5c."*

### 7. No standard given for "career goals" in requirement 11 · polish
- Where: `hugo/content/merit-badges/environmental-science/counselor/req11/index.md:16` `"- job prospects, starting salary, advancement and career goals"`
- Dana: "Career goals associated with this career" is vague wording in the official requirement—does the kid need to describe what people in that job work toward, or their own goals? You give a clear bar for salary, costs, and certificates in Situations, but skip this one.
- Change: Add a Situations row in `req11/index.md`: `"What are 'career goals'? | What someone in that field typically aims for over time—a license, running a lab or park, or moving into policy. It doesn't have to be the Scout's own goal."`

## What worked

- Catching the California condor / whooping crane trap in `hugo/content/merit-badges/environmental-science/counselor/req6/index.md:65` (`"A hard one, because the videos on the official requirements page are called 'Condor Saved!' and 'Whooping Cranes Saved!' Their numbers have grown, but the Fish and Wildlife Service still calls both endangered"`): this saved me from an awkward conversation with a Scout who followed Scouting America's own video links.
- Calling out the PM2.5 sticky-card misconception in `hugo/content/merit-badges/environmental-science/counselor/req3/index.md:72` (`"Fine particles are too small to see with a magnifying glass. The card mostly shows dust, pollen and soot."`): scientifically honest without making me reject a standard Scout experiment.
- Spelling out the two-deep rule for counselors-only in `hugo/content/merit-badges/environmental-science/counselor/_index.md:30` (`"Registering only as a merit badge counselor doesn't make you one of the two"`): I took Youth Protection Training and still would have gotten that wrong with two Scouts in the room.

## Blind spot, set aside

- Wanting a real controlled experiment (hypothesis, control, and comparison) for 3a instead of accepting a single sticky card (`req3/index.md:68`) — the requirement only asks the Scout to "perform an experiment to test for particulates," not design a controlled study, so adding experimental-design rigor would add to the requirement.
- Wanting a minimum time per visit or actual species identification in 2a/2b (`req2/index.md:10, 56`) — the requirement sets no time limit and doesn't ask for scientific names; my field-monitoring bar is higher than the badge's standard.
- Wanting to teach a short overview of NEPA, the Clean Water Act, or eutrophication before asking the Scout questions — "discuss" means a conversation built on what the Scout brings, not a lecture and a quiz.

## Still unanswered

- When a Scout emails me to start (copying a parent), what is my exact first reply supposed to include—do I ask them to bring a blue card from their Scoutmaster, or do I send them a Scoutbook link?
- If I'm counseling a Scout in another troop, how do I find out who their unit leader is when I need to verify a troop report or coordinate for a Scout with special needs?
