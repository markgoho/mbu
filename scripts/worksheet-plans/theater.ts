import {
  box,
  careers,
  grid,
  hobby,
  line,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Read the credits in a program. Whose job had you never thought about?",
    fields: [
      {
        kind: "grid",
        label: "Jobs on a stage play or musical",
        rows: "children",
        rowHead: "Job",
        cols: [{ name: "What they do", w: 2 }],
        lines: 3.2,
      },
    ],
  },
  "2": {
    prompt:
      "Picture a stage while a set is being changed. What is overhead, underfoot, moving or hard to see?",
    fields: [
      split(["Safety backstage (optional)", "Safety onstage (optional)"], 9),
      tick("Researched the safety precautions"),
      tick("Discussed them with counselor"),
    ],
  },
  "3": {
    prompt:
      "Which moment do you remember best? What did the writer or the actors do to make it stick?",
    fields: [
      line("Title of the play"),
      grid(
        "Your notes on the play",
        [
          "Writing",
          "Direction",
          "Design elements",
          "How the actors told the story",
          "What you liked",
        ],
        [["Notes", 1]],
        3,
      ),
      line("First item that stood out", "Second item", "Third item"),
      tick("Watched one play"),
      talk("the three items", 3),
    ],
  },
  "4": {
    prompt: "When did the characters start to sing? Why then?",
    fields: [
      line("Title of the musical"),
      grid(
        "Your notes on the musical",
        ["Writing", "Choreography", "Musical direction", "Design elements"],
        [["Notes", 1]],
        3,
      ),
      line("First item that stood out", "Second item", "Third item"),
      tick("Watched one musical"),
      talk(
        "the three items, and what makes a musical different from a straight play",
        5,
      ),
    ],
  },
  "5": {
    list: true,
    prompt: "What did the job need that the audience never saw?",
    fields: [
      line("Production (optional)"),
      box("Your experience in the role", 9),
      tick("Carried out the role, or shadowed or assisted someone who did"),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
