import {
  box,
  draw,
  grid,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const approved = (what: string) =>
  tick(
    `Got approval and permission from counselor and from parent or guardian before ${what}`,
  );

const plan: WorksheetPlan = {
  "1": {
    prompt: "Which of these could matter to someone your age in a first job?",
    fields: [
      {
        kind: "grid",
        label: "At least eight concerns of American workers",
        rows: 10,
        cols: [
          { name: "Concern", w: 1 },
          { name: "Brief description or examples", w: 2.2 },
        ],
        lines: 2,
      },
    ],
  },
  "2": {
    prompt:
      "Which adult will go with you, or be with you when you contact the organization online?",
    fields: [
      approved("the visit or contact"),
      line("Local union, central labor council or employee organization"),
      tick(
        "Visited its office, attended a meeting, or contacted it via the internet",
      ),
    ],
  },
  "2.a": {
    prompt: "Who are its members? What do they come to it for?",
    fields: [box("What the organization does", 5)],
  },
  "2.b": {
    prompt: "Which issue on your list do you expect them to pick? Why?",
    fields: [
      tick("Shared your list from requirement 1"),
      tick(
        "Asked which issues are of greatest interest or concern to them, and why",
      ),
      {
        kind: "grid",
        label: "What they said (optional, no names)",
        rows: 4,
        cols: [
          { name: "Issue", w: 1 },
          { name: "Why it matters to them", w: 2.2 },
        ],
        lines: 1.8,
      },
    ],
  },
  "2.c": {
    prompt:
      "Who makes decisions for the local group? Is there a larger group that it belongs to?",
    fields: [
      draw(
        [
          "How the organization is structured, from local to national level if applicable",
        ],
        300,
      ),
    ],
  },
  "3": {
    prompt:
      "Sort the words first. Which name people, which name kinds of workplaces, and which name something people do?",
    fields: [
      split(
        [
          "What labor unions are",
          "What they do",
          "Services they provide to members",
        ],
        7,
      ),
      grid(
        "Notes for your discussion (3, optional)",
        [
          "Labor",
          "Management",
          "Collective bargaining",
          "Negotiation",
          "Union shops",
          "Open shops",
          "Grievance procedures",
          "Mediation",
          "Arbitration",
          "Work stoppages",
          "Strikes",
          "Lockouts",
        ],
        [["What it means", 1]],
        2.4,
      ),
      tick("Showed in your discussion that you understand all 12 concepts"),
    ],
  },
  "4": {
    prompt:
      "Two people want different things. In what ways could they go about settling it?",
    fields: [
      split(
        [
          "Adversarial model of labor-management relations",
          "Cooperative-bargaining style",
        ],
        6,
      ),
      box("How the two compare", 3),
    ],
  },
  "5.a": {
    prompt:
      "Which events changed something for workers all over the country? What came before each one?",
    fields: [
      {
        kind: "grid",
        label:
          "Time line of the American labor movement, 1770s to present (5a)",
        rows: 16,
        cols: [
          { name: "Date", w: 0.6, short: true },
          { name: "Significant event", w: 3 },
        ],
        lines: 1.6,
      },
    ],
  },
  "5.b": {
    prompt: "What did workers long ago ask for that many workers have now?",
    fields: [
      grid(
        "Plan for your exhibit, scrapbook or presentation (5b, optional)",
        n(3),
        [
          ["Major achievement", 1],
          ["How it affects American workers", 1.6],
        ],
        2.6,
      ),
      tick(
        "Prepared an exhibit, a scrapbook or a computer presentation that illustrates three major achievements and how they affect American workers",
      ),
    ],
  },
  "5.c": {
    prompt:
      "Whose side of the story does the movie show most? Who might tell it differently?",
    fields: [
      approved("watching"),
      line("Movie about organized labor in the United States (5c)"),
      tick("Watched the movie"),
      box("What you learned", 5),
      tick("Discussed the movie with counselor"),
    ],
  },
  "5.d": {
    prompt:
      "What was work like before this person got involved? What was different afterward?",
    fields: [
      tick("Got counselor's approval for the biography"),
      line("Person (5d)", "Title of the biography"),
      tick("Read the biography"),
      box("This person's contribution to the American labor movement", 6),
    ],
  },
  "6": {
    prompt:
      "Look at the labels on a few things near you. Where were they made?",
    fields: [
      box("Globalization means", 4),
      box("Some effects on the workforce in the United States (optional)", 7),
      tick("Discussed some effects on the U.S. workforce with counselor"),
      box(
        "How this global workforce fits into the economic system of the United States",
        7,
      ),
    ],
  },
  "7": {
    prompt:
      "What does each side want most? What is the best point each side could make?",
    fields: [
      line("Labor issue"),
      box("Management's side: your notes, or your argument in writing", 13),
      box(
        "Labor's or the employee's point of view: your notes, or your argument in writing",
        13,
      ),
      grid(
        "Summary for your presentation (7)",
        [
          "Employers",
          "Employees who are union members",
          "Employees who are not union members",
        ],
        [
          ["Basic rights", 1],
          ["Basic responsibilities", 1],
        ],
        3,
      ),
      tick(
        "Argued both sides before counselor or in writing, management's side first",
      ),
    ],
  },
  "8": {
    prompt:
      "A business has a very good year. What might each group hope will happen next?",
    fields: [
      grid(
        "Different groups and their goals",
        [
          "Owners",
          "Stockholders",
          "Customers",
          "Employees",
          "Employees' representatives",
          "The community",
          "Public officials",
        ],
        [
          ["Goals that may motivate them (optional)", 1],
          ["How agreements and compromises affect them in reaching goals", 1.2],
        ],
        2.5,
      ),
      box("Why agreements and compromises are made (8)", 4),
      tick("Discussed the different goals of all these groups with counselor"),
    ],
  },
  "9": {
    prompt:
      "Who helps workers and employers reach an agreement? Who might each side ask for advice?",
    fields: [
      box("Opportunities in the field of labor relations", 4),
      line("The career you chose"),
      grid(
        "Notes for your talk (optional)",
        ["Major responsibilities", "Qualifications", "Education", "Training"],
        [["What you found", 1]],
        2.4,
      ),
      tick(
        "Discussed the career's major responsibilities, qualifications, education and training with counselor",
      ),
    ],
  },
};
export default plan;
