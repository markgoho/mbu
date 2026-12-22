import {
  box,
  careers,
  draw,
  grid,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What do you think happened to a forest fire 300 years ago? What would happen to it today?",
    fields: [
      grid(
        "History in the United States",
        ["Wildland fire", "Suppression", "Prevention", "Management"],
        [["What you found", 1]],
        3,
      ),
      discussed,
    ],
  },
  "2": {
    prompt:
      "Which of these harms would you see the day after a fire? Which might take years to show?",
    fields: [
      {
        kind: "grid",
        label: "Acres burned in the United States",
        rows: 3,
        cols: [
          { name: "Year", w: 1, short: true },
          { name: "Acres burned that year", w: 2, short: true },
        ],
        lines: 1.5,
      },
      {
        kind: "grid",
        label: "Negative impacts of wildfire",
        rows: "children",
        rowHead: "Wildfire's impact on",
        cols: [{ name: "What you found", w: 2.2 }],
        lines: 2.6,
      },
      discussed,
    ],
  },
  "3": {
    prompt: "What does fire remove? What can grow or move in afterward?",
    fields: [
      {
        kind: "grid",
        label: "Notes for your talk (optional)",
        rows: "children",
        rowHead: "Purpose",
        cols: [{ name: "How prescribed fire is used for it", w: 2.2 }],
        lines: 2.4,
      },
      discussed,
    ],
  },
  "4.a.1": {
    prompt: "Which causes start with people, and which don't?",
    fields: [talk("the main causes of wildfire in the United States", 4)],
  },
  "4.a.2": {
    prompt:
      "What gets hot, makes sparks or burns, at home and on a campout? When is it risky?",
    fields: [
      split(["In your community (optional)", "On unit outings (optional)"], 5),
      discussed,
    ],
  },
  "4.b.1": {
    prompt:
      "Where have you seen buildings right next to woods, brush or grass?",
    fields: [talk("the wildland-urban interface", 4)],
  },
  "4.b.2": {
    prompt:
      "Look at a building from the roof down to the ground. Where could a blowing ember land and start a fire?",
    fields: [
      split(
        [
          "Defensible space (optional)",
          "Protecting homes (optional)",
          "Protecting communities (optional)",
        ],
        6,
      ),
      discussed,
    ],
  },
  "5.a": {
    prompt:
      "Think of a dry, windy day and a damp, still one. How would a fire act on each?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Weather", "Topography", "Fuel"],
        [["Examples of how it influences a wildland fire", 1]],
        2.8,
      ),
      tick(
        "Discussed the fire environment, with examples for weather, topography and fuel",
      ),
    ],
  },
  "5.b": {
    prompt: "What do water, dirt and a bare strip of ground each take away?",
    fields: [
      grid(
        "Suppressing a wildfire",
        ["Heat", "Fuel", "Oxygen"],
        [["How removing it suppresses the fire", 1]],
        2,
      ),
    ],
  },
  "5.c": {
    prompt: "Which way is the wind blowing? Which side moves the fastest?",
    fields: [
      draw(["The parts of a wildfire, labeled (you may use this in 7a)"], 220),
    ],
  },
  "6.a": {
    prompt:
      "What protects a firefighter from head to foot? What do they carry in case they are trapped?",
    fields: [
      {
        kind: "grid",
        label: "Notes for your talk (optional)",
        rows: 8,
        cols: [
          { name: "Protective equipment", w: 1 },
          { name: "Its use", w: 1.8 },
        ],
        lines: 1.5,
      },
      discussed,
    ],
  },
  "6.b.1": {
    prompt:
      "Which orders are about the fire, which about staying safe and which about working as a team?",
    fields: [
      grid(
        "The 10 Orders, in a few words (optional)",
        n(10),
        [
          ["Order", 1],
          ["Why it matters", 1],
        ],
        1.6,
      ),
      tick(
        "Discussed all 10, and why each matters for personal safety and situational awareness",
      ),
    ],
  },
  "6.b.2": {
    prompt: "Which of these could sneak up on a crew that is busy working?",
    fields: [
      grid(
        "The 18 Situations, in a few words (optional)",
        n(18),
        [
          ["Situation", 1],
          ["Why to watch out", 1],
        ],
        1.6,
      ),
      tick(
        "Discussed all 18, and why each matters for personal safety and situational awareness",
      ),
    ],
  },
  "6.b.3": {
    prompt:
      "What could happen to a crew that had three of these but not the fourth?",
    fields: [
      grid(
        "LCES: notes for your talk (optional)",
        ["Lookouts", "Communication", "Escape routes", "Safety zones"],
        [["Why it is important", 1]],
        1.8,
      ),
      tick(
        "Discussed all four, and why they matter for personal safety and situational awareness",
      ),
    ],
  },
  "7.a": {
    prompt:
      "Is the fire big or small, fast or slow? How close could a crew safely work?",
    fields: [
      {
        kind: "grid",
        label: "When you would use each tactic",
        rows: "children",
        rowHead: "Tactic",
        cols: [{ name: "Conditions", w: 2.2 }],
        lines: 2.6,
      },
      tick(
        "Used your diagram from 5c or a map of a wildfire, and tokens for the firefighting resources",
      ),
      tick("Demonstrated all six tactics, alone or with a small team"),
    ],
  },
  "7.b": {
    prompt:
      "Who is in charge of the whole incident? Who reports straight to that person?",
    fields: [
      draw(["Diagram of the Incident Command System"], 250),
      {
        kind: "grid",
        label: "Command Staff and General Staff positions",
        rows: 8,
        cols: [
          { name: "Position", w: 1 },
          { name: "Responsibilities on a wildfire incident", w: 2 },
        ],
        lines: 1.9,
      },
      tick("Explained the responsibilities, alone or with your team"),
    ],
  },
  "8.a": {
    prompt:
      "What will protect your eyes, hands and feet? How much room do you need around you before you swing a tool?",
    fields: [
      line(
        "First tool (optional)",
        "Second tool (optional)",
        "Third tool (optional)",
      ),
      tick(
        "Demonstrated the use of three hand tools unique to wildland fire suppression",
      ),
      tick("Used one of them to demonstrate how to construct a fireline"),
    ],
  },
  "8.b": {
    prompt: "What could help a crew that is far from a road or a fire hydrant?",
    fields: [
      grid(
        "Seven other resources and how they are used",
        n(7),
        [
          ["Tool, equipment or apparatus", 1],
          ["How it is used", 1.6],
        ],
        1.8,
      ),
      tick("Discussed seven, and explained how they are used"),
    ],
  },
  "9.a": {
    prompt:
      "If a fire started here on a hot, windy day, how would people get out and crews get in?",
    fields: [
      line("9a: wildland area you are familiar with"),
      draw(
        [
          "9a: map with available resources, water supplies, natural and manmade barriers, and access",
        ],
        290,
      ),
      grid(
        "9a: fire readiness plan (no names or private details)",
        [
          "Fuel loads",
          "Available fire apparatus",
          "Structure protection needs",
          "Values at risk",
          "Medical considerations",
          "Evacuation considerations",
          "Potential fire suppression tactics",
        ],
        [["Your plan", 1]],
        3,
      ),
    ],
  },
  "9.b": {
    prompt:
      "Which adult can help you set up the visit and go with you? What do you most want to ask?",
    fields: [
      line("9b: official's job (optional; no name)"),
      grid(
        "9b: wildland fire in your area (optional)",
        ["Causes", "Types", "Prime fire season(s)"],
        [["Notes from your discussion", 1]],
        2.4,
      ),
      line("9b: agency responsible for wildland fire suppression in your area"),
      tick(
        "Visited with a state or federal forestry official or your local fire warden",
      ),
      tick("Discussed the causes, types and prime season(s) with them"),
      tick("Discussed what you learned with counselor"),
    ],
  },
  "9.c": {
    prompt:
      "Walk around the building with an adult. What could burn? What touches the walls or hangs over the roof?",
    fields: [
      line("9c: kind of building (no address)"),
      {
        kind: "grid",
        label: "9c: potential risks and fire hazards (keep private)",
        rows: 7,
        cols: [
          { name: "Part of the building or land", w: 1 },
          { name: "Risk or fire hazard", w: 1.6 },
        ],
        lines: 1.6,
      },
      box("9c: project you did (optional)", 2),
      tick(
        "Conducted a Firewise assessment of a home or building in the wildland-urban interface",
      ),
      tick(
        "With counselor's approval, completed a project to reduce wildfire risk and make the building better prepared",
      ),
      box(
        "9c: report on what you did and learned from the assessment and project (no address or names)",
        9,
      ),
    ],
  },
  "9.d": {
    prompt:
      "Which adult can help you set up the meeting and go with you? Who most needs to hear your message?",
    fields: [
      box("9d: fire prevention efforts in your community", 4),
      line("9d: skit, video or billboard concept?"),
      box("9d: plan for your message (optional)", 4),
      tick("Met with a Fire Prevention Specialist or a local fire official"),
      tick("Prepared a fire prevention message from what you learned"),
      tick(
        "Shared it with counselor, and with your troop or another group counselor approved",
      ),
    ],
  },
  "9.e": {
    prompt:
      "Which adult can help you set up the meeting and go with you? Which month would you ask about first?",
    fields: [
      split(
        [
          "9e: fire weather concerns in your area (optional)",
          "9e: typical fire seasons there (optional)",
        ],
        4,
      ),
      split(
        [
          "9e: conditions for a Fire Weather Watch (optional)",
          "9e: conditions for a Red Flag Warning (optional)",
        ],
        4,
      ),
      tick("Met with a meteorologist or someone familiar with fire weather"),
      tick(
        "Discussed fire weather concerns, typical fire seasons, and the conditions for a watch or a warning",
      ),
      tick("Discussed what you learned with counselor"),
    ],
  },
  "10": {
    prompt:
      "What was the weather like in the days before? What did people know, and when did they know it?",
    fields: [
      line("Fire incident", "Place and year (optional)"),
      grid(
        "What you found",
        [
          "Conditions that led to it",
          "How it was managed",
          "How it could have been prevented",
          "Lessons learned",
          "How it affected future suppression policy or tactics",
        ],
        [["Findings", 1]],
        3.2,
      ),
      tick(
        "Discussed it with counselor, your troop or a group counselor approved",
      ),
    ],
  },
  "11": careers(),
};
export default plan;
