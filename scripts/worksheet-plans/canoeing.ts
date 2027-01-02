import {
  box,
  careers,
  grid,
  hobby,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const reviewed = tick("Reviewed with counselor");
const together = tick("Worked with a companion in a properly equipped canoe");

/** Requirement 9 wants each maneuver from both ends and on both sides. */
const bothEnds = (maneuver: string): PlanField[] => [
  tick(maneuver),
  tick("Did it in the bow, on both sides"),
  tick("Did it in the stern, on both sides"),
];

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a calm lake at noon. What could be different two hours later?",
    fields: [
      {
        kind: "grid",
        label: "Notes for your review (optional)",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 3,
      },
      reviewed,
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
          "Dehydration",
          "Heat-related illnesses",
          "Sunburn",
          "Sprains",
          "Strains",
        ],
        [
          ["Prevention", 1],
          ["Symptoms", 1],
          ["First-aid treatment", 1.1],
        ],
        2.2,
      ),
      tick("Reviewed"),
    ],
  },
  "1.c": {
    prompt: "Who has to be ready before the first canoe leaves shore?",
    fields: [
      talk("the Safety Afloat policy", 4),
      box("How it applies to canoeing", 4),
    ],
  },
  "2": {
    fields: [tick("Completed the swimmer test before the requirements below")],
  },
  "3.a": {
    fields: [
      box("Major parts of a canoe (optional)", 3),
      tick("Named and pointed out the major parts"),
    ],
  },
  "3.b": {
    prompt:
      "Compare two canoes, or pictures of them. Which would you want on a windy lake? On a winding stream?",
    fields: [split(["How length matters", "How shape matters"], 5)],
  },
  "4.a": {
    fields: [
      box("Parts of a paddle (optional)", 2),
      tick("Named and pointed out the parts"),
    ],
  },
  "4.b": {
    fields: [
      tick("Sized a paddle for a sitting paddler"),
      tick("Sized a paddle for a kneeling paddler"),
    ],
  },
  "5.a": {
    prompt: "If a canoe tipped right now, what would you have time to do?",
    fields: [
      split(
        [
          "Characteristics most appropriate for canoeing (optional)",
          "Why one must always be worn while paddling",
        ],
        5,
      ),
      tick("Reviewed the characteristics with counselor"),
    ],
  },
  "5.b": {
    fields: [
      tick("Selected the correct size life jacket"),
      tick("Fitted it properly"),
    ],
  },
  "5.c": {
    prompt: "Which of these would you miss most if you were far from shore?",
    fields: [
      grid(
        "Notes for your review (optional)",
        [
          "Sound signal device",
          "Extra paddle",
          "Sponge",
          "Bailer",
          "Bilge pump",
          "Rescue sling",
          "Ropes",
          "Throw bag",
        ],
        [["Why it is important", 1]],
        1.6,
      ),
      tick("Reviewed"),
    ],
  },
  "6": {
    prompt: "What could a summer of sun, sand and rocks do to this equipment?",
    fields: [
      split(
        [
          "Canoes (optional)",
          "Paddles (optional)",
          "Other canoeing equipment (optional)",
        ],
        4,
      ),
      reviewed,
    ],
  },
  "7": { fields: [together] },
  "7.a": {
    fields: [
      tick("Carried the canoe safely"),
      tick("Launched it safely from a dock or shore"),
      tick("If possible: launched it from the other one too"),
    ],
  },
  "7.b": {
    fields: [
      tick("Landed the canoe safely on a dock or shore"),
      tick("If possible: landed it on the other one too"),
      tick("Returned it to its proper storage location"),
    ],
  },
  "7.c": {
    prompt: "Which position puts your weight lower in the canoe?",
    fields: [
      tick("Demonstrated the kneeling position"),
      tick("Demonstrated the sitting position"),
      split(["Proper use of kneeling", "Proper use of sitting"], 4),
    ],
  },
  "7.d": { fields: [tick("Changed places while afloat")] },
  "8": { fields: [together] },
  "8.a": {
    fields: [
      tick("Exited safely in deep water without losing contact"),
      tick("Reentered with the other paddler's help, without capsizing"),
    ],
  },
  "8.b": {
    fields: [
      tick("Performed a controlled capsize safely"),
      tick("Demonstrated how staying with the canoe supports both paddlers"),
    ],
  },
  "8.c": {
    fields: [
      tick("Swam, towed or pushed the swamped canoe 50 feet to shallow water"),
      tick("Emptied it in the shallow water"),
      tick("Reentered it in the shallow water"),
    ],
  },
  "8.d": {
    fields: [
      tick("Checked whether those in the water needed immediate assistance"),
      tick("Emptied the swamped canoe in deep water"),
      tick("Helped the paddlers reenter safely without capsizing"),
    ],
  },
  "8.e": { fields: [tick("Performed the rescue")] },
  "8.f": {
    fields: [
      tick("From shore, laid the line within 3 feet of a swimmer 30 feet away"),
      tick("Showed how to repack the bag"),
    ],
  },
  "9": {
    fields: [
      together,
      tick(
        "Paddled in unison on opposite sides without changing sides, keeping trim and balance",
      ),
    ],
  },
  "9.a": {
    fields: bothEnds(
      "From a standstill, pivoted 180° right, stopped, and pivoted back left, within 2 boat lengths",
    ),
  },
  "9.b": {
    fields: bothEnds(
      "Moved sideways 10 feet and back with draw and pushaway strokes",
    ),
  },
  "9.c": {
    fields: bothEnds(
      "From forward motion, stopped within two boat lengths using the backstroke",
    ),
  },
  "9.d": {
    fields: [
      tick(
        "In the stern, unassisted, paddled straight for 15-20 boat lengths with a steering stroke",
      ),
      tick("Did it on both sides"),
    ],
  },
  "9.e": {
    fields: bothEnds(
      "Moved straight for 15-20 boat lengths, with the stern paddler steering",
    ),
  },
  "9.f": {
    fields: bothEnds(
      "Moving forward, turned 90° right, then left, in 5-10 boat lengths, stern using only the forward stroke",
    ),
  },
  "9.g": {
    fields: bothEnds("Moved backwards in a straight line 3-4 boat lengths"),
  },
  "9.h": {
    fields: bothEnds(
      "Completed the figure of 8, markers 3-4 boat lengths apart, with draw stroke and both sweeps",
    ),
  },
  "10.a": careers(undefined, "10a"),
  "10.b": hobby(),
};
export default plan;
