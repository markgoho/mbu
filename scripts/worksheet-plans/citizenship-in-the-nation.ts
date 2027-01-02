import {
  box,
  grid,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";

import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
/** One row per branch. The Scout names it: the text doesn't. */
const perBranch = (column: string, lines: number): PlanField => ({
  kind: "grid",
  label: "Each of the three branches",
  rows: 3,
  cols: [
    { name: "Branch", w: 1 },
    { name: column, w: 3.4 },
  ],
  lines,
});

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What happens to a game when one player can change the rules at any time?",
    fields: [
      split(["What the Constitution is", "What it does"], 6),
      box("Principles it reflects", 6),
      box("Why it is important to have a Constitution", 5),
    ],
  },
  "2": {
    prompt: "Which of the purposes did you see at work this week?",
    fields: [
      box("The Preamble is", 2),
      grid("Six purposes in the Preamble", n(6), [["Purpose", 1]], 1.4),
      split(
        ["How they affect your family", "How they affect your community"],
        4,
      ),
    ],
  },
  "3": {
    prompt:
      "Which part of the government was in the news this week, and what was it doing?",
    fields: [grid("Three branches", n(3), [["Name of the branch", 1]], 1.4)],
  },
  "3.a": {
    fields: [perBranch("Its function", 2)],
  },
  "3.b": { fields: [box("", 4)] },
  "3.c": {
    fields: [perBranch("How it checks and balances the others", 3)],
  },
  "3.d": {
    fields: [perBranch("How citizens can be involved", 2.4)],
  },
  "4.a": {
    prompt: "What did its signers risk by putting their names on it?",
    fields: [talk("why it is important")],
  },
  "4.b": {
    prompt: "Which of these protects something you did today?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Bill of Rights", "14th Amendment"],
        [["Why it is important", 1]],
        3,
      ),
      discussed,
    ],
  },
  "4.c": {
    prompt: "Find these words on a coin. Why put them there?",
    fields: [talk("why it is important", 3)],
  },
  "5": {
    prompt: "Which story would change something at your home or school?",
    fields: [
      {
        kind: "grid",
        label: "Notes for your talk (optional)",
        rowHead: "Day",
        rows: n(5),
        cols: [
          { name: "Date", w: 0.8, short: true },
          { name: "News source", w: 1.2 },
          { name: "National issues", w: 3 },
        ],
        lines: 2,
      },
      tick("Watched or read the news five days in a row"),
      line("Issue you chose"),
      split(
        [
          "How it affects you",
          "How it affects your family",
          "How it affects your community",
        ],
        6,
      ),
      discussed,
    ],
  },
  "6": {
    prompt:
      "Read a part of it aloud. Which words would a listener have remembered the next day?",
    fields: [line("Speech you chose"), tick("Counselor approved the speech")],
    each: [box("", 4)],
  },
  "6.a": { fields: [box("", 2)] },
  "6.f": {
    fields: [
      box("Sentence or two you chose", 3),
      box("Why it has significant meaning to you", 4),
    ],
  },
  "7.a": {
    prompt: "Why did someone decide this place was worth keeping?",
    fields: [
      line("Landmark or site"),
      tick("Visited"),
      split(["What you learned", "What you found interesting"], 6),
    ],
  },
  "7.b": {
    prompt: "What did the builders want people to feel when they walked in?",
    fields: [
      line("Capitol you toured"),
      tick("Toured"),
      split(["About the capitol", "Its function", "Its history"], 7),
    ],
  },
  "7.c": {
    prompt: "Who would notice first if this place closed for a month?",
    fields: [
      line("Federal facility"),
      tick("Toured"),
      box("What you saw", 4),
      split(
        ["Its function in the local community", "How it serves this nation"],
        5,
      ),
    ],
  },
  "7.d": {
    prompt: "Why might people have wanted this place protected?",
    fields: [
      line("National monument"),
      tick("If you used the internet: had parent or guardian's permission"),
      box("What you learned", 6),
      box("Why it is important to this country's citizens", 4),
    ],
  },
  "8": {
    prompt:
      "What do you want your representative to do, and why does it matter to you?",
    fields: [
      grid(
        "Your representatives in Congress",
        ["", "", ""],
        [["Name", 1]],
        1.4,
      ),
      line("National issue"),
      box("Draft of what you wrote, if you don't use another sheet", 18),
      tick("Wrote to your representative"),
      tick("Showed counselor what you wrote"),
      tick("If you received a response: showed it to counselor"),
    ],
  },
};
export default plan;
