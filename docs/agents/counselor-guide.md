# Writing a counselor guide

A counselor guide tells a merit badge counselor, for one badge, what each requirement asks for, what it's reasonable to expect, and what to do in the situations that come up. The reference guide is Personal Management: `hugo/content/merit-badges/personal-management/counselor/`. When this doc and that guide disagree, the guide wins; fix this doc.

The reader is an adult volunteer, often a subject expert new to counseling, reading the night before a session or mid-session on a phone. Every page serves one decision: **met, or not yet**.

## Steps

### 1. Find where the guide lives

Run `scripts/guides-dir.sh <badge>`. It prints the repo that holds the badge's guide:

- **This repo:** the guide is free (Eagle-required badges, and Cybersecurity). It goes in `hugo/content/merit-badges/<badge>/counselor/`.
- **The private repo, `markgoho/mbu-guides`:** every other guide is paid (#365). It goes in `guides/<badge>/counselor/` there, and so does everything that quotes it: reviews, triage and rulings. Nothing from it goes in this public repo: not a file, a commit message, a PR, an issue or a preview channel. The pre-push hook (`scripts/check-paid-guides.sh`) stops guide and review files, but it can't read a PR body.

Below, "the guide's folder" is that `counselor/` folder. A paid guide has no images for now, because ImageKit URLs are public.

The step is done when you know the guide's folder.

### 2. Read the sources

- The official requirements: `hugo/data/merit-badges/<badge>.json`. Read every path and its exact text. The verbs (*discuss*, *explain*, *show*, *prepare*, *do*) set the bar; `hugo/content/counselors/evaluating-requirements/` says what each one asks for.
- The Scout's guide, `hugo/content/merit-badges/<badge>/guide/`, if it exists. It tells you what the Scout has been told.
- The badge's page on scouting.org and its official digital guide. Look for notes outside the numbered list: our data file can lack them, and they bind. Cooking and Cycling both have one above requirement 1.
- The Guide to Advancement topics you cite. Cite a topic number only if you have checked it. The section PDFs are at `https://filestore.scouting.org/filestore/pdf/gta-section-7.pdf` (merit badges) and `gta-section-4.pdf`; read them with plain `pdftotext`, because `-layout` mixes the columns. Otherwise leave it out and say it's unverified in the PR.
- A source you have opened for every current fact: a law, a price, a safety rule, a count. Don't write one from memory. The [Guide to Safe Scouting](https://www.scouting.org/health-and-safety/gss/gss01/) backs the leadership, registration and buddy rules.

scouting.org can be read with `curl -L` (pages move, and the old address redirects). If a page is refused or comes back empty, send a Safari User-Agent and browser `Accept` and `Accept-Language` headers.

The step is done when you can name, for every requirement, its verb, any clock (a span of days or weeks), and anything the Scout makes or keeps.

### 3. Write the overview, then one page per top-level requirement

Use the page anatomy below. Write every requirement page before reviewing any of them.

Run `bun run guides:dev`: it serves the free and the paid counselor guides on :1315. The step is done when it builds and every top-level requirement has a page.

Then read the pages once as the counselor, against this list. Each line is something reviews keep finding:

- **The whole bar is in the expectation**, with its number ("at least two steps", "all eight"). A Situations row never holds a stricter or looser bar, and "a few" or "each" is never the only count.
- **The same question gets one answer** on the overview, the requirement page and the glance line.
- **What to have ready covers what each page asks for.** If a page needs eight samples, the list says eight.
- **The Scout keeps the choice** where the text says ONE of the following. The plan asks; it doesn't assign.
- **The plan says when the Scout learns** the parts they'll explain, not only when they're asked.
- **Partner work:** who takes the product home, and what each Scout still does alone.
- **A safety or privacy rule is on the page where it's needed**, as well as in Watch-outs.
- **Situations rows open with the answer:** "Not yet", "Fine" or "Your call".
- **Plain words count** where the text asks for an idea. Never hold a Scout up for a term the text doesn't print.

### 4. Review with the four personas

With `bun run guides:dev` running, run `scripts/capture-pages.sh <badge>`, then `scripts/persona-review.sh all <badge>`. To match the earlier rounds' models, run them one by one: Dana with `agy`, Hank and Theo with `claude`, Ines with `or`.

The step is done when four reviews are in `docs/research/persona-reviews/raw/`, or for a paid guide in `reviews/raw/` in the private repo.

### 5. Triage, fix, recheck

Follow "Responding to a round" in `docs/agents/persona-review.md`. Write the triage file, fix, and rerun each persona with `PREVIOUS` and `TRIAGE` set. Stop when a recheck brings only minor findings that you've fixed, or after two rechecks, whichever comes first. List any finding still open in the PR body, beside the rulings.

For a paid guide, the triage goes in `reviews/` in the private repo, and open findings go in `rulings/<badge>.md`.

The step is done when the last recheck's findings are fixed, decided in the triage, or listed as open.

### 6. Get rulings signed off, then merge or release

A **ruling** is any line that changes what a counselor may accept or require: each "Reasonable to expect", each "You can't ask for", and each Situations answer that says met or not met. - **A free guide:** list every ruling in the PR body, in plain words, and get the owner's explicit OK before merging. The step is done when the owner has approved them and the PR is merged.
- **A paid guide:** list every ruling in `rulings/<badge>.md` in the private repo, then push to its `trunk` without waiting. The guide is **unreleased**. The owner approves the rulings later, and only then does the badge's slug go in `released.txt`. The step is done when the guide and its rulings are pushed. A released guide is published by the private repo's workflow (`api/docs/adr/0008-paid-guides-from-a-bucket.md`).

## Page anatomy

### Overview: `counselor/_index.md`

Copy the front matter from Personal Management's `_index.md`, including the `cascade` block, and change the badge. Then, in order:

1. **Lede.** Say whether the badge is Eagle-required and what shapes the sessions (a clock, a project, a skill shown in person).
2. **Watch-outs:** never one-on-one, privacy, no advice, safety. Keep only the ones that apply. They come early, because they stop harm in the first session.
3. **What sets the schedule.** Use `mbc/split` cards only for a real comparison, like Personal Management's two clocks; list the Scout's choices (do ONE, do THREE) as `mbc/qa` rows.
4. **A plan that works:** `mbc/timeline` rows, `When | Title | text`.
5. **Requirements at a glance:** `{{< mbc/glance >}}`. It lists the pages and reads each page's `glance` line.
6. **Judgment calls:** an `mbc/qa` table for events, prior work, group instruction, age 18, and the badge's own cases.
7. **Different Scouts:** younger, quiet, older, special needs.

### Requirement page: `counselor/reqN/index.md`

Front matter: `title` (what the requirement is about, in plain words), `group_title` (its group in the side menu), `req_number`, `description` (one sentence for search), `glance` (the bar in one sentence, for the overview), `weight`.

Then, in order:

1. **Lede:** one or two sentences, and only if they say something the blocks don't. The layout puts "Requirement N of M" at the foot of the page, not under the title.
2. **You can't ask for:** one bold-lead line naming what counselors wrongly ask for, when there's a real risk of it.
3. **The blocks:** see the next section.
4. **What to listen for:** `mbc/qa` rows, when the requirement is a list of named things.
5. **Words that come up:** `mbc/terms`, only when the Scout's explanations lean on a set of terms.
6. **Situations:** one `mbc/qa` table, `Situation | what to do`. Write rows for the cases a counselor actually meets: thin answers, the wrong format, a worksheet, a parent's note.
7. **Footnotes:** `mbc/footnotes`, only when the page departs from the official wording.

### Choosing blocks

`{{< mbc/expect path="2.a" >}}` shows the official text beside its expectation. A top-level path is the **stem**: its label reads "For all of N".

- A sub-requirement gets its own block when its expectation says something its text doesn't. Personal Management's 1a–1c, 2a–2d, 3a–3h, 4a–4e and 7a–7e are examples.
- When the sub-items are short, or the expectation would only restate them, use one stem block with its children shown. Add bullets only for the sub-items that add something (req8, req9).
- When the sub-items are a list of named things (5a "Common stocks"), use a stem block with its children shown, then a "What to listen for" table (req5, req6).
- When the stem's text is only "Do the following:", leave the stem block out (req2, req10). If it also carries a note, show it, with `children="false"` (Family Life 6).
- Use `children="false"` on a stem whose sub-items get their own blocks.

In a block, the expectation says what a reasonable Scout shows, in a sentence or a few bullets. Bullets for sub-items lead with the bold id (`**8c**`). End the block with a conversation opener when there is a good one: its own paragraph, `**Ask:** "…"`, open-ended, never yes/no. An Ask goes only on a requirement whose verb asks for a conversation or an explanation (*discuss*, *explain*, *describe*, *tell*), so it never implies more than the text asks. Situations rows about one sub-requirement start with its id (`4e2: …`) and run in requirement order. Past ten rows, split them under `###` headings that carry the id (`### 7c: Which hours count`) and drop it from the rows. Facts to look up go in `mbc/terms`, not `mbc/qa`, so they don't read as rulings.

## Rules for what you write

- **As written.** The requirement text is the requirement: read its structure. Its instructions and limits bind ("Provide prices from at least two different price sources", "a project on paper, not a real-life project"). Sentences that list ways to do an instruction are means, not extra requirements (1c2's "Call around; study ads. Look for a sale…" are ways to comparison shop). An expectation never adds to the requirement or takes away from it. If the text says "ways", two or more ways meets it. If it lists examples, they're only examples.
- **Process steps are the counselor's call.** Approval before an activity, who approved it, and the order of steps are written as "Your call. The text expects X. If you'd have approved it, you can accept it", never as a flat "doesn't count" (Hiking 4). Three things stay firm: Scout safety; the work itself, including a plan, a baseline or a record that had to exist first, and any number or time span in the text; and an approval that belongs to someone else, such as a landowner or the patrol leaders' council.
- **Hedge a strict reading.** Where the text is vague and the guide's own reading goes against the Scout, write the expectation, label it "this guide's reading", and add one light clause on when a counselor could reasonably accept the work. Communication 7a is the example: the text says "your local newspaper" without defining it, so a letter to the school newspaper isn't a flat "not met". Never hedge the text's own words (numbers, time spans, verbs, named limits), safety and safeguarding, or an approval that belongs to someone else. A hedge covers work that was done and does the job; it never gives credit for work not done.
- **Footnote every departure.** When the guide tells a counselor to take something other than what the official text says, because the sources conflict or the text has a slip, put `{{< mbc/fn "1" >}}` where the guide says so and a `{{< mbc/footnotes >}}` row at the end of the page: the official words, how we read them, and why, with the source. The official text itself is never edited. A choice between readings of a vague text isn't a departure: "this guide's reading" is enough.
- **Say when it's a reading.** Where the text is vague and you had to choose, write "this guide's reading", so the counselor can tell it from the requirement.
- **The verb decides the form.** *Discuss* is a conversation with you and *tell* is said to you, so a worksheet alone doesn't meet either (7.0.4.8). *Explain* and *describe* can be spoken or written, in the Scout's own words. *Written* means written, even for a Scout who would rather talk. *View*, *watch*, *read* or *attend* on its own asks only that it happened: the Scout's word meets it. Its block gets no Ask line and no "if they can say…". Ask for an explanation only where the requirement's own verb asks for one.
- **Recordings, AI and online meetings** follow Guide to Advancement 5.0.8.0 (December 2026). *Demonstrate* means physically doing it, ideally in front of the counselor. When that isn't possible, a recording counts if it was safe to do and film, the skill is done correctly, and every essential part can be seen. The Guide doesn't say this about *show*, so there it's the counselor's call. AI and grammar tools may assist with written requirements if the Scout discloses it and the final work is their own original work. For *attend a meeting*, going online needs the counselor's approval first and should be extremely rare. Don't write that a recording never counts for *demonstrate*, or that Scouting has no rule on AI.
- **The family's privacy.** Ask for the Scout's work, not the family's income, records or accounts.
- **No advice** on products, investments or providers. You're judging the Scout's explanation.
- **Safeguarding Youth** (Youth Protection until the 2026 Guide to Safe Scouting). Never one adult alone with one Scout, in the text or in images. A session with one Scout needs a parent or guardian present; with two or more, two registered leaders (7.0.3.1). A buddy or "another adult" isn't enough. Registering only as a merit badge counselor doesn't make someone one of the two leaders. Every message or call includes the Scout's parent or guardian, or another registered leader. Where a page can surface something personal, include the reporting row from Personal Management's overview.
- **Accuracy.** Subject facts must hold up to Dana, a professional in the field. Name the specific thing ("the named beneficiary", not "the family").
- **Images** only when they help a counselor decide, placed after Situations. Use `mbc/image` with `images.json`, feature Maya, and keep image files out of git (ADR 0001).
- **Links.** Link to the overview by its full path, `/merit-badges/<badge>/counselor/#judgment-calls`, never `](../#judgment-calls)`: the relative form renders to the badge page, where the anchor doesn't exist (#419).
- **Style.** Short sentences, plain words, no icons in the article. Cite Guide to Advancement topics in parentheses, `(7.0.3.3)`.
