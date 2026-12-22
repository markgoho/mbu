import {
  box,
  draw,
  grid,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type {
  PlanEntry,
  PlanField,
  WorksheetPlan,
} from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
/** "Do ONE of the following and discuss with your counselor". */
const discussAfter: PlanEntry = { after: [discussed] };

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Name something your family uses up every week. Could everyone on Earth use as much of it, forever?",
    fields: [
      box("Sustainability means", 3),
      split(
        [
          "Why it is important to society",
          "How you can contribute to the needs of people now and in the future",
        ],
        6,
      ),
    ],
  },
  "2": discussAfter,
  "2.a": {
    prompt:
      "What in your home uses the most water in a day? Guess before you check.",
    fields: [
      box("How your household uses water", 4),
      {
        kind: "grid",
        label: "Water bills from the past year (optional record)",
        rows: 6,
        cols: [
          { name: "Billing period", w: 1.4, short: true },
          { name: "Water used", w: 1, short: true },
          { name: "Billing period", w: 1.4, short: true },
          { name: "Water used", w: 1, short: true },
        ],
        lines: 1.2,
      },
      tick("Reviewed the past year's water bills, if available"),
      box("How water use changes with the seasons, if you have the bills", 3),
      grid(
        "Three ways to help reduce water consumption",
        n(3),
        [["What to do", 1]],
        1.7,
      ),
    ],
  },
  "2.b": {
    prompt:
      "Turn on a tap. Where was that water before, and where does it go after the drain?",
    fields: [
      box("Why water is necessary in our lives", 4),
      draw(["Diagram: natural source, your home, and after you use it"], 230),
      grid(
        "Two ways to preserve your community's access to clean water",
        n(2),
        [["What to do", 1]],
        2.5,
      ),
    ],
  },
  "2.c": {
    prompt:
      "What is the wettest or driest time you remember? What did people do differently?",
    fields: [
      split(
        [
          "Does flooding affect where you live?",
          "Does drought affect where you live?",
        ],
        4,
      ),
      grid(
        "Three water conservation or flood mitigation practices",
        n(3),
        [
          ["Practice", 1.3],
          ["Where it was tried", 1],
          ["Successful or not, and why (optional)", 1.4],
        ],
        3,
      ),
    ],
  },
  "3": discussAfter,
  "3.a": {
    prompt:
      "Pick one food from your last meal. How many stops did it make before it reached you?",
    fields: [
      split(
        [
          "Sustainability of plant-based food",
          "Sustainability of animal-based food",
          "Sustainability of aquaculture food",
        ],
        6,
      ),
      grid(
        "Four different foods",
        n(4),
        [
          ["Food", 0.8],
          ["Where it comes from", 1],
          ["How it is processed", 1.2],
          ["How it is transported to you", 1.2],
        ],
        3.5,
      ),
    ],
  },
  "3.b": {
    prompt: "What could leave the food stores of a whole region empty?",
    fields: [
      grid(
        "Four factors that limit the availability of food",
        n(4),
        [
          ["Factor", 1],
          [
            "How it influences the sustainability of worldwide food supplies (optional)",
            2,
          ],
        ],
        3,
      ),
      grid(
        "Three ways to create your own food sources",
        n(3),
        [["What individuals, families or your community can do", 1]],
        1.7,
      ),
    ],
  },
  "3.c": {
    prompt:
      "Look at the back of the refrigerator. What is likely to be thrown out, and why?",
    fields: [
      box("Baseline: your household food waste now", 3),
      box("Your plan to reduce it in a sustainable manner", 7),
      {
        ...log("Two-week food waste record", n(14), [
          { name: "Date", w: 0.8, short: true },
          { name: "Food wasted", w: 2.4 },
          { name: "Amount", w: 0.9, short: true },
          { name: "Notes (optional)", w: 2 },
        ]),
        rowHead: "Day",
      } as PlanField,
      box("How the two weeks compare with your baseline (optional)", 3),
    ],
  },
  "4": discussAfter,
  "4.a": {
    prompt:
      "Where do people near you have to go by car? How could a community be laid out so they didn't?",
    fields: [
      draw(["Sketch of your community, if you don't use another sheet"], 480),
      grid(
        "How each affects energy, pollution, natural resources and the economy (optional)",
        [
          "Housing",
          "Work locations",
          "Shops",
          "Schools",
          "Transportation systems",
        ],
        [["Notes to explain from", 1]],
        3,
      ),
    ],
  },
  "4.b": {
    prompt:
      "What does your community do now that it couldn't keep doing for 100 years?",
    fields: [
      box("The unsustainable practice", 3),
      box("Your written plan to fix it", 12),
    ],
  },
  "4.c": {
    prompt:
      "If you were choosing a home, what would tell you it wastes very little?",
    fields: [
      grid(
        "Five sustainability factors in housing",
        n(5),
        [
          ["Factor", 1.3],
          ["Your home's rating", 0.8],
          ["Why you gave it that rating (optional)", 1.8],
        ],
        2.4,
      ),
    ],
  },
  "5": discussAfter,
  "5.a": {
    prompt:
      "When you turn on a light, which of these do you think is behind it? What had to happen first?",
    fields: [
      grid(
        "Sustainability of each energy source",
        [
          "Coal",
          "Gas",
          "Geothermal",
          "Hydro power",
          "Nuclear",
          "Petroleum",
          "Solar",
          "Wind",
        ],
        [["What you learned", 1]],
        1.8,
      ),
      grid(
        "Three common energy sources in the United States",
        n(3),
        [
          ["Energy source", 0.8],
          ["How producing it affects sustainability", 1.4],
          ["How consuming it affects sustainability", 1.4],
        ],
        4,
      ),
    ],
  },
  "5.b": {
    prompt:
      "Go through a normal morning. What do you switch on, heat up or ride in?",
    fields: [
      grid(
        "Eight ways your family consumes energy",
        n(8),
        [["Energy use", 1]],
        1.2,
      ),
      line(
        "Home-related use you chose",
        "Transportation-related use you chose",
      ),
      grid(
        "Three ways to reduce consumption and your carbon footprint, and be a better steward",
        n(3),
        [
          ["Home", 1],
          ["Transportation", 1],
        ],
        2.6,
      ),
    ],
  },
  "5.c": {
    prompt: "What is running in your home right now that no one is using?",
    fields: [
      grid(
        "Five ways to reduce energy consumption in your home",
        n(5),
        [
          ["Idea", 1.2],
          ["Benefits", 1.2],
          ["Risks", 1.2],
          ["Implemented?", 0.8],
        ],
        3,
      ),
    ],
  },
  "6": discussAfter,
  "6.a": {
    prompt:
      "If everything you own had to fit in one suitcase, what would go in first?",
    fields: [
      grid(
        "Your list of 15 items",
        n(15),
        [
          ["Item", 2],
          ["Essential need or desirable want", 1.2],
        ],
        1.2,
      ),
      box('Excess "stuff" you no longer need', 3),
      tick("Donated, repurposed or recycled the items you can"),
    ],
  },
  "6.b": {
    prompt:
      "Think of something you own but stopped using. What does it still cost you?",
    fields: [
      log(
        "Too much stuff",
        n(5),
        [
          {
            name: "How it affects you, your family, your community and the world",
            w: 1.8,
          },
          {
            name: "Notes on money, time, maintenance, health, storage and waste (optional)",
            w: 2.4,
          },
        ],
        4,
      ),
      box('Practices that avoid accumulating too much "stuff"', 5),
    ],
  },
  "6.c": {
    prompt:
      "Turn over a few plastic containers at home. What number do you see?",
    fields: [
      split(["Impact of waste on land", "Impact on water", "Impact on air"], 5),
      split(["What the trash vortex is", "How it was formed"], 4),
      split(
        [
          "How the number system for plastics works",
          "Plastics more commonly recycled",
        ],
        5,
      ),
      line("Electronic device in your household", "Average lifespan"),
      box("Whether it can be recycled in whole or part", 2),
    ],
  },
  "7": { after: [tick("Discussed both with counselor")] },
  "7.a": {
    prompt:
      "Which of these eight goals has something to do with what you did today?",
    fields: [
      line("Goal you picked"),
      box("Summary of the goal", 4),
      grid(
        "Its impact",
        ["You", "Your family", "Your community", "The world"],
        [
          ["Current impact", 1],
          ["Future impact", 1],
        ],
        2.6,
      ),
    ],
  },
  "7.b": {
    prompt: "Take one bite of food. Which of these systems helped to make it?",
    fields: [
      grid(
        "Planetary life-support systems",
        [
          "Soil",
          "Climate",
          "Freshwater",
          "Atmospheric",
          "Nutrient",
          "Oceanic",
          "Ecosystems",
          "Species",
        ],
        [
          ["How it supports life on Earth", 1],
          ["How it interacts with the others", 1],
        ],
        2.6,
      ),
      split(
        [
          "What happens when natural events disrupt them",
          "What happens when human activity disrupts them",
        ],
        5,
      ),
    ],
  },
  "7.c": {
    prompt: "Pick up something near you. What was it before it was this?",
    fields: [
      line("Common product you chose"),
      grid(
        "Product life cycle",
        ["Design", "Sourcing", "Production", "Use", "Disposal or reuse"],
        [
          ["How this stage influences current and future sustainability", 1],
          ["This stage for your product", 1],
        ],
        3.2,
      ),
    ],
  },
  "7.d": {
    prompt:
      "If your town had twice as many people next year, what would run short first?",
    fields: [
      box("How the world's population affects the sustainability of Earth", 4),
      grid(
        "Three human activities: notes for your talk (optional)",
        n(3),
        [
          ["Human activity", 1],
          ["Risk to Earth now", 1.2],
          ["Risk in the future", 1.2],
        ],
        3,
      ),
    ],
  },
  "7.e": {
    prompt:
      "What plant or animal do older people near you say they used to see more often?",
    fields: [
      box("Species decline means", 2),
      box("Human activities that contribute to it", 4),
      split(
        [
          "What can be done to help reverse it",
          "Its impact on a sustainable environment",
        ],
        5,
      ),
    ],
  },
  "7.f": {
    prompt:
      "Where on the map did the temperature change the most? Is that what you expected?",
    fields: [
      line("World map you found", "Years it covers (at least 100)"),
      grid(
        "Three factors that scientists believe affect global weather and temperature",
        n(3),
        [["Factor", 1]],
        1.7,
      ),
      box(
        "How climate change impacts the sustainability of food, water or other resources (optional)",
        5,
      ),
    ],
  },
  "8.a": {
    prompt:
      "Look at the place as if you had just arrived. What would show you how people treat it?",
    fields: [
      line("Outdoor Scouting activity"),
      grid(
        "Sustainability practices you and your fellow Scouts practiced",
        [
          "Transportation",
          "Forestry",
          "Soil conservation",
          "Water resources",
          "Habitat",
          "Buildings",
          "Campsites",
          "Sanitation",
        ],
        [["Your notes", 1]],
        2.2,
      ),
      tick("Shared what you observed and learned with counselor"),
    ],
  },
  "8.b": {
    prompt:
      "Which point of the Scout Law comes to mind when you turn off a light?",
    fields: [
      grid(
        "How living by each helps promote sustainability (optional)",
        [
          "Scout Oath",
          "Scout Law",
          "Leave No Trace Seven Principles",
          "Outdoor Code",
        ],
        [["Notes for your talk", 1]],
        2.6,
      ),
      discussed,
    ],
  },
  "8.c": {
    prompt:
      "Which habit in your household would be the easiest to change this week?",
    fields: [
      grid(
        "Five behavioral changes",
        n(5),
        [
          ["Change", 1],
          ["How it improves sustainability (optional)", 1.2],
        ],
        2,
      ),
      tick("Shared and discussed each with counselor"),
    ],
  },
  "9": {
    prompt: "What would a normal Tuesday look like in this job?",
    fields: [
      box("Career opportunities you learned about", 3),
      line("Career you picked"),
      split(
        ["Education required", "Training required", "Experience required"],
        5,
      ),
      box("Why this career might interest you", 3),
      discussed,
    ],
  },
};
export default plan;
