/**
 * Scout-guide requirement quotes come from the synced badge data (#392):
 * a self-closed `{{< drg/requirement number="1a" />}}` renders the text at
 * that path through mbu's drg/requirement-source.html hook.
 *
 * Covers drg/requirement and drg/inherited-requirement (whose own copy
 * is its topic). Reports every quote that does not read from the data:
 * self-closed with no data at its path (missing), an option= label not
 * in the data (option-label), and own text that matches the data
 * (match), differs from it (differs), adds to it (extends), has no data
 * path (no-path) or a number that does not convert (unmapped; add
 * req_path). With --apply, self-closes every quote that matches the
 * data (an inherited-requirement drops its topic). With --check, exits
 * 1 when any quote outside KNOWN_DRIFT does not read from the data
 * (CI: bun run check:drg-quotes).
 *
 *   bun run dedupe:drg-requirements [--apply]
 *   BADGE_SLUGS="camping,hiking" bun run dedupe:drg-requirements
 */
import { Glob } from "bun";
import { guideDataPath } from "./lib/guide-data-path.ts";
import {
  classifyQuotes,
  emptyMatchingQuotes,
  type DataRequirement,
  type QuoteStatus,
} from "./lib/requirement-quotes.ts";

const apply = process.argv.includes("--apply");
const check = process.argv.includes("--check");

// Quotes known not to match the data, each with its issue: `slug number`.
const KNOWN_DRIFT = new Set([
  // #398: the guide's req9 and req10 quote requirements that don't exist.
  "wilderness-survival 9",
  "wilderness-survival 10",
]);
const onlySlugs = (process.env["BADGE_SLUGS"] ?? "")
  .split(",")
  .map(slug => slug.trim())
  .filter(Boolean);

const totals: Record<QuoteStatus, number> = {
  "from-data": 0,
  missing: 0,
  "option-label": 0,
  extends: 0,
  match: 0,
  differs: 0,
  "no-path": 0,
  unmapped: 0,
};
const review = new Map<string, string[]>();
let filesChanged = 0;
let unreadQuotes = 0;

for await (const filePath of new Glob(
  "hugo/content/merit-badges/*/guide/**/*.md",
).scan(".")) {
  const slug = filePath.split("/")[3] ?? "";
  if (onlySlugs.length > 0 && !onlySlugs.includes(slug)) continue;
  const dataFile = Bun.file(guideDataPath(slug));
  if (!(await dataFile.exists())) continue;
  const requirements = (
    (await dataFile.json()) as {
      requirements: DataRequirement[];
    }
  ).requirements;

  const pageText = await Bun.file(filePath).text();
  for (const quote of classifyQuotes(pageText, requirements)) {
    totals[quote.status] += 1;
    if (quote.status === "from-data") continue;
    if (KNOWN_DRIFT.has(`${slug} ${quote.number}`)) continue;
    unreadQuotes += 1;
    const lines = review.get(slug) ?? [];
    lines.push(
      `  ${quote.status.padEnd(8)} ${quote.number.padEnd(10)} ${quote.path.padEnd(10)} ${filePath}`,
    );
    review.set(slug, lines);
  }

  if (apply) {
    const emptied = emptyMatchingQuotes(pageText, requirements);
    if (emptied !== pageText) {
      await Bun.write(filePath, emptied);
      filesChanged += 1;
    }
  }
}

for (const slug of [...review.keys()].sort()) {
  console.log(slug);
  for (const line of review.get(slug) ?? []) console.log(line);
}
console.log();
console.log(
  Object.entries(totals)
    .map(([status, count]) => `${status} ${count}`)
    .join(", "),
);
if (check && unreadQuotes > 0) {
  console.error(
    `${unreadQuotes} quote(s) do not read from the data. Self-close them (bun run dedupe:drg-requirements --apply for those that match), or add a known issue to KNOWN_DRIFT.`,
  );
  process.exitCode = 1;
}
if (apply)
  console.log(`Self-closed matching quotes in ${filesChanged} file(s).`);
else if (totals.match > 0)
  console.log("Run with --apply to self-close the matching quotes.");
