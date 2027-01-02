import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const project = (name: string, prompt: string): PlanEntry => ({
  prompt,
  fields: [
    box(`Your plan for the ${name}`, 6),
    draw([`Sketch of the ${name} (optional)`], 130),
    tick(`Planned and wove the ${name}`),
  ],
});

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture yourself cutting and weaving for an hour. What is sharp? What is on the floor around you?",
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
        lines: 2.6,
      },
    ],
  },
  "1.b": {
    prompt: "Which would you treat the same way, and which not?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Cuts", "Scratches", "Scrapes", "Any other injury"],
        [
          ["Prevention", 1],
          ["First-aid treatment", 1],
        ],
        2.4,
      ),
      discussed,
    ],
  },
  "2.a": {
    prompt:
      "Look at the bottom and the sides of a basket, or a picture of one. How do the pieces hold together?",
    fields: [
      grid(
        "How you can tell each type (optional)",
        ["Plaited", "Coiled", "Ribbed", "Wicker"],
        [["What to look for", 1]],
        1.8,
      ),
      tick("Showed counselor that you can identify all four types"),
    ],
  },
  "2.b": {
    prompt:
      "Follow one strand with your finger or your eyes. Where does it go over, and where does it go under?",
    fields: [
      {
        kind: "grid",
        label: "Three types of weaves",
        rows: 3,
        cols: [
          { name: "Weave", w: 1 },
          { name: "Description", w: 2.4 },
        ],
        lines: 2.6,
      },
    ],
  },
  "3.a": project(
    "square basket",
    "Where will you use it? How big does it need to be?",
  ),
  "3.b": project(
    "round basket",
    "What would you like to keep in it? How wide and how tall does it need to be?",
  ),
  "3.c": project(
    "campstool seat",
    "What does a seat have to do that a basket doesn't?",
  ),
  "4": {
    prompt: "What grew near the people who made each one?",
    fields: [
      line("First culture or region", "Second culture or region"),
      {
        kind: "grid",
        label: "What you found",
        rows: "children",
        rowHead: "Aspect",
        cols: [
          { name: "First", w: 1.2 },
          { name: "Second", w: 1.2 },
        ],
        lines: 5,
      },
      tick("Discussed with counselor"),
    ],
  },
  "5.a": careers(undefined, "5a"),
  "5.b": hobby(),
};
export default plan;
