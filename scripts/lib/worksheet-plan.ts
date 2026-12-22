/**
 * A worksheet plan says which answer space each requirement of a badge gets.
 * Badges without a plan fall back to guessing from the verbs
 * (requirement-field-type.ts).
 *
 * A plan holds our labels only, never requirement text: the official wording
 * always comes from the badge data. A label must trace to the requirement's own
 * words, or be marked optional, because a Scout reads a column as a rule.
 */
import { createHash } from "node:crypto";
import type { Requirement } from "./requirement-field-type.ts";

export interface Column {
  name: string;
  /** Share of the width, relative to the other columns. */
  w: number;
  /** One short value (a date, an amount): a single line, never wrapped. */
  short?: boolean;
}

interface Table {
  label: string;
  cols: Column[];
  /** Row names, a number of unnamed rows, or one row per sub-requirement. */
  rows: string[] | number | "children";
  /** Heading of the row-name column. */
  rowHead?: string;
  /** Handwriting lines per row. */
  lines?: number;
  /** Headings that span several columns: [heading, number of columns]. */
  groups?: [string, number][];
}

export type PlanField =
  | { kind: "tick"; label: string }
  /** Tick boxes for choices the requirement text itself lists. */
  | { kind: "pick"; items: string[] }
  /** One-line answers, each with its label. */
  | { kind: "line"; labels: string[] }
  | { kind: "box"; label?: string; lines: number }
  /** Boxes side by side, one per thing the requirement tells apart. */
  | { kind: "split"; labels: string[]; lines: number }
  | { kind: "draw"; labels: string[]; height: number }
  /** Room to prepare for a conversation, and a tick for having had it. */
  | { kind: "talk"; label?: string; lines?: number; done?: string }
  | ({ kind: "grid" } & Table)
  /**
   * A table too wide for a portrait page. It prints on its own landscape page
   * at the end, and the requirement says which page.
   */
  | ({ kind: "log"; id: string } & Table)
  /** Points to a log that belongs to another requirement. */
  | { kind: "see"; id: string };

export interface PlanEntry {
  /** Fields under the requirement's own text. */
  fields?: PlanField[];
  /** Fields after the sub-requirements. */
  after?: PlanField[];
  /** Fields for each sub-requirement that has no entry of its own. */
  each?: PlanField[];
  /**
   * Print the sub-requirements as a plain list above `fields`, with a tick box
   * each when the Scout chooses among them. They need no entries. "plain"
   * leaves out the boxes, for a number in the text that counts something else.
   */
  list?: boolean | "plain";
  /**
   * Questions that help a Scout get started, printed as optional. They must
   * not give the answer away or ask for more than the requirement does.
   */
  prompt?: string;
  /**
   * Make one worksheet per option as well: the whole badge, with only that
   * option here. In the full worksheet each option gets its own pages at the
   * end, with an index here. For a requirement where a Scout picks one option.
   * Pass short names by path for options whose own title is too long.
   */
  optionPages?: true | Record<string, string>;
}

export type WorksheetPlan = Record<string, PlanEntry>;

/** Requirement path -> hash of the official text the plan was written for. */
export type PlanHashes = Record<string, string>;

function walk(reqs: Requirement[], visit: (r: Requirement) => void): void {
  for (const r of reqs) {
    visit(r);
    walk(r.subrequirements ?? [], visit);
  }
}

export function hashRequirements(reqs: Requirement[]): PlanHashes {
  const hashes: PlanHashes = {};
  walk(reqs, r => {
    hashes[r.path] = createHash("sha256")
      // Links are ours, added by detect:links; the official text is the rest.
      .update(r.text.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1"))
      .digest("hex")
      .slice(0, 12);
  });
  return hashes;
}

/** Whether the parent's plan already gives this sub-requirement its space. */
export function coversChildren(entry: PlanEntry | undefined): boolean {
  return (
    !!entry?.list ||
    !!entry?.fields?.some(
      f => (f.kind === "grid" || f.kind === "log") && f.rows === "children",
    )
  );
}

/** Every way a plan can disagree with the requirements it is for. */
export function planProblems(
  plan: WorksheetPlan,
  reqs: Requirement[],
  accepted: PlanHashes,
): string[] {
  const problems: string[] = [];
  const current = hashRequirements(reqs);

  for (const path of Object.keys(plan)) {
    if (!(path in current)) problems.push(`${path}: no such requirement`);
  }
  for (const path of new Set([
    ...Object.keys(current),
    ...Object.keys(accepted),
  ])) {
    if (current[path] !== accepted[path]) {
      problems.push(`${path}: the official text changed; review its plan`);
    }
  }

  const visit = (r: Requirement, given: boolean): void => {
    const entry = plan[r.path];
    const kids = r.subrequirements ?? [];
    const has = !!(entry?.fields?.length || entry?.after?.length);
    if (!kids.length && !has && !given) {
      problems.push(`${r.path}: no answer space`);
    }
    if (entry?.each?.some(f => f.kind === "log")) {
      problems.push(`${r.path}: a log can't repeat in "each"`);
    }
    for (const k of kids) {
      if (coversChildren(entry) && plan[k.path]) {
        problems.push(`${k.path}: never printed; ${r.path} already covers it`);
      }
      visit(k, coversChildren(entry) || !!entry?.each?.length);
    }
  };
  for (const r of reqs) visit(r, false);

  const all = Object.values(plan).flatMap(e => [
    ...(e.fields ?? []),
    ...(e.after ?? []),
    ...(e.each ?? []),
  ]);
  const logs = all.flatMap(f => (f.kind === "log" ? [f.id] : []));
  for (const f of all) {
    if (f.kind === "see" && !logs.includes(f.id)) {
      problems.push(`see "${f.id}": no such log`);
    }
  }
  return problems;
}

/** How many sub-requirements a Scout picks, or 0 when all of them are due. */
export function pickCount(req: Requirement): number {
  const mode = req.subrequirement_mode;
  const total = req.subrequirements?.length ?? 0;
  return mode?.type === "select" && mode.count && mode.count < total
    ? mode.count
    : 0;
}

const COUNT_WORDS = ["", "one", "two", "three", "four", "five", "six"];

/**
 * "Choose 5", "Choose at least 5" when the text sets a minimum, or "Choose 1 for
 * each book" when the text repeats the choice for each thing.
 */
export function pickLabel(req: Requirement): string {
  const count = pickCount(req);
  const number = `(?:${count}${COUNT_WORDS[count] ? `|${COUNT_WORDS[count]}` : ""})`;
  const minimum = new RegExp(
    `\\bat least ${number}\\b|\\b${number} or more\\b`,
    "i",
  );
  const repeated = new RegExp(
    `\\bdo ${number} of the following for each (\\w+)`,
    "i",
  ).exec(req.text)?.[1];
  return `Choose ${minimum.test(req.text) ? "at least " : ""}${count}${repeated ? ` for each ${repeated}` : ""}`;
}

/** "6.hog.c.1" as a Scout would say it: "6 (Hog) c1". */
export function planLabel(path: string): string {
  return path
    .split(".")
    .map(part => {
      if (!/^[a-z-]{3,}$/.test(part)) return part;
      const words = part.replace(/-/g, " ");
      return ` (${words[0]!.toUpperCase()}${words.slice(1)}) `;
    })
    .join("")
    .trim();
}

/** "Beef Cattle", from "Option A—Beef Cattle. Do ALL of the following:". */
export function optionLabel(
  parent: PlanEntry | undefined,
  option: Requirement,
): string {
  const names = parent?.optionPages;
  return (
    (typeof names === "object" && names[option.path]) ||
    option.text.split(/\.(?:\s|$)/)[0]!.replace(/^Option [A-Z]\s*[—–-]\s*/, "")
  );
}

export interface OptionVariant {
  /** The requirement the option belongs to: "6". */
  requirement: string;
  /** The label as it appears in the file name: "beef-cattle". */
  id: string;
  /** "Beef Cattle", from "Option A—Beef Cattle. Do ALL of the following:". */
  label: string;
  requirements: Requirement[];
}

/** The badge once per option, for a plan with `optionPages`. */
export function optionVariants(
  plan: WorksheetPlan | undefined,
  reqs: Requirement[],
): OptionVariant[] {
  const split = reqs.find(r => plan?.[r.path]?.optionPages);
  return (split?.subrequirements ?? []).map(option => {
    const label = optionLabel(plan?.[split!.path], option);
    return {
      requirement: split!.path,
      id: label.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      label,
      requirements: reqs.map(r =>
        r === split ? { ...r, subrequirements: [option] } : r,
      ),
    };
  });
}
