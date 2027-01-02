/**
 * Compares every kept edition of a badge's requirements with the current one,
 * for the "what changed" pages. Runs before each Hugo build; the output,
 * hugo/data/requirement-changes/, is not committed.
 */
import { mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";
import { toPageRows } from "../hugo/_vendor/github.com/markgoho/uni-theme/assets/ts/requirement-diff.ts";
import {
  CHANGES_DIR,
  compareBadges,
  CURRENT_DIR,
  EDITIONS_DIR,
  listEditions,
} from "./lib/requirement-editions.ts";

rmSync(CHANGES_DIR, { recursive: true, force: true });
const editions = await listEditions();
const unchanged: string[] = [];

for (const { year, slug } of editions) {
  const before = await Bun.file(
    join(EDITIONS_DIR, year, `${slug}.json`),
  ).json();
  const after = await Bun.file(join(CURRENT_DIR, `${slug}.json`)).json();
  const changes = compareBadges(before, after);
  if (!changes) {
    unchanged.push(`${year}/${slug}`);
    continue;
  }
  mkdirSync(join(CHANGES_DIR, year), { recursive: true });
  await Bun.write(
    join(CHANGES_DIR, year, `${slug}.json`),
    JSON.stringify({ ...changes, rows: toPageRows(changes.rows) }),
  );
}

console.log(
  `Compared ${editions.length} earlier edition(s) with the current requirements.`,
);
if (unchanged.length > 0) {
  console.log(`Same as the current requirements: ${unchanged.join(", ")}`);
}
