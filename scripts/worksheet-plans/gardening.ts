import {
  box,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

/** Three plants from seeds and three from seedlings, with room to observe. */
const growing = (title: string, plant: string, end: string): PlanField =>
  log(
    title,
    [
      "From seeds 1",
      "From seeds 2",
      "From seeds 3",
      "From seedlings 1",
      "From seedlings 2",
      "From seedlings 3",
    ],
    [
      { name: plant, w: 1.1 },
      { name: "Date planted (optional)", w: 0.8 },
      { name: "What you observed (optional)", w: 2.8 },
      { name: `${end} (optional)`, w: 0.8 },
    ],
    3.9,
  );

const nutrition = (label: string, crop: string): PlanField =>
  grid(
    label,
    n(3),
    [
      [crop, 0.9],
      ["Nutritional value", 2.1],
    ],
    1.9,
  );

const maintained90 = tick("Maintained it for 90 days");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture an hour of digging, watering and pruning. What could hurt you, and what could you do before you start?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 3,
      },
    ],
  },
  "1.b": {
    prompt: "Which of these could turn into an emergency?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Cuts",
          "Scratches",
          "Puncture wounds",
          "Insect bites",
          "Anaphylactic shock",
          "Heat reactions",
          "Reactions from exposure to pesticides and fertilizers",
        ],
        [
          ["Prevention", 1.4],
          ["Treatment", 1.4],
        ],
        2.4,
      ),
      tick("Discussed with counselor"),
    ],
  },
  "2": {
    prompt: "What has changed since the last time you looked?",
    after: [
      tick(
        "Discussed your observations with counselor throughout the process, for vegetables and flowers",
      ),
    ],
  },
  "2.a": {
    fields: [
      growing("Vegetables you grew", "Vegetable", "Date harvested"),
      tick(
        "Grew all six through harvest, three from seeds and three from seedlings",
      ),
    ],
  },
  "2.b": {
    fields: [
      growing("Flowers you grew", "Flower", "Date it flowered"),
      tick(
        "Grew all six through flowering, three from seeds and three from seedlings",
      ),
    ],
  },
  "3": {
    prompt:
      "Look each one up in a food database or on a label. What does it have a lot of?",
  },
  "3.a": { fields: [nutrition("Root or tuber crops", "Crop")] },
  "3.b": {
    fields: [nutrition("Vegetables that bear above the ground", "Vegetable")],
  },
  "3.c": { fields: [nutrition("Fruits", "Fruit")] },
  "4": {
    prompt: "Before you start, guess how many of the 100 will sprout.",
    fields: [
      tick("Tested 100 seeds"),
      line(
        "Kind of seed (optional)",
        "Seeds that germinated, out of 100",
        "Percentage that germinated",
      ),
      box("Why you think some did not", 4),
    ],
  },
  "5": {
    prompt: "What did you see or hear there that you would like to try?",
    fields: [
      line("Place you visited", "Date (optional)"),
      box("What you learned", 8),
      tick("Visited the place"),
      tick("Reported on what you learned"),
    ],
  },
  "6": {
    prompt: "Which foods in a grocery store began as a flower?",
    fields: [
      split(
        [
          "How honeybees are used in pollinating food crops",
          "Why they are used",
        ],
        4,
      ),
      box("Problems that face the bee population today", 3),
      box("Impact to humanity if there were no pollinators (optional)", 3),
      tick("Discussed the impact with counselor"),
    ],
  },
  "7": {
    prompt: "Look on top of the leaves and underneath. What do you notice?",
    fields: [
      grid(
        "Five garden pests",
        n(5),
        [
          ["Pest (insect or diseased plant)", 1],
          ["Solution 1: an organic method", 1.4],
          ["Solution 2: organic or not", 1.4],
        ],
        2.7,
      ),
    ],
  },
  "8": {
    prompt:
      "What could you look at in the same way every week, so that you notice small changes?",
    fields: [
      log("Weekly observations", 14, [
        { name: "Date", w: 0.6, short: true },
        { name: "What you observed", w: 3 },
        { name: "What you did (optional)", w: 1.6 },
      ]),
    ],
    after: [tick("Discussed the results of your project with counselor")],
  },
  "8.a": {
    prompt: "What do you throw away now that could go into it?",
    fields: [tick("Built the compost bin"), maintained90],
  },
  "8.b": {
    prompt: "Where have you seen worms? What was it like there?",
    fields: [tick("Built the vermicompost bin"), maintained90],
  },
  "8.c": {
    prompt: "Without soil, how will the roots get what they need?",
    fields: [
      line("First plant", "Second plant", "Third plant"),
      tick("Built the hydroponic garden with all three"),
      tick("Maintained it through harvest or flowering, or for 90 days"),
    ],
  },
  "8.d": {
    prompt: "How will you keep small children and pets safe around the water?",
    fields: [
      line("Container or pond, and its size"),
      tick(
        "Built it within the limits: a container at least 12 by 6 inches and 6 inches deep, or a pond no larger than 6 by 3 feet and 24 inches deep",
      ),
      maintained90,
    ],
  },
  "8.e": {
    prompt: "Which experienced beekeeper will help you? What will you wear?",
    fields: [
      tick("Prepared a honey super for use on a hive or colony"),
      tick("Removed a filled honey super from the hive or colony"),
      tick("Prepared the honey for sale"),
    ],
  },
  "8.f": {
    prompt: "How many hours of light does your growing space get?",
    fields: [
      {
        kind: "grid",
        label: "At least three types of plants",
        rows: 5,
        cols: [
          { name: "Plant", w: 1.4 },
          { name: "From seed or planting? (optional)", w: 1 },
        ],
        lines: 1.5,
      },
      tick("Counselor approved the plants"),
      tick("Grew them in soil to harvest or for 90 days, whichever is earlier"),
    ],
  },
  "9.a": threeCareers(3, "9a"),
  "9.b": hobby("Hobby and/or healthy lifestyle", "Additional training"),
};
export default plan;
