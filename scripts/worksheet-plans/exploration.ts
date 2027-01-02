import {
  box,
  careers,
  grid,
  hobby,
  line,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const shared = tick("Shared what you learned with counselor (5)");
const sharedWithUnit = tick(
  "Shared what you learned with counselor and with your unit",
);
const approved = tick(
  "Got permission from parent or guardian, and counselor's approval",
);

/** The steps 6a to 6h, in order. */
const steps = [
  "Objectives",
  "Mission plan, documents and permits",
  "Budget",
  "Equipment and supplies",
  "Communication and transportation",
  "Safety and first aid",
  "Team",
  "Recordkeeping",
];

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Two groups walk the same trail. One is exploring and one is not. What might be different?",
    fields: [
      box("Exploration is", 3),
      grid(
        "How exploration differs from each",
        [
          "Adventure travel",
          "Trekking or hiking",
          "Tour-group trips",
          "Recreational outdoor adventure trips",
        ],
        [["Difference", 1]],
        2,
      ),
    ],
  },
  "1.b": {
    prompt: "In each place, what would you need just to stay alive and safe?",
    fields: [
      grid(
        "How the approach may differ",
        [
          "In the ocean",
          "In space",
          "In a jungle",
          "In a science lab in a city",
        ],
        [["Approach to exploration", 1]],
        2.5,
      ),
    ],
  },
  "2": {
    prompt:
      "Pick a field you are curious about. What did people believe about it before someone went to look?",
    fields: [
      line("Field of study you selected"),
      box(
        "How exploration was important in the development of this field (optional)",
        6,
      ),
      talk("the history of exploration", 4),
    ],
  },
  "3": {
    prompt: "What do we know today only because somebody went to find out?",
    fields: [box("Why it is important to explore", 4)],
  },
  "3.a": {
    prompt: "How could someone else check that a discovery is real?",
    fields: [talk("", 3)],
  },
  "3.b": {
    prompt: "What would be missing from a map or a science book without them?",
    fields: [talk("", 3)],
  },
  "3.c": {
    prompt: "Which would matter more on a bad day: being strong, or what else?",
    fields: [talk("", 3)],
  },
  "4.a": {
    prompt: "What question was this explorer trying to answer?",
    fields: [
      line("Living explorer", "One of the explorer's expeditions"),
      split(
        ["The explorer's objectives (4a)", "What the expedition achieved (4a)"],
        6,
      ),
      tick(
        "Created a short report or presentation on these (the boxes above can be your written report)",
      ),
      sharedWithUnit,
    ],
  },
  "4.b": {
    prompt: "What did the team not expect to find?",
    fields: [
      line("Scientific expedition"),
      split(
        [
          "Mission objectives (4b)",
          "Most interesting or important discoveries (4b)",
        ],
        6,
      ),
      box("How the information helped scientists answer questions (4b)", 4),
      sharedWithUnit,
    ],
  },
  "4.c": {
    prompt:
      "What does a scientist at a lab bench do that a scientist in a forest does too?",
    fields: [
      box("Types of exploration that may take place in a lab (4c)", 5),
      box("How lab and field research and exploration are similar (4c)", 5),
    ],
  },
  "5": { after: [shared] },
  "5.a": {
    prompt:
      "Look at a few projects the organization has helped. What do they have in common?",
    fields: [
      approved,
      line("Organization"),
      box("Type or types of exploration it supports (5a)", 5),
      tick("Visited the organization, in person or online"),
    ],
  },
  "5.b": {
    prompt: "What question are the people there working on right now?",
    fields: [
      approved,
      line("Lab, observatory or other facility"),
      box("Exploration done in this facility (5b)", 5),
      tick("Visited the facility, in person or online"),
    ],
  },
  "6": {
    prompt: "For each step, ask: what could go wrong if a team skipped it?",
    list: true,
    fields: [
      grid(
        "Expedition steps (6)",
        steps,
        [["Why this step is needed", 1]],
        1.8,
      ),
      tick("Discussed each step with counselor"),
    ],
  },
  "7": {
    prompt:
      "What would you like to find out there? Who has to say yes before you go?",
    fields: [approved, line("Area you have not previously explored")],
  },
  "7.a": {
    fields: [
      tick(
        "Made your preparations under the supervision of a trained expedition leader or planner, or another qualified adult experienced in exploration",
      ),
    ],
  },
  "7.b": {
    prompt:
      "Go through the expedition from start to finish. What will you reach for, and what will you need if plans change?",
    fields: [
      {
        kind: "grid",
        label: "Equipment and supplies you will need (7b)",
        rows: 12,
        cols: [
          { name: "Item", w: 1 },
          { name: "Why you chose it (optional)", w: 1.4 },
          { name: "Its value on the expedition (optional)", w: 1.4 },
        ],
        lines: 1.6,
      },
      box("Who should go on the expedition (7b; roles are enough)", 3),
      tick("Used the steps in requirement 6 to guide your preparations"),
      tick(
        "Discussed with counselor each item, why you chose it and its value",
      ),
    ],
  },
  "7.c": {
    prompt: "What is most likely to change between today and the day you go?",
    fields: [
      grid(
        "Your pre-expedition check (7c, optional)",
        steps,
        [
          ["What you found", 1.4],
          ["What is left to do", 1],
        ],
        1.7,
      ),
      {
        kind: "grid",
        label: "Foreseeable hazards (7c, optional)",
        rows: 4,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "How it is addressed", w: 1.8 },
        ],
        lines: 1.6,
      },
      tick("Conducted the check and shared the results with counselor"),
      tick(
        "Walked through the Scouting America SAFE Checklist for your expedition with counselor",
      ),
      tick("Made sure that all foreseeable hazards are adequately addressed"),
    ],
  },
  "8.a": {
    fields: [
      tick("Got permission from parent or guardian"),
      tick(
        "Personally went on the expedition, to an area you had not previously explored",
      ),
      tick(
        "Went under the supervision of your counselor or a counselor-approved qualified person",
      ),
      tick(
        "Used the planning steps from requirement 6 and your preparations from requirement 7",
      ),
    ],
  },
  "8.b": {
    prompt:
      "What did you do, or decide not to do, so that the next visitor would find the place as you did?",
    fields: [
      box("How outdoor ethics promote responsible and mindful adventuring", 4),
      discussed,
      grid(
        "On your expedition (8b)",
        ["Outdoor Code", "Leave No Trace", "Tread Lightly!"],
        [["How you applied its principles", 1]],
        2.7,
      ),
    ],
  },
  "8.c": {
    prompt: "If someone went back next year, what would you want them to know?",
    fields: [
      box("Report, here or on your own paper: your objectives", 3),
      box("Report: findings and observations", 8),
      box("Report: any discoveries", 3),
      box("Report: any problems or adverse events (no names)", 3),
      box(
        "Report: conclusion, with whether you reached your objectives and how",
        5,
      ),
      tick("Included photos"),
      tick(
        "Kept the report to at least one page and no more than three (one page can be photos, graphs, or figures)",
      ),
      tick("Shared and discussed the report with counselor"),
    ],
  },
  "9.a": careers(undefined, "9a"),
  "9.b": hobby(),
};
export default plan;
