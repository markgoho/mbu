import {
  box,
  careers,
  draw,
  grid,
  hobby,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "What would change in one day if clean water stopped coming in, or dirty water stopped going out?",
    fields: [box("How it protects your family's health and safety", 5)],
  },
  "1.b": {
    prompt:
      "Which local office checks plumbing in new buildings? What do its rules try to keep apart?",
    fields: [
      grid(
        "Five local health regulations",
        n(5),
        [
          ["Regulation", 1],
          ["How it protects health and safety", 1.4],
        ],
        2.3,
      ),
    ],
  },
  "1.c": {
    prompt:
      "What in a plumbing job could burn, cut, flood or give off fumes? What is under the floor or behind the wall?",
    fields: [box("Safety precautions", 5)],
  },
  "2.a": {
    prompt:
      "Start where the water comes into the house. Where do hot and cold go separate ways?",
    fields: [
      draw(["Hot- and cold-water supply system of a home"], 210),
      box("How it works", 4),
      box("How you would make it safe from freezing", 3),
    ],
  },
  "2.b": {
    prompt:
      "Why does a bottle glug when you empty it fast? What does that have to do with drains?",
    fields: [
      draw(["Drainage system of a house"], 185),
      box("How the drainage system works", 3),
      split(["Use of drains", "Use of vents"], 3),
      tick("Showed the use of drains and vents"),
    ],
  },
  "3": {
    prompt: "Which tool grips, which cuts, and which clears a blockage?",
    fields: [
      grid(
        "Five plumber's tools (optional)",
        n(5),
        [
          ["Tool", 1],
          ["How to use it", 2],
        ],
        1.4,
      ),
      tick("Showed how to use all five"),
    ],
  },
  "4": {
    prompt:
      "Which of these could you find under a sink? Which join pipes, and which keep water in?",
    fields: [
      grid(
        "Plumbing terms",
        [
          "Washer",
          "Retaining nut",
          "Plunger (rubber force cup)",
          "Solder",
          "Flux",
          "Elbow",
          "Tee",
          "Nipple",
          "Coupling",
          "Plug",
          "Union",
          "Trap",
          "Drainpipe",
          "Water meter",
        ],
        [["Your explanation", 1]],
        1.6,
      ),
      tick("Identified each one"),
    ],
  },
  "5": {
    prompt:
      "Compare a pipe that brings water in with one that takes it away. Why might they not be the same?",
    fields: [
      {
        kind: "grid",
        label: "Kinds of pipe used most often",
        rows: 6,
        cols: [
          { name: "Kind of pipe", w: 1 },
          { name: "Why it is used", w: 2 },
        ],
        lines: 1.6,
      },
    ],
  },
  "6": {
    prompt:
      "Before each job: does the water need to be off? What could be hot, sharp or slippery?",
    fields: [
      tick("Did all four under the supervision of a knowledgeable adult"),
    ],
  },
  "6.a": {
    prompt:
      "What is printed on the side of each pipe? How do the colors and the ends differ?",
    fields: [
      {
        kind: "grid",
        label: "What you identified (6a)",
        rowHead: "Item",
        rows: "children",
        cols: [{ name: "What you found", w: 1 }],
        lines: 1.6,
      },
      tick("Visited the plumbing section and identified all six"),
    ],
  },
  "6.b": {
    prompt:
      "Where will fresh air come from while the solvent is open? What flames or sparks must be kept away?",
    fields: [
      tick("Cut the PVC or CPVC pipe"),
      tick("Cleaned (deburred) it"),
      tick(
        "Solvent welded at least three connections, including a coupling, a tee and an elbow",
      ),
    ],
  },
  "6.c": {
    prompt: "Will this connection come apart again, or is it there to stay?",
    fields: [
      tick("Cut the PEX pipe"),
      tick("Made at least one quick-connect or crimp connection"),
    ],
  },
  "6.d": {
    prompt:
      "What near the joint could catch fire? What will you have ready to put it out?",
    fields: [tick("Soldered a copper connection using a gas torch")],
  },
  "6.e": {
    prompt:
      "Where does the water to this faucet shut off? How will you know that it worked?",
    fields: [tick("Replaced a kitchen or lavatory faucet")],
  },
  "6.f": {
    prompt: "What is still sitting in the trap? What will catch it?",
    fields: [
      tick("Removed the drain trap"),
      tick("Cleaned or replaced it"),
      tick("Reinstalled it"),
    ],
  },
  "6.g": {
    prompt: "Which way does the fitting turn as it goes on?",
    fields: [tick("Applied pipe thread tape properly to a pipe or connector")],
  },
  "7.a": careers(undefined, "7a"),
  "7.b": hobby(),
};
export default plan;
