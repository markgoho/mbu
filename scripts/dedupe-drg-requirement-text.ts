/**
 * Scout-guide requirement quotes come from the synced badge data (#392):
 * a self-closed `{{< drg/requirement number="1a" />}}` renders the text at
 * that path through mbu's drg/requirement-source.html hook.
 *
 * Reports every self-closed quote with no data at its path (missing), and
 * every quote that still carries its own text and does not match the
 * data (differs), whose path is not in the data (no-path), or whose
 * number does not convert to a path (unmapped; add req_path). With
 * --apply, self-closes every quote that matches the data.
 *
 *   bun run dedupe:drg-requirements [--apply]
 *   BADGE_SLUGS="camping,hiking" bun run dedupe:drg-requirements
 */
import { Glob } from "bun";
import {
  classifyQuotes,
  emptyMatchingQuotes,
  type DataRequirement,
  type QuoteStatus,
} from "./lib/requirement-quotes.ts";

const apply = process.argv.includes("--apply");
const onlySlugs = (process.env["BADGE_SLUGS"] ?? "")
  .split(",")
  .map(slug => slug.trim())
  .filter(Boolean);

const totals: Record<QuoteStatus, number> = {
  "from-data": 0,
  missing: 0,
  option: 0,
  extends: 0,
  match: 0,
  differs: 0,
  "no-path": 0,
  unmapped: 0,
};
const review = new Map<string, string[]>();
let filesChanged = 0;

for await (const filePath of new Glob(
  "hugo/content/merit-badges/*/guide/**/*.md",
).scan(".")) {
  const slug = filePath.split("/")[3] ?? "";
  if (onlySlugs.length > 0 && !onlySlugs.includes(slug)) continue;
  const dataFile = Bun.file(`hugo/data/merit-badges/${slug}.json`);
  if (!(await dataFile.exists())) continue;
  const requirements = (
    (await dataFile.json()) as {
      requirements: DataRequirement[];
    }
  ).requirements;

  const pageText = await Bun.file(filePath).text();
  for (const quote of classifyQuotes(pageText, requirements)) {
    totals[quote.status] += 1;
    if (["from-data", "option", "extends", "match"].includes(quote.status))
      continue;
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
  `from-data ${totals["from-data"]}, missing ${totals.missing}, option ${totals.option}, extends ${totals.extends}, match ${totals.match}, differs ${totals.differs}, no-path ${totals["no-path"]}, unmapped ${totals.unmapped}`,
);
if (apply)
  console.log(`Self-closed matching quotes in ${filesChanged} file(s).`);
else if (totals.match > 0)
  console.log("Run with --apply to self-close the matching quotes.");
