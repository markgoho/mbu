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

const discussed = tick("Discussed with counselor");

const named = (name: string, count: number): string[] =>
  n(count).map(i => `${name} ${i}`);

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "How would you describe it to someone on the phone so that they could pick it out of 10 pictures?",
    fields: [
      log(
        "Ten species found in the United States",
        [...named("Reptile", 6), ...named("Amphibian", 4)],
        [
          { name: "Species", w: 1 },
          { name: "Identifying characteristics", w: 2 },
          { name: "Habits (optional)", w: 1.3 },
          { name: "Habitats (optional)", w: 1.3 },
        ],
        2.4,
      ),
      tick("Discussed the habits and habitats of all 10 with counselor"),
      draw(
        [
          "First species: name, and sketch or photo with its markings",
          "Second species: name, and sketch or photo with its markings",
        ],
        148,
      ),
      draw(
        [
          "Third species: name, and sketch or photo with its markings",
          "Fourth species: name, and sketch or photo with its markings",
        ],
        148,
      ),
      tick(
        "Sketched these four from your own observations, or took the photographs",
      ),
    ],
  },
  "2": {
    prompt:
      "Which parts of the country do you think have the most kinds? What is the weather like there?",
    fields: [
      line(
        "Approximate number of reptile species (optional)",
        "Approximate number of amphibian species (optional)",
      ),
      box("Their general geographic distribution (optional)", 3),
      discussed,
      grid(
        "The most common species in your local area or state",
        Array<string>(8).fill(""),
        [
          ["Reptiles", 1],
          ["Amphibians", 1],
        ],
        1.4,
      ),
    ],
  },
  "3": {
    prompt:
      "Look at pictures of each pair side by side. What do you see first: skin, head, legs or eyes?",
    fields: [
      {
        kind: "grid",
        label: "Compare each pair",
        rows: "children",
        cols: [{ name: "Main differences", w: 1 }],
        lines: 3.4,
      },
    ],
  },
  "4": {
    prompt:
      "What would there be more of if all the frogs and snakes were gone?",
    fields: [
      box("Why they are an important component of the natural environment", 4),
      grid(
        "Four species protected by the federal government or your state",
        n(4),
        [
          ["Species", 1],
          ["Why it is protected", 1.5],
          ["Food habits (optional)", 1.2],
        ],
        2.4,
      ),
      grid(
        "Species in your local area that are not protected",
        [...named("Reptile", 3), ...named("Amphibian", 3)],
        [
          ["Species", 1],
          ["Food habits (optional)", 1.4],
        ],
        1.6,
      ),
      tick("Discussed the food habits of all 10 with counselor"),
    ],
  },
  "5": {
    prompt: "Where does each one start its life: in water or on land?",
    fields: [
      split(["How reptiles reproduce", "How amphibians reproduce"], 6),
      box("How the two compare", 3),
    ],
  },
  "6": {
    prompt: "Which parts of the snake touch the ground, and which parts push?",
    fields: [
      tick("Observed how a snake moves"),
      box("How snakes move forward, from your observation", 4),
      split(
        ["What the muscles do", "What the ribs do", "What the belly plates do"],
        5,
      ),
    ],
  },
  "7": {
    prompt:
      "Check the range maps in a field guide. Do any of these live where you hike or camp?",
    fields: [
      log(
        "Venomous snakes and lizard",
        [...named("Snake", 6), "Lizard"],
        [
          { name: "Species", w: 0.9 },
          { name: "Detailed description", w: 1.8 },
          { name: "Habits", w: 1.4 },
          { name: "Geographic range", w: 1.2 },
        ],
        3.4,
      ),
      box("What to do in case of a bite by a venomous species", 5),
    ],
  },
  "8.a": {
    prompt:
      "Pick a species that is not venomous. What is its home like in the wild, and how can you give it the same warmth, light and water?",
    fields: [
      {
        kind: "pick",
        items: [
          "Reptiles or amphibians, for at least a month",
          "Eggs of a reptile, from laying until hatching",
          "Eggs of an amphibian, from laying until tadpoles or larvae",
        ],
      },
      line("Species", "First and last day (optional)"),
      tick("Took custody in a manner approved by counselor"),
      log("Records of animals you kept (not needed for eggs)", 14, [
        { name: "Date", w: 0.6, short: true },
        { name: "Food accepted", w: 1 },
        { name: "Eating methods", w: 1 },
        { name: "Changes in coloration", w: 1 },
        { name: "Shedding of skins", w: 1 },
        { name: "General habits", w: 1.6 },
      ]),
      grid(
        "How you cared for your animal, eggs or larvae (8a)",
        [
          "Lighting",
          "Habitat",
          "Temperature maintenance",
          "Humidity maintenance",
          "Any veterinary care requirements",
        ],
        [["Your records", 1]],
        2.2,
      ),
      tick(
        "Kept the animals for at least a month, or the eggs until they hatched or became tadpoles or larvae",
      ),
      tick("Reported to counselor how you cared for them"),
      tick(
        "Turned the animals over to a responsible party approved by counselor, unless you are the long-term owner",
      ),
    ],
  },
  "8.b": {
    prompt:
      "Is it in the same spot as last time? What might it be doing there?",
    fields: [
      line("Reptile or amphibian", "Where you observed or fostered it"),
      log(
        "Weekly observations",
        n(13).map(week => `Week ${week}`),
        [
          { name: "Date", w: 0.6, short: true },
          { name: "Changes in coloration", w: 1.2 },
          { name: "Shedding of skins", w: 1.2 },
          { name: "General habits and behavior", w: 2 },
        ],
      ),
      tick("Studied it weekly for three months"),
      tick(
        "Sketched it in its captive habitat at each visit, on your own paper",
      ),
      grid(
        "8b, how the animal was cared for: notes for your talk (optional)",
        [
          "Housing and habitat",
          "Lighting",
          "Temperature",
          "Humidity",
          "Any veterinary care requirements",
        ],
        [["Your notes", 1]],
        1.6,
      ),
      tick("Discussed its care with counselor"),
      grid(
        "What you found out about the species (8b)",
        [
          "What it eats",
          "Native habitat",
          "Home range",
          "Preferred climate",
          "Average life expectancy",
          "Natural predators",
          "Human-caused threats",
          "Laws that protect it and its habitat",
        ],
        [["What you learned", 1]],
        1.8,
      ),
      tick("Shared what you learned with counselor after the three months"),
    ],
  },
  "9.a": {
    prompt:
      "Stand still and listen first. Is it one voice or many? High or low?",
    fields: [
      grid(
        "Three kinds of toads or frogs",
        n(3),
        [
          ["Toad or frog", 1],
          ["How it sings", 1.4],
          ["Where it sings from", 1.4],
        ],
        2.4,
      ),
      tick("Identified all three at night by their voices"),
      tick("Imitated the song of each for counselor"),
      tick("Stalked each with a flashlight"),
    ],
  },
  "9.b": {
    prompt: "Which marking or shape would tell you at a glance?",
    fields: [
      grid(
        "Eight species of reptiles or amphibians",
        n(8),
        [
          ["Species", 1],
          ["How you recognized it (optional)", 1.6],
        ],
        1.4,
      ),
      tick("Identified all eight by sight"),
    ],
  },
  "9.c": {
    prompt: "What would you like your group to remember about each one?",
    fields: [
      line("Small group", "Visual aids"),
      grid(
        "Your talk",
        n(3),
        [
          ["Reptile or amphibian", 1],
          ["What you will say about it", 2.2],
        ],
        2.6,
      ),
      tick("Gave the talk on all three, using visual aids"),
    ],
  },
  "10": {
    prompt:
      "What have you heard about snakes or toads that you aren't sure is true?",
    fields: [
      grid(
        "Superstitions or false beliefs",
        n(5),
        [
          ["What people say", 1],
          ["The correct explanation", 1.4],
        ],
        2.6,
      ),
      grid("Unusual behavior or other true facts", n(7), [["Example", 1]], 2.4),
    ],
  },
};
export default plan;
