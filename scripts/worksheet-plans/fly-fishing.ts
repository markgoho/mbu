import {
  box,
  careers,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a sharp hook at the end of a long line, moving fast. Who or what is near it?",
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
        lines: 2.4,
      },
      grid(
        "Five safety practices",
        n(5),
        [
          ["Safety practice", 1],
          ["Explanation", 1.6],
        ],
        1.6,
      ),
    ],
  },
  "1.b": {
    prompt: "Which of these can happen even on a cool, cloudy day?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Cuts and scratches",
          "Puncture wounds",
          "Insect bites",
          "Hypothermia",
          "Dehydration",
          "Heat exhaustion",
          "Heatstroke",
          "Sunburn",
        ],
        [
          ["Prevention", 1],
          ["Treatment", 1.3],
        ],
        2,
      ),
      discussed,
    ],
  },
  "1.c": {
    prompt:
      "Look closely at a hook. Which part would keep it from sliding out?",
    fields: [box("How to remove the hook", 5)],
  },
  "2": {
    prompt: "What are you really throwing when you cast: the fly or the line?",
    fields: [
      box("How to match a rod, line and leader (optional)", 3),
      tick(
        "Demonstrated how to match a fly rod, line and leader for a balanced system",
      ),
      {
        kind: "grid",
        label: "Types of fly lines",
        rows: 5,
        cols: [
          { name: "Type", w: 0.9 },
          { name: "How it would be used", w: 1.2 },
          { name: "When it would be used", w: 1.2 },
        ],
        lines: 2,
      },
      tick("Discussed several types with counselor"),
      box("Care of this equipment (optional)", 4),
      tick("Reviewed with counselor how to care for the equipment"),
    ],
  },
  "3": { each: [tick("Demonstrated")] },
  "4": {
    prompt: "Look at each fly from below, as a fish would. What do you see?",
    fields: [
      log(
        "Types of flies",
        [
          "Dry flies",
          "Wet flies",
          "Nymphs",
          "Streamers",
          "Bass bugs",
          "Poppers",
          "Saltwater flies",
        ],
        [
          { name: "How it is used", w: 1.2 },
          { name: "When it is used", w: 1.2 },
          { name: "What it imitates", w: 1 },
        ],
        3.2,
      ),
      line("First type you tied (optional)", "Second type (optional)"),
      tick("Tied at least two of these types of flies"),
    ],
  },
  "5": {
    fields: [
      tick("Overhead cast: cast a fly 30 feet consistently and accurately"),
      tick("Roll cast: cast a fly 30 feet consistently and accurately"),
    ],
  },
  "6": {
    prompt: "Watch the water before you do anything. What is moving?",
    fields: [
      line("Fishing location (optional)"),
      split(
        [
          "Seen above the water's surface (optional)",
          "Seen beneath the surface (optional)",
        ],
        4,
      ),
      tick("Observed what fish may be eating above the water's surface"),
      tick("Observed what fish may be eating beneath the water's surface"),
      box("Why matching the hatch is important", 4),
    ],
  },
  "7.a": {
    prompt:
      "What would a good fishing spot look like in ten years if nobody took care of it?",
    fields: [
      split(
        [
          "Why Leave No Trace is important to practice",
          "Why the Outdoor Code is important to practice",
        ],
        5,
      ),
      talk("their positive effects on fly-fishing resources"),
    ],
  },
  "7.b": {
    prompt: "What is happening to a fish while it is out of the water?",
    fields: [
      split(
        [
          "What catch and release means (optional)",
          "Why it is important (optional)",
        ],
        4,
      ),
      discussed,
      box("How to release a fish safely", 5),
    ],
  },
  "8": {
    prompt: "Pick one rule. What might happen if everyone ignored it?",
    fields: [
      tick("Obtained and reviewed a copy of the regulations"),
      split(["Why they were adopted", "What following them accomplishes"], 4),
    ],
  },
  "9": {
    prompt:
      "You reach a good spot and someone is already fishing there. What do you do?",
    fields: [
      split(
        ["Good outdoor sportsmanlike behavior is", "How it relates to anglers"],
        4,
      ),
      grid(
        "How each relates to a fishing sports enthusiast",
        [
          "Littering",
          "Trespassing",
          "Courteous behavior",
          "Obeying fishing regulations",
        ],
        [
          ["Leave No Trace Seven Principles", 1],
          ["Outdoor Code", 1],
        ],
        1.8,
      ),
    ],
  },
  "10": {
    fields: [
      line("Kind of fish"),
      tick("Caught one fish using a fly rod and a fly"),
    ],
  },
  "11": {
    fields: [
      tick("Cleaned a fish you caught or acquired"),
      tick("Cooked the fish you cleaned"),
    ],
  },
  "12.a": careers(undefined, "12a"),
  "12.b": hobby(),
};
export default plan;
