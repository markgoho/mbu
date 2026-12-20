/**
 * Lists requirements that rendered with no highlighted action verb.
 *
 * uni-theme's text/emphasize-verbs.html wraps action verbs in requirement
 * text in <strong class="req-verb">. Almost every requirement asks the
 * Scout to do something, so one with zero highlights usually means the
 * theme's verb list or rules missed a verb ("Relate", "...or read a book").
 * This builds the site and checks the rendered HTML, so it tests exactly
 * what ships, with the theme's own list -- nothing is duplicated here.
 *
 * Not flagged (zero is expected):
 *   - chips: short noun items, never emphasized by design
 *   - boilerplate stems: "Do the following:", "Do ONE of the following:",
 *     "Option A"
 *   - questions: text that is nothing but questions ("What is the
 *     Turing test?"); the task is to answer, there is no verb to bold
 *   - lead-in stems: a one-sentence parent whose own text ends in ":"
 *     or is a short label ("Before doing requirements 3 through 15:",
 *     "Modern Particle Physics.", "Corn"), when every child carries a
 *     highlight or is a "Do ... the following" stem -- the task lives in
 *     the children
 *   - list items under a stem that names "the following" or ends in ":"
 *     ("Give a summary of any TWO of the following" -> "James E. West"),
 *     unless the stem is a "Do ... the following" one: those children
 *     are tasks in their own right and must carry a verb
 *   - label groups: sibling items none of which carries a highlight and
 *     none of which ends like a sentence ("Swimming" / "Biking" /
 *     "Running", "Corn" / "Cotton" / ..., "Home stovetop or oven fire").
 *     A real task ends in "." -- "Do a basic ollie and at least one
 *     variation." stays flagged even under "Do ALL of the following:".
 *
 * Usage:
 *   bun run audit:req-verbs                         # vendored theme
 *   bun run audit:req-verbs --theme ../uni-theme    # local theme checkout
 *   bun run audit:req-verbs --public hugo/public    # skip the build
 *   BADGE_SLUGS="cybersecurity,camping" bun run audit:req-verbs
 *   ... --strict                                    # exit 1 on any miss
 *   DEBUG=1 bun run audit:req-verbs ...             # print what each exemption skipped (stderr)
 */
import type { Cheerio, CheerioAPI } from "cheerio";
import * as cheerio from "cheerio";
import type { Element } from "domhandler";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { parseArgs } from "node:util";

const { values: args } = parseArgs({
  options: {
    theme: { type: "string" },
    public: { type: "string" },
    strict: { type: "boolean", default: false },
  },
});

const repoRoot = resolve(import.meta.dir, "..");
const hugoDir = join(repoRoot, "hugo");

const BOILERPLATE = /\bDo\b[^.]*\bthe following\b|^Option\b/i;
/** A "Do ... the following" stem: its children are tasks, not list items. */
const DO_STEM = /\bDo\b[^.]*\bthe following\b/i;
const LIST_STEM = /\bthe following\b|:$/i;
const QUESTIONS = /^(?:[^.!?]*\?\s*)+$/;
const SENTENCE_END = /[.!?]["'”’)]*$/;

type Miss = { badge: string; path: string; text: string };

function build(): string {
  if (args.public) return resolve(args.public);
  const out = mkdtempSync(join(tmpdir(), "mbu-req-verbs-"));
  const cmd = ["hugo", "-s", hugoDir, "-d", out, "--quiet"];
  const env: Record<string, string | undefined> = { ...process.env };
  if (args.theme) {
    // The local checkout only wins over _vendor when vendor paths are ignored.
    env.HUGO_MODULE_REPLACEMENTS = `github.com/markgoho/uni-theme -> ${resolve(args.theme)}`;
    cmd.push("--ignoreVendorPaths", "**");
  }
  const result = Bun.spawnSync(cmd, {
    env,
    stderr: "inherit",
    stdout: "inherit",
  });
  if (result.exitCode !== 0)
    throw new Error(`hugo build failed (exit ${result.exitCode})`);
  return out;
}

/** Only the requirement's own elements, never one of its children's. */
function own(
  $: CheerioAPI,
  el: Cheerio<Element>,
  selector: string,
): Cheerio<Element> {
  return el
    .find(selector)
    .filter(
      (_, t) => $(t).parent().closest(".req-card, .req-child")[0] === el[0],
    );
}

/**
 * A requirement's own text: its text block, or -- for a one-sentence
 * requirement the theme promoted into the heading -- that heading.
 */
function ownText($: CheerioAPI, el: Cheerio<Element>): Cheerio<Element> {
  const text = own($, el, ".req-card__text, .req-child__text");
  return text.length
    ? text
    : own($, el, ".req-card__title--verbatim, .req-child__title--verbatim");
}

function textOf(t: Cheerio<Element>): string {
  return `${t.attr("data-lead") ?? ""} ${t.text()}`.replace(/\s+/g, " ").trim();
}

function debug(
  kind: string,
  badge: string,
  path: string | undefined,
  text: string,
) {
  if (process.env.DEBUG)
    console.error(`[${kind}] ${badge} ${path} | ${text.slice(0, 120)}`);
}

function hasVerb($: CheerioAPI, el: Cheerio<Element>): boolean {
  return ownText($, el).find(".req-verb").length > 0;
}

/** The requirement's direct child requirements. */
function children($: CheerioAPI, el: Cheerio<Element>): Cheerio<Element> {
  return el
    .find(".req-child")
    .filter(
      (_, c) => $(c).parent().closest(".req-card, .req-child")[0] === el[0],
    );
}

/** Siblings with no highlight that don't end like a sentence: a list of labels. */
function isLabelGroup($: CheerioAPI, siblings: Cheerio<Element>): boolean {
  if (siblings.length < 2) return false;
  return siblings.toArray().every(s => {
    const sib = $(s);
    if (sib.hasClass("req-child--chips")) return true;
    return !hasVerb($, sib) && !SENTENCE_END.test(textOf(ownText($, sib)));
  });
}

/** A stem that only leads into children which carry the tasks. */
function isLeadInStem(
  $: CheerioAPI,
  el: Cheerio<Element>,
  text: string,
): boolean {
  const kids = children($, el);
  if (kids.length === 0) return false;
  if (/[.!?;]\s/.test(text)) return false; // one sentence, or it may hide a verb
  if (!text.endsWith(":") && text.split(" ").length > 4) return false;
  return kids
    .toArray()
    .every(k => hasVerb($, $(k)) || BOILERPLATE.test(textOf(ownText($, $(k)))));
}

function auditPage($: CheerioAPI, badge: string) {
  const misses: Miss[] = [];
  const counts = {
    highlighted: 0,
    chip: 0,
    boilerplate: 0,
    question: 0,
    stem: 0,
    fragment: 0,
    labels: 0,
    noText: 0,
  };

  $("[data-anchor]").each((_, node) => {
    const el = $(node as Element);
    if (!el.is(".req-card, .req-child")) return;
    if (el.hasClass("req-child--chips")) return void counts.chip++;

    const t = ownText($, el);
    if (t.length === 0) return void counts.noText++;
    if (t.find(".req-verb").length > 0) return void counts.highlighted++;

    const text = textOf(t);
    if (BOILERPLATE.test(text)) return void counts.boilerplate++;
    if (QUESTIONS.test(text))
      return void (counts.question++,
      debug("question", badge, el.attr("data-anchor"), text));
    if (isLeadInStem($, el, text))
      return void (counts.stem++,
      debug("stem", badge, el.attr("data-anchor"), text));

    const parent = el
      .parent()
      .closest(".req-card, .req-child") as Cheerio<Element>;
    if (parent.length) {
      const stem = textOf(ownText($, parent));
      if (LIST_STEM.test(stem) && !DO_STEM.test(stem))
        return void counts.fragment++;
      if (isLabelGroup($, children($, parent)))
        return void (counts.labels++,
        debug("labels", badge, el.attr("data-anchor"), text));
    }

    misses.push({ badge, path: el.attr("data-anchor") ?? "?", text });
  });
  return { misses, counts };
}

const publicDir = build();
const pages = new Bun.Glob("merit-badges/*/requirements/index.html");
const only = process.env.BADGE_SLUGS?.split(",").map(s => s.trim());

const misses: Miss[] = [];
const totals = {
  highlighted: 0,
  chip: 0,
  boilerplate: 0,
  question: 0,
  stem: 0,
  fragment: 0,
  labels: 0,
  noText: 0,
};
for await (const rel of pages.scan(publicDir)) {
  const badge = rel.split("/")[1] ?? "";
  if (only && !only.includes(badge)) continue;
  const file = join(publicDir, rel);
  if (!existsSync(file)) continue;
  const result = auditPage(cheerio.load(await Bun.file(file).text()), badge);
  misses.push(...result.misses);
  for (const k of Object.keys(totals) as (keyof typeof totals)[])
    totals[k] += result.counts[k];
}

misses.sort(
  (a, b) =>
    a.badge.localeCompare(b.badge) ||
    a.path.localeCompare(b.path, undefined, { numeric: true }),
);
for (const m of misses) {
  console.log(
    `${m.badge} ${m.path} | ${m.text.length > 140 ? `${m.text.slice(0, 140)}…` : m.text}`,
  );
}

const firstWords = new Map<string, number>();
for (const m of misses) {
  const w = m.text.match(/[A-Za-z]+/)?.[0] ?? "";
  firstWords.set(w, (firstWords.get(w) ?? 0) + 1);
}
const top = [...firstWords].sort((a, b) => b[1] - a[1]).slice(0, 20);

console.log(
  `\n${misses.length} requirement(s) with no highlighted verb.` +
    ` OK: ${totals.highlighted} highlighted, ${totals.boilerplate} boilerplate, ${totals.question} questions, ` +
    `${totals.stem} lead-in stems, ${totals.fragment} stem fragments, ${totals.labels} label-group items, ` +
    `${totals.chip} chips, ${totals.noText} without a text block.`,
);
if (top.length)
  console.log(
    `Most common first words: ${top.map(([w, n]) => `${w} ${n}`).join(", ")}`,
  );

if (args.strict && misses.length > 0) process.exit(1);
