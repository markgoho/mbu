# Dana Reyes (new-subject-expert) on cooking

- Model: Gemini, Harness: agy
- Commit: d1e7d10a
- Expertise: Executive chef and ServSafe-certified culinary instructor with fifteen years in commercial kitchens.

## Verdict
I'd use this guide tonight and hand it to another new counselor without hesitation. Every food-safety gap from the first draft is fixed, the distinction between the requirement text and the site's judgment calls is clear, and the session plan tells me what to put on the table before the Scout arrives. The only piece still missing for a first-time counselor—how blue cards and Scoutbook work—is reasonably parked in a site-wide issue rather than stuffed into Cooking.

## Findings re-checked
- **D1** (with H12): **resolved** — `_index.md:107` now separates catching undercooked meat and putting it back on the heat from serving unsafe meat.
- **D2**: **resolved** — Moved to `#363` for the shared counselor pages; that makes sense because blue cards and Scoutbook aren't specific to Cooking, though a new counselor still needs that page once it lands.
- **D3**: **resolved** — `req1/index.md:67` specifies a leak-proof bag in cold water changed every 30 minutes, and `req1/index.md:71` puts all chicken and turkey (including ground) at 165°F and adds egg dishes at 160°F.
- **D4**: **resolved** — `req6/index.md:56` drops the blanket label rule for hard cheese, keeps soft cheese and fresh meat out, and gives me the right safety question ("When will you eat it, and how hot will it be?").
- **D5**: **resolved** — `req3/index.md:50` reads "enough oil to coat it," and since the official pamphlet defines pan frying with a minimum of oil, keeping sautéed dishes in that bucket is consistent with the badge's source.
- **D6**: **resolved** — `req1/index.md:68-69` adds both `Eggs` and `Dairy` rows to the 1c reference table.
- **D7**: **resolved** — `req4/index.md:74` states clearly that the method table is "this site's readings, kept close to the list."
- **D8**: **resolved** — `req2/index.md:24` separates calorie-dense liquid oils from solid fats and tropical oils (coconut, palm) high in saturated fat.
- **D9**: **resolved** — `_index.md:88` says plainly that talking with the unit leader "comes first (7.0.0.3, 7.0.3.0)."
- **D10**: **resolved** — `_index.md:89` and `_index.md:91` now flag the clean towel (1b), food package (1e), and Nutrition Facts label (2e) right in the session plan.
- **D11**: **resolved** — `req2/index.md:107` adds the row catching Scouts who add fiber and sugar on top of Total Carbohydrate.
- **D (open)** (with H7): **resolved** — `req5/index.md:78` tells me to email the Scout what we agreed and why, copying a parent and the unit leader, and `req5/index.md:79` clarifies that the adjustment covers local law, not preference.

## Findings

### 1. New 1c rows split fridge vs. cooler between eggs and dairy · polish
- Where: `hugo/content/merit-badges/cooking/counselor/req1/index.md:68-69` `"Eggs | In their carton, in the fridge. Throw out cracked ones."` and `"Dairy | Kept cold, on ice in a cooler. Check the date."`
- Dana: Both facts are right, but writing eggs as fridge-only and dairy as cooler-only skips half of "stored, transported" for each—eggs travel in a hard case in a cooler, and dairy starts in the fridge. It's a quick tweak so a skimming counselor has both home and camp covered in one glance.
- Change: Update line 68 to `"Eggs | Kept cold (40°F or below), in their carton in the fridge or a hard case in a cooler. Throw out cracked ones."` and line 69 to `"Dairy | Kept cold, in the fridge or on ice in a cooler. Check the date."`

## What worked
- Quoting the note above requirement 1 in full (`hugo/content/merit-badges/cooking/counselor/_index.md:40-48`) and linking to it from requirements 4 and 5. Now I can see the exact rule on repeating menus and fire bans instead of piecing it together.
- Adding the medical-diet guidance for requirement 2 (`hugo/content/merit-badges/cooking/counselor/_index.md:144`: `"If a doctor or dietitian has set how they eat, that plan comes first: in 2c and 2d, talk about how the MyPlate groups fit around it."`). That keeps a counselor from contradicting a Scout's physician while still meeting the requirement.
- Clarifying the parent-help boundary in 4d (`hugo/content/merit-badges/cooking/counselor/req4/index.md:90`: `"Draining a heavy pot, or stepping in for a moment of danger, doesn't undo a meal."`). That's practical kitchen sense and prevents an overly harsh fail.

## Blind spot, set aside
- Wanting to require a Scout to verify safe internal temperatures with a food thermometer on every meat dish in 4d, 5d, and 6d — `req1/index.md:71` rightly includes the safe temperatures as cooking reference while noting `1c` doesn't ask for them, and the meal requirements don't mandate a thermometer check.

## Still unanswered
- What signing off actually looks like on a blue card or in Scoutbook (tracked in `#363` for the shared counselor hub).
