---
name: drg
description: Produce a Digital Resource Guide for a Scouting America merit badge. Use this when the user wants to create a new guide, work on guide content, or asks about Digital Resource Guides.
argument-hint: <badge-slug>
allowed-tools:
  - Read
  - Write
  - Edit
  - Glob
  - Grep
  - Bash
  - AskUserQuestion
  - Task
  - Skill
  - EnterPlanMode
---

# Digital Resource Guide — Production Skill

Produce a Scouting America Digital Resource Guide for any merit badge. The user provides a badge slug (e.g., `camping`) and you work through the guide section-by-section.

## Input

The badge slug is passed as `$ARGUMENTS`. Use it to locate:

- **Requirements data:** `hugo/data/merit-badges/$ARGUMENTS.json`
- **Output directory:** `hugo/content/merit-badges/$ARGUMENTS/guide/`
- **Reference examples:** See "Reference Examples" section below for guides that demonstrate specific techniques. Do not clone any single guide wholesale — study the technique, adapt the approach.

The badge data is centralized under `hugo/data/merit-badges/`. Do **not** look for or describe a per-badge `data.json` inside `hugo/content/merit-badges/$ARGUMENTS/`.


### Reference Examples

Use this table to find guides that demonstrate specific techniques. During Phase 1 (Analysis), browse the relevant exemplar files to absorb the range of approaches — but do not replicate any single guide verbatim.

| Technique                             | Exemplar                                     | What to Study                                                             |
| ------------------------------------- | -------------------------------------------- | ------------------------------------------------------------------------- |
| Printable worksheets                  | `bird-study/guide/field-notebook-worksheet/` | Form fields, check grids, draw areas, back-link + print button            |
| Markdown tables for comparisons       | `bird-study/guide/req5.md`, `req6.md`        | Feeding habitat table, beak/foot adaptation tables                        |
| Granular requirement splitting        | `cooking/guide/`                             | 37 pages; distinct sub-parts each get their own page                      |
| Cross-references between requirements | `cooking/guide/req2e.md`                     | Natural inline links ("In Req 1e, you learned...")                        |
| Scenario-driven hooks                 | `first-aid/guide/req1a.md`                   | Concrete "what would you do" opener                                       |
| Strong subject-specific intro         | `first-aid/guide/_index.md`                  | Opens with a campsite injury scenario, not a generic greeting             |
| History section with depth            | `bird-study/guide/_index.md`                 | Audubon-era collecting vs. modern citizen science                         |
| Shortcode variety (4–6 types/page)    | `astronomy/guide/`                           | Mixes safety-first, checklist, be-prepared, tip, external-link shortcodes |

All paths are relative to `hugo/content/merit-badges/`.

If `guide/_index.md` already exists, read the existing guide files and resume from their current state. If `guide/_index.md` does not exist yet, first run `BADGE_SLUG=$ARGUMENTS bun run scaffold:drg` to create the deterministic guide scaffold, then read the generated files and replace placeholders with real content.

The scaffold creates only deterministic structure: `_index.md`, requirement pages, `extended-learning.md`, `print/index.md`, front matter, `guide_nav`, prev/next links, exact requirement shortcode blocks, placeholder sections, and official resource stubs. It does **not** write final educational copy or polished titles.

Do not overwrite existing guide files during scaffolding. The scaffold script is idempotent and should only create missing files. Always keep or create `guide/print/index.md` for a printable single-page version of the full guide.

```bash
if [ ! -f "hugo/content/merit-badges/$ARGUMENTS/guide/_index.md" ]; then
  BADGE_SLUG=$ARGUMENTS bun run scaffold:drg
fi
```

After scaffolding, continue by reading the generated files and filling in placeholders in place.

Use the scaffolded file structure as the source of truth for page order and navigation. Replace placeholder titles like `[TITLE]` and `[GROUP: Requirement 1]` with strong editorial titles during writing, but keep the scaffolded file paths and overall page structure unless there is a deliberate reason to change them.

For v1 scaffolds, keep grouping conservative: create deterministic overview pages where the data structure calls for them (such as `select` parents, `is_option` branches, and nested all-of parents with child pages) plus one page per true leaf requirement, instead of trying to predict combined pages like `req5ef.md` during the initial structure pass.

Follow the scaffolded hierarchy as the default writing structure. If the scaffold gives you an overview page and child pages, write into that tree rather than collapsing it back into one giant page unless there is a deliberate editorial reason and you also update navigation consistently.

After scaffolding, you may still make editorial consolidation decisions during writing. If several standalone scaffolded pages clearly work better as one combined teaching page, you may merge them.

When merging scaffolded pages:

- preserve full requirement coverage
- preserve every official resource URL on the correct resulting page
- update `guide_nav` and all `prev`/`next` links consistently
- remove superseded standalone files cleanly once their content has been merged

When resuming an existing guide, do **not** re-scaffold unless the user explicitly wants missing files created.

Keep resource stubs in the dedicated placeholder resource blocks created by the scaffold unless you intentionally move them while preserving every official URL on the correct page.

Use the scaffolded official resource shortcodes as the baseline for requirement pages so `verify:drg-resources` passes as soon as the guide content is complete.

Always preserve the existing Hugo guide architecture: flat markdown files in `guide/`, not page-bundle subdirectories for requirement pages.

Do not create `videos.json` or `images.json` as part of scaffolding or writing.

Always keep file-path expectations aligned with `scripts/verify-drg-resources.ts`.

After writing, run the verification flow below before considering the guide complete:

```bash
BADGE_SLUGS="$ARGUMENTS" bun run verify:drg-resources
BADGE_SLUGS="$ARGUMENTS" bun run verify:youtube-links
bun run build
```

`verify:drg-resources` checks that every official resource appears on the correct page and that YouTube resources use the correct shortcode. `verify:youtube-links` is also required because it verifies that each YouTube video actually exists and is embeddable (or flags embed-disabled / broken videos). A guide is **not** done if `verify:drg-resources` passes but `verify:youtube-links` reports broken videos.

If the scaffold created placeholder content, replace placeholders rather than layering duplicate sections on top.

The rest of this skill describes how to turn that scaffolded structure into a high-quality finished guide.

## Audience & Voice

### Who is the reader?

- **Primary**: Scouts BSA members, ages 11–17
- **Secondary**: Merit badge counselors using the guide as a teaching companion
- **Tertiary**: Parents/guardians helping Scouts prepare

### Voice Rules

| Attribute         | Guideline                                                                                         |
| ----------------- | ------------------------------------------------------------------------------------------------- |
| **Reading level** | 6th–8th grade. Short sentences. Define technical terms on first use.                              |
| **Tone**          | Encouraging, conversational, informative. "Experienced camp counselor explaining something cool." |
| **Person**        | Address the reader as "you."                                                                      |
| **Voice**         | Active over passive. "Pack your first-aid kit" not "A first-aid kit should be packed."            |
| **Enthusiasm**    | Genuine excitement without being cloying. One exclamation point per section max.                  |
| **Inclusivity**   | Gender-neutral language. Assume diverse backgrounds.                                              |
| **Safety**        | When discussing safety, shift to direct, serious-but-not-scary tone. Authoritative, not casual.   |

### What the guide is NOT

- **Not a workbook.** It teaches the knowledge to fulfill requirements — no fill-in-the-blank answers.
- **Not a pamphlet replacement.** It supplements and enriches.
- **Not a merit badge counselor.** It prepares the Scout for the conversation with their counselor.

## Information Architecture

Every guide has exactly **four page types**, in this order for the primary guide flow plus a printable companion:

```
Introduction & Overview  → _index.md
Requirement Pages        → req{N}.md or req{N}{letter}.md
Extended Learning        → extended-learning.md
Printable Companion      → print/index.md
```

**IMPORTANT — Flat files, not page bundles:** Requirement pages and extended-learning are **flat markdown files** in the `guide/` directory (e.g., `guide/req1a.md`, `guide/extended-learning.md`). Do **NOT** create subdirectories with `index.md` files (e.g., ~~`guide/req1a/index.md`~~). The only files that use the `directory/index.md` page-bundle pattern are **worksheets**, the printable companion at `guide/print/index.md`, and the section index `_index.md`.

**Do NOT create `videos.json` or `images.json`.** Those files are managed by separate skills (`drg-videos` and `drg-images`). This skill creates only `.md` files.

### URL Slug Convention

```
/merit-badges/{slug}/guide/              (Introduction & Overview — _index.md)
/merit-badges/{slug}/guide/req1a/        (Requirement 1, sub-part a — file: req1a.md)
/merit-badges/{slug}/guide/req1b/        (Requirement 1, sub-part b — file: req1b.md)
/merit-badges/{slug}/guide/req2/         (Requirement 2, no sub-parts — file: req2.md)
/merit-badges/{slug}/guide/extended-learning/  (file: extended-learning.md)
```

### Page Grouping

Requirements are grouped by top-level number and given a descriptive group title that captures the theme (not just "Requirement 1"). This title appears in the sidebar nav and as a kicker above the H1.

### Sub-requirement Splitting

Requirements with multiple sub-parts (a, b, c) can be **separate pages** or **combined on one page**. Use this heuristic:

- If sub-requirements are thematically similar and short → **one page** (e.g., `req2.md` covering 2a–2c)
- If sub-requirements are thematically distinct or lengthy → **separate pages** (e.g., `req1a.md`, `req1b.md`)

**Combined page naming:** When combining adjacent sub-requirements on one page, concatenate the letters in the filename (e.g., `req5ef.md` for 5e and 5f combined). Use an en dash range in the title: `"Req 5e–5f — Descriptive Title"`. Set `req_number` in front matter to the first sub-requirement (e.g., `"5e"`).

**Combined page internal structure:** A combined page must still preserve clear section boundaries for each covered sub-requirement. After the intro, add an explicit section heading for each sub-requirement in order (for example, `## Requirement 1a: Garden Hazards and Prevention`, then `## Requirement 1b: Preventing and Treating Common Garden Health Problems`). Within each sub-requirement section, use deeper headings (`###`) for subtopics. Do not create sibling `##` headings that blur the boundary between grouped sub-requirements. The goal is that a Scout can instantly see where one sub-requirement ends and the next begins.

### Umbrella Requirement Text

Many top-level requirements have vague umbrella text like "Do the following:" or "Explain the following:" that only makes sense when accompanied by the list of sub-requirements. When a page displays such an umbrella requirement via the `drg/requirement` shortcode, **always add a brief intro paragraph immediately after the shortcode** that lists what topics the page covers (as a bulleted list or short narrative). This orients the reader and prevents the page from opening with a confusing standalone phrase. Example:

```markdown
{{</* drg/requirement number="4" / */>}}

This requirement covers four topics that every archer needs to understand:

- **Ends and rounds** — how shooting is organized
- **Field, target, and 3-D archery** — the three main formats
- ...
```

This applies to both combined pages (where all sub-requirements appear on one page) and overview pages (where sub-requirements link out to separate pages).

### Named Artifact Investigation

Some requirements name a formal artifact instead of spelling it out in the requirement text. When that happens, do **not** assume the requirement text alone is enough.

A **named artifact** includes things like a code, policy, checklist, oath, law, acronym expansion, table, test, form, or procedure referenced by name.

Common examples:

- `Scuba Diver's Code`
- `Safety Afloat`
- `Safe Swim Defense`
- `Outdoor Code`
- named checklists, forms, and tests
- acronym expansions such as `S.A.F.E.`

If a requirement tells the Scout to discuss, explain, review, use, or follow a named artifact, investigate that artifact directly in the official pamphlet or other official source before writing.

When the requirement expects discussion of the artifact itself, include the actual artifact text or enumerated items on the page when appropriate so the Scout can see what they are being asked to discuss.

Do **not** broadly copy the pamphlet. This exception applies only to the specific named artifact needed to teach the requirement accurately.

### Pamphlet Concept Lookup

Some requirements depend on a concept, procedure, acronym, or safety standard that is only briefly named in the requirement text. When that concept is important to teaching the requirement accurately, search the official pamphlet before writing instead of guessing from general knowledge.

Use pamphlet lookup for things like:

- named procedures and checks
- technical terms the Scout must explain or demonstrate
- acronym expansions
- safety standards or frameworks
- concepts that the requirement assumes the Scout already understands

If `pamphlet_url` exists, prefer targeted pamphlet search over broad page dumping.

Start with:

```bash
bun run search:pdf "$PAMPHLET_URL" --query "Safe Swim Defense" --ignore-case --json
```

Then review `matched_pages` and dump only the relevant pages:

```bash
bun run search:pdf "$PAMPHLET_URL" --dump-pages 19-20
```

If the first search misses, retry with alternate wording, acronym/full-name variants, or regex only when needed.

Use pamphlet search to confirm the official framing and terminology needed for the guide page. Do **not** dump or copy large pamphlet sections when only a small excerpt or enumerated list is needed.

### Hybrid Parent Requirements

Some parent requirements are not just umbrellas. They contain **real instructional content of their own** and then continue into child sub-requirements.

Example pattern:

- Parent requirement: `Explain the following terms: native metal, malleable, metallurgy, alloy, nonferrous, and ferrous. Then do the following:`
- Child requirements: `2a`, `2b`, `2c`, `2d`

For these hybrid parents, do **not** treat the parent text as a throwaway intro. Instead, structure the page in this order:

1. Parent `drg/requirement` shortcode
2. Parent-specific teaching content first
3. Clearly labeled child requirement sections in order
4. A short synthesis, checklist, or bridge tying the whole page together

Use this approach when **all** of these are true:

- the parent requirement still has meaningful instructional content even before you read the child list
- the child requirements elaborate on, apply, or extend that parent content
- the whole requirement reads better as one coherent learning unit than as separate disconnected pages

A simple test: if removing the child requirements would still leave you with something real to teach from the parent text, treat it as a hybrid parent requirement.

Do **not** use the hybrid-parent pattern when the parent text is only a vague umbrella such as `Do the following:` or `Explain the following:` with no substantive standalone content. In those cases, use the normal umbrella-intro pattern instead.

### Inherited Action Patterns

Some parent requirements carry the operative verbs while the child sub-requirements are only topic labels. In those cases, the page structure should mirror the action pattern instead of leaving the prose as one undifferentiated block.

Common example:

- Parent requirement: `Describe the symptoms and signs of, show first aid for, and explain prevention of these wounds:`
- Child requirement: `Closed wounds, such as a bruise (contusion) or a hematoma`

On the child section or page, organize the teaching content under `###` headings that restate the parent action with the child topic. This makes the page easier for Scouts to scan and makes the relationship between the requirement and the teaching copy obvious.

Use this pattern:

```markdown
{{</* drg/inherited-requirement number="3a" req_path="3.a" / */>}}

### Signs and symptoms of closed wounds

Brief Scout-facing explanation of what they would notice.

### First aid for closed wounds

Brief Scout-facing explanation of what to do first.

### Prevention of closed wounds

Brief Scout-facing explanation of how to avoid the injury.
```

Apply this when **all** of these are true:

- the parent requirement supplies the verbs
- the child requirement is mainly a topic label, not a full sentence with its own verbs
- the parent action naturally breaks into distinct teaching buckets

Do **not** force this pattern onto every badge. If the child requirement already contains full operative text, or if the parent action does not split cleanly into reusable buckets, write normal prose instead.

### Inherited Parent Sentence Pattern

Some child requirements are even simpler than the inherited-action case: the parent requirement supplies the full task, and each child is only a name, place, publication, event, or topic label.

Common examples:

- Parent requirement: `Give a short biographical summary of any TWO of the following, and tell of their roles in how Scouting developed and grew in the United States.`
- Child requirement: `Daniel Carter Beard`

or:

- Parent requirement: `Discuss the significance to Scouting of any TWO of the following:`
- Child requirement: `Brownsea Island`

In these cases, a child page should **not** display only the bare label in the `drg/requirement` shortcode. Merge the parent sentence with the child label so the Scout can see the actual task on that page.

Use this pattern:

```markdown
{{</* drg/requirement number="2a1" */>}}
Give a short biographical summary of Daniel Carter Beard, and tell of his role in how Scouting developed and grew in the United States.
{{</* /drg/requirement */>}}
```

and:

```markdown
{{</* drg/requirement number="2b1" */>}}
Discuss the significance to Scouting of Brownsea Island.
{{</* /drg/requirement */>}}
```

Apply this when **all** of these are true:

- the parent requirement contains the operative task
- the child requirement is mainly a label or noun phrase
- rendering only the child text would hide what the Scout is actually supposed to do

When possible, preserve the parent's wording and only substitute the child label into the sentence with minimal grammatical cleanup.

### Image Hint Handoff

`drg` owns scaffold and content generation. It does **not** own `images.json`, image generation, AVIF conversion, or shortcode replacement. Those stay in `drg-images`.

When a page would benefit from a future image, leave an inline HTML comment placeholder as the handoff to `drg-images`:

```markdown
<!-- IMAGE: tick-removal-technique.png | Close-up of correct tick removal with tweezers near the skin | style:annotated-photo | verb:show -->
```

Supported placeholder parts:

- `<!-- IMAGE: {id}.png | {alt/scene description} -->` — base format
- `style:{style}` — optional visual-format hint for `drg-images`
- `verb:{family}` — optional operative-verb hint for `drg-images`

Keep the vocabulary closed and simple. Use only these verb families when the requirement structure makes the operative action clear enough to help image planning:

- `show` — for show / demonstrate actions
- `describe` — for describe / explain actions
- `identify` — for identify / list / recognize actions
- `create` — for create / plan / build actions

Add `verb:` only when it is genuinely useful. Good cases include inherited-action patterns where the parent requirement provides the verbs and the child requirement is only a topic label. For example, a first-aid child page derived from “Describe the symptoms and signs of, show first aid for, and explain prevention of…” may justify image hints like `verb:show` for technique-focused visuals or `verb:describe` for labeled diagrams.

Do **not** add `verb:` when:

- the child requirement already has its own full operative wording
- the operative action is ambiguous or mixed in a way that would not guide image choice
- the page does not actually need an image

`verb:` is a hint, not a command. It exists only to help `drg-images` make better image-value and prompt decisions later. Existing placeholders without `style:` or `verb:` remain valid.

### "Choose One" Requirements

Any requirement whose `subrequirement_mode` has `"type": "select"` in `data.json` always gets a dedicated **overview page** (`req{N}.md`) in addition to individual pages for each option. The overview page is what a Scout reads _before_ choosing — it is not a table of contents stub, it is genuine decision-support content.

There are two structural variants, determined entirely by the `data.json` structure:

#### Variant A: `is_option: true` (named options with nested sub-requirements)

**Data signal:** The subrequirements have `"is_option": true` and a slug `req_id` (e.g., `"beef-cattle"`), and each option has _its own_ subrequirements (`a`, `b`, `c`…). This is a two-level or deeper structure: option → child requirements → possible deeper leaves.

Each option gets its own overview page using the option slug or compact option path in the filename. If that option contains child requirements, the scaffold may also create additional child pages beneath it.

Structure:

- `req6.md` — Overview page (see "Overview Page Content" below)
- `req6-{option-slug}.md` or `req6a.md` — Option overview page
- additional child pages when the option contains nested requirements (for example `req2a1.md`, `req2a1a.md`)

On each option overview page, use the `option` parameter on the `drg/requirement` shortcode. Named-option numbers do not convert to a data path, so add `req_path`:

```markdown
{{</* drg/requirement number="6dairy" req_path="6.dairy" option="Option B—Dairy" / */>}}
```

This renders as "6. Complete ONE of the following options: **Option B—Dairy**" so the reader immediately knows which option they are viewing. Copy the label word for word from the option's own text in the badge data; `bun run check:drg-quotes` fails on a label the data does not contain. The overview page (`req6.md`) should NOT use the `option` parameter.

When one option contains many numbered child requirements and deeper nested letters, prefer the scaffolded overview-plus-children structure:

- keep the option overview page as navigation and orientation for that branch
- preserve the exact requirement shortcode block on the option overview page
- keep numbered child requirements on their own child pages when the scaffold created them (`2.a.1`, `2.a.2`, etc.)
- keep deeper leaves on their own pages when scaffolded (`2.a.1.a`, `2.a.1.b`, etc.)
- keep each official resource on the page for the exact requirement that owns it in `data.json`
- follow the scaffolded file order and page tree unless you have a deliberate editorial reason to restructure it

Do not assume Golf-style nested option branches should stay on one giant option page. The scaffolded hierarchy is the default source of truth.

#### Variant B: no `is_option` (flat lettered choices)

**Data signal:** The subrequirements have standard lettered `req_id` values (`"a"`, `"b"`, `"c"`) with no `is_option` flag and no nested sub-requirements. This is a one-level structure: the lettered sub-requirements are the leaves.

Each lettered sub-requirement gets its own full page using standard lettered naming.

Structure:

- `req6.md` — Overview page (see "Overview Page Content" below)
- `req6a.md`, `req6b.md`, etc. — Full pages for each option

#### Overview Page Content

Regardless of variant, every `select`-mode overview page must include genuine decision-support content — not just a list of links. The Scout reads this page to decide which path to take.

**Required elements:**

1. **Requirement shortcode** — display the parent requirement text (e.g., "Do ONE of the following:")
2. **Intro sentence** — one sentence making it explicit that the Scout picks exactly ONE (or N, if `count > 1`)
3. **Option summaries** — for each option: name, what the Scout will _do_, and a link to the option page. One or two sentences per option. Integrate the links naturally (e.g., `**[Req 6a — Observe 25 Species](...)**: Get outside and record 25 different species...`)
4. **"How to Choose" section** — structured comparison to help the Scout decide. Use a `drg/checklist` comparing practical factors (time required, equipment needed, location, skill level) OR a markdown table if a grid comparison is more readable. Include at least one sentence per option on **what the Scout will gain** (the skill, knowledge, or experience) — not just what they'll do.
5. **`drg/tip`** — a concrete recommendation: which option suits which kind of Scout, or what prior requirements might give them a head start on a particular option.
6. **Transition CTA** — `drg/next-page` pointing to the first option (conventionally option `a`).

Example "How to Choose" checklist for Variant B:

```markdown
{{</* drg/checklist title="Choosing Your Option" subtitle="Consider these factors before deciding" */>}}

- **Time available**: Option A takes multiple outings over weeks; Option B can be done in a few hours.
- **Equipment needed**: Option C requires dissection tools; Option B requires only a clipboard.
- **Where you'll work**: Option A is field-based; Options B and C work at home or a library.
- **What you'll gain**: Option A builds field identification skills; Option B teaches wildlife law and classification; Option C builds a lasting reference collection.
  {{</* /drg/checklist */>}}
```

The overview page should **not** contain full educational content for any individual option — that belongs on the option pages. Its job is exclusively to help the Scout choose confidently and navigate to the right page.

### Heading & SEO Rules

- Every page has a unique, descriptive `<h1>` matching its sidebar nav link text exactly.
- **H1** comes from `title` front matter.
- **Kicker** (above H1) comes from `group_title` front matter.
- **`<title>` tag** follows: `{title} | {badge_name} Merit Badge`.
- **Badge image** appears only on the Introduction & Overview page (`_index.md`).
- **`badge_name`** is set once in `_index.md` and inherited by child pages.
- **Capitalization:** Sub-requirement letters are always lowercase per `data.json` (use `Req 1a`, not `Req 1A`).
- **Title prefix:** Always use the abbreviated `Req` prefix in page titles (e.g., `"Req 1a — Fire Science"`), not the full word `Requirement`.

## Page Specifications

### \_index.md — Introduction & Overview

**Front matter:**

```yaml
---
title: "Introduction & Overview"
layout: guide
badge_name: "{Badge Title}"
group_title: "Getting Started"
next: "/merit-badges/{slug}/guide/req1a/"
next_title: "Req 1a — {Short Title}"
guide_nav:
  - group_title: "Getting Started"
    items:
      - title: "Introduction & Overview"
        url: "/merit-badges/{slug}/guide/"
  - group_title: "{Descriptive Group Title}"
    items:
      - title: "Req 1a — {Short Title}"
        url: "/merit-badges/{slug}/guide/req1a/"
        is_sub: true
  # ... all requirement pages and groups ...
  - group_title: "Beyond the Badge"
    items:
      - title: "Extended Learning"
        url: "/merit-badges/{slug}/guide/extended-learning/"
---
```

**Content sections (in order):**

1. **Overview paragraph** — 2–4 sentences: What is this subject? Why should a Scout care?
2. **History: "Then and Now"** — "Then" block (historical) and "Now" block (modern). For modern subjects, reframe as "Origins" / "Where We Are Today."
3. **"Get Ready!" motivational callout** — 1–3 encouraging sentences.
4. **"Kinds of {Subject}"** — Catalog varieties/types/domains within the subject. Each gets a heading, 1–2 paragraph description, and Safety First callout if warranted.
5. **Transition CTA** — Bridge sentence + `{{</* drg/next-page */>}}` shortcode linking to first requirement. **This must always be the very last element on the page.**

### Requirement Pages

**Front matter:**

```yaml
---
title: "Req {N}{letter} — {Short Descriptive Title}"
layout: guide
group_title: "{Descriptive Group Title}"
req_number: "1a"
prev: "/merit-badges/{slug}/guide/{prev-page}/"
prev_title: "{Previous Page Title}"
next: "/merit-badges/{slug}/guide/{next-page}/"
next_title: "{Next Page Title}"
---
```

**Content structure:**

1. **Requirement text** — Self-closed shortcode; the text comes from the badge data:

   ```markdown
   {{</* drg/requirement number="{N}{letter}" / */>}}
   ```

2. **Educational content** — 500–1500 words teaching what the Scout needs to know. Content strategy depends on requirement type:

   | Requirement asks Scout to... | Strategy                                                                 |
   | ---------------------------- | ------------------------------------------------------------------------ |
   | Explain / Define             | Clear explanations, definitions, "Did You Know" callouts                 |
   | Demonstrate / Show           | Step-by-step descriptions, checklists, video references                  |
   | Identify / List              | Representative examples with context, encourage finding their own        |
   | Research / Discuss           | Frame key questions, multiple perspectives, authoritative links          |
   | Create / Plan / Build        | Planning frameworks, printable worksheets (see Worksheets section below) |
   | Do / Perform                 | Preparation guidance, safety info, practical tips, printable worksheets  |
   | Choose one of several        | Present all options, help Scout choose, guidance for each path           |

3. **Official resources (MANDATORY)** — Every official resource listed for this requirement in the badge data **must** appear on the page. This is not optional — these are official Scouting resources scraped from scouting.org.
   - **YouTube videos** (URL contains `youtube.com` or `youtu.be`): Use `drg/video` shortcode. Verify each video via the Video Verification Protocol before including it. If verification shows the video is embed-disabled (401), use `drg/external-link` instead. If the video is gone (404), use `drg/external-link` with the URL so the Scout can check if it's been re-uploaded.
   - **Non-video resources** (websites, PDFs, articles): Use `drg/external-link` shortcode with the official title and URL.
   - **Placement**: Integrate these resources naturally within the educational content where they are most relevant — do not dump them all at the bottom. A video about AFIS should appear in the section discussing AFIS, not after the conclusion.
   - **Grouped pages**: If one page covers multiple requirements or sub-requirements (for example, `req1ab.md`), each resource must stay attached to the specific requirement it came from in the badge data. A resource for `1.a` belongs in the `1a` subsection, not pooled with `1.b` resources elsewhere on the page.
   - **Supplemental resources**: You may add additional resources beyond the official requirement-level resources, but the official resources are the baseline that must always be present.
   - **No user-facing implementation details**: Never mention `data.json`, JSON, scaffolding, placeholders, scripts, or internal repository details in published guide prose.
   - **When no official resource link exists**: Do not invent a fake "Official Resources" section. Either omit that section entirely or replace it with a natural guidance section such as "What to Bring," "What to Record," or "Your Best Evidence," written for Scouts and counselors. If you need a brief note, say only that there is no official resource link for this page — never explain why in terms of internal files or data structures.
   - **Placeholder cleanup**: Before finishing a guide, remove or rewrite any scaffolded placeholder copy that exposes implementation details.

4. **Scaffolded Official Resources placeholder handling** — Treat scaffold-generated resource stubs as drafting aids, not publishable copy.
   - Replace placeholder text with real `drg/video` or `drg/external-link` shortcodes when official links exist.
   - If no official links exist for that requirement, delete the placeholder block or rewrite it into reader-facing guidance that helps the Scout complete the requirement.
   - Never leave a published section that explains the absence of links by referencing internal files, scraped fields, or repository mechanics.

5. **Content elements** — At least 2–3 different types per page (see shortcode catalog below).

6. **Cross-references** — Link to related requirement pages with natural language.

7. **Transition CTA** — Bridge sentence connecting to the next requirement, followed by the `drg/next-page` shortcode. **This must always be the very last element on the page** — nothing should appear after it (no shortcodes, no text).

### Reader-Facing Copy Safety Check

Before considering a guide page done, scan for internal-only language that should never reach readers. Published prose must not mention:

- `data.json`
- JSON
- scaffold or scaffolding
- placeholder or stub
- script names
- verification scripts
- repository or repo internals

If the sentence would sound strange to a Scout or counselor reading the guide on the public site, rewrite it.

### extended-learning.md — Extended Learning

**Front matter:**

```yaml
---
title: "Extended Learning"
layout: guide
group_title: "Beyond the Badge"
prev: "/merit-badges/{slug}/guide/{last-req}/"
prev_title: "{Last Requirement Title}"
---
```

**Content sections:**

1. **Deep dives** — 2–4 sections going deeper into practical aspects.
2. **Real-world experiences** — Places, projects, or events to seek out. Use the repo's supported `drg/experience-card` shortcode for each experience card.
3. **Organizations** — 3–6 relevant organizations with name, mission, and link. Use the repo's supported `drg/org-card` shortcode for each organization card.

**Structural convention:**

Extended Learning should use clear, descriptive headings without letter prefixes. Do not publish headings like `A`, `B:`, or `Section C`. Use reader-facing titles instead.

Recommended structure:

- **Congratulations** — Brief introductory section (2–3 sentences acknowledging the Scout's achievement and teasing what lies ahead).
- **2–4 deep-dive sections** — Each should have a descriptive title and be substantive, with practical detail that teaches something new rather than repeating requirement-page content.
- **Real-World Experiences** — 3–5 experience cards using `drg/experience-card`.
- **Organizations** — 3–6 org cards using `drg/org-card`.

**Do not invent card shortcodes.** Use the supported `drg/experience-card` and `drg/org-card` shortcodes for Extended Learning cards. Do not use unsupported wrappers like `cards`, `card`, or `drg/cards`.

Before using any shortcode that is not already listed in the Shortcode Catalog below, verify that a matching template actually exists in the repo. If it is not in the catalog and not clearly implemented, do not use it.

## Supported Shortcodes Only

The shortcode list below is exhaustive for DRG writing guidance in this skill. Do not invent additional shortcode names.

## Shortcode Catalog

Use these Hugo shortcodes throughout the guide:

```markdown
{{</* drg/requirement number="1a" / */>}}

{{</* drg/requirement number="6dairy" req_path="6.dairy" option="Option B—Dairy" / */>}}

{{</* drg/safety-first */>}}
Safety content here. Direct, authoritative, 2–5 sentences.
{{</* /drg/safety-first */>}}

{{</* drg/did-you-know */>}}
Fun fact or surprising statistic. 1–3 sentences.
{{</* /drg/did-you-know */>}}

{{</* drg/tip */>}}
Practical, actionable advice. 1–4 sentences.
{{</* /drg/tip */>}}

{{</* drg/checklist title="Title" subtitle="Subtitle" */>}}

- Item one: Description of item one.
- Item two: Description of item two.
  {{</* /drg/checklist */>}}

{{</* drg/external-link
    title="Resource Title"
    url="https://example.org"
    description="What this resource offers." */>}}

{{</* drg/be-prepared title="Scenario Title" */>}}
Steps to handle this scenario.

- **Step one**: Do this.
- **Step two**: Then this.
  {{</* /drg/be-prepared */>}}
```

Use `drg/be-prepared` for **scenario-based problem-solving** — situations the Scout might encounter and step-by-step responses. Good for "what if" situations and motivational hurdles. Aim for at least 1–2 per guide beyond just the intro pages.

It renders amber by default — reserve that for non-hazard scenarios only. When the scenario is a genuine safety hazard, add `safety="true"` to render it red instead, matching `drg/safety-first`:

```markdown
{{</* drg/be-prepared title="Grease Fire in the Kitchen" safety="true" */>}}
Steps to handle this scenario.
{{</* /drg/be-prepared */>}}
```

Red is reserved site-wide for two kinds of genuine hazard — never use `safety="true"` (or `drg/safety-first`) for a non-hazard "what if" or motivational tip:
- **Physical-safety hazards**: fire, injury, drowning, chemical exposure, dangerous weather, animal bites, machinery injury, and similar scenarios where someone could be seriously hurt right now.
- **Youth-protection / personal-safety scenarios**: an adult or peer behaving inappropriately toward a Scout, abuse disclosure, or "tell a trusted adult" advice in response to a personal-boundary violation directed at the Scout. This is not a physical-injury hazard, but it's serious enough to warrant the same red treatment. This is narrow and rare — don't force-fit unrelated content (e.g. "ask a trusted adult for help" in a non-safety context, or general "abuse" mentions like substance abuse or abuse of power) into this category.

```markdown
{{</* drg/next-page
    text="Now that you know about X"
    teaser="Find out how to Y."
    url="/merit-badges/{slug}/guide/{next-page}/" */>}}

{{</* drg/download
    title="Template Name"
    url="/downloads/template.pdf" */>}}

{{</* drg/download
    title="Pre-Hike Planning Worksheet"
    url="/merit-badges/{slug}/guide/{worksheet-slug}/"
    type="printable" */>}}
```

- Use `type="printable"` when linking to an internal printable worksheet page.
- Use default (no type) when linking to an external downloadable PDF.

```markdown
{{</* drg/video
    title="Video Title"
    url="https://www.youtube.com/watch?v=..." */>}}

{{</* drg/experience-card
    title="Visit a Local Survey Office"
    details="Location: Your area | Highlights: See how field measurements become maps and records." */>}}

{{</* drg/org-card
    name="National Society of Professional Surveyors"
    url="https://www.nsps.us/"
    description="Professional organization supporting surveying education and practice." */>}}
```

For image planning handoff, use HTML comment placeholders inline with the supporting content:

```markdown
<!-- IMAGE: filename-id.png | Alt text or scene description -->
<!-- IMAGE: compass-parts-labeled.png | Baseplate compass with all major parts labeled | style:diagram -->
<!-- IMAGE: tick-removal-technique.png | Close-up of correct tick removal with tweezers near the skin | style:annotated-photo | verb:show -->
```

Only use `verb:` with the closed verb-family vocabulary documented in **Image Hint Handoff** above.

**IMPORTANT:** YouTube videos should use the `drg/video` shortcode, which embeds the video player directly on the page. However, if a video has embedding disabled by its uploader (shows "Video unavailable" when embedded), use `drg/external-link` instead so users can still click through to watch it on YouTube. Reserve `drg/external-link` for non-video resources (websites, articles, tools, organizations) and for YouTube videos with embedding disabled.

### Video Verification Protocol

AI models hallucinate plausible-looking YouTube video IDs that don't correspond to real videos. **Every video ID must be verified before inclusion.**

1. **Never invent YouTube video IDs.** Do not guess or fabricate IDs. Every `drg/video` shortcode must reference a verified, existing video.

2. **Verification method:** Before adding any `drg/video` shortcode, verify the video ID exists and is embeddable using YouTube's official oEmbed endpoint:

   ```
   https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={VIDEO_ID}&format=json
   ```

   - **200 OK** with JSON → video exists and is embeddable, safe to use `drg/video`
   - **401 Unauthorized** → video exists but embedding is disabled by the uploader. Use `drg/external-link` instead of `drg/video` so users can click through to YouTube.
   - **404 Not Found** → video does not exist, is private, or was removed. Do not use it.

3. **Finding real videos:** Use web search to find pages that embed relevant videos (e.g., search for "Red Cross CPR training video"), then extract video IDs from those pages. Prefer videos from reputable sources: American Red Cross, American Heart Association, CDC, Mayo Clinic, St John Ambulance, NOLS, REI, etc.

4. **Fallback:** If no verified video can be found for a topic, use a `drg/external-link` to a reputable organization's video page instead of embedding a specific video. A guide page without a video is better than one with a broken embed.

### Web Research

A working MCP web fetch server is available in this environment and can be used for web research when current or external information would improve the guide. Use it for tasks like confirming recent mission updates, finding authoritative background on organizations or technologies, or checking reputable non-YouTube resources.

Prefer official and high-authority sources first, such as NASA, ESA, JPL, NOAA, NPS, universities, museums, government agencies, and established nonprofits. Use web research to strengthen accuracy and recency, not to replace requirement-driven writing or official badge resources.

## Handling Requirement Modes

The `data.json` `subrequirement_mode` field determines how sub-requirements relate:

| Mode                           | Meaning         | Approach                                                                                                                                                    |
| ------------------------------ | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `"type": "all"`                | Complete all    | Full content for each sub-requirement page                                                                                                                  |
| `"type": "select", "count": 1` | Scout picks ONE | **Always generate an overview page** (`req{N}.md`) plus individual pages per option. See "Choose One Requirements" in the Information Architecture section. |
| `"type": "select", "count": N` | Scout picks N   | Same structure as `count: 1` — overview page plus individual pages. The overview page must state clearly that the Scout picks exactly N options.            |

When you encounter `"type": "select"` during Phase 1 analysis, flag the requirement immediately and plan the overview page as a distinct page in your page structure map before writing any content.

## Worksheets & Printable Tools

### When to Create a Worksheet

Use this test: **"Would a Scout actually print this out, fill it in by hand, and bring it to their counselor or use it in the field?"** If yes, create a printable worksheet. If it is just a reference list, an inline `drg/checklist` is fine.

**Common worksheet triggers:**

- Requirements that say "keep a log" or "make a plan"
- Requirements that say "create a list" or "prepare a checklist" for field use
- Requirements with tables or forms the Scout fills in over time
- Requirements where the Scout needs counselor sign-off on a planning artifact
- Any content where you find yourself writing a fillable template, form, or blank-field layout

**Anti-pattern:** Never put fillable templates, blank forms, or plan worksheets inline in a requirement page as code blocks, markdown tables with blank cells, or plain text with underscores. If a Scout would fill it out, it must be a printable worksheet page linked via `drg/download`. Inline code blocks with `___` blanks are a sign that a worksheet is needed.

### Worksheet File Convention

Place worksheets in a subdirectory of the guide: `guide/{worksheet-slug}/index.md` with `layout: printable`.

### Required Elements

Every worksheet must include:

1. **Back link** to the parent requirement page
2. **Print button** (`window.print()`)
3. **Title** (`<h2 class="drg-worksheet__title">`)
4. **Subtitle** linking to the badge and requirement
5. **Form fields** using `drg-worksheet__*` CSS classes (fields, lines, tables, check items, writing areas, draw areas, signature blocks)

### Navigation

- **Do NOT add worksheets to `guide_nav`.** Worksheets are not requirement pages and must not appear in the sidebar navigation. They are utility pages accessed via a link on the requirement page, not navigation destinations.
- Link to worksheets from the requirement page using the `drg/download` shortcode with `type="printable"`. This is the only entry point — the `drg/download` shortcode on the requirement page is sufficient for discovery.

### Canonical Examples

Two exemplar worksheets demonstrate different approaches:

- `hugo/content/merit-badges/hiking/guide/hike-plan-worksheet/index.md` — fields, tables, draw areas, signature blocks
- `hugo/content/merit-badges/bird-study/guide/field-notebook-worksheet/index.md` — check grids, writing areas, repeated-use design

## Content Rules

### DO

- Teach the knowledge, not the answer
- Include safety content wherever warranted
- Link to authoritative external sources (at least one per requirement page)
- When referencing other merit badges, always link to our own site (`/merit-badges/{slug}/`) — never to scouting.org merit badge pages
- Cross-reference between requirements
- Provide practical tools (checklists, templates, frameworks)
- Use real examples and real places
- Mix 2–3 content element types per page

### DO NOT

- Give away the answer (if requirement says "Identify 10 examples," don't list exactly 10)
- Broadly copy or paraphrase the merit badge pamphlet outside the narrow named-artifact exception described above
- Alter requirement text
- Use jargon without defining it
- Link to commercial products or unreliable sources
- Link to scouting.org for merit badge requirements — always use our internal `/merit-badges/{slug}/` URLs instead
- Be preachy or lecture
- Overload a page beyond ~1500 words of educational content
- Use "Did You Know" for information that is merely topical — it must be **genuinely surprising, counterintuitive, or memorable**. If the fact would not make a Scout say "wait, really?" it belongs in the body text, not a callout.

## Writing Craft

These principles capture what separates the best published guides from formulaic ones. Internalize them — they are not a checklist to satisfy mechanically.

### Opening Hooks

The first paragraph after the `drg/requirement` shortcode must be **specific to the subject matter**, not a generic warm-up. Self-test: could this paragraph work for three unrelated badges by swapping one noun? If yes, rewrite.

**Weak:** "This is an important skill that every Scout should learn. Let's dive in and explore what you need to know!"

**Strong:** "A blister the size of a quarter can end a 20-mile hike at mile three. Knowing how to prevent — and treat — foot injuries is the difference between finishing the trail and calling for a ride home."

The strong version is impossible to confuse with any other badge. It drops the reader into the subject immediately.

### Did You Know — The Surprise Test

The existing DO NOT rule says these must be genuinely surprising. Here is what "genuinely surprising" looks like in practice:

- **Bird Study:** "A chickadee can remember thousands of hiding spots where it cached seeds — and recall them months later."
- **First Aid:** "Good Samaritan laws in most states protect you from liability when you help someone in an emergency — but only if you don't exceed your training."
- **Cooking:** "The 'danger zone' for bacterial growth (40°F–140°F) means a pot of chili left on the counter for two hours has already become unsafe to eat."

Each of these makes a reader pause. If your fact wouldn't survive a "so what?" challenge from a skeptical 13-year-old, move it to body text.

### Shortcode Variety

Aim for **4–6 different shortcode types per page** across the guide. If `safety-first` appears mechanically at the bottom of every section regardless of whether there is a genuine safety concern, something is wrong. Likewise, if every page follows the exact same pattern (requirement → two paragraphs → tip → checklist → safety-first → next-page), the guide reads like a template, not a teaching tool.

Look at how the Astronomy guide mixes `safety-first`, `checklist`, `be-prepared`, `tip`, and `external-link` shortcodes within individual pages — varying the order and density based on what the content actually needs.

### Cross-References

When a later requirement builds on an earlier one, link back with natural language: "In Req 1e, you learned about safe food temperatures — those same principles apply here." Don't force cross-references where the connection is tenuous. A genuine cross-reference helps the Scout see how the badge fits together; a forced one is noise.

### Extended Learning Depth

Each deep-dive section in Extended Learning should teach something **genuinely new** — a skill, concept, or perspective that the requirement pages didn't cover. "Here are more things you can do" is not a deep dive. "Here is how competitive archers train their breathing to hold steady at full draw" is.

## Production Workflow

**CRITICAL — Run to completion without stopping.** Work through all phases autonomously from start to finish. Do NOT pause between phases, do NOT ask for confirmation, do NOT summarize progress and offer to continue, do NOT stop mid-guide for any reason short of a hard error that genuinely requires user input. Writing one or two pages and then asking "Should I continue?" is a failure. The guide is not done until every scaffolded page has been written, verified, and the build passes. Silence from the user means keep going.

## Workflow

### Phase 1A: Scaffold Check

1. Check whether `hugo/content/merit-badges/$ARGUMENTS/guide/_index.md` exists.
2. If it does not exist, run `BADGE_SLUG=$ARGUMENTS bun run scaffold:drg`.
3. If it does exist, do not scaffold again. Read the existing guide files and continue from their current state.

### Phase 1B: Analysis

1. Read `hugo/data/merit-badges/$ARGUMENTS.json`.
2. Read the existing or scaffolded guide files under `hugo/content/merit-badges/$ARGUMENTS/guide/`.
3. Study relevant exemplar guides from the reference table for structure, tone, and section patterns.
4. Preserve the scaffolded file structure, page ordering, and navigation. Replace placeholders with real content instead of inventing a new layout.
5. During analysis, explicitly classify parent requirements as one of three patterns before writing:
   - **umbrella parent** — vague parent text like `Do the following:` that mainly introduces child requirements
   - **hybrid parent** — parent text that contains real standalone instructional content and then continues into child requirements
   - **inherited-action parent** — parent text supplies the operative verbs while child requirements are mostly topic labels
6. Apply the matching writing pattern on purpose rather than defaulting every parent-with-children requirement to the same structure.
7. If `pamphlet_url` exists, inspect it specifically for named artifacts and requirement-critical concepts referenced by the requirements.
8. Use `bun run search:pdf` for targeted pamphlet lookups before drafting any page that depends on a named artifact, technical concept, procedure, acronym, or safety standard.
9. For each named artifact you find, decide which guide page must include the actual artifact text or enumerated items, and write with that requirement in mind.

### Phase 2: Write the Guide

Work page-by-page and turn scaffold placeholders into complete Scout-friendly content. Keep the deterministic scaffold structure intact unless the user explicitly asks for a structural change.

**Write every page before moving to Phase 3.** Do not stop after a subset of pages, do not offer progress summaries mid-guide, do not ask whether to continue. Move directly from one page to the next until all pages are complete.

### Named Artifact Completeness Check

Before considering a requirement page done, ask:

- Does this requirement name a specific code, policy, checklist, oath, law, acronym, table, test, or other formal artifact?
- If yes, did I investigate that artifact directly in the official pamphlet or other official source?
- Does this page depend on a concept, procedure, acronym, or safety standard that I have not yet confirmed in the pamphlet?
- If yes, did I run a targeted pamphlet search before finalizing the explanation?
- If the Scout is expected to discuss the artifact itself, does the page include the actual artifact text or enumerated items, rather than only explaining around it?

Requirements for writing:

- Keep all prose specific to the badge.
- Self-close `drg/requirement` (`{{</* drg/requirement number="1a" / */>}}`): the shortcode reads the text from `hugo/data/merit-badges/<badge>.json` by path, so it never drifts. The path comes from `number` when it is digit runs each followed by at most one letter (`1a2` → `1.a.2`); otherwise add `req_path="…"`. Never write text inside it: `bun run check:drg-quotes` (CI) fails on any quote that does not read from the data. To show a parent with its list in one quote, add `children="true"`. For a child whose own text is a bare topic ("A managed watershed"), use a self-closed `drg/inherited-requirement` when the merged sentence reads correctly; when it does not (the parent's limit, such as "TWO of", gets lost), quote the parent and then the child.
- Match the page structure to the parent-requirement pattern you identified in Phase 1B:
  - **umbrella parent** → brief orienting intro, then child sections or child pages
  - **hybrid parent** → teach the parent's standalone content first, then move into child sections, then add a short synthesis or bridge
  - **inherited-action parent** → mirror the parent verbs in the child section structure when that makes the requirement clearer
- If a requirement names a formal artifact, include the actual artifact text or enumerated items when needed for accurate teaching.
- Keep official resources relevant to the requirement they belong to.
- Preserve valid front matter, `guide_nav`, and prev/next links.
- Replace placeholder titles like `[TITLE]` and group labels like `[GROUP: Requirement 3]` with polished final text when completing the guide.

### Phase 3: Resources and Verification

1. Keep or add official resource shortcodes:
   - `drg/video` for YouTube
   - `drg/external-link` for other official URLs
2. Before adding a YouTube video, verify it with the project's video verification workflow.
3. After making guide changes, run relevant checks when appropriate, such as:
   - `BADGE_SLUGS="$ARGUMENTS" bun run verify:drg-resources`
   - `bun run build`

### Phase 4: Image Handoff

During writing, add inline `<!-- IMAGE: ... -->` placeholders for any image that clearly passes the Image Value Test. In normal guide production, you should expect to leave at least one high-value image placeholder for the badge unless, after deliberate review, you truly cannot justify even a single non-decorative image.

Do not treat image placeholders as optional polish. They are the primary handoff from `drg` to `drg-images`, and they should be placed inline at the exact teaching moment where the future image belongs.

After the guide content is complete and verification passes, immediately invoke the
`drg-images` skill with the same `$ARGUMENTS`.

Do not stop after content-only completion when image placeholders are present. Hand
those placeholders off to `drg-images`, which owns `images.json`, image generation,
AVIF conversion, and shortcode replacement. If no placeholders were added, `drg-images` must still run and may infer image candidates directly from the finished guide content.

Use the Skill tool to run:

`drg-images $ARGUMENTS`

### Phase 5: Conditional Video Handoff

After `drg-images` completes, determine whether to run `drg-videos`.

Use the badge data already read in Phase 1B from
`hugo/data/merit-badges/$ARGUMENTS.json`. Check whether any requirement or
subrequirement anywhere in the badge JSON has a `resources` field. This check must
cover the full requirement tree at any depth, not just top-level requirements or
immediate children.

- If any requirement node anywhere in the source JSON has `resources`, skip
  `drg-videos`. Official resource links already exist for this badge, so a
  supplemental video pass would be redundant.
- If no requirement node anywhere in the source JSON has `resources`, continue to
  the next check.

Before invoking `drg-videos`, check whether
`hugo/content/merit-badges/$ARGUMENTS/guide/videos.json` already exists.

- If `guide/videos.json` already exists, skip `drg-videos`. The video workflow has
  already run for this badge.
- If `guide/videos.json` does not exist and the source JSON has no `resources`
  anywhere, invoke `drg-videos` with the same `$ARGUMENTS`.

Use the Skill tool to run only when both conditions pass:

`drg-videos $ARGUMENTS`

If `drg-videos` encounters an unrecoverable error, report it to the user and stop.
Do not treat that as a failure of the completed guide-writing pass.

### Phase 6: Resume Behavior

If a guide already exists, do not overwrite it wholesale. Read what is there, preserve completed work, and continue editing the existing guide files.

**Resume means finish, not restart.** When resuming a partially-written guide, complete all remaining pages without stopping. Do not summarize what has been done and ask whether to proceed — just continue writing from where the guide left off.

Work page-by-page and turn scaffold placeholders into complete Scout-friendly content. Keep the deterministic scaffold structure intact unless the user explicitly asks for a structural change.

**Write every page before moving to Phase 3.** Do not stop after a subset of pages, do not offer progress summaries mid-guide, do not ask whether to continue. Move directly from one page to the next until all pages are complete.

Requirements for writing:

- Keep all prose specific to the badge.
- Self-close `drg/requirement` (`{{</* drg/requirement number="1a" / */>}}`): the shortcode reads the text from `hugo/data/merit-badges/<badge>.json` by path, so it never drifts. The path comes from `number` when it is digit runs each followed by at most one letter (`1a2` → `1.a.2`); otherwise add `req_path="…"`. Never write text inside it: `bun run check:drg-quotes` (CI) fails on any quote that does not read from the data. To show a parent with its list in one quote, add `children="true"`. For a child whose own text is a bare topic ("A managed watershed"), use a self-closed `drg/inherited-requirement` when the merged sentence reads correctly; when it does not (the parent's limit, such as "TWO of", gets lost), quote the parent and then the child.
- Match the page structure to the parent-requirement pattern you identified in Phase 1B:
  - **umbrella parent** → brief orienting intro, then child sections or child pages
  - **hybrid parent** → teach the parent's standalone content first, then move into child sections, then add a short synthesis or bridge
  - **inherited-action parent** → mirror the parent verbs in the child section structure when that makes the requirement clearer
- Keep official resources relevant to the requirement they belong to.
- Preserve valid front matter, `guide_nav`, and prev/next links.
- Replace placeholder titles like `[TITLE]` and group labels like `[GROUP: Requirement 3]` with polished final text when completing the guide.

### Phase 3: Resources and Verification

1. Keep or add official resource shortcodes:
   - `drg/video` for YouTube
   - `drg/external-link` for other official URLs
2. Before adding a YouTube video, verify it with the project's video verification workflow.
3. After making guide changes, run relevant checks when appropriate, such as:
   - `BADGE_SLUGS="$ARGUMENTS" bun run verify:drg-resources`
   - `bun run build`

### Phase 4: Image Handoff

During writing, add inline `<!-- IMAGE: ... -->` placeholders for any image that clearly passes the Image Value Test. In normal guide production, you should expect to leave at least one high-value image placeholder for the badge unless, after deliberate review, you truly cannot justify even a single non-decorative image.

Do not treat image placeholders as optional polish. They are the primary handoff from `drg` to `drg-images`, and they should be placed inline at the exact teaching moment where the future image belongs.

After the guide content is complete and verification passes, immediately invoke the
`drg-images` skill with the same `$ARGUMENTS`.

Do not stop after content-only completion when image placeholders are present. Hand
those placeholders off to `drg-images`, which owns `images.json`, image generation,
AVIF conversion, and shortcode replacement. If no placeholders were added, `drg-images` must still run and may infer image candidates directly from the finished guide content.

Use the Skill tool to run:

`drg-images $ARGUMENTS`

### Phase 5: Conditional Video Handoff

After `drg-images` completes, determine whether to run `drg-videos`.

Use the badge data already read in Phase 1B from
`hugo/data/merit-badges/$ARGUMENTS.json`. Check whether any requirement or
subrequirement anywhere in the badge JSON has a `resources` field. This check must
cover the full requirement tree at any depth, not just top-level requirements or
immediate children.

- If any requirement node anywhere in the source JSON has `resources`, skip
  `drg-videos`. Official resource links already exist for this badge, so a
  supplemental video pass would be redundant.
- If no requirement node anywhere in the source JSON has `resources`, continue to
  the next check.

Before invoking `drg-videos`, check whether
`hugo/content/merit-badges/$ARGUMENTS/guide/videos.json` already exists.

- If `guide/videos.json` already exists, skip `drg-videos`. The video workflow has
  already run for this badge.
- If `guide/videos.json` does not exist and the source JSON has no `resources`
  anywhere, invoke `drg-videos` with the same `$ARGUMENTS`.

Use the Skill tool to run only when both conditions pass:

`drg-videos $ARGUMENTS`

If `drg-videos` encounters an unrecoverable error, report it to the user and stop.
Do not treat that as a failure of the completed guide-writing pass.

### Phase 6: Resume Behavior

If a guide already exists, do not overwrite it wholesale. Read what is there, preserve completed work, and continue editing the existing guide files.

**Resume means finish, not restart.** When resuming a partially-written guide, complete all remaining pages without stopping. Do not summarize what has been done and ask whether to proceed — just continue writing from where the guide left off.


