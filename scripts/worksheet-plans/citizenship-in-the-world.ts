import {
  box,
  grid,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";

import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const compared = (label: string): PlanField =>
  grid(
    label,
    ["Rights", "Duties", "Obligations"],
    [
      ["Similar to the U.S.", 1],
      ["Different from the U.S.", 1],
    ],
    3,
  );

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "When did something you did, bought or said reach someone in another country?",
    fields: [
      split(
        [
          "What citizenship in the world means to you",
          "What it takes to be a good world citizen",
        ],
        6,
      ),
    ],
  },
  "2": {
    prompt:
      "Was everyone who is a U.S. citizen today born in the United States?",
    fields: [
      box("How one becomes a citizen in the United States", 4),
      split(
        [
          "Rights of U.S. citizens",
          "Duties of U.S. citizens",
          "Obligations of U.S. citizens",
        ],
        5,
      ),
      line("First country", "Second country"),
      compared("First country: notes for your talk (optional)"),
      compared("Second country: notes for your talk (optional)"),
      discussed,
    ],
  },
  "3.a": {
    prompt: "Who gains from this event, and who loses?",
    fields: [
      line("Current world event", "Country"),
      grid(
        "How each might affect the country: notes for your talk (optional)",
        ["Its security", "Its economy", "Its values", "Health of its citizens"],
        [
          ["National interest", 1],
          ["Relationship with other countries", 1],
        ],
        2.4,
      ),
      discussed,
    ],
  },
  "3.b": {
    prompt:
      "What does this country have plenty of, and what must it get from somewhere else?",
    fields: [
      line("Foreign country"),
      grid(
        "What each one influences: notes for your talk (optional)",
        ["Geography", "Natural resources", "Climate"],
        [
          ["Its economy", 1],
          ["Its global partnerships", 1],
        ],
        3,
      ),
      discussed,
    ],
  },
  "4.a": {
    prompt: "If two countries disagree about a border, who can make them stop?",
    fields: [
      split(
        ["What international law is", "How it differs from national law"],
        4,
      ),
      split(
        ["Role of international law", "How it can help resolve conflicts"],
        4,
      ),
    ],
  },
  "4.b": {
    prompt:
      "Read the labels on what you are wearing. How did it get to you, and who was paid?",
    fields: [
      line("Current issue"),
      tick("If you used the internet: had parent or guardian's permission"),
      box(
        "What you learned about international trade, foreign exchange, balance of payments, tariffs and free trade",
        8,
      ),
      box(
        "Why countries must cooperate for world trade and competition to thrive",
        4,
      ),
    ],
  },
  "4.c": {
    prompt: "What would happen between countries without it?",
    fields: [
      line("International law or treaty organization"),
      box("Its role in the world", 5),
    ],
  },
  "4.d": {
    prompt: "Who would notice if it stopped working?",
    fields: [
      line("International cooperative organization"),
      box("Its role in the world", 5),
    ],
  },
  "5.a": {
    prompt: "What stops the people in charge from doing whatever they like?",
    fields: [
      split(
        [
          "Constitutional governments (optional)",
          "Nonconstitutional governments (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "5.b": {
    prompt: "Who holds the power, and how did they get it?",
    fields: [grid("Types of governments", n(5), [["Type", 1]], 1.4)],
  },
  "5.c": {
    fields: [
      {
        kind: "grid",
        label: "Countries, by the numbers in your list (optional record)",
        rowHead: "Type",
        rows: n(5),
        cols: [{ name: "Countries that use it", w: 1 }],
        lines: 1.4,
      },
      tick("Showed countries for all five on a world map"),
    ],
  },
  "6.a": {
    prompt:
      "If your government had something to say to another one, who would carry the message?",
    fields: [
      split(
        [
          "How a government is represented abroad",
          "How the U.S. government is accredited to international organizations",
        ],
        6,
      ),
    ],
  },
  "6.b": {
    prompt:
      "You lose your passport abroad. A company wants to sell its goods there. Who helps each one?",
    fields: [
      grid(
        "Roles in foreign relations",
        [
          "Ambassador",
          "Consul",
          "Bureau of Global Public Affairs",
          "United States and Foreign Commercial Service",
        ],
        [["Role", 1]],
        2.4,
      ),
    ],
  },
  "6.c": {
    prompt:
      "At a border, what would an officer need to know before letting you in?",
    fields: [split(["Purpose of a passport", "Purpose of a visa"], 4)],
  },
  "7": {
    fields: [tick("Parent or guardian gave permission for both")],
    after: [tick("Shared what you learned from both with counselor")],
  },
  "7.a": {
    prompt: "Which headline there surprises you?",
    fields: [
      tick("Visited the website"),
      line("Issue"),
      box("What you learned", 4),
    ],
  },
  "7.b": {
    prompt:
      "Which of your everyday freedoms would you miss most if it were taken away?",
    fields: [
      line(
        "Website or newspaper",
        "Human right",
        "Country that does not recognize it",
      ),
      box("The news story", 5),
    ],
  },
  "7.c": {
    prompt: "What would this person want you to know about daily life there?",
    fields: [
      line("Student or Scout's country"),
      tick("Visited with the student or Scout"),
      split(["Typical values", "Holidays"], 4),
      split(["Ethnic foods", "Traditions"], 4),
      tick("Discussed all four with them"),
    ],
  },
  "7.d": {
    prompt: "Who did you meet or hear from, and how far away were they?",
    fields: [
      line("Event"),
      box("What you learned", 5),
      tick("Attended or participated"),
    ],
  },
  "7.e": {
    prompt: "What did you see, hear or taste for the first time?",
    fields: [
      line("Event"),
      box("What you learned", 5),
      tick("Attended or participated"),
    ],
  },
};
export default plan;
