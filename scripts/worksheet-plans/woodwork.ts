import {
  draw,
  grid,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

/** 6a to 6c: working drawings, then the project built from them. */
const drawnProject = (
  id: string,
  feature: string,
  prompt: string,
): PlanEntry => ({
  prompt,
  fields: [
    draw([`Working drawings for ${id}, if you don't use another sheet`], 215),
    tick(`Made working drawings of a project needing ${feature}`),
    tick("Built the project"),
  ],
});

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Follow one board from the pile to the finished project. What could hurt you at each step?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 2.25,
      },
      {
        kind: "grid",
        label: "Using your tools safely",
        rows: 5,
        cols: [
          { name: "Tool", w: 1 },
          { name: "Precautions you should take", w: 2.4 },
        ],
        lines: 1.6,
      },
    ],
  },
  "1.b": {
    prompt:
      "Which of these can you treat yourself, and which need help right away?",
    fields: [
      grid(
        "First aid (optional)",
        [
          "Splinters",
          "Scratches",
          "Cuts",
          "Severe bleeding",
          "Shock",
          "Any other injury (optional)",
        ],
        [["What to do", 1]],
        2,
      ),
      tick("Showed that you know first aid for these injuries"),
      split(
        [
          "Precautions to help prevent loss of eyesight",
          "Precautions to help prevent loss of hearing",
        ],
        4,
      ),
      split(
        ["Why a dust mask is necessary", "When a dust mask is necessary"],
        4,
      ),
    ],
  },
  "1.c": { fields: [tick("Earned the Totin' Chip")] },
  "2.a": {
    prompt: "Start with a seed and end with a board in a store. What happens?",
    fields: [
      grid(
        "From tree to lumber",
        [
          "Grown",
          "Harvested",
          "Milled",
          "Cured",
          "Seasoned",
          "Graded",
          "Sized",
        ],
        [["How it is done", 1]],
        1.8,
      ),
    ],
  },
  "2.b": {
    prompt:
      "Pick up two blocks. Which is heavier? Which has the closer lines in it?",
    fields: [
      grid(
        "Six kinds of wood useful in woodworking",
        n(6),
        [
          ["Kind of wood", 1],
          ["Chief qualities", 1.5],
          ["Best uses", 1.5],
        ],
        2,
      ),
      tick("Collected and labeled blocks of all six"),
    ],
  },
  "3.a": {
    prompt:
      "Which tool do you use most? What does it need before you put it away?",
    fields: [
      tick(
        "Showed the proper care of all working tools and equipment you own or use at home or school",
      ),
      tick("Showed the proper use of all of them"),
      tick("Showed the proper storage of all of them"),
    ],
  },
  "3.b": {
    fields: [
      line("First tool (optional)", "Second tool (optional)"),
      tick("Correctly sharpened the cutting edges of two different tools"),
    ],
  },
  "4": {
    prompt: "What small thing made of wood would be useful to you?",
    fields: [
      line("What you made (optional)"),
      tick("Squared the lumber and measured it from working drawings"),
      tick("Cut the parts from that lumber"),
      tick("Made something useful, using a saw, plane, hammer, brace and bit"),
    ],
  },
  "5": {
    prompt:
      "What do you want to build, and who will use it? Which measurements would someone else need to build it from your drawings?",
    fields: [
      line("Your project"),
      draw(["Working drawings, if you don't use another sheet"], 172),
      {
        kind: "grid",
        label: "Requirement 5: materials you will need",
        rows: 8,
        cols: [
          { name: "Material", w: 2.4 },
          { name: "Size or amount (optional)", w: 1.4 },
          { name: "Cost", w: 0.8, short: true },
        ],
        lines: 1.5,
      },
      {
        kind: "grid",
        label: "Requirement 5: time you spent",
        rows: 8,
        cols: [
          { name: "Date (optional)", w: 0.9, short: true },
          { name: "What you did (optional)", w: 2.6 },
          { name: "Time spent", w: 0.8, short: true },
        ],
        lines: 1.5,
      },
      line("Total time (optional)", "Total cost (optional)"),
      tick("Made the working drawings and the materials list before building"),
      tick("Built the project"),
    ],
  },
  "6.a": drawnProject(
    "6a",
    "beveled or rounded edges",
    "Where would a sharp corner be a problem?",
  ),
  "6.b": drawnProject(
    "6b",
    "curved or incised cuttings",
    "What shape would you like to see in the wood?",
  ),
  "6.c": drawnProject(
    "6c",
    "miter, dowel, or mortise and tenon joints",
    "Look at the corners of a picture frame, a table or a chair. How do the pieces meet?",
  ),
  "6.d": {
    prompt: "What will you keep in it? Which way should it open?",
    fields: [
      line("What you made (optional)"),
      tick(
        "Made a cabinet, box or something else with a door or lid fastened with inset hinges",
      ),
    ],
  },
  "6.e": {
    prompt:
      "What toy would a young child play with again and again? Or what could a local charity use that you could help build?",
    fields: [
      line("What you helped make or do (optional)"),
      tick(
        "Helped make wooden toys for children, or helped carry out a woodworking service project that counselor approved for a charitable organization",
      ),
    ],
  },
  "7": {
    prompt: "What would you want to know before you said yes to this job?",
    fields: [
      grid(
        "Woodworking experts in your area",
        [
          "Training",
          "Apprenticeships",
          "Career opportunities",
          "Work conditions",
          "Work hours",
          "Pay rates",
          "Union organization",
        ],
        [["What you learned", 1]],
        2,
      ),
      tick("Talked with a cabinetmaker or finish carpenter"),
    ],
  },
};
export default plan;
