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

const discussed = tick("Discussed with counselor");
const discussedWithFamily = tick("Discussed with your family");

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Think of two families you know that are nothing alike. What do they have in common?",
    fields: [
      box("Outline: what a family is", 10),
      tick("Discussed the outline with counselor"),
      split(
        [
          "Why families are important to individuals",
          "Why families are important to society",
        ],
        4,
      ),
      talk("how the actions of one member can affect other members"),
    ],
  },
  "2": {
    prompt: "What would your family miss if you were away for a month?",
    fields: [
      grid(
        "Reasons you are important to your family",
        Array(6).fill(""),
        [["Reason", 1]],
        1.6,
      ),
      tick("Discussed with your parent or guardian"),
      discussed,
    ],
  },
  "3": {
    prompt: "What gets done at home that nobody notices until it isn't done?",
    fields: [
      line("First day of the 90 days (optional)"),
      {
        kind: "log",
        id: "90-day chore record",
        label: "90-day chore record: make a mark each time you do a chore",
        rows: 8,
        groups: [
          ["", 1],
          ["Week", 13],
        ],
        cols: [
          { name: "Duty or chore (at least five)", w: 4 },
          ...n(13).map(name => ({ name, w: 1 })),
        ],
        lines: 2.6,
      },
      tick("Did the chores for 90 days"),
      talk("the effect your chores had on your family"),
    ],
  },
  "4": {
    prompt: "What does someone at home keep saying they will get to one day?",
    fields: [
      line("Project"),
      tick("Parent or guardian approved"),
      tick("Counselor approved"),
      box("Your plan (optional)", 4),
      tick("Carried out the project"),
      split(["Objective or goal (optional)", "Results (optional)"], 4),
      discussedWithFamily,
      discussed,
    ],
  },
  "5": {
    prompt:
      "What could your family finish together that none of you would do alone?",
    fields: [
      line("Project"),
      box("Plan", 6),
      tick("Carried out the project with your family"),
    ],
    after: [discussed],
  },
  "5.a": { fields: [box("Notes for your talk (optional)", 2)] },
  "5.b": {
    fields: [
      grid(
        "Notes for your talk (optional)",
        Array(5).fill(""),
        [
          ["Family member", 1],
          ["How they participated", 2.4],
        ],
        1.6,
      ),
    ],
  },
  "5.c": { fields: [box("Notes for your talk (optional)", 3)] },
  "6.a": {
    prompt: "When could your family talk together without hurrying?",
    fields: [
      split(
        [
          "How to plan a family meeting (optional)",
          "How to carry it out (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "6.b": {
    prompt: "Which topic would be easiest to start with?",
    fields: [
      {
        kind: "grid",
        label: "Meeting agenda",
        rows: "children",
        rowHead: "Topic",
        cols: [
          {
            name: "What your family will talk about (leave out anything private)",
            w: 1.4,
          },
          { name: "Meeting date (optional)", w: 0.5, short: true },
        ],
        lines: 3,
      },
      tick("Reviewed the agenda with your parent or guardian"),
      tick("Topic 3: discussed with a parent or guardian"),
      tick("Carried out one or more family meetings on these topics"),
    ],
  },
  "7": {
    prompt:
      "Think of an adult who is good at looking after others. What do they do when things go wrong?",
    fields: [
      split(
        [
          "What makes an effective parent or guardian (optional)",
          "Why (optional)",
        ],
        5,
      ),
      box("Their role and responsibilities in the family (optional)", 5),
      discussed,
    ],
  },
};
export default plan;
