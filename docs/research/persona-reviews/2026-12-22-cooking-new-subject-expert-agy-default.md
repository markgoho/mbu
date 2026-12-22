# Dana Reyes (new-subject-expert) on cooking

- Model: Gemini, Harness: agy
- Commit: c7374d99
- Expertise: Executive chef and ServSafe-certified culinary instructor with fifteen years in commercial kitchens.

## Verdict
I'd use this guide tonight to prep for my first session—the "You can't ask for" lines and the requirement-by-requirement standards keep me from turning a merit badge into a culinary-school exam. Before I'd hand it to another brand-new counselor, though, it needs a couple of food-safety fixes and a plain explanation of how signing off actually works. Right now I know what to ask the Scout, but not what to do with a blue card or Scoutbook when they pass.

## Findings

### 1. Undercooked meat isn't thrown out—it goes back on the heat · blocker
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:97` `"Undercooked meat is different: it's thrown out, and that meal is cooked again."`
- Dana: In any kitchen, if you check meat and it's under temperature, you put it back on the heat until it hits safe internal temperature—you don't throw it away. Written like this, a new counselor could wrongly fail a meal the Scout caught and fixed, when the real line is serving unsafe, undercooked meat.
- Change: Replace with `"Serving undercooked meat is different: if the Scout catches it before serving, they put it back on the heat until it reaches a safe internal temperature; if unsafe meat was served, that meal doesn't count and is cooked again."`

### 2. No explanation of blue cards, partials, or how signing off works · major
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:114` `"Expect to record a partial, on the blue card or in Scoutbook (7.0.3.3)."`
- Dana: I've never seen a blue card or logged into Scoutbook, and the guide drops "partial," "blue card," and "Scoutbook" without explaining what they are, what I sign, or when I sign it. Neither this overview nor the linked Evaluating Requirements page walks me through the paperwork so I don't embarrass myself at the first meeting.
- Change: Add a short "Signing off" block to `_index.md` (or link to a `/counselors/` page that covers it) explaining what a blue card and Scoutbook are, what a partial is (signing individual requirements as the Scout completes them), and what happens when the final requirement is signed.

### 3. Cold-water thawing and ground poultry temperatures have food-safety gaps · major
- Where: `hugo/content/merit-badges/cooking/counselor/req1/index.md:66` `"Thawing | In the fridge, or in cold water or the microwave if it's cooked right away. Not on the counter."` and `hugo/content/merit-badges/cooking/counselor/req1/index.md:68` `"Safe temperatures | Chicken, turkey and leftovers 165°F. Ground meat 160°F. Steaks, chops and roasts 145°F, then a three-minute rest. Fish 145°F."`
- Dana: Cold-water thawing only stays out of the danger zone if the food is in a leak-proof bag and the water is changed every 30 minutes—leaving that out makes a bowl of stagnant water sound fine. Putting "Ground meat 160°F" right after chicken and turkey is also going to trip someone up on ground turkey or ground chicken, which must hit 165°F.
- Change: Update line 66 to `"Thawing | In the fridge, in a leak-proof bag in cold water changed every 30 minutes, or in the microwave—cook right away for the last two. Not on the counter."` Update line 68 to `"Safe temperatures | All poultry (including ground chicken and turkey) and leftovers 165°F. Ground beef, pork, veal and lamb 160°F. Whole cuts of beef, pork, veal and lamb 145°F, then a three-minute rest. Fish 145°F. Egg dishes 160°F."`

### 4. Trail hard-cheese rule contradicts grocery labels · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req6/index.md:56` `"6a: Hard cheese or summer sausage | Fine, if the label doesn't say to keep it cold. Many summer sausages don't need a fridge until they're opened, and some do. Have the Scout read it."`
- Dana: Almost every block of cheddar or parmesan at the store says "Keep refrigerated" on the wrapper, even though backpackers carry hard, low-moisture cheeses for a day without a cooler. Going strictly by the label will make me reject normal trail cheese, while glossing over the fact that shelf-stable summer sausage still needs to be eaten promptly once opened.
- Change: Replace with `"6a: Hard cheese or summer sausage | Shelf-stable summer sausage is fine until opened; check the label, because some need a fridge from the start. Firm, low-moisture cheeses like cheddar or parmesan hold up for a day in mild weather even though store labels say to refrigerate—ask how the Scout will pack and time them."`

### 5. Pan frying is defined as sautéing · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req3/index.md:49` `"Pan frying | A skillet and a little oil. Adjust the burner; the oil shimmers but doesn't smoke. Eggs, burgers."`
- Dana: A skillet with a little oil is sautéing, not pan frying—true pan frying uses moderate oil partway up the food, which behaves differently and carries a much bigger grease-fire risk. I get that the badge's list of ten doesn't include sautéing so we fold sautéed dishes in for requirement 4, but we shouldn't teach the kid the wrong culinary definition in 3a.
- Change: Replace with `"Pan frying | A skillet with enough oil to coat the pan or come partway up the food (this badge uses the same bucket for sautéing). Adjust the burner so the oil shimmers without smoking. Chicken cutlets, eggs, stir-fry."`

### 6. Requirement 1c reference table leaves out eggs and dairy · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req1/index.md:65` `"Raw meat, fish and chicken | Sealed, below or apart from food that's ready to eat."` and `hugo/content/merit-badges/cooking/counselor/req1/index.md:67` `"Vegetables | Rinsed under running water, on a clean board."`
- Dana: Requirement 1c covers six foods—meat, fish, chicken, eggs, dairy, and vegetables—yet "Facts to check against" only gives me meat, fish, chicken, and vegetables. If I'm skimming this the night before a session, I want the eggs and dairy points right there in the same table.
- Change: Add a row under `Facts to check against`: `"Eggs and dairy | Keep at 40°F or below; store eggs in their carton on an inside shelf (not the door) and discard cracked ones. Check dates on dairy and keep it on ice in a cooler."`

### 7. Method-counting rulings don't say whether they are official policy or site advice · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req4/index.md:71` `"### 4d: What counts as a method"` and `hugo/content/merit-badges/cooking/counselor/req4/index.md:78` `"Steaming, deep frying or a pressure cooker | Not on the list either. If the water has to boil under a steamer, that isn't the food being boiled."`
- Dana: The table rules that a slow cooker counts as simmering, a pressure cooker doesn't, and foil packets in an oven count once, all stated like binding rules. As a new counselor, I can't tell which of those come from Scouting America and which are this site's judgment calls.
- Change: Add one line under `### 4d: What counts as a method`: `"The requirement doesn't spell out every edge case for the ten methods; these are practical guidelines that stick close to the list."`

### 8. Requirement 2b conflates liquid oils with saturated fat · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req2/index.md:24` `"Oils pack a lot of calories into a small amount, and saturated fat is linked to heart disease."`
- Dana: Most cooking oils are unsaturated fat, not saturated—it's solid fats like butter and tropical oils like coconut oil that are high in saturated fat. Running "oils" and "saturated fat" together muddies the science right before the Situations table calls olive oil a good choice.
- Change: Replace with `"Oils are calorie-dense—a lot of calories in a small amount—and solid fats or tropical oils high in saturated fat are linked to heart disease."`

### 9. Unclear whether to meet if the Scout hasn't talked to their unit leader yet · minor
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:77` `"Check that the Scout has talked with their unit leader, such as the Scoutmaster, about starting the badge (7.0.0.3)."`
- Dana: If the kid who emailed me hasn't talked to their Scoutmaster yet, do I hold off on scheduling our first meeting or go ahead and meet anyway? I don't know whether that check is a hard stop or just a reminder, and I don't want to turn a Scout away wrongly.
- Change: Add one sentence after `(7.0.0.3).` stating clearly whether the counselor waits for that conversation or can still hold the first session (cited to 7.0.0.3).

### 10. Session props are buried inside individual requirement prompts · polish
- Where: `hugo/content/merit-badges/cooking/counselor/req1/index.md:48` `"**Ask:** \"Here's a box of crackers. Could you serve these to someone who can't have milk? How do you know?\""` and `hugo/content/merit-badges/cooking/counselor/req2/index.md:48` `"**Ask:** \"This says 8 servings. If you ate two, how much carbohydrate is that? What else doubles?\""`
- Dana: If I review the session plan five minutes before the Scout arrives, I won't realize until mid-meeting that the suggested questions expect me to have real food packages and a clean cloth sitting on the table.
- Change: Add a short "Have on hand" note to the `First session` and `Second session` rows in `_index.md`: a clean towel for 1b and two real food packages with ingredient lists and Nutrition Facts labels for 1e and 2e.

### 11. Requirement 2e misses the common Nutrition Facts carbohydrate trap · polish
- Where: `hugo/content/merit-badges/cooking/counselor/req2/index.md:46` `"find the serving size, and double the total carbohydrate and everything else."`
- Dana: Kids reading a Nutrition Facts panel routinely add Dietary Fiber and Total Sugars on top of Total Carbohydrate because they're indented right under it. Flagging that fiber and sugars are already counted inside Total Carbohydrate would save time when checking 2e.
- Change: Add to the `2e` Situations row: `"Watch for Scouts adding dietary fiber and sugars on top of Total Carbohydrate—they're already included in that total."`

## What worked
- Calling out where the official pamphlet lags behind current food safety (`hugo/content/merit-badges/cooking/counselor/_index.md:99`: `"the pamphlet lists eight major allergens and U.S. law now has nine; it keeps leftovers three days and the USDA says three to four; it rinses a roast and the USDA advises against washing raw meat"`). That saves me from wrongly failing a Scout who studied the pamphlet while letting me teach current USDA rules.
- Explaining adult supervision in plain English without Scouting jargon (`hugo/content/merit-badges/cooking/counselor/_index.md:29`: `"Registering only as a merit badge counselor doesn't make you one of the two, and it isn't enough to stay overnight at a campout"`). I took Youth Protection Training, and I still wouldn't have known that.
- Putting the hard limits right at the top of every requirement page (`hugo/content/merit-badges/cooking/counselor/req1/index.md:11`: `"**You can't ask for:** definitions of the four safety words, a list of cooking temperatures from memory, the names of bacteria, or a first aid card."`). That gives me a clear standard before my kitchen habits take over.

## Blind spot, set aside
- Wanting the Scout to know safe internal cooking temperatures from memory in 1c and cook from scratch instead of using boxed mixes or cereal in 4d — the requirement as written is the standard, not my kitchen bar, and the guide rightly blocks adding rigor (`req1/index.md:11`, `req4/index.md:11`).
- Wanting the Scout to demonstrate knife handling or cooking methods in 3a instead of just talking through them — requirement 3a says "Discuss," and requiring a demonstration would add to the requirement (`evaluating-requirements/index.md:15`).
- Wanting to require the Scout to get my sign-off on their menus before they cook — as `req4/index.md:35` and `req5/index.md:93` point out, the requirement text doesn't mandate pre-approval, so I can't hold up a sign-off for it.

## Still unanswered
- What does signing off actually look like—does the Scout bring a paper blue card, do I use Scoutbook, and what do I hand back when the badge is done?
- If the Scout hasn't talked to their Scoutmaster yet, do I wait to meet with them or go ahead with the first session?
- When I adjust requirement 5 for a local fire ban (`req5/index.md:78`, `"Write down what you agreed and why, so the next counselor knows"`), where do I write that down so another counselor will actually see it?
