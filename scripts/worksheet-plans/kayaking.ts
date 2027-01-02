import {
  box,
  careers,
  grid,
  hobby,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const solo = tick("Paddled solo in a properly equipped kayak");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a calm lake at noon. What could be different two hours later?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards, including weather and water",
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
    prompt: "Which of these could happen on a sunny day with cold water?",
    fields: [
      grid(
        "Notes for your review (optional)",
        [
          "Blisters",
          "Cold-water shock",
          "Hypothermia",
          "Heat-related illnesses",
          "Dehydration",
          "Sunburn",
          "Sprains",
          "Strains",
        ],
        [
          ["Prevention", 1],
          ["Symptoms", 1],
          ["First-aid treatment", 1.1],
        ],
        2.5,
      ),
      tick("Reviewed"),
    ],
  },
  "1.c": {
    prompt: "Who has to be ready before the first kayak leaves shore?",
    fields: [
      tick("Reviewed the Safety Afloat policy"),
      box("How it applies to kayaking", 6),
    ],
  },
  "2": {
    fields: [tick("Completed the swimmer test before requirements 3 to 8")],
  },
  "3.a": {
    prompt: "Sit down and pretend to paddle. Where would a life jacket rub?",
    fields: [
      split(
        [
          "Characteristics most appropriate for kayaking (optional)",
          "Why one must always be worn while paddling",
        ],
        5,
      ),
      tick("Reviewed the characteristics"),
      tick("Demonstrated how to select a life jacket for kayaking"),
      tick("Demonstrated how to fit it"),
    ],
  },
  "3.b": {
    prompt: "Which of these would you miss most if you were far from shore?",
    fields: [
      grid(
        "Notes for your review (optional)",
        [
          "Signal device",
          "Extra paddle",
          "Sponge",
          "Bilge pump",
          "Flotation bags",
          "Throw bag",
        ],
        [["Why it is important", 1]],
        1.6,
      ),
      tick("Reviewed"),
    ],
  },
  "4.a": {
    fields: [
      box("Major parts of a kayak (optional)", 3),
      tick("Named and pointed out the major parts"),
    ],
  },
  "4.b": {
    prompt:
      "Look at pictures of all three from the side and from above. What differs?",
    fields: [
      grid(
        "Notes for your review (optional)",
        ["Length", "Width", "Stability", "Rocker"],
        [
          ["Recreational", 1],
          ["Whitewater", 1],
          ["Sea or touring", 1],
        ],
        3,
      ),
      tick("Reviewed"),
    ],
  },
  "4.c": {
    prompt: "What could a summer of sun, sand and salt do to a kayak?",
    fields: [split(["Care", "Maintenance", "Storage"], 5)],
  },
  "5.a": {
    prompt: "Pretend to paddle. Which parts of your body move?",
    fields: [talk("", 4)],
  },
  "5.b": { fields: [talk("", 3)] },
  "5.c": {
    prompt: "Where does a paddle get knocked or scraped the most?",
    fields: [talk("", 3)],
  },
  "6": {
    fields: [
      { kind: "pick", items: ["Open cockpit", "Sit-on-top", "Inflatable"] },
    ],
  },
  "6.a": { fields: [tick("Capsized safely and performed a wet exit")] },
  "6.b": {
    fields: [tick("Reentered the kayak with assistance from a buddy boat")],
  },
  "6.c": { fields: [tick("Demonstrated the rescue")] },
  "6.d": { fields: [tick("Demonstrated the position")] },
  "6.e": {
    fields: [
      tick("Capsized, then swam the kayak and the paddle to shore"),
      tick("Emptied the water from the kayak, with assistance if needed"),
    ],
  },
  "7": { fields: [solo], each: [tick("Demonstrated")] },
  "8": { fields: [solo] },
  "8.a": {
    fields: [
      tick("Paddled straight for 15 to 20 boat lengths, in trim and balance"),
    ],
  },
  "8.b": {
    fields: [
      tick(
        "From a standstill, turned 180 degrees right within two boat lengths",
      ),
      tick(
        "From a standstill, turned 180 degrees left within two boat lengths",
      ),
    ],
  },
  "8.c": {
    fields: [
      tick("Moved abeam 10 feet to the right"),
      tick("Moved abeam 10 feet to the left"),
    ],
  },
  "8.d": { fields: [tick("Stopped in one boat length")] },
  "8.e": {
    fields: [
      tick("Turned 90 degrees to the right, still moving forward"),
      tick("Turned 90 degrees to the left, still moving forward"),
    ],
  },
  "8.f": {
    fields: [
      tick("Moved backward three to four boat lengths with reverse strokes"),
    ],
  },
  "8.g": {
    fields: [
      tick("Paddled the figure 8, markers three to four boat lengths apart"),
    ],
  },
  "9.a": careers(undefined, "9a"),
  "9.b": hobby(),
};
export default plan;
