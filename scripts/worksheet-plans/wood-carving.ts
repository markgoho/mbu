import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  n,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture someone carving. Where is each hand? Where would the blade go if it slipped?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate or lessen", w: 1.6 },
        ],
        lines: 2.8,
      },
    ],
  },
  "1.b": {
    prompt: "What should be in a first-aid kit near the place you carve?",
    fields: [
      grid(
        "First aid (optional)",
        [
          "Minor cuts and scratches",
          "Splinters",
          "Any other injury (optional)",
        ],
        [["What to do", 1]],
        2.4,
      ),
      tick("Showed that you know first aid for these injuries"),
    ],
  },
  "2.a": { fields: [tick("Earned the Totin' Chip")] },
  "2.b": {
    prompt: "Which point on the checklist would be easiest to forget?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Personal maturity and judgment",
          "Caring for your tools",
          "Controlling the work environment",
          "Handling knives",
          "Making the right choices",
        ],
        [["What it means to you", 1]],
        2,
      ),
      tick("Discussed your understanding of the checklist with counselor"),
    ],
  },
  "3.a": {
    prompt: "What job does each tool do? What would damage it?",
    fields: [
      grid(
        "Five types of tools",
        n(5),
        [
          ["Tool", 0.9],
          ["How to care for it", 1.5],
          ["How to use it", 1.5],
        ],
        2.6,
      ),
    ],
  },
  "3.b": {
    prompt:
      "Which device would you use on a dull edge, and which on an edge that is nearly sharp?",
    fields: [
      {
        kind: "grid",
        label: "Sharpening devices",
        rows: 4,
        cols: [
          { name: "Device", w: 0.9 },
          { name: "How to care for it", w: 1.5 },
          { name: "How to use it", w: 1.5 },
        ],
        lines: 2.6,
      },
      tick("Demonstrated that you know how to use these devices"),
    ],
  },
  "4.a": { fields: [tick("Showed this cut")] },
  "4.b": { fields: [tick("Showed both cuts")] },
  "4.c": { fields: [tick("Showed this cut")] },
  "4.d": { fields: [tick("Showed this cut")] },
  "5": {
    prompt:
      "Compare two pieces of wood, or pictures of them. What is different about the weight, the color and the lines in the wood?",
    fields: [
      box("Why different woods are used for different projects", 5),
      grid(
        "The wood you chose",
        ["Requirement 6 project", "Requirement 7 project"],
        [
          ["Type of wood", 1],
          ["Why you chose it", 2.2],
        ],
        2.6,
      ),
    ],
  },
  "6": {
    prompt: "What will it look like from the front, the side and the top?",
    fields: [
      line("Your project (optional)"),
      draw(["Sketches or plan (optional)"], 300),
      tick("Planned your own project, or selected one from the pamphlet"),
      tick("Completed a simple carving in the round"),
    ],
  },
  "7": {
    prompt: "What picture or pattern would still look good with few details?",
    fields: [
      line("Your project (optional)"),
      tick("Completed a simple low-relief or chip carving project"),
    ],
  },
  "8.a": careers(undefined, "8a"),
  "8.b": hobby(),
};
export default plan;
