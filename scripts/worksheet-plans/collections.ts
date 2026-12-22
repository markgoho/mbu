import {
  box,
  grid,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Which item, picture or sketch would you show a friend first? What would you say about it?",
    fields: [
      box(
        "Detailed description of your collection (leave out what it is worth and where it is kept)",
        6,
      ),
      box("Short history of your collection", 4),
      split(["Why you enjoy it", "What you have learned from collecting"], 5),
      box("Why you chose this type of collection or collecting method", 4),
      tick("Prepared the short written report or outline for counselor"),
    ],
  },
  "2": {
    prompt:
      "What came first? How is the collection different now from when you began?",
    fields: [box("How your collection grew and developed", 5)],
  },
  "3.a": {
    prompt:
      "What could slowly spoil the things you collect? Could cleaning do more harm than good?",
    fields: [
      {
        kind: "grid",
        label: "Precautions to preserve your collection",
        rows: ["Handling", "Cleaning", "Storage (how, not where)"],
        cols: [{ name: "What you need to do or avoid, and why", w: 1 }],
        lines: 2.4,
      },
    ],
    list: true,
  },
  "3.b": {
    prompt:
      "How could people get a good look without touching anything or wearing it out?",
    fields: [
      box(
        "How best to display your collection and still preserve it (how, not where)",
        5,
      ),
    ],
  },
  "3.c": {
    prompt:
      "Where do people who enjoy this kind of collection show it to others?",
    fields: [
      grid(
        "Events available for this hobby, if any",
        [
          "Shows",
          "Seminars",
          "Conventions",
          "Contests",
          "Museum programs and exhibits",
        ],
        [["What you found", 1]],
        1.8,
      ),
    ],
  },
  "3.d": {
    prompt: "If you added something today, what would you write down about it?",
    fields: [
      split(
        [
          "How you keep track of your collection (not where it is kept)",
          "Your cataloging method",
        ],
        5,
      ),
    ],
  },
  "4": {
    prompt:
      "Why might people pay more, or less, for the same thing ten years from now?",
    after: [tick("Discussed all three topics with counselor")],
  },
  "4.a": {
    fields: [
      box(
        "Investing and speculation: notes for your talk (optional; no amounts)",
        4,
      ),
    ],
  },
  "4.b": {
    fields: [box("What you would look for: notes for your talk (optional)", 4)],
  },
  "4.c": {
    fields: [
      box(
        "What you would expect in return: notes for your talk (optional; no amounts)",
        4,
      ),
    ],
  },
  "5.a": {
    prompt:
      "Which words would a new collector not understand the first time you used them?",
    fields: [
      grid(
        "Terms for your talk (optional)",
        n(10),
        [
          ["Term", 1],
          ["Definition", 2.4],
        ],
        1.6,
      ),
      tick("Discussed at least 10 terms with counselor"),
    ],
  },
  "5.b": {
    prompt: "What do the things in each group have in common?",
    fields: [
      split(
        ["How you organized your collection", "Why you chose that method"],
        5,
      ),
      tick(
        "Showed counselor any two groups, or photographs if counselor could not see the collection directly",
      ),
    ],
  },
  "5.c": {
    prompt: "How would you check that a price you found is a fair one?",
    fields: [
      box("Where you learned about the values", 3),
      tick(
        "Explained the monetary value to counselor (keep the amounts private: don't write them here)",
      ),
    ],
  },
  "5.d": {
    prompt:
      "Put two similar examples side by side. Why might one be rated higher?",
    fields: [
      grid(
        "How your collection is graded",
        ["Value (no amounts)", "Physical defects", "Size", "Age"],
        [["Explanation", 1]],
        2,
      ),
      box("Classifications or ratings used in your collection", 3),
      tick("Showed the classifications or ratings"),
    ],
  },
  "5.e": {
    prompt:
      "Who writes the books, runs the shows or sets the rules for this hobby?",
    fields: [
      {
        kind: "grid",
        label: "Associations related to your collection",
        rows: 4,
        cols: [
          { name: "Association", w: 2.2 },
          { name: "National, state or local", w: 1 },
        ],
        lines: 1.4,
      },
    ],
  },
  "5.f": {
    prompt: "What could a mark tell you that the item's looks could not?",
    fields: [
      grid(
        "Identification marks",
        [
          "Identification number (if applicable)",
          "Series",
          "Brand name (if any)",
          "Other special marks (if any)",
        ],
        [["Purpose and reason", 1]],
        1.7,
      ),
    ],
  },
  "6": {
    prompt:
      "What would you like your collection to look like five years from now?",
    fields: [talk("your future plans for the collection", 2)],
  },
  "7": {
    prompt:
      "Who gets paid to find, study, protect, show or sell things that people collect?",
    fields: [
      box("Career opportunities in collecting", 2),
      line("The one you picked"),
      split(["Education", "Training", "Experience"], 4),
      box("Why this profession might interest you", 2),
      tick("Discussed with counselor"),
    ],
  },
};
export default plan;
