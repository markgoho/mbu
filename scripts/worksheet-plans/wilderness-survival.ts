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
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const kit = (label: string): PlanField => ({
  kind: "grid",
  label,
  rows: 8,
  cols: [
    { name: "Item", w: 1 },
    { name: "How it is used", w: 1.8 },
  ],
  lines: 1.4,
});

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Help could be hours away. Which of these would worry you most, and why?",
    fields: [
      {
        kind: "grid",
        label: "First aid and prevention",
        rows: "children",
        cols: [
          { name: "First aid", w: 1.3 },
          { name: "Prevention", w: 1 },
        ],
        lines: 2.4,
      },
      tick("Showed or explained first aid for, and prevention of, all 13"),
    ],
  },
  "1.b": {
    prompt:
      "Imagine a night outside that you didn't plan. What would you reach for first?",
    fields: [
      {
        kind: "grid",
        label: "Scout Basic Essentials",
        rows: 10,
        cols: [
          { name: "Item", w: 1 },
          { name: "Survival hazard it addresses, and how", w: 1.8 },
        ],
        lines: 2,
      },
      box("Why they are basic to a survival kit", 3),
    ],
  },
  "1.c": {
    prompt:
      "If you didn't come back on time, who would notice first? What would they know?",
    fields: [box("How a trip plan could help", 4)],
  },
  "2": {
    prompt:
      "You have just realized that you are lost. What could hurt you soonest?",
    fields: [
      grid(
        "Seven priorities of survival",
        n(7),
        [
          ["Priority", 1],
          ["Why it is important", 1.8],
        ],
        1.7,
      ),
    ],
  },
  "3": {
    prompt: "Remember a time you felt scared or stuck. What helped?",
    fields: [
      split(["Ways to avoid panic", "Ways to keep morale high"], 4),
      box("Why this is important", 3),
    ],
  },
  "4": {
    prompt: "What do you already own that could do more than one job?",
    fields: [
      kit("Personal first aid kit (optional record)"),
      kit("Personal survival kit (optional record)"),
      tick("Put together a personal first aid kit"),
      tick("Put together a personal survival kit"),
      tick("Showed how items in both kits are used"),
    ],
  },
  "5.a": {
    prompt: "In each place, what would make you colder, hotter or wetter?",
    fields: [
      {
        kind: "grid",
        label: "Steps to survive",
        rows: "children",
        cols: [{ name: "Steps you would take", w: 1 }],
        lines: 4,
      },
    ],
  },
  "5.b": {
    prompt:
      "Which of your clothes would you leave at home on a cold, wet day? Why?",
    fields: [
      split(
        [
          "Extremely hot weather (optional)",
          "Extremely cold weather (optional)",
          "Wet conditions (optional)",
        ],
        5,
      ),
      tick("Showed that you know the proper clothing for all three"),
    ],
  },
  "5.c": {
    prompt: "What might bring an animal into a camp in the first place?",
    fields: [split(["Protection from bears", "Protection from raccoons"], 5)],
  },
  "5.d": {
    prompt: "Would a big shelter or a small one keep you warmer? Why?",
    fields: [
      box("How to build or find survival shelters (in a forest or in snow)", 7),
    ],
  },
  "5.e": {
    prompt:
      "Look around the site first. What is already lying on the ground that you could use?",
    fields: [
      line("Date and place (optional)"),
      box("How you made your shelter (optional)", 3),
      tick(
        "Improvised a natural shelter, with little negative impact on the environment",
      ),
      tick("Spent a night in the shelter"),
    ],
  },
  "6": {
    prompt: "What is the smallest, driest thing you could get burning first?",
    fields: [
      grid(
        "Three fires (optional record)",
        n(3),
        [
          ["Method, other than matches", 1],
          ["What worked, and what didn't", 1.6],
        ],
        2,
      ),
      tick(
        "Built and lit three fires, each by a different method and none with matches",
      ),
    ],
  },
  "7.a": {
    prompt: "What would make a searcher far away look twice?",
    fields: [
      grid(
        "Signals to attract search teams",
        Array<string>(4).fill(""),
        [
          ["Signal and how to send it", 2],
          ["Team it could attract (ground, airborne or water)", 1],
        ],
        2.4,
      ),
      tick("Showed how to send the signals"),
    ],
  },
  "7.b": { fields: [tick("Demonstrated")] },
  "7.c": {
    fields: [
      grid(
        "Notes to practice from (optional)",
        n(5),
        [
          ["Ground-to-air signal", 1],
          ["What it means", 1.6],
        ],
        1.8,
      ),
      tick("Described five signals from memory, and told what they mean"),
    ],
  },
  "8": {
    prompt: "A stream looks clear. What could still be in it?",
    fields: [
      grid(
        "Three ways to treat water (optional)",
        n(3),
        [
          ["Way", 1],
          ["What to do", 1.8],
        ],
        2,
      ),
      tick(
        "Demonstrated three ways to treat water found outdoors for drinking",
      ),
    ],
  },
  "9": {
    prompt: "How sure would you have to be before you ate a plant you found?",
    fields: [split(["Why not wild plants", "Why not wildlife"], 5)],
  },
  "10.a": careers(),
  "10.b": hobby("Hobby or volunteer service"),
};
export default plan;
