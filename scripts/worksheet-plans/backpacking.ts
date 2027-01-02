import {
  box,
  careers,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const ethics = tick(
  "Followed the Leave No Trace Seven Principles and the Outdoor Code",
);

/** At least five days, with one more row for a longer trek. */
const trekDays = [
  "Day 1",
  "Day 2",
  "Day 3",
  "Day 4",
  "Day 5",
  "Day 6 (optional)",
];

const plan: WorksheetPlan = {
  "1": {
    prompt: "Which of these could start small and get worse by the next day?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Hypothermia",
          "Heat reactions",
          "Frostbite",
          "Dehydration",
          "Insect stings",
          "Tick bites",
          "Snakebite",
          "Blisters",
        ],
        [
          ["Prevention", 1],
          ["Treatment", 1.2],
        ],
        2,
      ),
      discussed,
    ],
  },
  "2.a": {
    prompt:
      "What would you want with you if you were separated from your crew and its gear?",
    fields: [
      grid(
        "Scout Basic Essentials",
        n(10),
        [
          ["Item", 1],
          ["Why it is necessary", 1.8],
        ],
        1.6,
      ),
    ],
  },
  "2.b": {
    prompt:
      "Lift each thing you would pack. Which one is heavier than you expected?",
    fields: [
      grid(
        "Ways to limit weight and bulk",
        n(10),
        [["What you can do", 1]],
        1.6,
      ),
    ],
  },
  "3.a": {
    prompt: "What gets harder with a very small crew? With a very large one?",
    fields: [split(["Fewest backpackers", "Most backpackers"], 2)],
  },
  "3.b": {
    prompt: "What jobs have to be done between waking up and starting to walk?",
    fields: [box("", 4)],
  },
  "3.c": {
    prompt: "What could you do at home, before the trek, to make it safer?",
    fields: [box("", 4)],
  },
  "3.d": {
    prompt: "In an emergency, what would you want to have decided already?",
    fields: [box("", 3)],
  },
  "4.a": {
    prompt: "How can you tell that a crew has camped somewhere before you?",
    fields: [
      split(
        [
          "Importance of the Leave No Trace Seven Principles",
          "Importance of the Outdoor Code",
        ],
        5,
      ),
      grid(
        "Ways to lessen the crew's impact",
        n(5),
        [["What you can do", 1]],
        1.6,
      ),
    ],
  },
  "4.b": {
    prompt: "Where does the nearest water go after it leaves your camp?",
    fields: [
      split(["Handling human waste", "Handling other wastes"], 5),
      split(
        [
          "Why personal cleanliness is important",
          "How to assure personal cleanliness",
        ],
        4,
      ),
    ],
  },
  "4.c": {
    prompt: "Stand in a possible campsite. What is above, below and near you?",
    fields: [box("", 5)],
  },
  "5.a": {
    prompt: "Can you tell by looking whether water is safe to drink?",
    fields: [
      line("First way (optional)", "Second way (optional)"),
      tick("Demonstrated two ways to treat water"),
      box("Why water treatment is essential", 3),
    ],
  },
  "5.b": {
    prompt: "What does your body use water for on a long climb?",
    fields: [box("", 4)],
  },
  "6.a": { fields: [tick("Demonstrated that you can read topographic maps")] },
  "6.b": {
    fields: [
      {
        kind: "pick",
        items: [
          "Map and compass, on the ground",
          "GPS receiver, on a topographic map and on the ground",
        ],
      },
      grid(
        "Your three locations (optional record)",
        n(3),
        [
          ["Location", 1],
          ["How you established your position", 1.6],
        ],
        1.6,
      ),
      tick("Established your position at three different locations on a trek"),
    ],
  },
  "6.c": {
    prompt: "When did you last know exactly where you were? What told you?",
    fields: [split(["How to stay found", "What to do if you get lost"], 6)],
  },
  "7": {
    prompt: "What are the first signs that the weather is about to change?",
    fields: [split(["How to prepare for it", "How to deal with it"], 6)],
  },
  "8.a": {
    prompt: "Which would you choose for a cold morning? For a long trek?",
    fields: [
      {
        kind: "grid",
        label: "Stoves, using at least three different types of fuel",
        rows: 4,
        cols: [
          { name: "Type of stove and its fuel", w: 1 },
          { name: "Advantages", w: 1.3 },
          { name: "Disadvantages", w: 1.3 },
        ],
        lines: 2.5,
      },
    ],
  },
  "8.b": {
    fields: [
      tick("Demonstrated how to operate a backpacking stove safely"),
      tick("Demonstrated how to handle liquid fuel safely"),
    ],
  },
  "8.c": {
    fields: [
      line(
        "First meal (optional)",
        "Second meal (optional)",
        "Third meal (optional)",
      ),
      tick(
        "Prepared three meals using a stove and fuel you can carry in a backpack",
      ),
    ],
  },
  "8.d": {
    fields: [
      tick("Demonstrated how to keep cooking gear clean and sanitary"),
      tick("Demonstrated how to keep eating gear clean and sanitary"),
      tick(
        "Demonstrated that you practice proper food storage while on a backpacking trek",
      ),
    ],
  },
  "9.a": {
    prompt: "How might a loaded pack change how long a mile takes?",
    fields: [
      line("Where you will hike", "Distance (at least 2 miles)"),
      box("Hike plan", 7),
      {
        kind: "grid",
        label: "Schedule",
        rows: 8,
        cols: [
          { name: "Time", w: 0.6, short: true },
          { name: "Where you will be and what you will do", w: 3 },
        ],
        lines: 1.5,
      },
    ],
  },
  "9.b": {
    prompt: "What would be hardest to do without if it were left at home?",
    fields: [
      box("What you checked (optional)", 3),
      tick("Inspected the patrol"),
      tick("Inspected its equipment"),
    ],
  },
  "9.c": {
    fields: [
      tick("Showed how to pack your personal gear"),
      tick("Showed how to pack your share of the crew's gear and food"),
    ],
  },
  "9.d": {
    fields: [
      tick("Showed you can shoulder your pack properly"),
      tick("Showed you can adjust it for proper wear"),
    ],
  },
  "9.e": {
    fields: [
      tick("Hiked at least 2 miles with a fully loaded pack, using your plan"),
    ],
  },
  "10": {
    fields: [
      {
        kind: "grid",
        label: "Your treks (optional record)",
        rows: n(3),
        cols: [
          { name: "Dates", w: 0.8 },
          { name: "Where", w: 1.4 },
          { name: "Miles", w: 0.5, short: true },
          { name: "Campsites", w: 1.6 },
        ],
        lines: 2.2,
      },
      tick(
        "Took part in three or more treks, each at least three days, 15 miles and two different campsites",
      ),
      tick("Carried everything you needed throughout each trek"),
      ethics,
    ],
  },
  "11.a": {
    prompt: "Which day will be the hardest? What could make it easier?",
    fields: [
      line(
        "Total miles (at least 30)",
        "Number of different campsites (at least three)",
      ),
      box("Description of the trek area", 4),
      box("Route to the trek area", 3),
      log(
        "Trek schedule",
        trekDays,
        [
          { name: "Date", w: 0.6, short: true },
          { name: "Route for the day", w: 1.5 },
          { name: "Miles", w: 0.5, short: true },
          { name: "Daily schedule", w: 2.4 },
          { name: "Campsite", w: 1 },
        ],
        4,
      ),
      {
        kind: "grid",
        label: "Food needs",
        rows: 10,
        cols: [
          { name: "Food", w: 2.2 },
          { name: "Amount", w: 1 },
          { name: "Food", w: 2.2 },
          { name: "Amount", w: 1 },
        ],
        lines: 1.4,
      },
      {
        kind: "grid",
        label: "Equipment needs",
        rows: 12,
        cols: [
          { name: "Personal equipment", w: 1 },
          { name: "Crew equipment", w: 1 },
        ],
        lines: 1.4,
      },
      split(["Safety plan", "Emergency plan"], 10),
      {
        kind: "grid",
        label: "Budget",
        rows: 10,
        cols: [
          { name: "Expense", w: 3 },
          { name: "Cost", w: 1, short: true },
        ],
        lines: 1.4,
      },
      line("Total cost"),
    ],
  },
  "11.b": {
    fields: [
      line("Service project (optional)"),
      tick("Got counselor's approval of the service project"),
      tick(
        "Took the trek as planned: at least five full days, 30 miles and three different campsites",
      ),
      tick(
        "Completed at least one service project approved by your counselor, while on the trek",
      ),
      ethics,
    ],
  },
  "11.c": {
    prompt: "What will you want to remember about today a year from now?",
    fields: [
      log(
        "Trek journal",
        trekDays,
        [
          { name: "Date", w: 0.6, short: true },
          { name: "Your activities", w: 2.4 },
          { name: "What worked well", w: 1.4 },
          { name: "Improvements for the next trek", w: 1.4 },
        ],
        7,
      ),
    ],
  },
  "12.a": careers(undefined, "12a"),
  "12.b": hobby(),
};
export default plan;
