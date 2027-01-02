import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const OBSERVED = "Insects you observed";

/** 8a and 8b end with the same discussion. */
const helpThem: PlanField[] = [
  split(
    [
      "Challenges they face (optional)",
      "How Scouts can contribute to their success (optional)",
    ],
    4,
  ),
  tick("Discussed both with counselor"),
];

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "What might make ants or bees defend themselves? Where could you meet them by surprise?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards of exposure to ants and bees",
        rows: 4,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 4,
      },
    ],
  },
  "1.b": {
    prompt:
      "How would you know that a reaction is more than a sore, itchy spot?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Insect bites and stings", "Anaphylactic shock", "Another concern"],
        [
          ["Prevention", 1],
          ["Treatment", 1.2],
        ],
        3,
      ),
      tick("Discussed prevention and treatment with counselor"),
    ],
  },
  "2.a": {
    prompt:
      "Compare an ant, a spider, a snail and a mouse. What does only the ant have?",
    fields: [box("How insects are different from other animals", 4)],
  },
  "2.b": {
    prompt: "Count the legs on each one. What else could you count?",
    fields: [
      {
        kind: "grid",
        label: "What to compare (optional)",
        rows: 4,
        cols: [
          { name: "Feature", w: 1 },
          { name: "Insects", w: 1 },
          { name: "Millipedes", w: 1 },
          { name: "Spiders", w: 1 },
        ],
        lines: 1.8,
      },
      tick("Showed how insects are different from millipedes"),
      tick("Showed how insects are different from spiders"),
    ],
  },
  "2.c": {
    fields: [
      draw(["Insect, with its main parts named (optional)"], 170),
      tick("Pointed out and named the main parts"),
    ],
  },
  "2.d": {
    prompt:
      "Look at the wings and the mouth. What sets a beetle apart from a fly?",
    fields: [
      {
        kind: "grid",
        label: "Major orders of insects",
        rows: 12,
        cols: [
          { name: "Order", w: 1 },
          { name: "Characteristics that distinguish it", w: 2.4 },
        ],
        lines: 1.6,
      },
    ],
  },
  "3.a": {
    prompt: "Which one looks like its parents soon after it hatches?",
    fields: [
      split(
        ["Life history of a butterfly", "Life history of a grasshopper"],
        6,
      ),
      box("How they are different", 3),
    ],
  },
  "3.b": {
    prompt: "What does the larva eat? Will the adult eat the same thing?",
    fields: [
      line("Insect you raised"),
      tick(
        "Checked natural resources authorities in advance: the insect is not protected or endangered, and collecting is allowed there",
      ),
      tick("Raised it from its larval stage to its adult stage"),
      box("What you saw as it changed (optional)", 4),
      tick(
        "Returned it where you captured it, or followed counselor's advice if that was not appropriate",
      ),
    ],
  },
  "4.a": {
    prompt: "What did you do to leave the insects' homes as you found them?",
    fields: [
      talk("why they matter to insect study"),
      split(
        [
          "How you followed the Leave No Trace Seven Principles",
          "How you followed the Outdoor Code",
        ],
        7,
      ),
    ],
  },
  "4.b": {
    prompt:
      "Look closely at one plant, from the ground to the top. Who lives where?",
    fields: [
      log(
        OBSERVED,
        n(20),
        [
          { name: "Common name", w: 1.2 },
          { name: "Scientific name, where possible (for 4c)", w: 1.3 },
          { name: "Order", w: 1 },
          { name: "Habitat (optional)", w: 1.2 },
          { name: "What you observed (optional)", w: 1.8 },
        ],
        2.4,
      ),
      tick("Observed 20 different live species in their habitat"),
      tick("Included at least four orders"),
    ],
  },
  "4.c": {
    fields: [
      { kind: "see", id: OBSERVED },
      tick(
        "Made a scrapbook of all 20, with photographs, sketches, illustrations and articles",
      ),
      tick(
        "Labeled each insect with its common and scientific names, where possible",
      ),
      tick("Shared the scrapbook with counselor"),
    ],
  },
  "4.d": {
    prompt: "What does it eat, and what eats it? What would change without it?",
    fields: [
      grid(
        "Eight species from your scrapbook",
        n(8),
        [
          ["Species", 1],
          ["Its role in the ecosystem", 2],
        ],
        1.8,
      ),
    ],
  },
  "5.a": {
    prompt: "Could one worker ant live for long without the others?",
    fields: [box("What makes social insects different", 4)],
  },
  "5.b.1": {
    prompt: "What does an ant colony need to store, protect or get rid of?",
    fields: [
      tick("Observed an ant colony in a formicarium"),
      tick("Found the queen"),
      tick("Found the worker ants"),
      box("The different chambers", 5),
    ],
  },
  "5.b.2": {
    prompt:
      "What will you wear, and what should you ask the beekeeper before the hive is opened?",
    fields: [
      tick("Studied the hive and removed the combs"),
      tick("Found the queen"),
      line("Estimated amount of brood", "Number of queen cells"),
      box("How to determine the amount of honey in the hive", 4),
    ],
  },
  "6.a": {
    prompt: "Pick one insect. What might be waiting to eat it?",
    fields: [
      grid(
        "How insects fit in the food web of",
        ["Other insects", "Fish", "Birds", "Mammals"],
        [["Your notes", 1]],
        2.2,
      ),
    ],
  },
  "6.b": {
    prompt: "What does the insect get from the flower? What does it carry off?",
    fields: [box("The role of insects as pollinators", 4)],
  },
  "7.a": {
    prompt: "Which foods would be harder to find if there were fewer bees?",
    fields: [
      box("The symbiotic relationship between bees and humankind", 4),
      split(
        ["What colony collapse disorder (CCD) is", "Some possible causes"],
        5,
      ),
      talk("how CCD affects our food supply", 3),
    ],
  },
  "7.b": {
    prompt:
      "What eats the insects that eat crops? What else could keep them off?",
    fields: [
      grid(
        "Three alternatives to insecticides",
        n(3),
        [
          ["Description", 1.3],
          ["Advantages", 1],
          ["Disadvantages", 1],
        ],
        3.4,
      ),
    ],
  },
  "7.c": {
    prompt: "How does a sickness get from one person or animal to the next?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Malaria", "West Nile", "Eastern equine encephalitis"],
        [["What you learned", 1]],
        2,
      ),
      tick("Discussed with counselor"),
    ],
  },
  "8.a": {
    prompt:
      "Does the insect that finishes the trip have to be the one that started it?",
    fields: [line("Insect"), box("Its migration route", 3), ...helpThem],
  },
  "8.b": {
    prompt: "Where did this insect live 100 years ago? Where is it found now?",
    fields: [
      line("Insect", "Threatened or endangered?"),
      box("What you found out", 4),
      ...helpThem,
    ],
  },
  "9.a": careers(undefined, "9a"),
  "9.b": hobby(),
};
export default plan;
