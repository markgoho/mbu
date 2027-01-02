/**
 * Keeps the outgoing edition of every badge whose requirements changed, so the
 * site can still show it. Run it after the sync that brought the new edition
 * in, before committing:
 *
 *   bun run sync:edition 2028          sync, then keep what was there as 2027
 *   bun scripts/keep-edition.ts 2028 [--ref <commit>]
 *
 * The outgoing text is read from --ref (default HEAD).
 */
import { $ } from "bun";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
import {
  compareBadges,
  CURRENT_DIR,
  EDITIONS_DIR,
  type BadgeData,
} from "./lib/requirement-editions.ts";

const [next = "", ...flags] = process.argv.slice(2);
if (!/^20\d\d$/.test(next)) {
  console.error(
    "Usage: bun scripts/keep-edition.ts <new edition's year> [--ref <commit>]",
  );
  process.exit(1);
}
const refFlag = flags.indexOf("--ref");
const ref = refFlag === -1 ? "HEAD" : (flags[refFlag + 1] ?? "HEAD");
const year = String(Number(next) - 1);
const dir = join(EDITIONS_DIR, year);
mkdirSync(dir, { recursive: true });

const kept: string[] = [];
for (const slug of await currentSlugs()) {
  const target = Bun.file(join(dir, `${slug}.json`));
  // A second sync in the same year must not overwrite the outgoing text.
  if (await target.exists()) continue;
  const old = await $`git show ${ref}:hugo/data/merit-badges/${slug}.json`
    .nothrow()
    .quiet();
  if (old.exitCode !== 0) continue;
  const before = JSON.parse(old.stdout.toString()) as BadgeData;
  const after = (await Bun.file(
    join(CURRENT_DIR, `${slug}.json`),
  ).json()) as BadgeData;
  if (!compareBadges(before, after)) continue;
  await Bun.write(
    target,
    `${JSON.stringify({ ...before, edition: { year, next } }, undefined, 2)}\n`,
  );
  kept.push(slug);
}
console.log(
  `Kept the ${year} edition of ${kept.length} badge(s): ${kept.join(", ")}`,
);

async function currentSlugs(): Promise<string[]> {
  const files = await Array.fromAsync(new Bun.Glob("*.json").scan(CURRENT_DIR));
  return files.map(file => file.replace(/\.json$/, "")).sort();
}
