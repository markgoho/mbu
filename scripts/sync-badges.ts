/**
 * Syncs merit badge requirements from Scouting America's API, one badge at a
 * time, and then reports official badges that scripts/merit-badges.ts lacks.
 *
 *   bun run sync:badges                       every badge
 *   BADGE_NAME="camping" bun run sync:badges  one badge
 *   TEST_MODE=1 bun run sync:badges           archery, camping and first-aid
 *   bun run check:new-badges                  only the report
 */
import { $ } from "bun";
import { missingBadges } from "./lib/missing-badges.ts";
import { MERIT_BADGES } from "./merit-badges.ts";

const CATALOG_URL = "https://api.scouting.org/advancements/v2/meritBadges";
const TEST_BADGES = ["archery", "camping", "first-aid"];

const failed: string[] = [];
const onlyCheck = process.argv.includes("--check-new");
if (!onlyCheck) {
  const slugs = badgesToSync();
  for (const [index, slug] of slugs.entries()) {
    console.log(`[${index + 1}/${slugs.length}] ${slug}`);
    const result = await $`bun scripts/sync-requirements-api.ts`
      .env({ ...process.env, BADGE_NAME: slug })
      .nothrow()
      .quiet();
    if (result.exitCode === 0) continue;
    failed.push(slug);
    console.error(result.stderr.toString());
  }
  if (failed.length > 0) console.error(`Failed: ${failed.join(", ")}`);
}

const response = await fetch(CATALOG_URL);
if (!response.ok) {
  throw new Error(`Failed to fetch ${CATALOG_URL}: ${response.status}`);
}
const catalog = (await response.json()) as {
  meritBadges: { name: string; dateDiscontinued: string }[];
};
const missing = missingBadges(
  catalog.meritBadges
    .filter(badge => badge.dateDiscontinued === "")
    .map(badge => badge.name),
  MERIT_BADGES.map(badge => badge.title),
);
if (missing.length > 0) {
  console.error(
    `Official badges missing from scripts/merit-badges.ts: ${missing.join(", ")}`,
  );
} else {
  console.log("No official badge is missing from scripts/merit-badges.ts.");
}
if (failed.length > 0 || (onlyCheck && missing.length > 0)) process.exit(1);

function badgesToSync(): string[] {
  const only = process.env["BADGE_NAME"];
  if (only) return [only];
  if (process.env["TEST_MODE"]) return TEST_BADGES;
  return MERIT_BADGES.map(badge => badge.slug);
}
