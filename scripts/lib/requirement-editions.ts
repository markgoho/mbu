import { Glob } from "bun";
import { join } from "node:path";
import {
  compareRequirements,
  diffText,
  hasTextChange,
  type ChangeRow,
  type DiffPart,
  type RequirementNode,
} from "./requirement-diff.ts";

const DATA = join(import.meta.dir, "../../hugo/data");
export const CURRENT_DIR = join(DATA, "merit-badges");
/** requirement-editions/<year>/<slug>.json: a badge's data as it was that year. */
export const EDITIONS_DIR = join(DATA, "requirement-editions");
/** Built from the two above by scripts/build-requirement-changes.ts; not committed. */
export const CHANGES_DIR = join(DATA, "requirement-changes");

export type BadgeRequirement = {
  path: string;
  text: string;
  subrequirements?: BadgeRequirement[];
};

export type BadgeData = {
  notes?: string[];
  requirements: BadgeRequirement[];
};

export type BadgeChanges = {
  notes: DiffPart[];
  rows: ChangeRow[];
};

/** A row as the site's templates read it. */
export type PageRow = Omit<ChangeRow, "children"> & {
  has_change: boolean;
  /** Set when the row stands for several unchanged siblings. */
  through?: { path: string; from: string };
  children: PageRow[];
};

const lastSegment = (path = ""): string => path.split(".").at(-1) ?? "";

/**
 * Shortens a comparison for reading: neighboring subrequirements that did not
 * change become one row, unless one of them moved to another letter.
 */
export function toPageRows(rows: ChangeRow[], depth = 1): PageRow[] {
  const out: PageRow[] = [];
  let canExtend = false;
  for (const row of rows) {
    const has_change = hasTextChange(row);
    const isQuiet =
      depth > 1 &&
      !has_change &&
      lastSegment(row.path) === lastSegment(row.from);
    const last = out.at(-1);
    if (isQuiet && canExtend && last) {
      last.through = { path: row.path ?? "", from: row.from ?? "" };
      continue;
    }
    out.push({
      ...row,
      has_change,
      ...(isQuiet
        ? {
            status: "same",
            parts: [{ op: "=", text: "Unchanged." }],
            children: [],
          }
        : { children: toPageRows(row.children, depth + 1) }),
    });
    canExtend = isQuiet;
  }
  return out;
}

const toNode = (req: BadgeRequirement): RequirementNode => ({
  path: req.path,
  text: req.text,
  children: (req.subrequirements ?? []).map(toNode),
});

/** What changed between two editions, or undefined when nothing did. */
export function compareBadges(
  before: BadgeData,
  after: BadgeData,
): BadgeChanges | undefined {
  const notes = diffText(
    (before.notes ?? []).join(" "),
    (after.notes ?? []).join(" "),
  );
  const hasNoteChange = notes.some(part => part.op !== "=");
  const rows = compareRequirements(
    before.requirements.map(toNode),
    after.requirements.map(toNode),
  );
  if (!hasNoteChange && !rows.some(hasTextChange)) return undefined;
  return { notes: hasNoteChange ? notes : [], rows };
}

export async function listEditions(): Promise<
  { year: string; slug: string }[]
> {
  const files = await Array.fromAsync(new Glob("*/*.json").scan(EDITIONS_DIR));
  return files.sort().map(file => {
    const [year = "", name = ""] = file.split("/");
    return { year, slug: name.replace(/\.json$/, "") };
  });
}
