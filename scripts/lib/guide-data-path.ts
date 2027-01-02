import { existsSync, readFileSync } from "node:fs";

/**
 * The badge data a badge's guides quote: the earlier edition they cover while
 * they wait for an update, else the current data. The template side is
 * hugo/layouts/partials/drg/badge-data.html.
 */
export function guideDataPath(slug: string): string {
  const pointer = `hugo/data/guide-requirements/${slug}.json`;
  if (!existsSync(pointer)) return `hugo/data/merit-badges/${slug}.json`;
  const { edition } = JSON.parse(readFileSync(pointer, "utf8")) as {
    edition: { covers: string };
  };
  return `hugo/data/requirement-editions/${edition.covers}/${slug}.json`;
}
