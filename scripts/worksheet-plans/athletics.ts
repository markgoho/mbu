import {
  box,
  grid,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

/** First and last results for the parts of one option in requirement 5. */
const results = (
  label: string,
  rows: string[] | "children" = "children",
): PlanField => ({
  kind: "grid",
  label,
  rows,
  cols: [
    { name: "At the start", w: 1, short: true },
    { name: "Month 1 (optional)", w: 1, short: true },
    { name: "Month 2 (optional)", w: 1, short: true },
    { name: "Month 3", w: 1, short: true },
    { name: "Improvement", w: 1.1, short: true },
  ],
  lines: 1.5,
});

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a practice from arriving to going home. When could someone get hurt?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 4,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 2.7,
      },
    ],
  },
  "1.b": {
    prompt: "Which of these could look small at first and turn out serious?",
    fields: [
      grid(
        "Notes to practice from (optional)",
        [
          "Sprains",
          "Strains",
          "Contusions",
          "Abrasions",
          "Blisters",
          "Dehydration",
          "Heat reactions",
          "Concussions",
        ],
        [["First aid", 1]],
        1.5,
      ),
      tick("Showed that you know first aid for all of these"),
    ],
  },
  "2.a": {
    prompt: "What does a doctor ask or check at a checkup?",
    fields: [
      box("Why a physical examination each year is important (optional)", 2.5),
      grid(
        "Why each is covered (optional)",
        [
          "Overall health",
          "Immunizations",
          "Medications",
          "Allergies",
          "Medical history",
        ],
        [["Why it is covered", 1]],
        1.5,
      ),
      discussed,
      line("Date of your last physical examination"),
    ],
  },
  "2.b": {
    prompt: "What do athletes you admire do on the days they don't compete?",
    fields: [
      box(
        "How you maintain good health habits (leave out anything private)",
        4,
      ),
      grid(
        "Harmful substances",
        ["Tobacco products", "Alcohol", "Other harmful substances"],
        [
          ["Effect on health", 1],
          ["Effect on athletic performance", 1],
        ],
        2.6,
      ),
    ],
  },
  "2.c": {
    prompt: "What was the most colorful meal you ate lately? What was in it?",
    fields: [
      split(
        [
          "Elements of a nutritious, balanced diet",
          "What you do to maintain a healthy diet",
        ],
        5,
      ),
    ],
  },
  "3": {
    prompt: "Which activity would you still enjoy after three months?",
    fields: [line("The athletic activity you selected")],
  },
  "3.a": {
    prompt:
      "What does this activity ask of your body: speed, strength, or what?",
    fields: [
      {
        kind: "grid",
        label: "Your training program",
        rows: 7,
        cols: [
          { name: "Exercise or drill", w: 1.3 },
          { name: "How much and how often", w: 1.1 },
          { name: "How it suits your activity (optional)", w: 1.2 },
        ],
        lines: 1.8,
      },
      tick("Established the program with guidance from counselor"),
      tick("Followed the program for three months"),
    ],
  },
  "3.b": {
    prompt: "What could you measure or count to see a change?",
    fields: [
      log(
        "Three-month training chart",
        n(14).map(i => (i === "14" ? "Extra week" : `Week ${i}`)),
        [
          { name: "Dates", w: 0.7 },
          { name: "Training you did", w: 2.4 },
          { name: "Times, distances, amounts or other progress", w: 1.8 },
          { name: "How you felt (optional)", w: 1.2 },
        ],
        3.2,
      ),
      tick("Used this chart or another tracking method for all three months"),
    ],
  },
  "3.c": {
    prompt: "What would change if you did it in the opposite season?",
    fields: [
      split(
        [
          "Necessary equipment",
          "Clothing for the activity",
          "Clothing for the time of year",
        ],
        5,
      ),
    ],
  },
  "3.d": {
    prompt: "Compare your first week with your last. What surprises you?",
    fields: [
      tick("Reviewed your records at the end of three months"),
      box("Progress you made during training (optional)", 2.5),
      discussed,
      split(
        [
          "How it has affected you mentally",
          "How it has affected you physically",
        ],
        4,
      ),
    ],
  },
  "4.a": {
    prompt: "What would a new player be most likely to get wrong?",
    fields: [
      line("Your activity from requirement 3", "Second activity"),
      split(["Rules for the first", "Rules for the second"], 6),
    ],
  },
  "4.b": {
    prompt: "How do your muscles feel in the first minute? In the last?",
    fields: [
      split(["Warming up (optional)", "Cooling down (optional)"], 4),
      discussed,
    ],
  },
  "4.c": {
    prompt:
      "Compare a high school team with a major league team. What is different for the players?",
    fields: [
      box("An amateur athlete is", 2),
      box("How amateur and professional athletes differ", 4),
    ],
  },
  "4.d": {
    prompt: "When did you see someone win well, or lose well?",
    fields: [
      split(
        [
          "Traits of good sportsmanship (optional)",
          "Why it is important (optional)",
        ],
        4,
      ),
      discussed,
      split(
        ["Its role in individual activities", "Its role in group activities"],
        4,
      ),
    ],
  },
  "5": {
    prompt: "Which four could you practice safely, with the space you have?",
    after: [
      tick(
        "Requirement 5: completed the activities in four options and showed improvement over three months",
      ),
    ],
  },
  "5.a": { fields: [results("Option A, sprinting: your times")] },
  "5.b": { fields: [results("Option B, long-distance running: your times")] },
  "5.c": {
    list: true,
    fields: [
      { kind: "pick", items: ["Running long jump", "Running high jump"] },
      { kind: "pick", items: ["Standing long jump", "Standing high jump"] },
      results("Option C, jumping: your best of three tries", [
        "Running jump",
        "Standing jump",
      ]),
    ],
  },
  "5.d": { fields: [results("Option D, swimming: your times")] },
  "5.e": {
    fields: [results("Option E, pull-ups and push-ups: how many you did")],
  },
  "5.f": {
    list: true,
    fields: [
      line("Target distance for your age"),
      results("Option F, baseball throw", [
        "Hits out of 10 throws",
        "Total distance of five throws",
      ]),
    ],
  },
  "5.g.1": {
    fields: [results("Option G, basketball: free throws", ["Made, out of 10"])],
  },
  "5.g.2": {
    fields: [
      results(
        "Option G, basketball: shots made from each spot, out of the same number of tries each time",
      ),
    ],
  },
  "5.h": {
    list: true,
    fields: [
      { kind: "pick", items: ["Football kick", "Soccer kick"] },
      results("Option H, kicking", [
        "Goals out of eight kicks",
        "Total distance of five kicks",
      ]),
    ],
  },
  "5.i": {
    list: true,
    prompt: "Who can check your form and watch you while you lift?",
    fields: [
      results("Option I, weight training: weight for two sets of 15", [
        "Chest or bench press",
        "Leg curls",
      ]),
    ],
  },
  "6.a": {
    prompt: "What would keep people from standing around, waiting for a turn?",
    fields: [
      box("How the meet will run", 7),
      {
        kind: "grid",
        label: "The 10 activities",
        rows: n(10),
        cols: [
          { name: "Activity", w: 1.5 },
          { name: "From requirement 5? (at least five)", w: 0.9 },
          { name: "Equipment needed", w: 1.8 },
        ],
        lines: 1.5,
      },
      {
        kind: "grid",
        label: "Officials for the meet",
        rows: 6,
        cols: [
          { name: "Official", w: 1 },
          { name: "Duties", w: 2.2 },
        ],
        lines: 1.8,
      },
    ],
  },
  "6.b": {
    prompt: "What did an official do that you never noticed from the stands?",
    fields: [
      tick("Got approval from your parent or guardian and your counselor"),
      tick("Served as an official or volunteer at a sports meet"),
      tick("Observed officials in action at the meet"),
      box("Your responsibilities at the meet", 3),
      talk("what you learned", 3),
    ],
  },
  "7.a": {
    prompt: "Who works behind the scenes for a team or at a race?",
    fields: [
      line("First career", "Second career", "Third career"),
      line("The one you researched"),
      {
        kind: "pick",
        items: ["Interviewed an expert", "Visited a site", "Other resources"],
      },
      grid(
        "Career: what you learned",
        [
          "Training",
          "Education",
          "Expenses",
          "Job outlook",
          "Salary",
          "Advancement",
        ],
        [["Findings", 1]],
        2,
      ),
      talk("your findings and career interest", 3),
    ],
  },
  "7.b": {
    prompt: "Which athletic activity could you still enjoy as an adult?",
    fields: [
      line("Area of athletics"),
      box("How it could contribute to a hobby or healthy lifestyle", 3),
      split(["Education", "Costs", "Organizations"], 5),
      talk("your findings and goals", 4),
    ],
  },
};
export default plan;
