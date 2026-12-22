import {
  box,
  draw,
  grid,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt: "What are you touching right now that is made of cloth?",
    fields: [
      box("The importance of textiles (optional)", 3),
      grid(
        "Three terms",
        ["Fiber", "Fabric", "Textile"],
        [["Meaning", 1]],
        1.8,
      ),
      box("Textiles you use every day", 3),
      tick("Discussed the importance of textiles with counselor"),
    ],
  },
  "2.a": {
    prompt: "Where could you find the fiber content of a fabric?",
    fields: [
      tick("Got swatches of two natural fiber fabrics, with no blends"),
      tick("Got swatches of two synthetic fiber fabrics"),
      tick("Got a sample of one cellulosic fabric"),
    ],
  },
  "2.b": {
    prompt: "What was each one before it was a fiber?",
    fields: [
      log(
        "The fibers you obtained",
        ["Natural 1", "Natural 2", "Synthetic 1", "Synthetic 2", "Cellulosic"],
        [
          { name: "Fiber", w: 0.8 },
          { name: "Origin", w: 1.3 },
          { name: "Major characteristics", w: 1.7 },
          { name: "General content", w: 1.3 },
        ],
        4.7,
      ),
      box(
        "How a cellulosic manufactured fiber differs from a synthetic manufactured fiber",
        4,
      ),
    ],
  },
  "2.c": {
    prompt:
      "Look closely at a loose thread. What is it made of, and what holds it together?",
    fields: [
      split(
        ["Main steps: raw fiber into yarn", "Main steps: yarn into fabric"],
        8,
      ),
    ],
  },
  "2.d": {
    prompt: "Where will you use it, and how will you clean it?",
    fields: [
      line("Garment or other textile item", "Fiber or blend you want"),
      box("Reasons for your choice", 4),
    ],
  },
  "3.a": {
    prompt: "Which machine or job there would you describe first to a friend?",
    fields: [
      line("Place you visited (3a)", "Date (optional)"),
      split(["What you saw (3a)", "What you learned (3a)"], 4.5),
      tick("Visited the place"),
      tick("Reported on what you saw and learned"),
    ],
  },
  "3.b": {
    prompt: "What will hold the long threads tight while you weave?",
    fields: [
      tick("Made a simple loom yourself"),
      tick("Used it to weave a belt, headband, placemat or wall hanging"),
    ],
  },
  "3.c": {
    prompt: "Follow one thread or fiber with your eyes. Where does it go?",
    fields: [
      tick("Examined all three fabrics with a magnifying glass"),
      draw(
        ["Woven fabric (3c)", "Nonwoven fabric (3c)", "Knitted fabric (3c)"],
        115,
      ),
      box("How the three constructions are different (3c)", 3),
    ],
  },
  "3.d": { fields: [tick("Made a piece of felt")] },
  "3.e": {
    prompt: "Which foods leave a stain on your fingers or your shirt?",
    fields: [
      line("First natural dye (optional)", "Second natural dye (optional)"),
      tick("Made two natural dyes"),
      tick("Used both to dye a garment or a piece of fabric"),
    ],
  },
  "3.f": { fields: [tick("Waterproofed a fabric")] },
  "3.g": {
    fields: [
      tick(
        "Demonstrated how to identify fibers, using microscope identification or the breaking test",
      ),
    ],
  },
  "4": {
    prompt: "Which of these words have you already met in this badge?",
    fields: [
      grid(
        "Your 10 terms",
        n(10),
        [
          ["Term", 1],
          ["Meaning", 3],
        ],
        1.8,
      ),
    ],
  },
  "5": {
    prompt:
      "Follow one shirt from raw fiber to its last wash. What does it use up, and what does it leave behind?",
    fields: [
      grid(
        "Four kinds of fibers",
        [
          "Natural plant",
          "Natural animal",
          "Cellulosic manufactured",
          "Synthetic manufactured",
        ],
        [
          ["Advantages", 1],
          ["Disadvantages", 1],
        ],
        3,
      ),
      {
        kind: "grid",
        label:
          "At least four ecological concerns about the production and care of textiles",
        rows: 5,
        cols: [
          { name: "Concern", w: 1 },
          { name: "Notes for your talk (optional)", w: 1.4 },
        ],
        lines: 2,
      },
      tick("Discussed at least four concerns with counselor"),
    ],
  },
  "6": {
    prompt:
      "Pick one thing made of cloth. Whose work did it take before someone could use it?",
    fields: [
      grid(
        "Five career possibilities",
        n(5),
        [
          ["Career", 1],
          ["About this career", 2.2],
        ],
        2,
      ),
      grid(
        "The two positions that interest you the most",
        ["Position", "Education", "Cost of training", "Specific duties"],
        [
          ["First", 1],
          ["Second", 1],
        ],
        2.6,
      ),
      tick(
        "Explained the five careers to counselor, aloud or in a written report",
      ),
      tick("Told counselor about the two positions"),
    ],
  },
};
export default plan;
