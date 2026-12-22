import {
  box,
  grid,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const shared = tick("Shared what you learned with counselor");

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Follow one pot from raw clay to finished piece. Where could someone get hurt?",
    fields: [
      grid(
        "Safe use and operation",
        ["Tools", "Equipment", "Other materials"],
        [["Precautions that must be followed", 1]],
        3.6,
      ),
    ],
  },
  "2.a": {
    prompt: "What does the clay have to put up with in each method?",
    fields: [
      {
        kind: "grid",
        label: "A good clay body",
        rows: "children",
        cols: [
          { name: "Properties", w: 1 },
          { name: "Ingredients", w: 1 },
        ],
        lines: 5,
      },
    ],
  },
  "2.b": {
    prompt: "What makes the wheel start turning? What keeps it turning?",
    fields: [
      grid(
        "Three kinds of potter's wheels",
        n(3),
        [
          ["Kind of wheel", 1],
          ["How it works", 2.4],
        ],
        2.6,
      ),
    ],
  },
  "3": {
    prompt:
      "What did people long ago need pots for? What would you use yours for?",
    fields: [
      line("Historical style you chose (optional)"),
      tick(
        "Drew a pottery form in a historical style on an 8½-by-11-inch sheet",
      ),
      tick(
        "Drew a pottery form of your own design on another 8½-by-11-inch sheet",
      ),
    ],
  },
  "4": {
    prompt: "Which of these can you hold in your hand? Which do you do?",
    fields: [
      grid(
        "Pottery terms",
        [
          "Bat",
          "Wedging",
          "Throwing",
          "Leather hard",
          "Bone dry",
          "Greenware",
          "Bisque",
          "Terra-cotta",
          "Grog",
          "Slip",
          "Score",
          "Earthenware",
          "Stoneware",
          "Porcelain",
          "Pyrometric cone",
          "Glaze",
        ],
        [["Meaning", 1]],
        1.9,
      ),
    ],
  },
  "5": {
    fields: [
      tick("Painted, glazed or otherwise decorated each piece yourself"),
    ],
  },
  "5.a": {
    fields: [
      tick("Made a slab pot"),
      tick("Made a coil pot"),
      tick("Made a pinch pot"),
    ],
  },
  "5.b": {
    fields: [
      tick("Made a human or animal figurine, or a decorative sculpture"),
    ],
  },
  "5.c": {
    fields: [tick("Threw a functional form on a potter's wheel")],
  },
  "5.d": {
    prompt: "What could go wrong inside a kiln while it heats up?",
    fields: [
      split(
        [
          "If you describe it: how to load a kiln",
          "If you describe it: how to fire a kiln",
        ],
        7,
      ),
      tick(
        "Helped an experienced adult load and fire a kiln, or described in detail how to do both",
      ),
    ],
  },
  "6": {
    prompt:
      "Which things in a building or a machine have to stand up to heat, water or electricity?",
    fields: [
      box("Scope of the ceramic industry in the United States", 5),
      box("Some things made other than craft pottery", 4),
    ],
  },
  "7": {
    fields: [
      tick("Got permission from parent or guardian, and counselor's approval"),
    ],
  },
  "7.a": {
    prompt: "What makes the heat in each kiln? How does it reach the pots?",
    fields: [
      line("Kiln yard you visited (7a)"),
      grid(
        "How the different kinds of kilns work (7a)",
        [
          "Low fire electric",
          "Gas or propane high fire",
          "Wood or salt/soda",
          "Raku",
        ],
        [["How it works", 1]],
        2.8,
      ),
      tick("Visited the kiln yard"),
    ],
  },
  "7.b": {
    prompt:
      "Which piece would you most like to use? How do you think it was made?",
    fields: [
      line("Place you visited (7b)", "Date (optional)"),
      box("What you learned (7b)", 6),
      tick("Visited a place that features pottery"),
      shared,
    ],
  },
  "7.c": {
    prompt: "What could a broken pot tell someone a thousand years later?",
    fields: [
      line("Resources you used (7c, optional)"),
      split(
        [
          "Historical importance of pottery (7c)",
          "Cultural importance of pottery (7c)",
        ],
        8,
      ),
      shared,
    ],
  },
  "8": {
    prompt:
      "Which part of this badge did you like most? Who gets paid to do that?",
    fields: [
      box("Career opportunities you found", 3),
      line("The one you picked"),
      split(["Education", "Training", "Experience"], 5),
      box("Why it might interest you", 3),
      tick("Discussed with counselor"),
    ],
  },
};
export default plan;
