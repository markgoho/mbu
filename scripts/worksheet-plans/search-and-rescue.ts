import {
  box,
  careers,
  grid,
  hobby,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "Picture a cold, wet night outdoors. What could go wrong?",
    fields: [box("Hazards and risks you are most likely to encounter", 5)],
  },
  "1.b": {
    fields: [
      split(
        [
          "How to eliminate risks",
          "How to reduce risks",
          "How to manage risks",
        ],
        5,
      ),
    ],
  },
  "1.c": {
    prompt: "Which of these would be hardest to treat far from help?",
    fields: [
      grid(
        "Four likely injuries",
        n(4),
        [
          ["Injury", 0.8],
          ["First aid", 2],
        ],
        2.6,
      ),
      tick("Demonstrated first aid for all four"),
    ],
  },
  "2": {
    prompt: "What do you already own that could do more than one job?",
    each: [
      {
        kind: "grid",
        label: "What is in the kit",
        rows: 8,
        cols: [
          { name: "Item", w: 1 },
          { name: "How you could use it", w: 1.8 },
        ],
        lines: 1.4,
      },
      tick("Assembled or inspected the kit, using a checklist"),
    ],
  },
  "3.a": {
    prompt: "If you were late getting back, who would know where to look?",
    fields: [
      grid(
        "How each one helps",
        ["Trip plan", "Buddy system"],
        [
          ["Staying found", 1],
          ["Getting found", 1],
        ],
        4,
      ),
    ],
  },
  "3.b": {
    prompt:
      "Think of one hike, real or made up. How would the plan change between July and January? Between morning and late afternoon?",
    fields: [
      split(
        [
          "How seasonal weather changes affect trip plans",
          "How daily weather changes affect trip plans",
        ],
        5,
      ),
    ],
  },
  "4.a": {
    prompt: "What would make you stand out from everything around you?",
    fields: [
      grid(
        "Why contrast in each one draws attention",
        ["Noise", "Motion", "Light", "Color", "Shape"],
        [["Why it is important", 1]],
        1.8,
      ),
    ],
  },
  "4.b": {
    prompt: "What can the team do that a lost Scout is sure to see or hear?",
    each: [
      split(
        ["Signals to send (optional)", "How to respond to theirs (optional)"],
        3,
      ),
      tick("Discussed and showed how"),
    ],
  },
  "4.c": {
    prompt: "What does the signal tell the team, and what doesn't it?",
    each: [
      box("How a team could respond (optional)", 3),
      tick("Discussed with counselor"),
    ],
  },
  "4.d": {
    prompt: "Which items could be seen or heard from far away?",
    fields: [
      box("Items and how to signal with them (optional)", 4),
      tick("Showed how"),
    ],
  },
  "4.e": { fields: [box("SOS means", 2)] },
  "5": {
    fields: [
      tick(
        "Used a map, a compass, and a GPS device or app that counselor approved",
      ),
    ],
  },
  "5.a": {
    prompt: "Read the edges of the map before the middle. What is there?",
    fields: [
      grid(
        "About your map",
        [
          "Date",
          "Description",
          "Details",
          "Direction",
          "Declination",
          "Distance",
        ],
        [["Your explanation", 1]],
        1.7,
      ),
      tick("Pointed out all six on the map"),
    ],
  },
  "5.b": {
    prompt:
      "Which of these tell you where on the map? Which tells you how high?",
    fields: [
      line("Location you chose (not your home)"),
      line("Altitude", "Latitude", "Longitude"),
    ],
  },
  "5.c": {
    prompt:
      "If you walked straight there, what would you go up, down, through or across?",
    fields: [
      line("Starting location (optional)", "The other location (optional)"),
      line("Bearing (optional)", "Estimated distance", "Estimated hiking time"),
      box("Terrain between the two locations", 3),
      tick("Oriented the map"),
      tick("Took a bearing to another map location"),
    ],
  },
  "5.d": {
    prompt:
      "What on the map would a lost person be likely to notice, follow or stop at?",
    fields: [
      box("Boundaries you could use (optional)", 2),
      tick("Showed a hypothetical place last seen on the map"),
      tick(
        "Pointed out an area that could be used for confinement, with natural or human-made boundaries",
      ),
    ],
  },
  "6.a": {
    prompt:
      "In a patrol, who leads, who plans the food and who looks after the gear? Who would do jobs like those in a search?",
    fields: [
      split(
        [
          "How a local ICS is organized",
          "How it compares with the patrol method",
        ],
        8,
      ),
    ],
  },
  "6.b": {
    prompt: "Who kept track of everything at your last big campout?",
    fields: [split(["ICS at Scouting events", "ICS in Scouting projects"], 6)],
  },
  "6.c": {
    prompt: "Who answers the call when someone is reported missing near you?",
    fields: [
      split(
        [
          "How local agencies work to train for SAR situations",
          "How they work to manage them",
        ],
        6,
      ),
    ],
  },
  "7.a": {
    prompt: "What does the team do before, during and after a search?",
    fields: [box("Official duties of a search and rescue team", 5)],
  },
  "7.b": {
    prompt:
      "How else could a team search or move, besides walking a trail and looking?",
    fields: [
      grid(
        "Four types of search and rescue teams",
        n(4),
        [
          ["Type of team", 1],
          ["Situations where it is used", 1.8],
        ],
        2.2,
      ),
    ],
  },
  "8.a": {
    prompt: "What do you know at the start of each one? What don't you know?",
    fields: [split(["A search is", "A rescue is"], 3)],
  },
  "8.b": {
    prompt: "What kind of proof could you have for each one?",
    fields: [
      split(["Place last seen (PLS) is", "Last known point (LKP) is"], 3),
    ],
  },
  "8.c": {
    prompt:
      "One team finds a footprint and tells nobody. What happens to the search?",
    fields: [box("Why effective communication is important", 4)],
  },
  "8.d": {
    prompt: "Who might hide? Who might keep walking? Who might stay put?",
    fields: [
      grid(
        "Lost person behavior and the search plan",
        ["Young child", "Teenager", "Adult"],
        [
          ["What they are predicted to do", 1],
          ["How that determines the search plan", 1],
        ],
        3.2,
      ),
    ],
  },
  "8.e": {
    prompt: "Who can wait until morning, and who can't?",
    fields: [box("How search urgency affects planning", 4)],
  },
  "8.f": {
    prompt: "What would happen to a footprint if everyone came to look at it?",
    fields: [
      box("Why search clues are important", 3),
      grid(
        "What is done with clues",
        ["Recorded", "Handled", "Preserved"],
        [["How", 1]],
        1.8,
      ),
    ],
  },
  "8.g": {
    fields: [split(["Early-phase searches", "Late-phase searches"], 4)],
  },
  "8.h": {
    prompt:
      "Which of these go looking for the person, and which wait for the person to come?",
    fields: [
      {
        kind: "grid",
        label: "Types of ground searches",
        rows: "children",
        rowHead: "Search",
        cols: [
          { name: "What it is", w: 1.4 },
          { name: "When it is used", w: 1.2 },
        ],
        lines: 2,
      },
    ],
  },
  "9": {
    fields: [
      tick(
        "Did the practice SAR exercise with a team of Scouts, friends or family",
      ),
    ],
  },
  "9.a": {
    prompt:
      "Where could your team search safely and still find it a challenge?",
    fields: [
      line("Scenario (made up, with no real person's details)"),
      tick(
        "Chose a scenario from the merit badge pamphlet, or one that counselor approved",
      ),
    ],
  },
  "9.b": {
    prompt: "What do you want done? How will you do it? Who will do each part?",
    fields: [
      grid(
        "Your Incident Action Plan: you may use these parts, or the official ICS forms",
        [
          "Incident name, date and time period",
          "What the scenario tells you",
          "Objectives",
          "Strategy for the hasty search",
          "Who does which task",
          "How teams will communicate",
          "Medical plan",
          "Safety message",
        ],
        [["Plan", 1]],
        3,
      ),
      tick("Developed an Incident Action Plan for a hasty search"),
    ],
  },
  "9.c": {
    prompt: "What does each letter in PAUSE remind your team to do?",
    fields: [
      grid(
        "Notes for your briefing (optional)",
        [
          "Potential hazards",
          "Safety protocols",
          "Weather considerations",
          "Personal Scout Essentials",
          "Shared Scout Essentials",
          "Required gear",
        ],
        [["What to tell the team", 1]],
        1.8,
      ),
      tick("Conducted the PAUSE briefing before the search began"),
      tick("Confirmed that all required gear was there and worked"),
    ],
  },
  "9.d": {
    fields: [tick("Executed the search with your team")],
  },
  "9.e": {
    prompt: "What would you tell another team before it tried your scenario?",
    fields: [
      grid(
        "Notes from the debriefing (optional)",
        [
          "The search",
          "Problems",
          "Successful tactics",
          "Unsuccessful tactics",
          "Ideas for improvement",
        ],
        [["What the team said", 1]],
        2,
      ),
      tick(
        "Held a team debriefing after the search, using Thorns, Roses, and Buds",
      ),
    ],
  },
  "10.a": careers(undefined, "10a"),
  "10.b": hobby(),
};
export default plan;
