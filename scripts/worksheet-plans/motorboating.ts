import {
  box,
  grid,
  log,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Which of these could you see coming, and which could catch you by surprise?",
    fields: [
      grid(
        "What you should do about each hazard",
        [
          "Flammable fuel",
          "Carbon monoxide",
          "Propellers",
          "Collisions",
          "Falls overboard",
          "Capsize",
          "Running aground",
        ],
        [
          ["Anticipate and prevent", 1],
          ["Mitigate and respond", 1],
        ],
        2.4,
      ),
      tick("Discussed these hazards with counselor"),
    ],
  },
  "1.b": {
    prompt:
      "Which of these might someone on a boat not mention until it gets worse?",
    fields: [
      grid(
        "First aid",
        [
          "Hypothermia",
          "Heat reactions",
          "Dehydration",
          "Motion sickness",
          "Bug bites",
          "Blisters",
          "Any other (optional)",
        ],
        [["What to do", 1]],
        2.2,
      ),
    ],
  },
  "1.c": {
    prompt: "Who has to be ready before a motorboat leaves the dock?",
    fields: [
      talk("the Safety Afloat policy", 4),
      box("How it applies to motorboating", 5),
    ],
  },
  "2.a": {
    fields: [tick("Completed the swimmer test before requirement 5")],
  },
  "2.b": {
    prompt:
      "Look at the label inside a PFD, or a picture of one. What does it say it is for?",
    fields: [
      {
        kind: "grid",
        label: "Types of personal flotation devices",
        rows: 5,
        cols: [
          { name: "Type", w: 1 },
          { name: "When it should be used", w: 2 },
        ],
        lines: 2,
      },
      tick("Showed how to choose a PFD"),
      tick("Showed how to fit it properly"),
    ],
  },
  "3.a": {
    prompt:
      "Look at boats, or pictures of them, from behind. How much of each motor can you see?",
    fields: [
      grid(
        "Three kinds of motor",
        ["Inboard", "Outboard", "Inboard/outboard"],
        [
          ["What it is", 1.1],
          ["Uses", 1],
          ["Advantages", 1],
        ],
        3,
      ),
    ],
  },
  "3.b": {
    prompt:
      "Where could fuel vapor collect on a boat? What could slide or fall in a sharp turn?",
    fields: [
      grid(
        "Safety procedures and precautions",
        [
          "Handling fuel",
          "Engine servicing",
          "Equipment storage",
          "Equipment placement",
        ],
        [["Your explanation", 1]],
        2,
      ),
    ],
  },
  "3.c": {
    prompt: "What happens to water when it freezes in a closed space?",
    fields: [
      split(["How to winterize a boat motor", "Why it is necessary"], 6),
    ],
  },
  "3.d": {
    prompt: "What can the person at the wheel not see or hear?",
    fields: [
      grid(
        "Safety procedures and precautions",
        [
          "Swimmers in the water",
          "Skiers in the water",
          "Passenger positions underway",
          "Boat wakes",
        ],
        [["Your explanation", 1]],
        2,
      ),
    ],
  },
  "4.a": {
    prompt:
      "Which items happen before you leave, and which go on all the time you are out?",
    fields: [
      { kind: "see", id: "Safety Afloat for motorboating" },
      tick("Reviewed how each item applies"),
      tick("Included checking the weather before and during time on the water"),
      tick(
        "Included confirming that all required equipment is present and works",
      ),
      tick("Included following a float plan"),
    ],
  },
  "4.b": {
    prompt:
      "What would you want every other boat driver on a busy lake to know?",
    fields: [
      box("Rules or laws that apply in your area or state", 5),
      tick("If your state requires a permit: have one to operate a motorboat"),
      talk("how to find the boating laws of different states", 2.5),
    ],
  },
  "4.c": {
    prompt: "How would the same boat ride feel different in big waves?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Hazards of weather", "Heavy water conditions"],
        [
          ["Effect on safety", 1],
          ["Effect on performance", 1],
        ],
        2.8,
      ),
      discussed,
    ],
  },
  "4.d": {
    prompt: "How would you say each point to a friend who has never boated?",
    fields: [
      log(
        "Safety Afloat for motorboating",
        9,
        [
          { name: "Point", w: 1 },
          { name: "What it means (4d)", w: 1.6 },
          { name: "How it applies to motorboating (4a, optional)", w: 1.6 },
        ],
        2.6,
      ),
      tick("Promised to follow the Safety Afloat guidelines"),
    ],
  },
  "4.e": {
    prompt:
      "Which things on board are there only for when something goes wrong?",
    fields: [
      {
        kind: "grid",
        label: "Equipment required by both state and federal regulations",
        rows: 8,
        cols: [
          { name: "Equipment", w: 1 },
          { name: "How to use it correctly", w: 2 },
        ],
        lines: 1.6,
      },
      tick("Showed the correct use of the equipment"),
    ],
  },
  "4.f": {
    prompt:
      "Where on a boat could the smell of fuel build up? How would it get out?",
    fields: [
      split(["Federal rules", "State rules"], 5),
      box("Why these rules are required", 3),
    ],
  },
  "4.g": {
    prompt:
      "At night, how could you tell which way another boat is heading? In fog, how would you know one was near?",
    fields: [split(["Lights (sight signals)", "Sound signals"], 7)],
  },
  "4.h": {
    prompt: "How would holding on to mud differ from holding on to rocks?",
    fields: [
      {
        kind: "grid",
        label: "Common types of anchors: notes for your talk (optional)",
        rows: 4,
        cols: [
          { name: "Type of anchor", w: 1 },
          { name: "Conditions where it would be preferred", w: 2 },
        ],
        lines: 1.8,
      },
      discussed,
      box("Proper anchoring techniques", 5),
    ],
  },
  "5": {
    fields: [tick("Had your counselor or other adults on board")],
  },
  "5.a": {
    fields: [
      tick("Boarded and assisted others in boarding"),
      tick(
        "Confirmed that all passengers were wearing properly fitted life jackets",
      ),
    ],
  },
  "5.b": {
    fields: [tick("Fueled the boat"), tick("Completed a safety check")],
  },
  "5.c": {
    fields: [
      tick("If equipped: attached the engine cut-off switch link"),
      tick("Safely started the motor"),
      tick("Got underway from dockside or from a beach launch"),
    ],
  },
  "5.d": {
    fields: [
      tick("Ran a course for at least a mile"),
      tick("Showed the procedure for overtaking and passing slower vessels"),
      tick("Showed the procedure for yielding right-of-way"),
      tick("Showed the procedure for passing oncoming traffic"),
      tick("Made turns"),
      tick("Reversed direction"),
      tick("Used navigation aids"),
    ],
  },
  "5.e": {
    fields: [
      tick("Stopped and secured the boat on open water using anchors"),
      tick("Raised and stowed the anchor"),
      tick("Got underway"),
    ],
  },
  "5.f": {
    fields: [
      tick("Landed or docked the boat"),
      tick("Disembarked and assisted others in disembarking"),
    ],
  },
  "5.g": {
    fields: [
      tick("Moored, docked or beached the boat"),
      tick("Secured all gear"),
    ],
  },
  "5.h": {
    fields: [
      tick("Cleating hitch"),
      tick("Bowline"),
      tick("Clove hitch"),
      tick("Anchor bend"),
      tick("Sheet bend"),
    ],
  },
};
export default plan;
