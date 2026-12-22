# Hank Albrecht (veteran-counselor) on cooking

- Model: Claude Opus 5.6, Harness: claude
- Commit: c7374d99

## Verdict
This is the first Cooking guide I've seen that puts the note above requirement 1 where a new counselor can't miss it, and most of the rulings are as written, no more and no less. I'd use it. I'd hand it on once the two-hiker ruling is fixed, along with the re-cook rulings and the summer camp row.

## Findings

### 1. Two hikers don't make three to five · blocker
- Where: `hugo/content/merit-badges/cooking/counselor/req6/index.md:66` "Count it. The plan was for three to five, and 6d doesn't repeat the number."
- Hank: 6a says these meals "are to be consumed by three to five people (including you)", and 6d has the Scout serve from that same menu. Three means three, and this has a counselor signing off less than what's written.
- Change: "6d: Someone dropped out, and only two people hiked | Not met yet. 6a says the meals are to be eaten by three to five people, counting the Scout. The plan still stands; cook from it on another hike. Invite a spare person or two." If the owner wants to keep the lenient reading, mark it as a ruling for sign-off.

### 2. A late evaluation doesn't undo a cooked meal · major
- Where: `hugo/content/merit-badges/cooking/counselor/req4/index.md:93` "If nobody did, they can cook another meal from the plan and ask."; `hugo/content/merit-badges/cooking/counselor/req5/index.md:100` "If not, the Scout cooks one and asks."
- Hank: The text says "after each meal", and it doesn't say how soon, so asking Mom on Tuesday about Sunday's dinner is still after. The camp row is also muddled: if none of four meals was evaluated, cooking "one" doesn't cover "each".
- Change: For both rows: "The text says after each meal, not how soon. Have the Scout go back and ask people who ate it, about each meal that was missed, then judge it too. Sooner works better, because people forget."

### 3. The summer camp row misses the usual trap · major
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:115` "The menus have to be planned around what the camp commissary has."
- Hank: What I see at camp is a printed menu and a box of food handed to every patrol, and the Scout cooks it. That Scout never planned a menu, found recipes or worked out a per-person cost, so 5a and 5b aren't done.
- Change: Add: "Cooking the camp's printed menu isn't enough. The Scout plans the menu (5a), works out recipes, amounts and cost (5b), and talks it over with you (5c). Ask the camp for its food list ahead of time."

### 4. Nothing on copied or shared menus · major
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:98` "Fine for menus, lists, costs and the activity log."
- Hank: Ten Scouts leave an MBU with the same nine meals on the same worksheet, and this row calls that fine. The format is fine, but the planning has to be the Scout's own.
- Change: Add a row: "Several Scouts bring the same menu | Each Scout plans their own (7.0.3.2). Using a template or swapping ideas is fine. Ask 'Why did you pick this one, and who is it for?' If they can't say, it isn't their plan yet."

### 5. Four camp meals in one day · major
- Where: `hugo/content/merit-badges/cooking/counselor/req5/index.md:97` "Breakfast food at another time of day is still the planned breakfast."; `hugo/content/merit-badges/cooking/counselor/_index.md:114` "Requirements 4 to 6 won't fit in a day"
- Hank: One page says it won't fit in a day and the other explains how to make 5 fit. A merit badge mill will quote the second one, and I'd argue it at a roundtable, because the text says two breakfasts, not pancakes at 3 p.m.
- Change: Pick one reading and mark it as a ruling. My suggestion: "5d: One day, all four meals | The text sets no number of days, but it does ask for two breakfasts. That normally means two mornings, on one trip or two."

### 6. The official note is quoted in pieces · major
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:41` "Menus for 4, 5 and 6 "must not be repeated"."; `hugo/content/merit-badges/cooking/counselor/req4/index.md:62` "Change one. The official note says menus must not be repeated."
- Hank: Counselors will refuse meals on the strength of three quoted words, and the note isn't in the site's requirement data, so I couldn't check it (**unverified**). I can't tell whether it bars the same lunch twice within requirement 4, or only reusing a menu across 4, 5 and 6.
- Change: Quote the whole note word for word in a block on the overview, link to it from 4, 5 and 6, and make the `req4` row match what the full sentence says.

### 7. "Isn't legal" and "the camp doesn't allow it" are different · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req5/index.md:81` "A fire ban, or a camp that doesn't allow fires"
- Hank: The note as quoted lets a counselor adjust "to meet the law". A camp's house rule may not be law, and this row puts both under one heading.
- Change: Split it: "A fire ban | …the official note lets you adjust the requirement to meet the law…" and "A camp that doesn't allow fires | Ask whether charcoal is allowed, or cook that meal somewhere else. The note covers the law, not a camp's preference."

### 8. All seven allergens, or examples? · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req1/index.md:46` "They know the seven foods in the text and that some hide under other names"; line 88 ""Such as" makes them examples"
- Hank: One line expects all seven, and the other calls them examples and never says met or not met. The requirement asks how to **identify** allergens on a label, not for a list from memory.
- Change: Line 46: "They can explain how they'd find common allergens like the ones in the text, with the list in front of them if they like. Some hide under other names, such as whey for milk; teach that." Line 88: end with "Not met yet until they can explain it for more than one."

### 9. "Such a snack" gets a ruling at camp but not on the trail · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req5/index.md:42` "Mixing trail mix is preparing it; handing out granola bars isn't."; `hugo/content/merit-badges/cooking/counselor/req6/index.md:34` "**two meals and the snack,** prepared and served by the Scout"
- Hank: Both requirements say "prepare", and the trail is where the granola bars come out. A counselor who reads only page 6 will rule differently from one who read page 5.
- Change: Add to requirement 6: "6d: Granola bars for the snack | Handing them out isn't preparing. Trail mix they mixed and bagged at home, then served on the trail, is."

### 10. Extra conditions in 7a · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req7/index.md:35` "Three careers, if the Scout can say how they differ."; line 38 "An honest "no", with a reason, is a full answer."
- Hank: The verb is *identify*, and naming three does it. Saying how they differ is a good question, but as an "if" it adds to the requirement, and so does requiring a reason for the "no".
- Change: Line 35: "Three careers. Suggest looking wider: dietitian, food scientist, health inspector, food writer." Line 38: "An honest "no" is a full answer. Ask why, to keep the talk going."

### 11. "Mom did the frying" stops short · minor
- Where: `hugo/content/merit-badges/cooking/counselor/req4/index.md:88` "Then the Scout hasn't cooked that part."
- Hank: So does the meal count or not? A new counselor needs the ruling, especially since line 41 lets an adult "take over if something isn't safe".
- Change: Add: "Not met yet for that meal, and frying doesn't count as one of the five methods. The Scout cooks it again, or another meal from the plan. An adult stepping in for a moment of danger doesn't undo the meal."

### 12. Undercooked meat can go back on the heat · minor
- Where: `hugo/content/merit-badges/cooking/counselor/_index.md:97` "Undercooked meat is different: it's thrown out, and that meal is cooked again."
- Hank: If a Scout cuts a burger, sees pink and puts it back on the stove, that's good cooking. As written, this throws out the food and the credit.
- Change: "Undercooked meat is different. If they catch it, it goes back on the heat until it's safe, and the meal counts. If it can't be made safe, it's thrown out and that meal is cooked again."

## What worked
- The note most counselors miss is up front: "It binds as much as the requirements do, and it's easy to miss." (`_index.md:39`)
- The methods table settles arguments I've had for years, and it wasn't in my binder: "Not on the list of ten. The food counts; the method doesn't." (`req4/index.md:77`)
- "You can't ask for" at the top of each page stops the counselor who adds requirements: "a new or difficult recipe, meals cooked in one day or in a row, printed or typed menus" (`req4/index.md:11`)

## Blind spot, set aside
- Camp cooking in a backyard (`req5/index.md:93`) isn't camp cooking to me. — 5d says only "in the outdoors", and a counselor can't add to that (10.1.2.0).
- I'd want an overnight for requirement 6. — The text says "trail hike or backpacking trip", so a day hike meets it.
- I'd ask for receipts and a photo of every plate. — No requirement asks for either; 4e asks for an adult to verify the meal.
- I'd rather do 1b across a table than on video. — The site's general page allows *show* on live video.

## Still unanswered
- Does the dessert in 4 need its own cost? The guide covers its recipe (`req4/index.md:64`) but not its price.
- Can two Scouts in one patrol each cook a different breakfast on the same morning, for half the patrol each, and both count it?
- When a doctor or dietitian has set how a Scout eats, `_index.md:134` says to "use that for 2c and 2d", but both name MyPlate. Does the talk still have to tie back to it?
