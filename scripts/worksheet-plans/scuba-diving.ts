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

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "Which of these could begin before a diver even gets in the water?",
    fields: [
      grid(
        "Notes to practice from (optional)",
        [
          "Hypothermia",
          "Hyperventilation",
          "Squeezes",
          "Decompression illness",
          "Nitrogen narcosis",
          "Motion sickness",
          "Fatigue",
          "Overexertion",
          "Heat reactions",
          "Dehydration",
          "Injuries by aquatic life",
          "Cuts and scrapes",
        ],
        [["First aid", 1]],
        1.6,
      ),
      tick("Showed that you know first aid for each"),
    ],
  },
  "1.b": {
    prompt:
      "How could you tell that someone needs CPR and not other first aid?",
    fields: [
      split(["The conditions", "How to recognize them"], 3),
      tick(
        "Demonstrated proper CPR on a training device approved by counselor",
      ),
    ],
  },
  "2": {
    fields: [
      tick("Earned the Swimming merit badge before requirements 3 through 6"),
    ],
  },
  "3": {
    prompt:
      "Pick the guideline that surprises you most. What could happen to a diver who ignored it?",
    fields: [
      {
        kind: "grid",
        label: "Scuba Diver's Code",
        rows: 12,
        cols: [
          { name: "Guideline", w: 1 },
          { name: "Why it is important to a diver's safety", w: 1.4 },
        ],
        lines: 2.2,
      },
      tick("Discussed the code with counselor"),
    ],
  },
  "4": {
    fields: [
      line("Scuba organization (optional)", "Date certified (optional)"),
      tick(
        "Earned an Open Water Diver Certification from an organization recognized by the Scouting America scuba policy",
      ),
    ],
  },
  "5": {
    prompt:
      "Picture a pond. If one kind of living thing disappeared, what else might change?",
    fields: [
      box("What an ecosystem is", 3),
      grid(
        "Four aquatic ecosystems a diver might experience",
        n(4),
        [
          ["Ecosystem", 1],
          ["Description", 2.2],
        ],
        3,
      ),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
