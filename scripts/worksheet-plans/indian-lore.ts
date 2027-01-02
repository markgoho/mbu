import {
  box,
  careers,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What are the land, the water and the weather like there? How might they shape people's lives, long ago and now?",
    fields: [
      {
        kind: "grid",
        // The pamphlet and other sources divide the areas differently.
        label:
          "American Indian cultural areas (sources divide them in different ways, so you may not need every row)",
        rows: 10,
        cols: [
          { name: "Cultural area", w: 1 },
          { name: "What makes it unique", w: 2.6 },
        ],
        lines: 2.2,
      },
    ],
  },
  "2": {
    prompt:
      "Can you find something the people have written or recorded about themselves? What do they want others to know?",
    fields: [
      line("Tribe, group or nation"),
      grid(
        "What you learned (2)",
        [
          "Traditional dwellings",
          "Way of life",
          "Tribal government",
          "Religious beliefs (only what the people share publicly)",
          "Family and clan relationships",
          "Language",
          "Clothing styles",
          "Arts and crafts",
          "Food cultivation, foraging and preparation",
          "Means of getting around",
          "Games",
          "Customs in warfare",
          "Where they live today",
          "How they live today",
        ],
        [["Your notes", 1]],
        2.9,
      ),
    ],
  },
  "3.a": {
    prompt:
      "Which words would you use on an ordinary day? Can you find a recording of a speaker saying them?",
    fields: [
      line("Language"),
      grid(
        "10 common terms (3a)",
        n(10),
        [
          ["Term", 1],
          ["Meaning", 1.6],
        ],
        1.4,
      ),
      tick("Learned all 10"),
    ],
  },
  "3.b": {
    prompt:
      "Look at the states, rivers and towns on a map. How could you check where a name comes from?",
    fields: [
      grid(
        "10 place names of American Indian origin (3b)",
        n(10),
        [
          ["Place name", 1],
          ["Meaning", 1.6],
        ],
        1.4,
      ),
    ],
  },
  "3.c": {
    prompt:
      "Who has led in government, law, art or science? Who is leading now?",
    fields: [
      grid(
        "Five American Indian leaders (3c)",
        n(5),
        [
          ["Leader", 1],
          ["Tribe or nation", 1],
          ["What they did or do now that makes them notable", 2],
        ],
        2.4,
      ),
    ],
  },
  "4.a": {
    prompt:
      "Picture landing in a place you have never seen, with only what fits on a ship. What would you need to know first?",
    fields: [box("How life might have been different for the settlers", 7)],
  },
  "4.b": {
    prompt:
      "Think about food, travel, sports and words. Where did each one start?",
    fields: [
      grid(
        "Eight things adopted by others from American Indians (4b)",
        n(8),
        [
          ["Thing", 1],
          ["Description", 2.2],
        ],
        1.9,
      ),
    ],
  },
  "4.c": {
    prompt:
      "Who plays or played it, and what does it mean to them? Is it one that the people are glad to share?",
    fields: [
      line("Game", "Group or tribe that plays or played it"),
      box("Notes to help you teach it (optional)", 4),
      tick("Learned the game"),
      tick("Taught it to a Scout group and led it"),
    ],
  },
  "5.a": {
    prompt: "Who made this, and what for? What does the label leave out?",
    fields: [
      line("Museum (5a)", "First exhibition", "Second exhibition"),
      split(
        [
          "First exhibition: what you observed or learned (optional)",
          "Second exhibition: what you observed or learned (optional)",
        ],
        6,
      ),
      log(
        "10 artifacts (5a)",
        n(10),
        [
          { name: "Artifact", w: 1.2 },
          { name: "Tribe or nation", w: 1.1 },
          { name: "Shape", w: 1 },
          { name: "Size", w: 0.8 },
          { name: "Use", w: 1.8 },
        ],
        2.4,
      ),
      tick("Visited the museum, in person or virtually"),
      tick(
        "Discussed with counselor what you observed or learned from two exhibitions",
      ),
    ],
  },
  "5.b": {
    prompt:
      "How can you find out, before you go, what visitors are asked to do and not do?",
    fields: [
      line("Gathering (5b)"),
      split(
        [
          "Proper etiquette for attending (optional)",
          "What you learned and observed: write it after your visit (optional)",
        ],
        8,
      ),
      tick("Attended the gathering"),
      tick(
        "Discussed proper etiquette, and what you learned and observed, with counselor",
      ),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
