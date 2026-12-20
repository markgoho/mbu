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
 *   - list items under a stem that names "the following" or ends in ":"
 *     ("Give a summary of any TWO of the following" -> "James E. West"),
 *     unless the stem is a "Do ... the following" one: those children
 *     are tasks in their own right and must carry a verb
 *
 * Usage:
 *   bun run audit:req-verbs                         # vendored theme
 *   bun run audit:req-verbs --theme ../uni-theme    # local theme checkout
 *   bun run audit:req-verbs --public hugo/public    # skip the build
 *   BADGE_SLUGS="cybersecurity,camping" bun run audit:req-verbs
 *   ... --strict                                    # exit 1 on any miss
 */
import * as cheerio from "cheerio";
import type { Cheerio, CheerioAPI } from "cheerio";
import type { Element } from "domhandler";
import { mkdtempSync, existsSync } from "node:fs";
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
const LIST_STEM = /\bthe following\b|:$/i;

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
  const result = Bun.spawnSync(cmd, { env, stderr: "inherit", stdout: "inherit" });
  if (result.exitCode !== 0) throw new Error(`hugo build failed (exit ${result.exitCode})`);
  return out;
}

/** Only the requirement's own elements, never one of its children's. */
function own($: CheerioAPI, el: Cheerio<Element>, selector: string): Cheerio<Element> {
  return el.find(selector).filter((_, t) => $(t).parent().closest(".req-card, .req-child")[0] === el[0]);
}

/**
 * A requirement's own text: its text block, or -- for a one-sentence
 * requirement the theme promoted into the heading -- that heading.
 */
function ownText($: CheerioAPI, el: Cheerio<Element>): Cheerio<Element> {
  const text = own($, el, ".req-card__text, .req-child__text");
  return text.length ? text : own($, el, ".req-card__title--verbatim, .req-child__title--verbatim");
}

function textOf(t: Cheerio<Element>): string {
  return `${t.attr("data-lead") ?? ""} ${t.text()}`.replace(/\s+/g, " ").trim();
}

function auditPage($: CheerioAPI, badge: string) {
  const misses: Miss[] = [];
  const counts = { highlighted: 0, chip: 0, boilerplate: 0, fragment: 0, noText: 0 };

  $("[data-anchor]").each((_, node) => {
    const el = $(node);
    if (!el.is(".req-card, .req-child")) return;
    if (el.hasClass("req-child--chips")) return void counts.chip++;

    const t = ownText($, el);
    if (t.length === 0) return void counts.noText++;
    if (t.find(".req-verb").length > 0) return void counts.highlighted++;

    const text = textOf(t);
    if (BOILERPLATE.test(text)) return void counts.boilerplate++;

    const parent = el.parent().closest(".req-card, .req-child");
    if (parent.length) {
      const stem = textOf(ownText($, parent));
      if (LIST_STEM.test(stem) && !BOILERPLATE.test(stem)) return void counts.fragment++;
    }

    misses.push({ badge, path: el.attr("data-anchor") ?? "?", text });
  });
  return { misses, counts };
}

const publicDir = build();
const pages = new Bun.Glob("merit-badges/*/requirements/index.html");
const only = process.env.BADGE_SLUGS?.split(",").map((s) => s.trim());

const misses: Miss[] = [];
const totals = { highlighted: 0, chip: 0, boilerplate: 0, fragment: 0, noText: 0 };
for await (const rel of pages.scan(publicDir)) {
  const badge = rel.split("/")[1];
  if (only && !only.includes(badge)) continue;
  const file = join(publicDir, rel);
  if (!existsSync(file)) continue;
  const result = auditPage(cheerio.load(await Bun.file(file).text()), badge);
  misses.push(...result.misses);
  for (const k of Object.keys(totals) as (keyof typeof totals)[]) totals[k] += result.counts[k];
}

misses.sort((a, b) => a.badge.localeCompare(b.badge) || a.path.localeCompare(b.path, undefined, { numeric: true }));
for (const m of misses) {
  console.log(`${m.badge} ${m.path} | ${m.text.length > 140 ? `${m.text.slice(0, 140)}…` : m.text}`);
}

const firstWords = new Map<string, number>();
for (const m of misses) {
  const w = m.text.match(/[A-Za-z]+/)?.[0] ?? "";
  firstWords.set(w, (firstWords.get(w) ?? 0) + 1);
}
const top = [...firstWords].sort((a, b) => b[1] - a[1]).slice(0, 20);

console.log(
  `\n${misses.length} requirement(s) with no highlighted verb.` +
    ` OK: ${totals.highlighted} highlighted, ${totals.boilerplate} boilerplate, ` +
    `${totals.fragment} stem fragments, ${totals.chip} chips, ${totals.noText} without a text block.`,
);
if (top.length) console.log(`Most common first words: ${top.map(([w, n]) => `${w} ${n}`).join(", ")}`);

if (args.strict && misses.length > 0) process.exit(1);
