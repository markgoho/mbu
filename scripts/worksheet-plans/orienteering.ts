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

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "You are off the trail, moving fast and looking at a map. What could you miss?",
    fields: [
      grid(
        "Notes to practice from (optional)",
        [
          "Cuts",
          "Scratches",
          "Blisters",
          "Snakebite",
          "Insect stings",
          "Tick bites",
          "Sunburn",
          "Heatstroke",
          "Heat exhaustion",
          "Hypothermia",
          "Dehydration",
        ],
        [["First aid", 1]],
        1.5,
      ),
      tick("Showed that you know first aid for all of these"),
      box(
        "Why you should be able to identify the poisonous plants and animals found in your area",
        3,
      ),
    ],
  },
  "2": {
    prompt: "How is it different from a hike? How is it different from a race?",
    fields: [box("Orienteering is", 3)],
  },
  "3.a": {
    prompt: "Turn around slowly with a compass. What moves, and what doesn't?",
    fields: [
      box("How a compass works", 4),
      {
        kind: "grid",
        label: "Orienteering compass",
        rows: 7,
        cols: [
          { name: "Feature", w: 1 },
          { name: "Description", w: 1.8 },
        ],
        lines: 1.5,
      },
    ],
  },
  "3.b": {
    fields: [
      tick("Showed how to take a compass bearing, in the field"),
      tick("Showed how to follow the bearing, in the field"),
    ],
  },
  "4.a": {
    prompt: "Can you tell from the map which way is uphill? How?",
    fields: [
      box("How a topographic map shows terrain features", 4),
      grid(
        "Five terrain features (optional record)",
        n(5),
        [
          ["Terrain feature", 1],
          ["How it looks on the map", 1.6],
        ],
        1.6,
      ),
      tick("Pointed out and named five terrain features on a map"),
      tick("Pointed out and named five terrain features in the field"),
    ],
  },
  "4.b": {
    fields: [
      {
        kind: "grid",
        label: "Ten map symbols (optional record)",
        rows: 5,
        cols: [
          { name: "Symbol", w: 1 },
          { name: "Name", w: 1.4 },
          { name: "Symbol", w: 1 },
          { name: "Name", w: 1.4 },
        ],
        lines: 1.6,
      },
      tick("Pointed out and named 10 symbols on a topographic map"),
    ],
  },
  "4.c": {
    prompt:
      "Find the north arrow or arrows on a map. What might each one be pointing to?",
    fields: [
      split(
        [
          "Declination means",
          "Why you must consider it with a map and compass",
        ],
        5,
      ),
    ],
  },
  "4.d": { fields: [tick("Showed the map")] },
  "4.e": { fields: [tick("Showed how")] },
  "4.f": { fields: [tick("Showed how")] },
  "5": {
    prompt: "Guess first: will you count more paces walking or running? Why?",
    fields: [
      tick("Set up a 100-meter pace course"),
      line("Walking pace for 100 meters", "Running pace for 100 meters"),
      box("Why it is important to pace-count", 3),
    ],
  },
  "6.a": {
    prompt: "Before you look one up, what does the shape remind you of?",
    fields: [
      grid(
        "International control description symbols",
        n(20),
        [
          ["Symbol", 1],
          ["Meaning", 2],
        ],
        1.6,
      ),
    ],
  },
  "6.b": {
    prompt: "What would you want to know before you got to a control?",
    fields: [
      box("Information on a control description sheet", 5),
      tick("Showed a control description sheet"),
    ],
  },
  "6.c": {
    prompt:
      "How would you find a big lake? How would you find one boulder in the woods?",
    fields: [
      grid(
        "Orienteering terms",
        [
          "Attack point",
          "Collecting feature",
          "Catching feature",
          "Aiming off",
          "Contouring",
          "Reading ahead",
          "Handrail",
          "Relocation",
          "Rough versus fine orienteering",
        ],
        [
          ["What it means", 1],
          ["When you would use it", 1],
        ],
        2.8,
      ),
    ],
  },
  "7.a": {
    fields: [
      tick(
        "Took part in three orienteering events, including a cross-country course",
      ),
    ],
  },
  "7.b": {
    prompt: "Where on the course did you stop, slow down or turn back?",
    fields: [
      log(
        "Orienteering event reports",
        n(3),
        [
          { name: "Event, date and type of course (optional)", w: 0.9 },
          {
            name: "How you could improve your time between control points",
            w: 1.4,
          },
          { name: "Major weaknesses on this course", w: 1.2 },
          { name: "What you could do to improve", w: 1.4 },
        ],
        7.5,
      ),
      tick(
        "Added a copy of the master map and control description sheet to each report",
      ),
      tick("Added a copy of the route you took to each report"),
    ],
  },
  "8.a": {
    prompt: "Which places on your map would be fair, but not easy, to find?",
    fields: [
      grid(
        "Controls on your cross-country course (optional)",
        n(6),
        [["Where the control marker is", 1]],
        1.4,
      ),
      tick(
        "Set up a cross-country course at least 2,000 meters long, with at least five control markers",
      ),
      tick("Prepared the master map of the cross-country course"),
      tick(
        "Prepared the control description sheet for the cross-country course",
      ),
    ],
  },
  "8.b": {
    prompt: "What would make one control worth more than another?",
    fields: [
      line("Time limit for your score course"),
      {
        kind: "grid",
        label: "Controls on your score course",
        rows: n(12),
        cols: [
          { name: "Where the control point is (optional)", w: 3 },
          { name: "Point value", w: 1, short: true },
        ],
        lines: 1.4,
      },
      tick(
        "Set up a score course with at least 12 control points and a time limit of at least 60 minutes",
      ),
      tick("Set point values for each control on the score course"),
      tick("Prepared the master map of the score course"),
      tick("Prepared the control description sheet for the score course"),
    ],
  },
  "9": {
    fields: [
      line("Event (optional)", "What you did as an official (optional)"),
      tick("Acted as an official during an orienteering event"),
    ],
  },
  "10": {
    prompt: "Which technique took you longest to learn? What finally helped?",
    fields: [
      box("Techniques to teach, and how (optional)", 5),
      tick("Taught orienteering techniques to your patrol, troop or crew"),
    ],
  },
  "11.a": careers(undefined, "11a"),
  "11.b": hobby(),
};
export default plan;
