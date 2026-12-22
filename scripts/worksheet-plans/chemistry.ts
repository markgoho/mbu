import {
  box,
  grid,
  line,
  log,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const supervised =
  "supervised by counselor and/or a knowledgeable adult counselor approved in advance";

const plan: WorksheetPlan = {
  "1": { after: [tick("Discussed all of requirement 1 with counselor")] },
  "1.a": {
    prompt:
      "Before you read them: which of the three would you be most careful with? Why?",
    fields: [
      tick("Obtained all three safety data sheets"),
      log(
        "Comparing the safety data sheets",
        [
          "Properties",
          "Potential hazards",
          "Handling guidelines",
          "Disposal guidelines",
          "Toxicity information",
        ],
        [
          { name: "Sucrose (sugar)", w: 1 },
          { name: "Isopropyl alcohol (rubbing alcohol)", w: 1 },
          { name: "Waterproofing spray", w: 1 },
        ],
        4,
      ),
    ],
  },
  "1.b": {
    prompt:
      "Look at Section 8 of each SDS. What does it say to wear, and in what situation?",
    fields: [
      grid(
        "Recommended PPE",
        ["Sucrose", "Isopropyl alcohol", "Waterproofing spray"],
        [
          ["Types of PPE", 1],
          ["Why", 1.4],
        ],
        2.6,
      ),
      split(
        [
          "How PPE changes with toxicity",
          "How it changes with route of exposure",
        ],
        4,
      ),
    ],
  },
  "1.c": {
    prompt:
      "Do all three sheets have pictograms? Where else have you seen a diamond-shaped warning?",
    fields: [
      {
        kind: "grid",
        label: "Pictograms",
        rows: 5,
        cols: [
          { name: "Pictogram (sketch or name)", w: 1 },
          { name: "What it means", w: 1.4 },
          { name: "How you see it used in your community", w: 1.6 },
        ],
        lines: 2.8,
      },
    ],
  },
  "1.d": {
    prompt:
      "Which chemicals in your home are kept side by side? Should they be?",
    fields: [
      grid(
        "Safe storage: notes for your talk (optional)",
        ["Home", "School", "Community", "The environment"],
        [["How it applies", 1]],
        2,
      ),
    ],
  },
  "2.a": {
    prompt:
      "Do you think soap and alcohol do the same job? What makes you think so?",
    fields: [
      split(
        [
          "Why you think soap is used (optional)",
          "Why you think alcohol is used (optional)",
        ],
        4,
      ),
      box("How you could test your hypotheses (optional)", 4),
      discussed,
    ],
  },
  "2.b": {
    prompt:
      "Look at your hands and feel them after each wash. What is still there?",
    fields: [
      split(
        [
          "With water only, you saw (optional record)",
          "With soap and water, you saw (optional record)",
        ],
        4,
      ),
      tick(
        "Coated your hands with cooking oil and a nontoxic powder, then washed with water",
      ),
      tick("Coated them again the same way, then washed with soap and water"),
      discussed,
    ],
  },
  "2.c": {
    prompt: "How will you be able to tell whether the yeast is growing?",
    fields: [
      box("What you did (optional record)", 4),
      split(
        [
          "Yeast with rubbing alcohol (optional record)",
          "Yeast without it (optional record)",
        ],
        4,
      ),
      tick("Performed the experiment with rubbing alcohol and baker's yeast"),
      discussed,
    ],
  },
  "3.a": {
    prompt: "How do the color and smell change?",
    fields: [
      line("Food you browned"),
      split(
        [
          "Physical or chemical change? (optional)",
          "What happened to molecules in the food (optional)",
        ],
        5,
      ),
      tick("Performed the browning reaction"),
      discussed,
    ],
  },
  "3.b": {
    prompt:
      "Before you test: which of your liquids do you expect to turn out alike?",
    fields: [
      grid(
        "Five common household liquids, including water",
        n(5),
        [
          ["Liquid", 1.6],
          ["Indicator color (optional)", 1.2],
          ["pH", 0.8],
        ],
        1.6,
      ),
      box("What you noticed (optional)", 3),
      tick("Prepared the red cabbage indicator"),
      tick("Used it to measure the pH of all five"),
      discussed,
    ],
  },
  "4.a": {
    prompt:
      "What must stay the same in every test for the comparison to be fair?",
    fields: [
      box("Design of your experiment", 6),
      {
        kind: "grid",
        label: "At least two types of waterproofing",
        rows: 4,
        cols: [
          { name: "Type of waterproofing", w: 1 },
          { name: "What happened", w: 2 },
        ],
        lines: 2.2,
      },
      split(
        [
          "Which you prefer for your tent, and why (optional)",
          "Which for your boots, and why (optional)",
        ],
        4,
      ),
      tick("Conducted the experiment with at least two types of waterproofing"),
      discussed,
    ],
  },
  "4.b": {
    prompt:
      "What does a fire need to keep burning? Which of those could you take away?",
    fields: [
      grid(
        "Four classes of fires",
        n(4),
        [
          ["Class", 0.6],
          ["Description", 2.6],
        ],
        1.8,
      ),
      grid(
        "Four classes of fire extinguishers",
        n(4),
        [
          ["Class", 0.6],
          ["Description", 1.3],
          ["How it puts out a fire (optional)", 1.3],
        ],
        2.4,
      ),
      split(
        ["How sand works (optional)", "How baking soda works (optional)"],
        3,
      ),
      discussed,
    ],
  },
  "4.c": {
    prompt: "What might give fireworks their different colors?",
    fields: [
      grid(
        "Your flame tests (optional record)",
        Array<string>(6).fill(""),
        [
          ["Element", 1],
          ["Flame color", 1.6],
        ],
        1.5,
      ),
      tick("Tested at least five elements with a kitchen or propane torch"),
      tick(`Was ${supervised}`),
    ],
  },
  "4.d": {
    prompt:
      "Where does the nylon form: all through the liquid, or in one place?",
    fields: [
      box("What you did and saw (optional record)", 4),
      tick("Synthesized nylon"),
      tick(`Was ${supervised}`),
    ],
  },
  "5": {
    prompt:
      "What happens to a plastic bottle once it is empty? Where in that story could a chemist change something?",
    fields: [
      {
        kind: "grid",
        label: "Single-use items",
        rows: 4,
        cols: [
          { name: "Item", w: 1 },
          { name: "How chemistry can reduce its environmental impact", w: 2.6 },
        ],
        lines: 3,
      },
    ],
  },
  "6": {
    prompt:
      "Pick one thing in your kitchen. What kinds of chemists might have worked on it?",
    fields: [
      grid(
        "Five fields of chemistry",
        n(5),
        [
          ["Field", 0.9],
          ["Brief description", 1.4],
          ["How it applies to your life", 1.4],
        ],
        3.6,
      ),
      box("How the fields interact", 6),
    ],
  },
  "7": {
    prompt:
      "Look at the label on a medicine, a bug spray or a cleaner. Who decides what it must say?",
    fields: [
      grid(
        "Three government agencies",
        n(3),
        [
          ["Agency", 1],
          ["History (optional)", 1.4],
          ["Responsibilities (optional)", 1.4],
        ],
        3.5,
      ),
      discussed,
    ],
  },
  "8.a": {
    prompt: "What question is the lab trying to answer?",
    fields: [
      line(
        "Laboratory you visited",
        "Job of the person you talked with (optional)",
      ),
      box("The research performed there (optional)", 4),
      split(["Education they received", "Training they received"], 3),
      tick("Visited the research laboratory"),
      tick("Discussed the research with a chemist or chemical technician"),
    ],
  },
  "8.b": {
    prompt: "What goes into the building, and what comes out?",
    fields: [
      line("Company or plant you visited"),
      box("Its products or processes", 8),
      split(
        [
          "What the person you talked with does",
          "Education they received",
          "Training they received",
        ],
        8,
      ),
      tick("Visited the company or plant"),
      tick("Talked with someone who works there"),
    ],
  },
  "8.c": threeCareers(),
};
export default plan;
