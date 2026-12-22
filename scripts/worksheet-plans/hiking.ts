import { box, grid, log, n, tick } from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const hikes = [
  "10-mile hike #1",
  "10-mile hike #2",
  "10-mile hike #3",
  "10-mile hike #4",
  "20-mile hike",
];

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Think of a trail you know. What could go wrong there in July? In January?",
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
    prompt: "Which of these could you treat with only what is in your pack?",
    fields: [
      grid(
        "Notes to practice from (optional)",
        [
          "Hypothermia",
          "Frostbite",
          "Dehydration",
          "Heat exhaustion",
          "Heatstroke",
          "Sunburn",
          "Hyperventilation",
          "Altitude sickness",
          "Sprained ankle",
          "Blisters",
          "Insect stings",
          "Tick bites",
          "Snakebite",
        ],
        [["First aid", 1]],
        2,
      ),
      tick("Showed counselor"),
    ],
  },
  "2.a": {
    prompt:
      "Remember a hike when your feet hurt or someone was rude. What would have helped?",
    fields: [
      grid(
        "Points of good hiking practices",
        [
          "Outdoor ethics",
          "Safety in the daytime",
          "Safety at night",
          "Courtesy to others",
          "Choice of footwear",
          "Care of feet",
          "Care of footwear",
        ],
        [["What to do", 1]],
        1.5,
      ),
      tick("Showed them where possible"),
    ],
  },
  "2.b": {
    prompt: "What would a favorite trail look like if nobody followed these?",
    fields: [
      tick("Read aloud or recited the seven principles"),
      grid(
        "Notes for your talk (optional)",
        n(7),
        [
          ["Principle", 1],
          ["Why it is important while hiking", 1.8],
        ],
        1.5,
      ),
      discussed,
    ],
  },
  "2.c": {
    prompt: "What did you do on your last hike that fits the Outdoor Code?",
    fields: [
      tick("Read aloud or recited the Outdoor Code"),
      box("Examples of how to follow it on a hike", 5),
    ],
  },
  "3": {
    prompt: "How far can you walk now before you want to stop?",
    fields: [
      box("How hiking is an aerobic activity", 3),
      box("Conditioning plan for 10-mile hikes", 9),
      box("How you will increase your fitness for longer hikes", 4),
    ],
  },
  "4": {
    prompt:
      "What did you carry on your last hike and never use? What did you wish you had?",
    fields: [
      log(
        "Hike plans",
        hikes,
        [
          { name: "Map route (or attach your map)", w: 1.5 },
          { name: "Clothing and equipment list (or attach it)", w: 1.8 },
          { name: "Items for a trail lunch", w: 1.3 },
          { name: "Approved by, before the hike", w: 0.8 },
        ],
        8,
      ),
    ],
    each: [tick("Took the hike")],
  },
  "5": {
    prompt: "What will you tell your family about first when you get home?",
    fields: [
      log(
        "Hike reports",
        hikes,
        [
          { name: "Date", w: 0.65, short: true },
          { name: "Route covered (or attach a map)", w: 1.4 },
          { name: "Weather", w: 0.8 },
          { name: "Interesting things you saw", w: 1.4 },
          { name: "Challenges, and how you overcame them", w: 1.5 },
          { name: "Something you learned (optional)", w: 1.2 },
        ],
        8,
      ),
      tick("Shared the reports with counselor"),
    ],
  },
};
export default plan;
