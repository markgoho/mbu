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
const distances = [
  { name: "Place", w: 2.6 },
  { name: "Distance from home", w: 1, short: true },
  { name: "Driving time", w: 1, short: true },
  { name: "Walking or biking time", w: 1.1, short: true },
];

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Think of someone in your community whom people rely on. What does that person do that others don't?",
    fields: [
      split(
        [
          "What citizenship in the community means (optional)",
          "What it takes to be a good citizen (optional)",
        ],
        4,
      ),
      split(
        ["Rights (optional)", "Duties (optional)", "Obligations (optional)"],
        4,
      ),
      box("How you can demonstrate good citizenship", 4),
      discussed,
    ],
  },
  "2.a": {
    prompt: "Which of these do you already pass in a normal week?",
    after: [tick("Located and pinpointed all of them on a map")],
  },
  "2.a.1": {
    fields: [
      {
        kind: "grid",
        label: "Government buildings",
        rows: 4,
        cols: distances,
        lines: 1.4,
      },
    ],
  },
  "2.a.2": {
    fields: [
      {
        kind: "grid",
        label: "Nearest your home",
        rows: ["Fire station", "Police station", "Hospital"],
        cols: distances,
        lines: 1.4,
      },
    ],
  },
  "2.a.3": {
    fields: [
      {
        kind: "grid",
        label: "Places for recreation",
        rows: 5,
        cols: distances,
        lines: 1.4,
      },
    ],
  },
  "2.a.4": {
    fields: [
      {
        kind: "grid",
        label: "Points of interest",
        rows: 4,
        cols: distances,
        lines: 1.4,
      },
    ],
  },
  "2.b": {
    prompt: "Who is at the top, and who put that person there?",
    fields: [
      line("Government you charted"),
      {
        kind: "draw",
        labels: ["Organization chart, if you don't use another sheet"],
        height: 195,
      },
      {
        kind: "grid",
        label: "Top offices",
        rows: 6,
        cols: [
          { name: "Office", w: 2.4 },
          { name: "Elected or appointed?", w: 1, short: true },
        ],
        lines: 1.4,
      },
    ],
  },
  "3.a": {
    fields: [
      line("Meeting or court session", "Date (optional)"),
      tick(
        "If it was another governmental meeting: counselor approved it in advance",
      ),
      tick("Attended in person"),
    ],
  },
  "3.b": {
    prompt: "What did each side seem most worried about?",
    fields: [
      line("Issue"),
      split(["Opinion you agree with more", "Opinion you agree with less"], 4),
      box("Why you agree with one more than the other", 5),
    ],
  },
  "4": {
    prompt: "What do people in your community complain about, or hope for?",
    fields: [line("Issue you chose")],
  },
  "4.a": { fields: [line("Branch of local government responsible")] },
  "4.b": {
    fields: [
      tick("Counselor approved the interview"),
      tick("Parent or guardian approved the interview"),
      line("Person you interviewed"),
      split(
        ["What is being done about the issue", "How young people can help"],
        7,
      ),
    ],
  },
  "4.c": { fields: [tick("Shared with counselor")] },
  "5": {
    prompt: "What would have happened if those people had done nothing?",
    fields: [
      tick("Counselor approved the movie"),
      tick("Parent or guardian approved the movie"),
      line("Movie you watched"),

      talk(
        "what it means to be a valuable and concerned member of the community",
      ),
    ],
  },
  "6": {
    prompt:
      "What public place or service did you use in the last week without thinking about it?",
    fields: [
      grid(
        "Services funded by taxpayers",
        Array(6).fill(""),
        [
          ["Service", 1],
          ["Why it is important to your community", 2],
        ],
        2,
      ),
    ],
  },
  "7.a": {
    prompt:
      "Whose posters, collection boxes or volunteers have you seen near you?",
    fields: [
      grid(
        "Three charitable organizations",
        n(3),
        [
          ["Organization", 1],
          ["How it brings people together for the community", 1.5],
          ["Why it interests you (optional)", 1.3],
        ],
        3,
      ),
    ],
  },
  "7.b": {
    prompt:
      "What would you ask someone who works there that its website doesn't say?",
    fields: [
      line("Organization you picked"),
      box("Resources you used", 2),
      box("What you found out", 3),
    ],
  },
  "7.c": {
    fields: [
      tick("Counselor approved"),
      tick("Parent or guardian approved"),
      tick("Contacted the organization"),
      box("What young people can do to help", 2),
      {
        kind: "grid",
        label: "Volunteer time (optional record)",
        rows: 4,
        cols: [
          { name: "Date", w: 0.9, short: true },
          { name: "What you did", w: 3 },
          { name: "Hours", w: 0.7, short: true },
        ],
        lines: 1.4,
      },
      tick("Volunteered at least eight hours for the organization"),
      talk("what you learned from volunteering", 3),
    ],
  },
  "8": {
    prompt:
      "What would you show a friend who had never been to your community?",
    fields: [
      line("Kind of presentation"),
      box("Important and unique aspects of your community", 4),
      split(["History", "Cultures", "Ethnic groups"], 6),
      split(
        [
          "Best features",
          "Popular places where people gather",
          "Challenges it faces",
        ],
        6,
      ),
      tick("Developed the presentation"),
      tick("Staged the presentation in front of counselor or a group"),
    ],
  },
};
export default plan;
