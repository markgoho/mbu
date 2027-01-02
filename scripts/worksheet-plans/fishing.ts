import {
  box,
  careers,
  grid,
  hobby,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "Picture a good fishing spot. What could hurt you there?",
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
        lines: 3,
      },
    ],
  },
  "1.b": {
    prompt: "Which of these could sneak up on you while you wait for a bite?",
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
          ["Treatment", 1.2],
        ],
        2,
      ),
      discussed,
    ],
  },
  "1.c": {
    prompt:
      "Look closely at a barbed hook. What does the barb do on the way out?",
    fields: [box("", 5)],
  },
  "1.d": {
    prompt:
      "Think through a fishing trip from start to finish. When could someone get hurt?",
    fields: [
      grid(
        "Five safety practices",
        n(5),
        [
          ["Practice", 1],
          ["Why you should follow it", 1.6],
        ],
        1.6,
      ),
    ],
  },
  "2": {
    prompt: "Hold two rods, or look at pictures. How do the reels sit on them?",
    fields: [
      grid(
        "Two types of fishing outfits: notes for your talk (optional)",
        n(2),
        [
          ["Type of outfit", 1],
          ["How it differs from the other", 2],
        ],
        2,
      ),
      discussed,
      {
        kind: "grid",
        label: "Types of rods and reels",
        rows: 5,
        cols: [
          { name: "Rod or reel", w: 1 },
          { name: "How it is used", w: 1.5 },
          { name: "When it is used", w: 1.5 },
        ],
        lines: 2,
      },
      tick("Pointed out and identified the parts of several types"),
      box("How to care for rods, reels and outfits (optional)", 4),
      tick("Reviewed its care with counselor"),
    ],
  },
  "3": {
    fields: [
      line("First type of equipment (optional)", "Second type (optional)"),
      tick("Demonstrated the proper use of the first type"),
      tick("Demonstrated the proper use of the second type"),
    ],
  },
  "4": {
    prompt: "Tie one slowly. What stops it from slipping when you pull?",
    fields: [
      grid(
        "How and when each knot is used",
        [
          "Improved clinch knot",
          "Palomar knot",
          "Uni knot",
          "Uni to uni knot",
          "Arbor knot",
        ],
        [
          ["How it is used", 1],
          ["When it is used", 1],
        ],
        2,
      ),
      tick("Tied the improved clinch knot"),
      tick("Tied the Palomar knot"),
      tick("Tied the uni knot"),
      tick("Tied the uni to uni knot"),
      tick("Tied the arbor knot"),
    ],
  },
  "5": {
    prompt: "What would a hungry fish notice first about each one?",
    fields: [
      grid(
        "Artificial lures",
        n(5),
        [
          ["Lure", 1],
          ["How to fish with it", 2],
        ],
        1.8,
      ),
      grid(
        "Natural baits",
        n(5),
        [
          ["Bait", 1],
          ["How to fish with it", 2],
        ],
        1.8,
      ),
      tick("Identified all ten"),
      box("Why baitfish are not to be released", 3),
    ],
  },
  "6.a": {
    prompt: "What have you seen left behind at a lake, pond or stream?",
    fields: [
      split(
        [
          "Importance of the Leave No Trace Seven Principles",
          "Importance of the Outdoor Code",
        ],
        4,
      ),
      box("Positive effects of both on fishing resources (optional)", 3),
      discussed,
    ],
  },
  "6.b": {
    prompt: "What is the fish going through while you hold it?",
    fields: [
      split(
        [
          "What catch and release means (optional)",
          "Why it is important (optional)",
        ],
        3,
      ),
      discussed,
      box("How to release a fish safely to the water", 3),
    ],
  },
  "7": {
    prompt: "Find one rule that surprises you. What might it protect?",
    fields: [
      tick("Obtained and reviewed the regulations for where you live"),
      split(
        ["Why they were adopted", "What is accomplished by following them"],
        4,
      ),
    ],
  },
  "8": {
    prompt: "What would you like the angler next to you to do, or not do?",
    fields: [
      box("What good outdoor sportsmanlike behavior is", 3),
      box("How it relates to anglers", 3),
      grid(
        "How each one relates to a fishing enthusiast",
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
        2.5,
      ),
    ],
  },
  "9": {
    prompt: "What shape are its fins, tail and mouth?",
    fields: [tick("Caught a fish"), line("Kind of fish it was")],
  },
  "10": {
    fields: [
      tick("Cleaned a fish you caught or acquired"),
      tick("Cooked the fish"),
    ],
  },
  "11.a": careers(undefined, "11a"),
  "11.b": hobby(),
};
export default plan;
