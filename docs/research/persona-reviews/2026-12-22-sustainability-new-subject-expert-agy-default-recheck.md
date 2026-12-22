# Dana Reyes (new-subject-expert) on sustainability

- Model: Gemini (Medium), Harness: agy
- Commit: 8ba0ee58
- Expertise: Environmental engineer and municipal sustainability director with 15 years in water, energy, waste, and life-cycle assessment.

## Findings re-checked

- **D1**: resolved — `req6/index.md:47` now separates removable batteries from sealed devices, explicitly says nobody pries a battery out, and puts the fire warning and EPA link right where 6c happens.
- **D2**: resolved — `req7/index.md:73` now accurately states that carbon, nitrogen, and phosphorus cycle among air, water, soil, and living things, with plants pulling carbon from the air and most nitrogen and phosphorus from the soil.
- **D3**: not resolved — Moving blue cards, Scoutbook, and partials to a shared `/counselors/` page (#363) makes sense for the site, so I don't object to that plan, but as of this commit `_index.md:98` still drops "partial", "blue card", and "Scoutbook" with no explanation or link. A first-time counselor still walks into session one not knowing what to sign.
- **D4**: resolved — `req8/index.md:23` links directly to the Scout's guide page that has all four texts on one page, and `req8/index.md:72` prints the four lines of the Outdoor Code right in the Q&A row.
- **D5**: resolved — `req3/index.md:40` now says "This guide reads that as 14 days. Days that get missed are added at the end," matching the weekend-trip and missed-day rows below it.
- **D6**: resolved — `req2/index.md:45-46` now defines both `Water treatment plant` and `Wastewater treatment plant`, clearly distinguishing indoor drains and sewer pipes from stormwater.
- **D7**: resolved — `req1/index.md:12` now says "a memorized definition", removing the clash with the Brundtland wording in requirement 1.
- **D8**: resolved — `req5/index.md:83` names *Legionella* instead of vague "germs". Leaving out a specific temperature rather than guessing without a verified source is reasonable.

## Verdict
Every subject-matter error I flagged is fixed, and the new four-stage session plan and jump links make this even faster to use the night before a meeting. I would use this guide now and hand it to another new counselor, with one caveat: until #363 lands, I'd still have to tell them separately how blue cards, Scoutbook, and partials work.

## Findings
### 1. "The official list" of videos isn't explained or linked · minor
- Where: `hugo/content/merit-badges/sustainability/counselor/_index.md:111` `"7 has the most reading: a video from the official list is a good way in."`
- Dana: As a first-time counselor, I don't know what "the official list" is—is it on scouting.org, on the requirements tab of this site, or in the pamphlet? Calling it out in a tip without saying where to find it sends me hunting the night before a session.
- Change: Replace `"a video from the official list is a good way in."` with `"the videos listed under requirement 7 on the [badge requirements page](/merit-badges/sustainability/) are a good way in."`

## What worked
- `hugo/content/merit-badges/sustainability/counselor/req6/index.md:47` `"A device with a sealed battery, such as a phone, goes whole to an electronics recycler. Nobody pries a battery out, and it never goes in the trash or the recycling bin: it can catch fire ([EPA](https://www.epa.gov/recycle/used-lithium-ion-batteries))."` — Technically sound, safe, and right where a counselor needs it when a kid picks a phone for 6c.
- `hugo/content/merit-badges/sustainability/counselor/req7/index.md:73` `"Carbon, nitrogen and phosphorus cycle among air, water, soil and living things. Plants take carbon from the air, and most of their nitrogen and phosphorus from the soil."` — Splitting the eight life-support systems into eight clean rows with accurate science makes 7b a reference I actually trust.
- `hugo/content/merit-badges/sustainability/counselor/req8/index.md:23` `"They can look at the words, and so can you: the Scout's guide has [all four on one page](/merit-badges/sustainability/guide/req8b/)."` — One click gives a non-Scouting parent the Oath, Law, Leave No Trace Seven Principles, and Outdoor Code without leaving the site.

## Blind spot, set aside
- On `req7/index.md:135` (`"Three greenhouse gases as three factors | Three is three. Carbon dioxide, methane and nitrous oxide each trap heat."`), I wanted to push for at least one non-greenhouse-gas driver like solar output or albedo so the kid sees the full climate budget — set aside because the requirement doesn't require three different categories of factors, and the row already lets me ask what else affects temperature without holding back sign-off.

## Still unanswered
- Until #363 lands: what should I ask the Scout to bring to our first meeting (blue card or Scoutbook connection), and how do I record a partial when we finish requirements 1 and 2?
