import {
  box,
  draw,
  grid,
  line,
  log,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type {
  PlanEntry,
  PlanField,
  WorksheetPlan,
} from "../lib/worksheet-plan.ts";

/** One of the five pie charts in requirement 6. */
const chart = (part: string, prompt: string): PlanEntry => ({
  prompt,
  fields: [
    draw([`Pie chart ${part}, if you don't use another sheet`], 165),
    box(`Important ideas chart ${part} reveals`, 2.4),
    line("Where you got your information"),
  ],
});

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "As you read, watch or listen, stop at the first thing that puzzles you. What is it?",
    fields: [
      line("Title of your source", "Where to find it again (optional)"),
      tick("Had permission from parent or guardian to use the internet"),
      split(
        [
          "Details that were interesting to you (optional)",
          "Questions it raises (optional)",
          "Ideas you do not understand (optional)",
        ],
        4.5,
      ),
      tick("Discussed all three with counselor"),
    ],
  },
  "1.b": {
    prompt:
      "Look at the ideas you did not understand the first time. Which ones make sense now?",
    fields: [
      tick("Completed requirements 2 to 8 first"),
      tick("Went back to your source for 1a"),
      box("What you learned that helps you understand it better", 4),
    ],
  },
  "2.a": {
    prompt:
      "For each device: what goes in to make it work, and what comes out?",
    fields: [
      grid(
        "Three devices",
        n(3),
        [
          ["Device", 0.8],
          ["How it uses energy", 1.4],
          ["Its energy conversions", 1.4],
        ],
        4.4,
      ),
    ],
  },
  "2.b": {
    prompt:
      "What could you make turn, light up, warm up or ring? What would supply the energy?",
    fields: [
      tick("Constructed a system that makes at least two energy conversions"),
      box("Your system, and the energy conversions it makes", 6),
    ],
  },
  "3": {
    prompt:
      "Pick something you have seen working. Where does its energy come in, and where does it go?",
    fields: [
      box("Your example: how energy moves through it to a useful result", 5),
    ],
  },
  "3.a": {
    fields: [box("Parts of the system affected by the energy movement", 3)],
  },
  "3.b": { fields: [line("Primary source of energy")] },
  "3.c": { fields: [box("Useful outcomes", 2)] },
  "3.d": {
    prompt: "Does all of the energy end up doing the job you wanted?",
    fields: [box("Energy losses", 3)],
  },
  "4": {
    prompt:
      "Walk through your home at a quiet time. What is on, warm, humming or letting air in?",
    fields: [
      tick("Conducted an energy audit of your home"),
      box("What you found in the audit (optional)", 4),
      {
        ...log("14-day energy log", n(14), [
          { name: "Date", w: 0.7, short: true },
          { name: "What you and your family did to reduce energy use", w: 4 },
        ]),
        rowHead: "Day",
      } as PlanField,
    ],
    after: [
      {
        kind: "talk",
        label: "Notes for your talk (4): what you learned",
        lines: 4,
        done: "Discussed with counselor after the 14 days",
      },
    ],
  },
  "4.a": {
    prompt:
      "Look for a meter, a tank, a woodpile or a fuel gauge. What does each one measure?",
    fields: [
      {
        kind: "pick",
        items: [
          "Energy used in your home (first table)",
          "Transportation fuel (second table)",
        ],
      },
      {
        kind: "grid",
        label: "4a, if you picked your home: types of energy used there",
        rows: 5,
        cols: [
          { name: "Type of energy", w: 1 },
          { name: "How it is delivered", w: 1.3 },
          { name: "How it is measured", w: 1.3 },
          { name: "Current cost", w: 1 },
        ],
        lines: 2,
      },
      {
        kind: "grid",
        label:
          "4a, if you picked transportation: trips by car or other vehicle",
        rows: 9,
        cols: [
          { name: "Trip", w: 1.8 },
          { name: "Miles driven", w: 0.9, short: true },
          { name: "Trip", w: 1.8 },
          { name: "Miles driven", w: 0.9, short: true },
        ],
        lines: 1.3,
      },
      line(
        "4a, transportation: fuel used",
        "4a, transportation: miles driven in all",
        "4a, transportation: miles per gallon",
      ),
    ],
  },
  "4.b": {
    prompt:
      "Follow one ordinary day from waking up to going to bed. When do you use the most energy?",
    fields: [
      box("Ways you and your family can use energy resources more wisely", 7),
      box("Sustainable energy sources are", 3),
      split(
        [
          "How reuse can change your energy use",
          "How recycling can change your energy use",
        ],
        5,
      ),
    ],
  },
  "5": {
    prompt:
      "What have you seen left on, left open, or running with no one there?",
    fields: [
      grid(
        "Notebook page: five examples of energy waste, if you don't use a separate notebook",
        n(5),
        [
          ["Example in your school or community, described", 1.3],
          ["Possible ways to reduce this waste", 1.3],
        ],
        3.2,
      ),
      box("The idea of trade-offs in energy use", 4),
    ],
  },
  "5.a": {
    prompt: "Who would notice a difference first? What would they notice?",
    fields: [
      box("How the changes you suggest would improve your community", 6),
    ],
  },
  "5.b": {
    prompt:
      "Which of your ideas would be hardest for you to do every day? What makes it hard?",
    fields: [
      split(
        [
          "Changes to routines, habits or convenience that are necessary",
          "Why people might resist the changes",
        ],
        7,
      ),
    ],
  },
  "6": {
    prompt:
      "What should all the slices of a pie chart add up to? How big is a slice for one-fourth?",
    after: [
      box("How cost affects the use of a nonrenewable energy resource (6)", 5),
      box("How cost makes alternatives practical (6)", 5),
    ],
  },
  "6.a": chart("6a", "Which slice do you expect to be the biggest?"),
  "6.b": chart(
    "6b",
    "Do your numbers count all imports, or imports minus exports? What year are they for?",
  ),
  "6.c": chart(
    "6c",
    "Which of these four do you think uses the most? Guess before you look it up.",
  ),
  "6.d": chart("6d", "How is this question different from the one in 6a?"),
  "6.e": chart(
    "6e",
    "Why might some of these numbers be only estimates? Are all your numbers in the same unit?",
  ),
  "7": {
    list: true,
    prompt:
      "In each system, where does energy get lost before anyone can use it?",
    fields: [
      log(
        "Five energy systems (notes)",
        n(5),
        [
          { name: "Energy system", w: 0.9 },
          { name: "What is being done to produce more usable energy", w: 1.4 },
          { name: "Technology", w: 1.1 },
          { name: "Cost", w: 0.9 },
          { name: "Environmental impacts", w: 1.1 },
          { name: "Safety concerns", w: 1.1 },
        ],
        4.8,
      ),
    ],
  },
  "8": threeCareers(3, "8"),
};
export default plan;
