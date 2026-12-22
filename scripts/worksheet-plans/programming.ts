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
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

const program = (part: string, prompt: string): PlanEntry => ({
  prompt,
  fields: [
    line(`Programming language (${part})`, "Development environment"),
    grid(
      `How your program works (${part})`,
      [
        "How it processes inputs",
        "How it makes decisions based on them",
        "How it provides outputs",
      ],
      [["Your explanation", 1]],
      2,
    ),
    tick(
      "Wrote or modified the program, debugged it and demonstrated it to counselor",
    ),
    tick(
      "It takes input, and bases its output on computations and decisions made on that input",
    ),
  ],
});

const plan: WorksheetPlan = {
  "1.a": {
    fields: [tick("Viewed the video, with parent or guardian's permission")],
  },
  "1.b": {
    prompt:
      "After a long time at a keyboard, which parts of a person might start to hurt?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Repetitive stress injuries", "Eyestrain", "Other injuries"],
        [
          ["Prevention", 1],
          ["First aid", 1],
        ],
        2.6,
      ),
      tick(
        "Discussed first aid and prevention, including for repetitive stress injuries and eyestrain",
      ),
    ],
  },
  "2": {
    prompt:
      "How did people give a machine instructions before it had a screen or a keyboard?",
    fields: [
      grid(
        "Milestones: notes for your talk (optional)",
        n(3),
        [
          ["Milestone", 1],
          ["How it advanced programming", 1.8],
        ],
        2.4,
      ),
      box("How programming languages evolved (optional)", 4),
      tick(
        "Discussed the history of programming and the evolution of its languages, including at least three milestones",
      ),
    ],
  },
  "3.a": {
    prompt:
      "Pick a game, a website or a machine. What language might its makers have used?",
    fields: [
      grid(
        "Five popular programming languages",
        n(5),
        [
          ["Language", 0.8],
          ["Industry or industries", 1.1],
          ["Why it is used there", 1.7],
        ],
        2.4,
      ),
    ],
  },
  "3.b": {
    prompt:
      "Go through yesterday hour by hour. What did you use that follows a program, even without a screen?",
    fields: [
      grid(
        "Three programmed devices you rely on every day",
        n(3),
        [
          ["Device", 1],
          ["Description", 2.2],
        ],
        2.2,
      ),
    ],
  },
  "4.a": {
    prompt:
      "A program has a name, code and ideas behind it. Could someone copy each of those?",
    fields: [
      grid(
        "Four types of intellectual property",
        n(4),
        [
          ["Type", 1],
          ["How it protects computer programs", 2.4],
        ],
        2.4,
      ),
    ],
  },
  "4.b": {
    prompt:
      "Compare a rented bicycle with one you bought. What can you do with one but not the other?",
    fields: [split(["Licensing software", "Owning software"], 4)],
  },
  "4.c": {
    prompt:
      "For each kind: who can see the code, who can change it, and who pays?",
    fields: [
      grid(
        "Three kinds of software",
        ["Freeware", "Open source", "Commercial"],
        [["How it differs from the other two", 1]],
        1.7,
      ),
      box("Why it is important to respect the terms of use of each", 3),
    ],
  },
  "5": {
    fields: [
      tick(
        "Selected three different programming languages and development environments, with counselor's guidance",
      ),
    ],
  },
  "5.a": program(
    "5a",
    "What will your program ask for? What could it decide from the answer?",
  ),
  "5.b": program(
    "5b",
    "What did you have to write differently in this language?",
  ),
  "5.c": program(
    "5c",
    "What input might confuse your program? What happens when you try it?",
  ),
  "6.a": careers(),
  "6.b": hobby(),
};
export default plan;
