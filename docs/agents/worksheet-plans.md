# Worksheet plans

A plan (`scripts/worksheet-plans/<slug>.ts`) says which answer space each requirement of a badge gets on its fillable PDF. The types are in `scripts/lib/worksheet-plan.ts`; use the short forms in `scripts/lib/worksheet-plan-fields.ts`. Read `geology.ts` and `personal-management.ts` before you write one. The repeated career and hobby requirements have shared entries: `careers()`, `threeCareers()`, `pickedCareer()` and `hobby()`.

## Commands

```bash
bun run worksheets                         # Rebuild every PDF; commit them
BADGE_SLUGS="camping" bun run worksheets   # One badge
bun run check:worksheets                   # What CI runs: the committed PDFs match the badge data
bun run worksheets --accept                # Record that the plans fit the current requirement text
```

When synced text changes under a plan, the check fails: review the plan first, then run `--accept`. A badge with no plan gets a guess from the requirement's verbs.

## Labels

- The PDF prints the official text above your fields. Never copy requirement text into a plan.
- Every label traces to the requirement's own words. Anything more says "(optional)".
- "Explain", "describe", "tell", "list", "compare": space with no optional mark. A Scout may still answer aloud.
- "Learn", "research", "find out", "identify": space for the findings, with no optional mark.
- "Discuss": `talk`, or fields marked "(optional)" and a "Discussed with counselor" tick.
- "Show", "demonstrate", "do", "make", "visit": a tick. A record of it is optional.
- "Write", "record", "keep a log", "make a chart": the space is the product. Make it big enough to use.
- Give each action the requirement asks for its own tick or space. A tick names the whole action with its limits, so that a Scout can't tick it after doing less: "Planted five or more", "Swam 150 yards continuously", "Cooked over a fire or an approved trail stove, with proper supervision".
- Where the text says "or", one space or tick holds the choice. Two unmarked boxes, or a row for each, make both look required.
- When a requirement names an outside code or list, check the current pamphlet for its items before you set the rows. Leave the rows unnamed if versions differ.
- A parent's own condition ("under supervision, do ONE of these") is one tick on the parent. It prints above "Choose 1".
- A tick must be true for every Scout who did the work. For "take photographs, if allowed", write "with any photos you got".
- `threeCareers(3, "9a")` names the option in the table's label, because the table can continue on the next page.
- Don't let a tick depend on someone else: "If you received a response: showed it to counselor".
- In a "do ONE of these" list, a field that lands on a new page must say which option it belongs to: "Drawing for your recovered species report".
- For health, family and money, ask for the least: a date and not the result, "leave out anything private".
- Row counts match the text: "at least five" gets five or a few more. Where the text sets no number, leave the rows unnumbered (`rows: 6`) so they don't read as a quota.
- A table column asks one question. Split what the text tells apart: sent and received, day and night.
- Don't fill in answers. "The three classes of rocks" gets three blank rows, not their names, unless the text names them.

## Starter prompts

`prompt` prints as "To get started (optional)". Most requirements that need thinking get one; simple ticks don't.

- It is a question that gives a Scout a way in: something to look at, remember, compare or guess first.
- It does not give the answer, or a list with the answer in it.
- It asks for no extra work: no "write three questions", no "mark on a map".
- It is true in every case the requirement allows (a video in place of a visit, the other choice), and it never suggests anything unsafe. It fits every Scout: no "on the way to school", "everyone at home" or "someone you know who became a citizen".
- It does not make a bad habit sound normal ("when you skipped a meal") or point to the wrong rule ("who has the hardest time stopping?" for who yields on a trail).
- Check the facts it implies. "Did it arrive on its own?" implied that self-sown plants are native.

Good: "Follow one mouthful of feed from start to finish. Where does it spend the most time?" Useless: "Think about what you learned."

## Layout

- Wide or long tables go in a `log`: landscape pages at the end. 14 or 15 short rows fill a page; 28 fill two. The rows are at least 1.6 lines high.
- Portrait cells narrower than about a quarter of the page hold only a few words.
- `lines`: 2 for a definition, 3 to 5 for an explanation, 6 or more for a plan, report or paragraph. Do not pad.
- `list: true` prints sub-requirements as a list above one shared set of fields. Use it when they are items of one table or one talk. `list: "plain"` leaves out the choice boxes, for a number in the text that counts something else (Citizenship in Society 9).
- `optionPages: true` makes one PDF per option. The rule: where a Scout picks one option, split if every option PDF is at least 4 pages shorter than the single PDF was before the split; otherwise don't. Build a draft both ways and compare the page counts. Give short names by path when an option's own title is long or repeats the badge name.
- `short: true` columns are for dates and amounts.

## Check a draft

```bash
OUT_DIR=/tmp/ws BADGE_SLUGS="<slug>" bun run worksheets --accept   # draft: writes only to OUT_DIR
```

It fails with a list when a requirement has no space. Render the pages (`pdftoppm -r 80 -png`) and look at every one for cramped cells, stranded fragments, half-empty pages and labels that read oddly under the official text.

To finish, run `BADGE_SLUGS="<slug>" bun run worksheets --accept`, then `bun run worksheets`, and commit the plan, `reviewed-text.json` and the PDFs. Have a fresh reviewer read the pages against the official text and this file before merging.
