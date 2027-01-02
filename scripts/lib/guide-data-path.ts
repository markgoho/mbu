import { existsSync } from "node:fs";

/**
 * The badge data a badge's guides quote: the held earlier edition while a
 * guide waits for an update, else the current data. The template side is
 * hugo/layouts/partials/drg/badge-data.html.
 */
export function guideDataPath(slug: string): string {
  const held = `hugo/data/guide-requirements/${slug}.json`;
  return existsSync(held) ? held : `hugo/data/merit-badges/${slug}.json`;
}
