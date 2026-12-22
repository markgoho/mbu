# Hank Albrecht (veteran-counselor) on citizenship-in-the-world

- Model: Claude Opus 5.6, Harness: claude
- Commit: 3fa2db9e

## Verdict
I'd use this, and requirement 7 alone is better than what's in my binder. But three places ask a Scout for more than the text does, and "as written, no more and no less" is what the site says it stands for. Fix those and I'd hand the link to a new counselor.

## Findings
### 1. The Ask on requirement 1 wants what the page says you can't have · major
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req1/index.md:17` "Where did something from another country show up in your day? What do you owe the people on the other end?" (against line 11: "**You can't ask for:** … a story from their own life")
- Hank: Six lines after telling me I can't ask for a story from the Scout's life, you hand me a question that asks for one. It also assumes they owe somebody something, which is a view, and it never asks either thing the requirement asks.
- Change: **Ask:** "When somebody says 'citizen of the world,' what does that mean to you? What would a good one do that other people don't?"

### 2. "Explain" gets turned into a required conversation · major
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req1/index.md:29` "Fine. *Explain* can be spoken or written. Talk it over anyway."; `hugo/content/merit-badges/citizenship-in-the-world/counselor/_index.md:68` "Hold each Scout's own conversation with you for 1 to 6."
- Hank: Either writing meets *explain* or it doesn't, and you say it does. The text says *discuss* only in the second half of 2, all of 3, the cooperation part of 4b, and 5a, so a counselor who holds up 1 or 6 for lack of a talk has added to it.
- Change: On requirement 1: "Fine. *Explain* can be spoken or written. If it covers both halves in their own words, it's met. A talk about it is welcome, not required." In the overview: "Each Scout needs their own discussion with you for the second half of 2, for 3, for 5a, and for 4b if they chose it. The rest can be explained aloud or in writing, but each Scout does their own."

### 3. 5a adds a third thing to discuss · major
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req5/index.md:14` "The Scout can say what that changes for the people who live there."
- Hank: The requirement is the differences between the two kinds of government. What it means for the people living there is a fine follow-up, but in the expectations box a new counselor will read it as a condition.
- Change: Cut the sentence, or move it to Situations: "They've got the difference and want more | Ask what it changes for the people who live there. Don't hold the sign-off for it."

### 4. 4b moves the five terms without saying it's a reading · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req4/index.md:28` "**What they learned**, touching all five … The news story doesn't have to mention all five."
- Hank: The text hangs those five on the *issue*, then says "Explain what you have learned." Your reading is workable, but somebody will argue it at roundtable, and the page doesn't show its reasoning.
- Change: Add: "The text says the issue *involves* all five. Few news stories name them all, so look for them in the Scout's explanation of the issue instead."

### 5. 3a doesn't say whether one area is enough · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req3/index.md:49` "Only one area | Ask "What else could this touch: jobs, safety, health, what people there believe in?""
- Hank: Other rows say "Not met yet" and then give the question. This one gives only the question, so I have to go back up to the box to find out if the Scout is done.
- Change: "Not met yet: the text says *areas*. Two are enough. Ask "What else could this touch: jobs, safety, health, what people there believe in?""

### 6. 7b misses the two sources Scouts will really bring · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req7/index.md:78` "Their local TV station, or a post on social media | Not met. It can lead them to the full story on an international site."
- Hank: Half the world news on a local site is an AP or Reuters story, and the page doesn't mention that. Nor does it cover the Scout who did 7a and brings a human rights page from state.gov for 7b too.
- Change: Add two rows. "An AP or Reuters story on a local news site | Have them open it, or one like it, on the agency's own site. The text says to visit that website." "A human rights page on state.gov | It can serve 7a. For 7b, they still need a news story from one of the three sources."

### 7. An 18-year-old is already an adult · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req7/index.md:95` "The other student is over 18"
- Hank: Read plainly, that skips the exchange student who is exactly 18. On a safety line, the number has to be right.
- Change: "The other student is 18 or older"

### 8. The World Scout Jamboree live shows aren't ruled on · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req7/index.md:106` "They watched videos of a World Scout Jamboree | Not met. Watching a recording isn't attending."
- Hank: The official resources for 7d link a page called "World Scout Jamboree—Live Shows." A Scout who watched live from the couch will say it wasn't a recording, and this row gives me no answer.
- Change: Add a row that rules on watching a live broadcast and gives the reason. Mark it as a ruling for the owner.

### 9. The official links for 6c are about something else · minor
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req6/index.md:66` ""They both let you into a country" | Ask "Which one comes from your own country?""
- Hank: Two of the three official videos for 6c cover naturalization and permanent residency, not passports. You caught the USA.gov mismatch on 7a, so catch this one too.
- Change: Add a row: "They explain how to become a citizen or get a green card | Two of the official videos for 6c cover that. It belongs with 2. Ask "What is a passport for? What is a visa for?""

### 10. The credit card row is padding · polish
- Where: `hugo/content/merit-badges/citizenship-in-the-world/counselor/req6/index.md:69` "A credit card joke | Enjoy it, and move on."
- Hank: I smiled once. On the second visit it's a row between me and the one I need.
- Change: Delete it.

## What worked
- The 7a trap I didn't have in my binder: "They used USA.gov | Not met. It's in the official resources for 7a, but the text says the State Department's website."
- 4c settles an argument I've heard more than once: "The United Nations and UNICEF are listed together, so they're one choice, and the Scout describes both."
- The prerequisites row is right for an MBU: "Don't assume they were done", followed by "don't insist on any one kind" of evidence.

## Blind spot, set aside
- I'd want two or more countries for each type in 5c, because the text says "countries" — one for each of five types is still "countries", the page gives its reason, and asking for more would be my habit.
- I'd want a ticket stub or a photo for every festival — the page rightly says no one kind of proof can be required.
- I'd rather see the map in person than on a shared screen — the general page allows *show* on live video.
- I'd make them define all five types of government — the verb in 5b is *name*.

## Still unanswered
- Can a Scout fill 5b with labels that all fit one country, such as democracy, republic, federal, constitutional and presidential? The rows on overlap and on "the same country for two types" allow two but don't say where it stops.
- "Partials end at 18" has no exception listed. Does that hold for a Scout with a disability who is registered past 18? (Unverified: I'd look it up in the Guide.)
- Does the Bureau of Global Public Affairs still go by that name after the recent State Department changes? The page should say when that was last checked.
