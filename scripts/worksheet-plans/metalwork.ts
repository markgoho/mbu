import {
  box,
  draw,
  grid,
  line,
  n,
  split,
  talk,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

const tools = (option: string, what: string, prompt: string): PlanEntry => ({
  prompt,
  fields: [
    {
      kind: "grid",
      label: `${option}: ${what}`,
      rows: 8,
      cols: [
        { name: "Tool", w: 1 },
        { name: "What it is used for", w: 2.2 },
      ],
      lines: 1.8,
    },
  ],
});

const sketches = (option: string, prompt: string, height = 190): PlanEntry => ({
  prompt,
  fields: [
    draw(
      [
        `${option}: first object, with dimensions`,
        `${option}: second object, with dimensions`,
      ],
      height,
    ),
  ],
});

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Which rules protect your eyes? Which protect your hands? Which protect the people around you?",
    fields: [
      split(
        [
          "Being safe while working with metal (optional)",
          "Additional rules for your option (optional)",
        ],
        5,
      ),
      tick("Read the safety rules for metalwork"),
      tick("Discussed how to be safe while working with metal"),
      tick("Discussed the additional safety rules for your option"),
    ],
  },
  "2": {
    prompt: "Which of these words share a part? What might that part mean?",
    fields: [
      grid(
        "What each term means",
        [
          "Native metal",
          "Malleable",
          "Metallurgy",
          "Alloy",
          "Nonferrous",
          "Ferrous",
        ],
        [["Your explanation", 1]],
        1.6,
      ),
    ],
  },
  "2.a": {
    prompt: "Which metals did people learn to use before iron?",
    fields: [
      grid(
        "Two nonferrous alloys",
        n(2),
        [
          ["Alloy", 1],
          ["Metals combined to form it", 2],
        ],
        1.6,
      ),
    ],
  },
  "2.b": {
    prompt:
      "Look at tools, bridges, cars and kitchen sinks. What metal is each one made of?",
    fields: [line("First alloy", "Second alloy", "Third alloy")],
  },
  "2.c": {
    prompt: "What happens to a paper clip as you bend it back and forth?",
    fields: [box("How to work-harden a metal", 4)],
  },
  "2.d": {
    prompt: "What is the same for both metals, and what is different?",
    fields: [split(["A nonferrous metal", "A ferrous metal"], 6)],
  },
  "3.a": {
    prompt: "Was it more or less effort than you expected?",
    fields: [
      tick(
        "Put a 45-degree bend in 26- or 28-gauge sheet brass or sheet copper",
      ),
      tick("Heavily peened along the bend line to work-harden it"),
      box("Effort needed to overcome the yield point: unworked metal", 3),
    ],
  },
  "3.b": {
    prompt:
      "Before you try it, guess: will it take more effort than the first bend, less, or about the same?",
    fields: [
      tick("Softened the same piece by annealing it"),
      tick("Tried to remove the 45-degree bend"),
      box("Effort needed to overcome the yield point: annealed metal", 3),
    ],
  },
  "3.c": {
    fields: [
      tick("Made a temper color index from a flat piece of steel"),
      tick(
        "Made a center punch of medium-carbon or high-carbon steel, using hand tools",
      ),
      tick("Tempered the center punch"),
    ],
  },
  "4.a": threeCareers(3, "4a"),
  "4.b": {
    prompt:
      "Which kind of metalwork would you like to keep doing? Where could you do it safely, and who could teach you?",
    fields: [
      box("How you might use metalworking in a personal hobby", 2),
      split(["Additional training", "Expenses", "Organizations"], 5),
      talk("short-term and long-term goals"),
    ],
  },
  "5": {
    optionPages: true,
    fields: [tick("Completed requirements 1 to 4 first")],
  },

  // Option A: Sheet Metal Mechanic/Tinsmith
  "5.a.1": tools(
    "Option A",
    "basic sheet metalworking tools",
    "Which tools measure or mark, which cut, and which bend?",
  ),
  "5.a.2": sketches(
    "Option A",
    "What flat shapes would fold up into your object?",
  ),
  "5.a.3": {
    fields: [
      tick("Option A: made two objects out of 24- or 26-gauge sheet metal"),
      tick(
        "Used patterns from counselor, or patterns you made that counselor approved",
      ),
      tick("Used a metal that is appropriate to each object's purpose"),
      tick("Used cutting, bending, edging, and either soldering or brazing"),
    ],
  },
  "5.a.3.a": { fields: [tick("Riveted a component")] },
  "5.a.3.b": {
    fields: [
      tick(
        "If not made from zinc-plated or tin-plated sheet steel: preserved your work from oxidation",
      ),
    ],
  },

  // Option B: Silversmith
  "5.b.1": tools(
    "Option B",
    "a silversmith's basic tools",
    "Which tools cut, which shape, and which make the surface smooth?",
  ),
  "5.b.2": sketches(
    "Option B",
    "Across your two objects, which parts will be flat, and which will be hollow?",
  ),
  "5.b.3": {
    fields: [
      tick(
        "Option B: made two objects out of 18- or 20-gauge sheet copper, or a metal allowed for Scouts with prior silversmithing experience",
      ),
      tick(
        "Used patterns from counselor, or patterns you made that counselor approved",
      ),
      tick("Included a soldered joint in both objects"),
    ],
  },
  "5.b.3.a": { fields: [tick("Included a part you sawed")] },
  "5.b.3.b": { fields: [tick("Included a part you sank")] },
  "5.b.3.c": { fields: [tick("Cleaned and polished both")] },

  // Option C: Founder
  "5.c.1": {
    prompt:
      "How does the metal get into a closed mold? How does the casting get out?",
    fields: [
      {
        kind: "grid",
        label: "Option C: basic parts of a two-piece mold",
        rows: 6,
        cols: [
          { name: "Part", w: 1 },
          { name: "What it is used for", w: 2.2 },
        ],
        lines: 1.8,
      },
      line("Option C: one type of mold", "Another type", "A third type"),
    ],
  },
  "5.c.2": sketches(
    "Option C",
    "Where could the mold split so that your object comes out without catching?",
    152,
  ),
  "5.c.3": {
    fields: [
      tick("Option C: made a mold with a pattern provided by counselor"),
      tick(
        "Made a mold with a pattern you made yourself and counselor approved",
      ),
      tick("Positioned the pouring gate and vents yourself"),
      tick("Used no copyrighted materials as patterns"),
    ],
  },
  "5.c.3.a": { fields: [tick("Made a lead-free casting")] },
  "5.c.3.b": { fields: [tick("Made a lead-free casting")] },

  // Option D: Blacksmith
  "5.d.1": tools(
    "Option D",
    "a blacksmith's basic tools",
    "Which tools hold the metal, which hit it, and which support it?",
  ),
  "5.d.2": sketches(
    "Option D",
    "How long and how thick is the bar you will start with?",
    130,
  ),
  "5.d.3": {
    fields: [
      tick(
        "Option D: used low-carbon steel at least 1/4 inch thick for all four exercises",
      ),
    ],
  },
  "5.d.3.a": { fields: [tick("Forged a taper")] },
  "5.d.3.b": { fields: [tick("Bent it on the anvil horn")] },
  "5.d.3.c": { fields: [tick("Twisted a square piece")] },
  "5.d.3.d": { fields: [tick("Bent it on the anvil edge")] },
  "5.d.4": {
    fields: [
      tick("Option D: got counselor's approval before you began"),
      tick(
        "Made the two objects you sketched, using low-carbon steel at least 1/4 inch thick",
      ),
    ],
  },
  "5.d.4.a": { fields: [tick("Added a decorative twist")] },
  "5.d.4.b": { fields: [tick("Hammer-riveted a joint")] },
  "5.d.4.c": { fields: [tick("Preserved your work")] },
};
export default plan;
