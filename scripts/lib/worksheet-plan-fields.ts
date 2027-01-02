/** Short forms and repeated requirements shared by scripts/worksheet-plans. */
import type { Column, PlanEntry, PlanField } from "./worksheet-plan.ts";

/** Numbered row names: "1" to `count`. */
export const n = (count: number): string[] =>
  Array.from({ length: count }, (_, i) => String(i + 1));

export const box = (label: string, lines = 4): PlanField => ({
  kind: "box",
  label,
  lines,
});
export const split = (labels: string[], lines = 4): PlanField => ({
  kind: "split",
  labels,
  lines,
});
export const line = (...labels: string[]): PlanField => ({
  kind: "line",
  labels,
});
export const tick = (label: string): PlanField => ({ kind: "tick", label });
export const talk = (about: string, lines = 4, option?: string): PlanField => ({
  kind: "talk",
  label: about
    ? `Notes for your talk${option ? ` (${option})` : ""}: ${about}`
    : undefined,
  lines,
});
export const draw = (labels: string[], height: number): PlanField => ({
  kind: "draw",
  labels,
  height,
});
export const grid = (
  label: string,
  rows: string[],
  cols: [name: string, w: number][],
  lines: number,
): PlanField => ({
  kind: "grid",
  label,
  rows,
  cols: cols.map(([name, w]) => ({ name, w })),
  lines,
});
/** A landscape table at the end. Its title is also how it is referred to. */
export const log = (
  title: string,
  rows: string[] | number,
  cols: Column[],
  lines = 1.6,
): PlanField => ({ kind: "log", id: title, label: title, rows, cols, lines });

/** "Explore careers related to this merit badge …" */
export const careers = (
  advancement = "Career advancement",
  option?: string,
): PlanEntry => ({
  prompt: "What would a normal Tuesday look like in this job?",
  fields: [
    line("Career you researched"),
    grid(
      option ? `What you found (${option})` : "What you found",
      [
        "Training and education",
        "Costs",
        "Job prospects",
        "Salary",
        "Job duties",
        advancement,
      ],
      [["Findings", 1]],
      2,
    ),
    talk("what might make it interesting", 3, option),
  ],
});

/** "Identify three career opportunities … Pick one and research …" */
export const threeCareers = (talkLines = 3, option?: string): PlanEntry => ({
  prompt: "What would a normal Tuesday look like in this job?",
  fields: [
    line("First career", "Second career", "Third career"),
    line("The one you picked"),
    grid(
      option ? `What you found (${option})` : "What you found",
      [
        "Training",
        "Education",
        "Certification requirements",
        "Experience",
        "Expenses",
        "Prospects for employment",
        "Starting salary",
        "Advancement opportunities",
        "Career goals",
      ],
      [["Findings", 1]],
      1.7,
    ),
    talk(
      "what you learned, and whether you might be interested",
      talkLines,
      option,
    ),
  ],
});

/** "Find out about three career opportunities … the education, training, and experience …" */
export const pickedCareer = (): PlanEntry => ({
  prompt:
    "Which part of this badge did you like most? Who gets paid to do that?",
  fields: [
    line("Career 1", "Career 2", "Career 3"),
    line("The one you picked"),
    split(["Education", "Training", "Experience"], 5),
    box("Why it might interest you", 3),
    tick("Discussed with counselor"),
  ],
});

/** "Explore how you could use knowledge and skills from this merit badge …" */
export const hobby = (
  what = "Hobby, volunteer activity, or healthy lifestyle",
  training = "Training needed",
): PlanEntry => ({
  prompt: "What could you start this month with what you already have?",
  fields: [
    line(what),
    split([training, "Expenses", "Organizations"], 5),
    talk("short-term and long-term goals"),
  ],
});
