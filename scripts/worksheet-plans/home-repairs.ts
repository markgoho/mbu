import {
  box,
  careers,
  grid,
  hobby,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const supervised = (count: string): PlanField =>
  tick(
    `Did ${count === "two" ? "both" : `all ${count}`} under the supervision of parent, guardian or counselor`,
  );

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture one repair from start to finish. What is sharp, hot, heavy, high up, dusty or plugged in?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 6,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 2.2,
      },
      split(["Safety gear to use", "Clothing to use"], 5),
    ],
  },
  "1.b": {
    prompt:
      "What should you do before you pick up a tool, while you work, and when you finish?",
    fields: [
      talk("general precautions for home repairs", 3),
      grid(
        "At least 10 safe practices",
        n(12),
        [["What every home repairer should do", 1]],
        1.4,
      ),
    ],
  },
  "2": {
    prompt:
      "Walk around the outside of a building. Where could rain, wind or insects get in?",
    fields: [supervised("three")],
  },
  "2.a": {
    fields: [
      tick("Maintained or reconditioned a yard tool"),
      tick("Showed that you know how to clean it up"),
      tick("Showed that you know how to store it properly"),
    ],
  },
  "2.b": { fields: [tick("Weatherstripped it")] },
  "2.c": { fields: [tick("Caulked them")] },
  "2.d": { fields: [tick("Repaired the break")] },
  "2.e": { fields: [tick("Repaired or replaced it")] },
  "2.f": {
    prompt:
      "What will protect your eyes and hands? Where will the broken glass go?",
    fields: [tick("Replaced the pane of glass")],
  },
  "3": {
    prompt:
      "What do you have to measure first? What will need time to dry or set?",
    fields: [supervised("three")],
  },
  "3.a": { fields: [tick("Installed or built it")] },
  "3.b": { fields: [tick("Built it")] },
  "3.c": { fields: [tick("Repaired it")] },
  "3.d": {
    prompt: "What does the can say about fresh air, and about used rags?",
    fields: [tick("Painted or varnished it")],
  },
  "3.e": { fields: [tick("Repaired it")] },
  "3.f": { fields: [tick("Repaired it")] },
  "3.g": { fields: [tick("Repaired it")] },
  "4": {
    prompt:
      "Before anyone touches a wire: how will you and the adult make sure that the power is off?",
    fields: [supervised("two")],
  },
  "4.a": {
    fields: [
      box("How to replace a fuse or reset a circuit breaker (optional)", 3),
      tick("Located a main electrical switch box"),
      tick("Know how to replace a fuse or reset a circuit breaker"),
    ],
  },
  "4.b": { fields: [tick("Replaced or repaired it")] },
  "4.c": { fields: [tick("Installed it")] },
  "4.d": { fields: [tick("Replaced it")] },
  "5": {
    prompt:
      "If a pipe burst right now, where would you go first? Which way would you turn the handle?",
    fields: [
      box("Where it is, and how to turn it off (optional)", 3),
      tick("Located the main water source, including any well pump"),
      tick("Know how to turn it off, including any well pump"),
      tick(
        "Did this and both jobs under the supervision of parent, guardian or counselor",
      ),
    ],
  },
  "5.a": {
    prompt: "Has anyone poured drain cleaner in? What would that change?",
    fields: [tick("Cleared it")],
  },
  "5.b": { fields: [tick("Repaired it")] },
  "5.c": { fields: [tick("Repaired it")] },
  "5.d": { fields: [tick("Repaired it")] },
  "5.e": { fields: [tick("Cleaned or replaced it")] },
  "6": {
    prompt:
      "What will you move or cover first? What could be hidden behind a wall before you drill or cut?",
    fields: [supervised("three")],
  },
  "6.a": { fields: [tick("Painted it")] },
  "6.b": {
    prompt:
      "How old is the floor? Who can tell you whether it holds asbestos before anything is cut or pulled up?",
    fields: [tick("Repaired or replaced it")],
  },
  "6.c": {
    fields: [
      tick("Installed drapery or curtain rods"),
      tick("Hung the drapes or curtains"),
    ],
  },
  "6.d": { fields: [tick("Repaired the hole")] },
  "6.e": {
    fields: [
      tick("Parent or guardian approved the object"),
      tick("Secured it to drywall using anchors"),
    ],
  },
  "6.f": { fields: [tick("Reinforced it")] },
  "6.g": { fields: [tick("Mended it")] },
  "6.h": { fields: [tick("Fixed or replaced it")] },
  "7.a": careers(),
  "7.b": hobby(),
};
export default plan;
