import {
  box,
  careers,
  draw,
  grid,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
/** "Do ONE of the following and discuss with your counselor". */
const discussAfter: PlanEntry = { after: [discussed] };

/** The Clean Air Act and the Clean Water Act: the same words for both. */
const law = (prompt: string): PlanEntry => ({
  prompt,
  fields: [
    line("When it was passed"),
    grid(
      "Your notes on the law",
      [
        "Environmental goals",
        "Progress made",
        "What remains to be done",
        "Impact",
        "Benefits",
        "Costs",
        "What it takes to implement it",
        "What it takes to enforce it",
      ],
      [["Notes", 1]],
      2.5,
    ),
  ],
});

const report = (species: string) => [
  box("Your 100-word report", 10),
  draw([`Drawing or photo for your ${species} species report`], 170),
  tick("Presented the report to your patrol or troop"),
];

const pollinators = split(
  [
    "Why pollinators are important",
    "What Scouts can do to support them in their area",
  ],
  5,
);

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What is one thing about the outdoors near you that you wonder about? How could you find out?",
    fields: [
      box("Environmental science is", 4),
      split(
        [
          "How science can help us understand our environment",
          "How it can help us conserve it",
          "How it can help us improve it",
        ],
        7,
      ),
    ],
  },
  "2": discussAfter,
  "2.a": {
    prompt:
      "Close your eyes for one minute. What do you notice that you missed before?",
    fields: [
      line("Area you chose"),
      grid(
        "What you observed (optional)",
        ["Day 1", "Day 2"],
        [
          ["Sight", 1],
          ["Sound", 1],
          ["Smell", 1],
        ],
        5,
      ),
      tick("Counselor approved the area"),
      tick("Observed it over a two-day period"),
    ],
  },
  "2.b": {
    prompt:
      "Find a leaf with a piece missing. What might have eaten it, and what might eat that?",
    fields: [
      split(["Living", "Nonliving", "Formerly living"], 6),
      grid(
        "Interactions among the components",
        [
          "Food chain",
          "Predators",
          "Native species",
          "Invasive species",
          "Other interactions (optional)",
        ],
        [["Your notes", 1]],
        2.5,
      ),
      box("How human activities have affected the ecosystem", 4),
    ],
  },
  "3": discussAfter,
  "3.a": {
    prompt: "Look at a dusty windowsill. Where might that dust have come from?",
    fields: [
      split(["What Particulate Matter (PM) is", "How it gets into the air"], 4),
      split(["Its harmful effects", "What is being done to reduce it"], 5),
      box("Your experiment and what it showed (optional record)", 5),
      tick("Performed the experiment"),
    ],
  },
  "3.b": {
    prompt:
      "How did you get to your last meeting? What did that trip put into the air?",
    fields: [
      grid(
        "Three examples: notes for your talk (optional)",
        n(3),
        [["How air pollution and transportation affect each other", 1]],
        2.6,
      ),
      grid(
        "Two modes of transportation",
        n(2),
        [
          ["Mode", 1],
          ["How it compares with the other", 2.4],
        ],
        4,
      ),
    ],
  },
  "3.c": law(
    "What might the air in a big city have looked like before this law?",
  ),
  "4": discussAfter,
  "4.a": {
    prompt:
      "Fill a glass from the tap. Where do you think the water came from?",
    fields: [
      grid(
        "Your community's water",
        ["Where it comes from", "How it is treated", "How it is disposed of"],
        [["What you found", 1]],
        3,
      ),
      line("Water quality report you reviewed"),
      box("What the report says (optional)", 4),
      tick("Obtained and reviewed the report"),
    ],
  },
  "4.b": {
    prompt: "If you stood there today, what might still show that it happened?",
    fields: [
      line("Area", "Flooding, drought or both"),
      box("Facts about the event or events", 6),
      box("Environmental impacts", 6),
    ],
  },
  "4.c": law(
    "What do you think happened to a factory's waste water before this law?",
  ),
  "5": discussAfter,
  "5.a": {
    prompt:
      "Besides the plants people want there, what else lives in or uses this area?",
    fields: [
      line("Area you chose"),
      tick("Counselor approved the area"),
      grid(
        "Pesticides, herbicides and fertilizers used",
        Array<string>(6).fill(""),
        [
          ["Product", 1.5],
          ["Pesticide, herbicide or fertilizer", 1.3],
          ["How often it is applied", 1.2],
        ],
        1.6,
      ),
      box("Benefits of using them", 3),
      split(
        [
          "Effects on non-target species, including humans",
          "What happens if they infiltrate into the groundwater",
          "What happens to any runoff",
        ],
        6,
      ),
    ],
  },
  "5.b": {
    prompt:
      "After hard rain, how does water running off bare soil look different from water running off grass?",
    fields: [
      line("Where you found erosion"),
      box("How the erosion process works", 4),
      split(
        ["Where the eroded material ends up", "How erosion can be minimized"],
        5,
      ),
    ],
  },
  "5.c": {
    prompt: "What was the site used for before anyone called it a problem?",
    fields: [
      line("Superfund site"),
      split(["What caused the incident", "Its effects on the environment"], 6),
      split(
        ["Remediation that has been done", "Current condition of the site"],
        6,
      ),
    ],
  },
  "6": discussAfter,
  "6.a": {
    prompt:
      "Where would you have to go to see one? Would that have been different 100 years ago?",
    fields: [
      line("Endangered species in your state"),
      grid(
        "Your research",
        [
          "Natural habitat",
          "Why it is endangered",
          "What is being done to preserve it",
          "How many are left in the wild",
        ],
        [["What you learned", 1]],
        2.2,
      ),
      ...report("endangered"),
    ],
  },
  "6.b": {
    prompt:
      "What had to stop, and what had to start, before this species could recover?",
    fields: [
      line("Recovered species"),
      split(["How it recovered", "Its new status"], 5),
      ...report("recovered"),
    ],
  },
  "6.c": {
    prompt:
      "Look at the site as if you were that species. What would make you stay?",
    fields: [
      line(
        "Threatened or endangered species",
        "Completed project",
        "Natural resource professional (optional)",
      ),
      box("What you saw at the site", 7),
      tick("Got approval from parent or guardian and counselor"),
      tick("Worked with a natural resource professional"),
      tick("Visited the site"),
      tick(
        "Presented your report during a Scouting activity or an approved event",
      ),
    ],
  },
  "7": discussAfter,
  "7.a": {
    prompt:
      "What in your home, school or camp is used once and then thrown away?",
    fields: [
      grid(
        "Five ways to conserve resources or use them more efficiently",
        n(5),
        [
          ["What to do", 2.4],
          ["Dates you practiced it (optional)", 1],
        ],
        2,
      ),
      tick("Practiced at least two for at least one week"),
    ],
  },
  "7.b": {
    prompt:
      "Think of the last thing you threw away. What else could have happened to it?",
    fields: [
      split(
        ["Resource Recovery is", "Why it is important to reduce pollution"],
        5,
      ),
      log(
        "Reduce, Reuse, Recycle collection",
        n(10),
        [
          { name: "Item", w: 1 },
          { name: "How it shows Reduce, Reuse, Recycle", w: 1.4 },
          { name: "How the material is currently handled", w: 1.4 },
          { name: "Potential improvements", w: 1.4 },
        ],
        2,
      ),
      tick("Collected samples or took photos of 10 items"),
    ],
  },
  "7.c": {
    prompt: "Which containers in your home have a warning on the label?",
    fields: [
      log(
        "Household hazardous waste",
        n(5),
        [
          { name: "Item", w: 0.9 },
          { name: "How to store it properly", w: 1.3 },
          { name: "Special care needed for disposal", w: 1.3 },
          { name: "Proper disposal options in your area", w: 1.3 },
        ],
        4,
      ),
    ],
  },
  "8": discussAfter,
  "8.a": {
    prompt:
      "Where have you seen insects gather around flowers? What might they be after?",
    fields: [
      split(
        [
          "What pollination is",
          "Why it is important to our environment and ecosystems",
        ],
        5,
      ),
      grid(
        "Five pollinators in your region",
        n(5),
        [
          ["Pollinator", 1],
          ["Plants that attract it", 1.6],
        ],
        1.6,
      ),
      pollinators,
    ],
  },
  "8.b": {
    prompt:
      "Watch one flower for a whole minute. What visits it, and what does it do there?",
    fields: [
      line("Area you visited", "Date and time (optional)"),
      grid(
        "Which pollinators are attracted to which plant",
        Array<string>(8).fill(""),
        [
          ["Pollinator", 1],
          ["Plant", 1],
        ],
        1.5,
      ),
      tick("Observed for an hour during pollination season"),
      pollinators,
    ],
  },
  "8.c": {
    prompt: "Look at your lunch. Which parts of it began as a flower?",
    fields: [
      box("Why pollination is important to agriculture", 4),
      split(["Economic costs", "Economic benefits"], 4),
      grid(
        "Four crop-pollinator pairs",
        n(4),
        [
          ["Crop", 1],
          ["Pollinator", 1],
        ],
        1.4,
      ),
      box("The relationship of pollinators to agriculture", 4),
    ],
  },
  "9": {
    prompt:
      "Is there a plant or animal near you that people are trying to remove? Why might they want it gone?",
    fields: [
      line("First invasive species", "Second invasive species"),
      grid(
        "What you learned",
        [
          "Where it originated",
          "How it was transported to this ecosystem",
          "Its life history",
          "How it is spread",
          "How it impacts the native ecosystem",
          "Recommended means to eradicate or control its spread",
        ],
        [
          ["First species", 1],
          ["Second species", 1],
        ],
        3.6,
      ),
      discussed,
    ],
  },
  "10": {
    prompt:
      "Stand where the building would go, or picture it. What is there now that would change?",
    fields: [
      line("Construction project"),
      tick("Counselor approved it, if you created your own"),
      grid(
        "Environmental impact topics to address",
        Array<string>(6).fill(""),
        [
          ["Topic", 1],
          ["What it could affect (optional)", 1.6],
        ],
        1.6,
      ),
      split(["Purpose of the project", "Benefit of the project"], 4),
      grid(
        "Alternatives",
        ["No action", "Another alternative", "Another (optional)"],
        [["Your evaluation", 1]],
        2.6,
      ),
      box("Environmental consequences", 5),
      discussed,
    ],
  },
  "11": careers(),
};
export default plan;
