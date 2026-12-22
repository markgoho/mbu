# Dana Reyes (new-subject-expert) on personal-fitness

- Model: Gemini (Medium), Harness: agy
- Commit: effced74
- Expertise: Clinical exercise physiologist and certified strength and conditioning specialist (CSCS) with 15 years in exercise testing and prescription.

## Verdict
I would use this guide for my first Scout—the clinical and exercise-science instincts are surprisingly sharp, especially around body privacy, BMI, and keeping medical advice out of counseling. I would hesitate to hand it to another brand-new counselor without a quick briefing, because it never explains what a blue card or Scoutbook is or when I actually sign off requirements. Fix the onboarding gaps and put the pre-exercise safety check on the testing pages, and it's ready to pass on.

## Findings

### 1. No explanation of how or when to sign off (blue card, Scoutbook, partials) · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:92` "A one-day event or a week at camp | Neither can hold 12 weeks. Expect a partial, on the blue card or in Scoutbook (7.0.3.3)."
- Dana: I have never seen a blue card or logged into Scoutbook, and neither this guide nor the linked Evaluating Requirements page tells me what a "partial" is or what I physically sign after session one versus week 12. Walking into my first meeting without knowing what paperwork to expect or hand back is exactly how I'd embarrass myself.
- Change: Add a short "Signing off" block under `## A plan that works` (or link to a general counseling page that explains it): "Sign off requirements as the Scout finishes them—on their blue card (the troop's paper merit badge record) or in Scoutbook (Scouting America's online tracker). Signing some requirements now and leaving the rest for later is a **partial**; it stays good until the Scout turns 18. When the last requirement is met, sign the badge complete."

### 2. Pre-exercise safety screening is missing from the testing pages · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:34` "**Before anyone runs a fast mile,** ask the parent: \"Is there anything about hard exercise we should plan around?\" They don't have to tell you why. Chest pain, faintness or unusual trouble breathing means stop and get medical help. If someone collapses, call 911."
- Dana: A maximal-effort mile is the highest-exertion moment in this badge, and most kids will run it away from me since I can't require watching the tests. Burying the parent screening question and red-flag symptoms on the overview—and leaving them off `req4` and `req5`, which I'll actually open the night before session one—makes it too easy to forget to tell the parent and the Scout before they go test.
- Change: Add a short callout in `hugo/content/merit-badges/personal-fitness/counselor/req4/index.md` right above `## How to run each test`: "Before the Scout runs the mile, ask the parent: 'Is there anything about hard exercise we should plan around?' Remind both of them that chest pain, dizziness, faintness, or unusual trouble breathing means stop and get medical help."

### 3. Two-deep rule for two or more Scouts is unclear for a counselor-only adult · major
- Where: `hugo/content/merit-badges/personal-fitness/counselor/_index.md:29` "With two or more Scouts, two registered leaders are present (7.0.3.1). Registering only as a merit badge counselor doesn't make you one of the two ([Guide to Safe Scouting](https://www.scouting.org/health-and-safety/gss/gss01/))."
- Dana: If two kids from my son's troop ask to start together, I can't tell from this whether I need two *other* registered leaders in the room besides me, or if having each Scout's parent present covers it. I don't want to break Youth Protection rules on day one because I misread what counts as two-deep.
- Change: Spell out the practical setup in one sentence (verify against the Guide to Safe Scouting before publishing — **unverified**): e.g., clarify whether a merit badge counselor working with two Scouts needs two other registered leaders present or whether parents accompanying their own Scouts satisfies the rule.

### 4. Rejecting a non-consecutive 3-day food log adds to 5c and clashes with 7c · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req5/index.md:36` "5c: The three days weren't in a row | Not yet, on this guide's reading. It costs three more days. Two school days and a weekend day in a row show the most."
- Dana: Requirement 5c says "a period of three days"—not consecutive—and `req7` explicitly says the week 8 and week 12 food logs don't have to be in a row. Telling me to say "not yet" and make a kid redo a finished log over a rule that isn't in the text feels like adding to the requirement, right after the guide told me not to.
- Change: Replace with: `5c: The three days weren't in a row | The text doesn't say consecutive, so three logged days can meet it. Before they start, suggest two school days and a weekend day in a row—it gives a clearer picture for setting goals.` (And trim "This guide reads 'a period of three days' as three days in a row." from `req5/index.md:22`.)

### 5. Counting static stretching as both warm-up and flexibility is poor exercise physiology · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req6/index.md:68` "A warm-up counted as the flexibility part | Stretching the back, trunk or hamstrings can do both jobs, if the plan says so."
- Dana: Static stretching of cold muscles before vigorous exercise is outdated—it doesn't raise heart rate or muscle temperature, and it belongs in the cool-down once muscles are warm. The requirement text allows gentle stretching in 6a, so I won't fail a Scout for it, but I shouldn't be steered into endorsing cold stretching as a whole warm-up.
- Change: Replace with: `A warm-up or cool-down counted as the flexibility part | Allowed by the text if the plan names the back, trunk or hamstring movements. Steer the Scout toward light movement first and putting static stretches in the cool-down when muscles are warm.`

### 6. Injury guidance doesn't clarify whether a partial modified program still counts · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:59` "An injury | They stop, and a doctor or parent decides when to start again. If other parts of the program are still safe, they can keep those going and agree on changes with you."
- Dana: Suppose a Scout sprains an ankle in week 5, is out of running for three weeks, and keeps doing push-ups and nutrition while skipping the aerobic element—does that count as continuing the 12 weeks, or as a 2+ week interruption that resets the clock? I need to know whether a modified program has to keep an aerobic substitute (like swimming or an arm ergometer) to stay consecutive.
- Change: Add one sentence: "If they can safely swap in another exercise for the injured area (such as swimming or seated cardio) so all six parts continue, the 12 weeks keep running; if a required part has to pause for two weeks or more, the 12 weeks restart when they're cleared."

### 7. Back-saver sit-and-reach gives no repeatable zero point for home testing · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req4/index.md:44` "Back-saver sit-and-reach | One leg straight, the other knee bent. Reach slowly along the straight leg and hold. Measure each side."
- Dana: Families don't own a sit-and-reach box, and "measure each side" doesn't say from what landmark. If a kid records "14 inches" at baseline and "two inches past my toes" at week 4, we can't tell whether they improved.
- Change: Replace with: `Back-saver sit-and-reach | One leg straight, the other knee bent. Reach slowly along the straight leg and hold. Without a test box, measure inches short of or past the toes (or tape a yardstick to the floor with the heel at the 15-inch mark) the same way each time, on both sides.`

### 8. No "Ask" prompts on the three pages used in the first two sessions · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req6/index.md:14` "An outline of 12 weeks, built on their goals from 5 and what they're able to do. It has to have all six parts. One typical week plus how it gets harder is enough detail."
- Dana: Pages 1, 2, 3, 7, and 8 give me great **Ask:** questions, but `req4`, `req5`, and `req6`—the exact pages I'll use in my first two sessions—have none. I know how to write an exercise prescription for an adult, not how to draw a realistic 12-week plan out of a quiet 12-year-old without taking over.
- Change: Add one `**Ask:**` line to `req4`, `req5` (5b/5d), and `req6`—for example on `req6`: `**Ask:** "Looking at your normal week, which three days can you actually fit 20 minutes of hard movement into? What will you do when it rains or you have a lot of homework?"`

### 9. No guidance when week 12 is already over and one nutrition goal didn't move · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req7/index.md:89` "One goal moved and the other didn't | Look for any movement in week 8 or week 12: one more vegetable than before counts. If there's none, ask what got in the way, plan a few days, and log three more before week 12 is over."
- Dana: That fix only works if I catch it before week 12 ends, not when the Scout hands me the log at our final session in week 13. If they already finished week 12 with zero movement on the second goal, what's the standard—do they log three more days now, or does it trigger the eight-week reset?
- Change: Add one sentence to that row: "If week 12 is already over and neither the week 8 nor week 12 log shows movement on both goals, use the missed-log rule below rather than backdating a log."

### 10. "Three careers explored" doesn't say what's expected for the other two · minor
- Where: `hugo/content/merit-badges/personal-fitness/counselor/req8/index.md:14` "- **Three** careers explored"
- Dana: The guide is crystal clear on the six facts required for the one researched career, but it just repeats "Three careers explored" for the others. Does naming three jobs pass, or does the Scout need to explain what each one does?
- Change: Replace with: `- **Three** careers explored: the Scout can name three fitness-related careers and briefly say what each one does`

## What worked
- Calling out that body composition isn't an exercise (`hugo/content/merit-badges/personal-fitness/counselor/req3/index.md:70`: "Body composition | How much of the body is fat and how much is muscle, bone and everything else. It isn't an exercise; it's a result of activity, food, growth and genes.")—that catches a real conceptual tangle in requirement 3a and gives me a clean way to explain it to a kid.
- Warning me about the flawed official comparison charts (`hugo/content/merit-badges/personal-fitness/counselor/req4/index.md:53`: "They come from older studies, and a few figures in the boys' mile chart are out of order.") and the outdated official pamphlet (`_index.md:94`), both of which would have tripped me up in my first session.
- Flagging that the official 12-week form omits nutrition (`hugo/content/merit-badges/personal-fitness/counselor/req6/index.md:55`: "The official form has boxes for exercise and none for nutrition, so agree on where that goes.")—preventing a week-12 disaster on day one.

## Blind spot, set aside
- Passing requirement 7b on a one-second mile improvement even if strength and flexibility got worse (`req7/index.md:28`, `req7/index.md:74`) feels far too thin to me clinically — set aside because the current requirement text dropped "in each one", and adding a multi-area improvement bar would be adding to the requirement.
- Letting a 12-week plan include strength training only once a week without specified sets, reps, or progressive overload (`req6/index.md:26`, `req6/index.md:44`) feels under-dosed — set aside because requirement 6c specifies no frequency or loading scheme, and the Scout's plan only has to meet the text.
- Accepting self-timed, unwitnessed baseline and final fitness tests (`req5/index.md:32`) makes me nervous about measurement validity — set aside because the requirement doesn't require a witness or counselor-administered testing.

## Still unanswered
- If I pause the food log because a Scout shows signs of disordered eating (`_index.md:44`), what happens to requirements 5c and 7c—do we simply wait until their doctor clears them, or is that a case for the council advancement committee?
- What is the "council advancement committee" (`_index.md:105`), and how do I tell a family to reach them if a Scout with a disability needs an alternative requirement?
- When the Scout emails me to start, what should I ask them to bring to our first session (and should I send them the requirement 1 questions ahead of time)?
