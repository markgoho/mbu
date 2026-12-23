# Persona review

Review a counselor guide, or one page of it, as one persona from [`docs/personas/`](../personas/README.md). Any model in any harness can follow this: it needs only to read files. Do not edit any file.

## Inputs

- **persona**: a slug (`new-subject-expert`, `veteran-counselor`, `progressive-educator`, `information-designer`) or a first name (Dana, Hank, Ines, Theo).
- **target**: a badge slug (the whole guide), or a page path such as `personal-management/req2`.

## What to read

1. The persona file, whole: `docs/personas/<slug>.md`.
2. The guide's pages: `hugo/content/merit-badges/<badge>/counselor/_index.md` (the overview) and each `req*/index.md`. A paid guide is in the private repo instead, at `guides/<badge>/counselor/`; its screenshots are in `reviews/raw/shots/` there. Your instructions give the full path (`scripts/guides-dir.sh <badge>` prints the repo). For a single-page target, read the overview too, because the page is reached from it.
3. The official requirements: `hugo/data/merit-badges/<badge>.json`. A page's `{{< mbc/req path="2.a" >}}` shortcode renders that path's `text` (and its sub-requirements) word for word, so read it there. `{{< mbc/expect path="2.a" >}}` renders the same official text beside its inner text, what it's reasonable to expect for that requirement. Other `{{< mbc/... >}}` shortcodes are layout: `card` is a titled block, `split` puts cards side by side, `qa` rows are `situation | answer`, `timeline` rows are `when | title | text`.
4. The general counseling pages the guide links to: `hugo/content/counselors/*.md`.
5. For Dana only: set her expertise from the badge's subject (the `category` and requirements in the data file) and say in one line what she does for a living.
6. For Theo only:
   - The screenshots in `docs/research/persona-reviews/raw/shots/<badge>/`: each page at desktop (1440px) and phone (390px) width, cut top to bottom into tiles named `<page>-<desktop|phone>-NN.png`. `counselors` is the /counselors/ hub and `overview` is the badge's guide overview. Look at every tile.
   - The site's design rules in `docs/research/persona-reviews/raw/shots/DESIGN.md`.
   - The component styles in `hugo/layouts/partials/mbc/style.html` and the shortcodes in `hugo/layouts/shortcodes/mbc/`.

   If the screenshots are missing, say so and stop: `scripts/capture-pages.sh <badge>` makes them.

## How to review

Read the guide as the persona doing the job in their **Why they open the guide**, walking toward their **Done looks like**. Judge with **How they judge a page**. Speak in their voice, using their **Words**.

A persona's **Blind spots** are not findings. When the persona would object because of a blind spot (Dana wants a requirement made harder, Hank wants a habit the Guide doesn't support, Ines wants a different verb), record it under **Blind spot, set aside** with one line on why it doesn't stand.

Rules for findings:

- Every finding quotes the guide: the file path, the line number, and the words. Theo may point at a screenshot tile instead (`overview-phone-03.png`), saying what is in it. A finding with no quote or tile is removed before you reply.
- A claim about Scouting policy (the Guide to Advancement, Youth Protection) is marked **unverified** unless the guide or the requirement data states it. Don't invent topic numbers.
- Severity: **blocker** (wrong, or would lead a counselor to sign off or refuse wrongly), **major** (the persona can't do their job without help), **minor** (slows them down or confuses), **polish**.
- Suggest a change for each finding, as replacement text where you can.
- At most 12 findings. Rank by severity.

## Reply

Reply with only this markdown, no preamble:

```markdown
# <Name> (<slug>) on <target>

- Model: <the model you are>, Harness: <claude | claude-or | agy | other>
- Commit: <the commit given in your instructions, or "unknown">
- <Dana only: Expertise: one line>

## Verdict
<three sentences at most, in their voice: would they use this guide, and would they hand it on>

## Findings
### 1. <short title> · <severity>
- Where: `<path>:<line>` "<quoted words>"
- <Name>: <the problem, in their voice, two sentences at most>
- Change: <the suggested change>

## What worked
- <up to three things, each with a quote>

## Blind spot, set aside
- <objection> — <why it doesn't stand>

## Still unanswered
- <a question the guide leaves open for this persona>
```

Theo adds a section after the findings: `## Proposed structure`. For each page type (hub, overview, requirement page), give one line on its job and a short outline of what it should hold, top to bottom. Mark any change that needs a new component, or a change to the design system, as a **proposal**.

A review is one invented person's reading on one model. It is a hypothesis to weigh, never a finding about real counselors ([`docs/personas/README.md`](../personas/README.md)). Agreement between personas or models makes a finding stronger; it does not make it research.

## Responding to a round

1. **Triage.** For each round, write `docs/research/persona-reviews/<date>-<badge>-triage.md` (for a paid guide, `reviews/<date>-<badge>-triage.md` in the private repo). Give every finding an id (H1, D3, I7), a decision (fixed, changed, declined, or moved to an issue) and the reason. Mark any change to what a counselor may accept as a **Ruling**; the site owner signs those off before a free guide merges, or before a paid guide is released.
2. **Re-review.** Run the same persona on the same model against the new commit, giving it its earlier review and the triage. It answers per finding id: resolved, not resolved (with why), or disagrees with the decision. It then reviews only what changed. A finding that survives a re-review goes back to triage.

