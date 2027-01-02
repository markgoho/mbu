/** The official badge names that our list of titles lacks. */
export function missingBadges(official: string[], ours: string[]): string[] {
  const known = new Set(ours.map(normalize));
  return official.filter(name => !known.has(normalize(name)));
}

/** Compares names without case, punctuation or a "(AI)" after them. */
function normalize(name: string): string {
  return name
    .replace(/\s*\([^)]*\)\s*$/, "")
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, " ")
    .trim();
}
