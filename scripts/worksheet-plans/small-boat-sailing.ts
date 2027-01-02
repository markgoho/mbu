import {
  box,
  careers,
  grid,
  hobby,
  line,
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
      "Picture a small sailboat with two people in it. What moves, and what could change while they are out?",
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
    prompt: "Which of these could happen on a sunny day with cold water?",
    fields: [
      grid(
        "Notes for your review (optional)",
        [
          "Blisters",
          "Cold-water shock and hypothermia",
          "Dehydration",
          "Heat-related illnesses",
          "Sunburn",
          "Sprains",
          "Strains",
        ],
        [
          ["Prevention", 1],
          ["Symptoms", 1],
          ["First-aid treatment", 1.1],
        ],
        2.5,
      ),
      tick("Reviewed"),
    ],
  },
  "1.c": {
    prompt: "Who has to be ready before a sailboat leaves shore?",
    fields: [
      talk("the Safety Afloat policy", 3),
      box("How it applies to small-boat sailing", 4),
    ],
  },
  "2": {
    fields: [tick("Completed the swimmer test before the requirements below")],
  },
  "3": {
    prompt:
      "Start at the top of the mast and work down. What is each part there to do?",
    fields: [
      line("Boat you will use"),
      box("What it is like", 3),
      tick("The boat is not a sailboard, can capsize and can sail to windward"),
      {
        kind: "grid",
        label: "Major parts",
        rows: 14,
        cols: [
          { name: "Part", w: 1 },
          { name: "Its function", w: 2.2 },
        ],
        lines: 1.5,
      },
    ],
  },
  "4.a": {
    prompt:
      "Which points happen on shore, and which go on all the time you are out?",
    fields: [
      grid(
        "The nine points: notes for your talk (optional)",
        n(9),
        [
          ["Point", 1],
          ["Notes", 2],
        ],
        1.8,
      ),
      discussed,
    ],
  },
  "4.b": {
    prompt:
      "Two sailboats are heading for the same spot. What would you need to know to decide who moves?",
    fields: [
      split(
        ["Rules of the road in general", "Specific to your area or state"],
        8,
      ),
    ],
  },
  "4.c": {
    prompt: "What would you feel and hear in the boat as each one got worse?",
    fields: [
      grid(
        "How each one can affect sailing",
        ["Water conditions", "Hazards of weather", "Heavy winds"],
        [
          ["Safety", 1],
          ["Performance", 1],
        ],
        3.5,
      ),
    ],
  },
  "4.d": {
    prompt:
      "Think back to the last storm you saw. What did the sky and the wind do before it came?",
    fields: [
      split(
        [
          "Warning signs of inclement weather (optional)",
          "What to do in heavy winds or an approaching storm (optional)",
        ],
        6,
      ),
      discussed,
    ],
  },
  "4.e": {
    prompt:
      "If you weren't back on time, what would someone on shore need to know?",
    fields: [box("Your float plan", 13)],
  },
  "4.f": {
    prompt: "What would you want to be wearing if you ended up in the water?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Clothing", "Footwear", "Personal gear"],
        [
          ["Warm weather", 1],
          ["Cool weather", 1],
        ],
        3,
      ),
      discussed,
      split(
        [
          "How the proper choices help keep you comfortable",
          "How the proper choices help keep you safe",
        ],
        4,
      ),
    ],
  },
  "5": {
    prompt: "Look outside. What is moving, and which way?",
    fields: [
      talk("identifying the wind direction, and wind indicators", 4),
      box("Why this is important before you set sail", 4),
    ],
  },
  "6": {
    fields: [tick("Sailed with a buddy, following the Safety Afloat plan")],
  },
  "6.a": {
    fields: [
      tick("Prepared the boat for sailing"),
      tick("Did a safety inspection"),
    ],
  },
  "6.b": { fields: [tick("Got underway")] },
  "6.c": {
    fields: [
      tick("Sailed a round-trip course approved by your counselor"),
      tick("Properly set the sails for running"),
      tick("Properly set the sails for beating"),
      tick("Properly set the sails for reaching"),
      tick("Demonstrated good helmsmanship while sailing"),
    ],
  },
  "6.d": {
    fields: [
      tick("Changed direction by tacking"),
      tick("Changed direction by jibing"),
    ],
  },
  "6.e": { fields: [tick("Demonstrated")] },
  "6.f": { fields: [tick("Demonstrated")] },
  "6.g": {
    fields: [
      tick(
        "Demonstrated capsize procedures under your counselor's close supervision, with a rescue boat standing by",
      ),
      tick("Demonstrated the rescue of a person overboard"),
    ],
  },
  "6.h": { fields: [tick("Demonstrated")] },
  "6.i": {
    fields: [
      tick("Accepted a single line or side tow"),
      tick("Maneuvered the towed craft safely for 20 boat lengths"),
    ],
  },
  "6.j": {
    fields: [
      tick("Properly secured all equipment"),
      tick("Furled or stowed the sails"),
      tick(
        "Prepared the craft for unattended docking or beaching overnight or longer",
      ),
    ],
  },
  "7.a": {
    fields: [
      tick("Tied a square (reef) knot and demonstrated its use"),
      tick("Tied a clove hitch and demonstrated its use"),
      tick("Tied two half hitches and demonstrated their use"),
      tick("Tied a bowline and demonstrated its use"),
      tick("Tied a cleat hitch and demonstrated its use"),
      tick("Tied a figure-eight knot and demonstrated its use"),
    ],
  },
  "7.b": {
    fields: [
      tick("Showed how to heave a line"),
      tick("Showed how to coil a line"),
      tick("Showed how to fake down a line"),
    ],
  },
  "7.c": {
    prompt:
      "Which lines get pulled in and let out all day, and which stay put? What would each need to be good at?",
    fields: [
      split(
        [
          "Kinds of lines used on sailboats (optional)",
          "Types of fibers used to make them (optional)",
        ],
        4,
      ),
      discussed,
      {
        kind: "grid",
        label: "How the kinds of lines and the types of fibers compare",
        rows: 6,
        cols: [
          { name: "Kind of line, or type of fiber", w: 1 },
          { name: "Advantages", w: 1.5 },
          { name: "Disadvantages", w: 1.5 },
        ],
        lines: 2,
      },
    ],
  },
  "8": {
    prompt:
      "What could a summer of sun and salt do to a boat? What about months of not being used?",
    fields: [split(["The sailboat", "Its gear"], 8)],
  },
  "9": {
    prompt:
      "Look at pictures of a few sailboats. How many masts, sails and hulls does each have?",
    fields: [
      split(
        ["Sailing terminology (optional)", "The points of sail (optional)"],
        6,
      ),
      tick("Reviewed both with counselor"),
      {
        kind: "grid",
        label: "Sailboats in use today",
        rows: 5,
        cols: [
          { name: "Type of sailboat", w: 1 },
          { name: "How it differs from the others", w: 2 },
        ],
        lines: 2,
      },
      tick("Discussed the types with counselor"),
    ],
  },
  "10.a": careers(undefined, "10a"),
  "10.b": hobby(),
};
export default plan;
