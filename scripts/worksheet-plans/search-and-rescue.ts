import {
  box,
  careers,
  grid,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Which of these could happen to a searcher? Which to the person who is lost? Which to both?",
    fields: [
      {
        kind: "grid",
        label: "First aid and prevention, for searchers and subjects",
        rows: "children",
        rowHead: "Injury or condition",
        cols: [
          { name: "First aid", w: 1.3 },
          { name: "Prevention", w: 1 },
        ],
        lines: 2.6,
      },
      tick("Showed or explained first aid for, and prevention of, all of them"),
    ],
  },
  "1.b": {
    prompt:
      "Picture yourself lost, with night coming on. What would you be glad to have?",
    fields: [
      split(
        [
          "How the Scout Basic Essentials address hazards outdoors",
          "How they help lost Scouts stay safe before rescue",
        ],
        8,
      ),
    ],
  },
  "1.c": {
    prompt:
      "Think of a search on a cold, wet night. What could go wrong for the searchers?",
    fields: [
      {
        kind: "grid",
        label: "Notes for your talk (optional)",
        rows: 6,
        cols: [
          { name: "Safety gear in a field pack", w: 1 },
          { name: "SAR hazard it addresses", w: 1.4 },
        ],
        lines: 1.6,
      },
      tick("Discussed with counselor"),
    ],
  },
  "2.a": {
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
  "2.b": {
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
  "2.c": {
    prompt: "What stands out from far away because it doesn't look natural?",
    fields: [
      {
        kind: "grid",
        label: "Signals a lost Scout could send",
        rows: 5,
        cols: [
          { name: "Signal", w: 1 },
          { name: "How to send it", w: 1.6 },
          { name: "Team it could alert: ground, airborne or water", w: 1.2 },
        ],
        lines: 2,
      },
      tick("Showed how to send signals, as practice only"),
    ],
  },
  "2.d": {
    prompt:
      "Where can you aim so that the flash never reaches a person's eyes, a driver or a real aircraft?",
    fields: [tick("Demonstrated how to use a signaling mirror")],
  },
  "2.e": {
    prompt: "Where does the signal go first? Who hears about it next?",
    fields: [
      split(
        [
          "How a Personal Locator Beacon works",
          "The role of the Air Force Rescue Coordination Center",
        ],
        6,
      ),
    ],
  },
  "3": {
    fields: [
      tick(
        "Used a map, a compass, and a GPS device or app that counselor approved",
      ),
    ],
  },
  "3.a": {
    prompt: "Read the edges of the map before the middle. What is there?",
    fields: [
      grid(
        "The 5 D's of your map",
        [
          "Date",
          "Description",
          "Details",
          "Direction or declination",
          "Distance",
        ],
        [["Your explanation", 1]],
        1.7,
      ),
      tick("Pointed out all five on the map"),
    ],
  },
  "3.b": {
    prompt:
      "Which of these tell you where on the map? Which tells you how high? What units does each use?",
    fields: [
      line("Location you chose (not your home)"),
      line("Altitude", "Latitude", "Longitude"),
      line("US National Grid coordinates"),
      box("How these coordinate systems differ", 4),
    ],
  },
  "3.c": {
    prompt:
      "If you walked straight there, what would you go up, down, through or across?",
    fields: [
      line("Starting location (optional)", "The other location (optional)"),
      line("Bearing", "Estimated distance"),
      box("Terrain between the two locations", 3),
      tick("Oriented the map"),
      tick("Took a bearing to another map location"),
    ],
  },
  "3.d": {
    prompt:
      "What on the map would a lost person be likely to notice, follow or stop at?",
    fields: [
      box("Boundaries you could use (optional)", 2),
      tick("Showed a hypothetical place last seen on the map"),
      tick(
        "Pointed out an area that could be used for containment, with natural or human-made boundaries",
      ),
    ],
  },
  "4.a": {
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
  "4.b": {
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
  "5.a": {
    prompt: "What does the team do before, during and after a search?",
    fields: [box("Official duties of a search and rescue team", 5)],
  },
  "5.b": {
    prompt: "In each place, what makes a person hard to find or hard to reach?",
    fields: [
      grid(
        "How they differ",
        ["Wilderness", "Urban", "Water"],
        [["What is different about this kind of SAR", 1]],
        2.6,
      ),
    ],
  },
  "5.c": {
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
  "6.a": {
    prompt: "What do you know at the start of each one? What don't you know?",
    fields: [split(["A search is", "A rescue is"], 3)],
  },
  "6.b": {
    prompt: "What kind of proof could you have for each one?",
    fields: [
      split(["Place last seen (PLS) is", "Last known point (LKP) is"], 3),
    ],
  },
  "6.c": {
    prompt:
      "One team finds a footprint and tells nobody. What happens to the search?",
    fields: [box("Why effective communication is important", 4)],
  },
  "6.d": {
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
  "6.e": {
    prompt:
      "Which of these happen before teams go out? Which are ways to search? Which are about clues?",
    fields: [
      {
        kind: "grid",
        label: "What each term means",
        rows: "children",
        rowHead: "Term",
        cols: [{ name: "Your explanation", w: 2.4 }],
        lines: 2,
      },
    ],
  },
  "7": {
    fields: [
      tick(
        "Did the practice SAR exercise with a team of Scouts, friends or family",
      ),
    ],
  },
  "7.a": {
    prompt:
      "Where could your team search safely and still find it a challenge?",
    fields: [
      line("Scenario (made up, with no real person's details)"),
      tick(
        "Chose a scenario from the merit badge pamphlet, or one that counselor approved",
      ),
    ],
  },
  "7.b": {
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
  "7.c": {
    prompt: "What does each letter in PAUSE remind your team to do?",
    fields: [
      grid(
        "Notes for your briefing (optional)",
        [
          "Hazards",
          "Safety concerns",
          "Personal Basic Essentials",
          "Shared Basic Essentials",
          "Other gear",
        ],
        [["What to tell the team", 1]],
        1.8,
      ),
      tick("Conducted the PAUSE briefing before the search began"),
      tick("Reviewed all five of these topics in it"),
    ],
  },
  "7.d": {
    fields: [tick("Executed the search with your team")],
  },
  "7.e": {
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
      tick("Held a team debriefing after the search, on all of these topics"),
    ],
  },
  "8.a": careers(undefined, "8a"),
  "8.b": {
    prompt:
      "Which would suit you best: helping after a disaster, in the wilderness or on a ski slope? What would you need to learn first?",
    fields: [
      line(
        "Disaster relief team, wilderness rescue team or ski patrol (8b): your choice",
      ),
      split(["Training needed", "Expenses", "Organizations"], 6),
      talk("short-term and long-term goals", 4, "8b"),
    ],
  },
};
export default plan;
