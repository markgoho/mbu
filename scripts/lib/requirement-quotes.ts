/**
 * Scout-guide requirement quotes (`drg/requirement`) against the synced
 * badge data (#392): which copies match the data, and which drift.
 */

export interface DataRequirement {
  req_id: string;
  path: string;
  text: string;
  subrequirements?: DataRequirement[];
}

/**
 * from-data: self-closed, so the text comes from the data at its path.
 * missing: self-closed, but no data at its path: renders nothing.
 * option: keeps its own text and has option=: a curated option label,
 * an explicit override that is never compared or emptied.
 * match / differs: the quote keeps its own text, equal to / unlike the
 * data. no-path / unmapped: the quote keeps its own text and has no data
 * to compare (path not in the data / number does not convert).
 */
export type QuoteStatus =
  | "from-data"
  | "missing"
  | "option"
  | "match"
  | "differs"
  | "no-path"
  | "unmapped";

export interface QuoteClassification {
  number: string;
  path: string;
  status: QuoteStatus;
}

// A self-closed quote (`… />}}`, group 2 undefined) or a paired one
// with its own text (group 2).
const QUOTE_PATTERN =
  /\{\{< drg\/requirement ([^>]*?)(?:\/>\}\}|>\}\}([\s\S]*?)\{\{< \/drg\/requirement >\}\})/g;

function attribute(attributes: string, name: string): string | undefined {
  return new RegExp(`\\b${name}="([^"]*)"`).exec(attributes)?.[1];
}

/**
 * A requirement number as a data path, converted the way mbu's
 * drg/requirement-source.html hook converts it: only plain digit runs
 * each followed by at most one letter ("1a2" -> "1.a.2"). "" for any
 * other number ("6bii", "6b.2"), which needs req_path.
 */
export function numberToPath(number: string): string {
  const lower = number.toLowerCase();
  if (!/^([0-9]+[a-z]?)+$/.test(lower)) return "";
  return (lower.match(/[0-9]+|[a-z]/g) ?? []).join(".");
}

/** The text a reader sees: link targets dropped, whitespace collapsed. */
function normalize(text: string): string {
  return text
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/\s+/g, " ")
    .trim();
}

function findText(
  requirements: DataRequirement[],
  path: string,
): string | undefined {
  for (const requirement of requirements) {
    if (requirement.path === path) return requirement.text;
    const found = findText(requirement.subrequirements ?? [], path);
    if (found !== undefined) return found;
  }
  return undefined;
}

function classify(
  attributes: string,
  inner: string | undefined,
  requirements: DataRequirement[],
): QuoteClassification {
  const number = attribute(attributes, "number") ?? "";
  const path = attribute(attributes, "req_path") || numberToPath(number);
  const dataText = path ? findText(requirements, path) : undefined;
  if (inner === undefined) {
    return {
      number,
      path,
      status: dataText === undefined ? "missing" : "from-data",
    };
  }
  if (attribute(attributes, "option") !== undefined) {
    return { number, path, status: "option" };
  }
  const status: QuoteStatus =
    path === ""
      ? "unmapped"
      : dataText === undefined
        ? "no-path"
        : normalize(dataText) === normalize(inner)
          ? "match"
          : "differs";
  return { number, path, status };
}

/** Every drg/requirement quote on a guide page, checked against the data. */
export function classifyQuotes(
  pageText: string,
  requirements: DataRequirement[],
): QuoteClassification[] {
  return [...pageText.matchAll(QUOTE_PATTERN)].map(match =>
    classify(match[1] ?? "", match[2], requirements),
  );
}

/**
 * The page with each matching quote self-closed, so its text comes from
 * the data through the drg/requirement-source.html hook. Other quotes
 * are left as written.
 */
export function emptyMatchingQuotes(
  pageText: string,
  requirements: DataRequirement[],
): string {
  return pageText.replace(
    QUOTE_PATTERN,
    (whole: string, attributes: string, inner: string | undefined) =>
      classify(attributes, inner, requirements).status === "match"
        ? `{{< drg/requirement ${attributes.trimEnd()} />}}`
        : whole,
  );
}
