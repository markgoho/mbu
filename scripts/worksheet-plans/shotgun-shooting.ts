import { box, split, tick } from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";
import {
  cleaningRules,
  demonstrated,
  failureToFire,
  firearmBasics,
  muzzleloading,
  onTheRange,
  safeUseCareerOrHobby,
  selecting,
  storing,
  supervised,
} from "./rifle-shooting.ts";

const twoGroups = (option: string, size: number, need: number): PlanField[] => [
  {
    kind: "grid",
    label: `${option}: your two groups (optional record)`,
    rows: ["First group", "Second group"],
    cols: [
      { name: "Date", w: 1, short: true },
      { name: `Targets hit, out of ${size}`, w: 1, short: true },
    ],
    lines: 1.4,
  },
  tick(
    `${option}: used the four fundamentals: position, mount, vision and movement`,
  ),
  tick(
    `${option}: hit at least ${need} of ${size} moving targets in each of two groups`,
  ),
  tick(`${option}: fired at least ${size * 2} shots`),
  tick(
    `${option}: followed all the shooting skill rules above, under approved supervision`,
  ),
];

const plan: WorksheetPlan = {
  ...firearmBasics,
  "1.i": {
    prompt: "Watch or read about one. Where do the targets come from?",
    fields: [
      {
        kind: "grid",
        label: "Three shotgun sports",
        rows: ["1", "2", "3"],
        cols: [
          { name: "Sport", w: 1 },
          { name: "How it works", w: 2.2 },
        ],
        lines: 2.4,
      },
      {
        kind: "grid",
        label: "Places in your community",
        rows: 4,
        cols: [
          { name: "Place", w: 1 },
          { name: "How you can join or take part", w: 1.4 },
        ],
        lines: 1.6,
      },
    ],
  },
  // Option A: modern shotshell
  "2": {
    ...supervised("Shotgun"),
    optionPages: { "2.A": "Modern Shotshell", "2.B": "Muzzleloading" },
  },
  "2.A.a": {
    prompt:
      "Look at drawings of two different shotguns. Where does each one open?",
    fields: [
      {
        kind: "grid",
        label: "Option A: principal parts of a shotgun",
        rows: 7,
        cols: [
          { name: "Part", w: 1 },
          { name: "What it is and how it functions", w: 2 },
        ],
        lines: 1.6,
      },
      {
        kind: "grid",
        label: "Option A: action types",
        rows: 4,
        cols: [
          { name: "Action type", w: 1 },
          { name: "How it functions", w: 2 },
        ],
        lines: 1.8,
      },
    ],
  },
  "2.A.b": storing("Option A", "a shotgun"),
  "2.A.c": {
    prompt:
      "Look at a cutaway drawing of a shell. What do you find from one end to the other?",
    fields: [
      {
        kind: "grid",
        label: "Option A: parts of a shotgun shell",
        rows: 6,
        cols: [
          { name: "Part", w: 1 },
          { name: "Its function", w: 2 },
        ],
        lines: 1.6,
      },
    ],
  },
  "2.A.d": {
    prompt: "Compare two gauge numbers. Which one has the wider barrel?",
    fields: [
      box("Option A: gauges of shotguns", 3),
      split(["A use, and the gauge you would choose", "Why"], 4),
    ],
  },
  "2.A.e": failureToFire("Option A"),
  "2.A.f": onTheRange("Option A", "a shotgun"),
  "2.A.g": cleaningRules("Option A"),
  "2.A.h": demonstrated("Option A"),
  "2.A.i": selecting("Option A", "a shotgun"),
  "2.A.j": { fields: twoGroups("Option A", 25, 12) },

  // Option B: muzzleloading shotgun
  ...muzzleloading("2.B", "Option B", "shotgun"),
  "2.B.m": { fields: twoGroups("Option B", 15, 5) },

  "3": safeUseCareerOrHobby,
};
export default plan;
