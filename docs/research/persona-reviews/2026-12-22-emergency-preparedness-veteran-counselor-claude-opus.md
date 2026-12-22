# Hank Albrecht (veteran-counselor) on emergency-preparedness

- Model: Claude Opus 5.6, Harness: claude
- Commit: fcb1f7ba

## Verdict
I'd use this, and I'd hand it to a new counselor once a few rulings are fixed. It's fast, it knows where Scouts get stuck, and it mostly holds to as written, no more and no less. Where it slips, it's letting the pamphlet or a kindly shortcut overrule the requirement text.

## Findings
### 1. The grandparent's kit isn't for "your home" · blocker
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req2/index.md:81` "It says "a family disaster kit". A close relative's is reasonable to accept."
- Hank: You stopped quoting too soon. 2c says "a family disaster kit for sheltering-in-place and for evacuation of **your home**", so a kit across town doesn't meet it unless the Scout lives there.
- Change: "Not met yet, unless the Scout lives there too. The kit is for "evacuation of your home". They can use what they learned to put one together at home from what's in the house."

### 2. Last year's family plan can't cover 2a by itself · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/_index.md:112` "A family plan, a kit or a drill from last year can count."
- Hank: 2a is a meeting about "the situations on the chart you created for requirement 1(b)", and your own page says "after the 1b chart is done". A plan made before the chart existed can't have done that.
- Change: "A kit or a fire drill from last year can count. An old family plan is a good start for 2a, but the family still has to meet and go over the 1b chart. Work from before the Scout joined Scouts BSA doesn't count (7.0.0.0)."

### 3. A practice mobilization refused on the pamphlet's say-so · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req8/index.md:74` "Not met yet. The pamphlet says a practice mobilization can be part of the project but doesn't qualify by itself."
- Hank: Your overview says "Go by the requirements. Use the pamphlet for the facts", and here the pamphlet is the only reason given for a refusal. 8d says "a practice exercise", so show me why the calls alone fall short of that text.
- Change: Rest the ruling on 8d: "Phone calls alone test the plan in 8b. 8d asks for an emergency service project, so there has to be some service, real or practiced. Add something to do on arrival." If the text won't carry that, make it the counselor's call.

### 4. An old First Aid stretcher accepted without seeing it · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req6/index.md:48` "It can be one of the two if you're satisfied the Scout remembers how (4.2.3.6)."
- Hank: The verb is *show*, and your overview says "You watch it" for all of 4, 5 and 6. First Aid 10e asks for 25 yards with a presumed unconscious person, which isn't an exact match, and your overview says only exact matches carry over.
- Change: "They can use the same kind of stretcher, but they show it again here. The two requirements look alike and don't match exactly (4.2.3.6)."

### 5. "With a job to do" isn't in 8d · major
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req8/index.md:37` "The Scout takes part, with a job to do, in an emergency service project."
- Hank: The words are "take part". I agree that filing out in a fire drill isn't service, but that's because of the word *project*, not because the Scout lacked a title.
- Change: "The Scout takes part in an emergency service project." Then at line 73: "Filing out with the class is following a drill, not taking part in a service project. Helping to run it is."

### 6. Asking for the reasons in requirement 4 · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req4/index.md:14` "and says why it keeps them safe"
- Hank: The requirement says "Show how you could save a person". A Scout who does all four safely and says nothing has met it.
- Change: "The Scout acts each one out with props and someone playing the victim, staying out of danger throughout. If you can't tell whether a step was safe, ask."

### 7. The Morse line reads as if SOS can be required · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req5/index.md:11` "Morse code beyond SOS"
- Hank: Nothing in 5 mentions Morse at all. A new counselor will read this as permission to test SOS.
- Change: "Morse code, SOS included. It's one way to signal, if the Scout picks it."

### 8. Does the counselor see the 2c checklist or not? · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req2/index.md:9` "The Scout brings back the drawing and the checklist, and tells you about the rest."
- Hank: The overview puts the kits under "You take the Scout's word". Only 3a says to present a completed checklist; 2c says to use one.
- Change: "The Scout brings back the floor plan and map, and tells you about the rest. The kit checklist is handy for the talk, but 2c doesn't ask them to hand it in."

### 9. The same muddle over the service pack · minor
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req8/index.md:67` "A photo or a list is fine. They still explain what's in it."
- Hank: That sounds like one or the other is owed. 8c asks them to prepare or inspect the pack and explain it.
- Change: "Fine. They can explain the contents without it. A photo or a list helps, but you can't require one."

### 10. 3b approves plans, not outings · polish
- Where: `hugo/content/merit-badges/emergency-preparedness/counselor/req3/index.md:45` "Activities done before you approved them"
- Hank: Nobody has to go to the beach for 3b. This reads as if the family takes five trips.
- Change: "3b: Plans written before you approved the activities". Add to the 3b box: "The family doesn't have to do the activities. The plans are the requirement."

## What worked
- It gets the hardest *show* question right: "where the rescue is mostly a phone call, acting out the call is the rescue."
- This one wasn't in my binder, with the regulation cited: "Showing one from a boat when nobody is in danger is against federal rules".
- "You can't ask for" at the top of every page catches the counselor who adds requirements before they start.

## Blind spot, set aside
- I'd want a parent's note for the family meeting and the fire drill — the text asks for a discussion with the counselor, and the Scout's word is enough.
- I'd rather see 4, 5 and 6 in person than on video — the site's general page accepts live video for *show*, so that's my preference.
- I'd make them finish First Aid before starting — requirement 9 sets no order, and the guide says so.

## Still unanswered
- 8b says "your troop". What does a Scout in a crew or a ship, or one with no active troop, write a plan for? 7c gets an answer on this and 8b doesn't.
- If a requirement can't be met as written because of a disability, the guide sends the family to the council advancement committee. Which topic in the Guide covers that? No number is given.
- I couldn't check 7.0.1.1, 7.0.4.3, 7.0.4.5, 7.0.4.12 or 9.0.4.0 from the pages I had, so those cites are **unverified** here. Has someone checked them against the current printing?
