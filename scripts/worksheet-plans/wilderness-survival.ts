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
          ["First aid (optional)", 2],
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
          { name: "How you could use it (optional)", w: 1.8 },
        ],
        lines: 1.4,
      },
      tick("Assembled or inspected the kit, using a checklist"),
      tick("Showed how you could use the items"),
    ],
  },
  "3": {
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
  "4.a": {
    prompt: "Remember a time you felt scared or stuck. What helped?",
    fields: [
      split(["Ways to avoid panic", "Ways to keep morale high"], 4),
      box("Why this is important", 3),
    ],
  },
  "4.b": {
    prompt: "What does your breathing do when you are scared?",
    fields: [box("How to manage hyperventilation", 4)],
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
    prompt: "Would a big shelter or a small one keep you warmer? Why?",
    fields: [
      box("How to build or find survival shelters (in a forest or in snow)", 7),
    ],
  },
  "5.d": {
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
  "7.b": {
    prompt:
      "How is it different to be seen or heard from the air, or on open water?",
    each: [
      split(
        ["Signals to send (optional)", "How to respond to theirs (optional)"],
        3,
      ),
      tick("Discussed and showed how"),
    ],
  },
  "7.c": {
    prompt: "What would you do if you had no service?",
    each: [
      box("Notes to practice from (optional)", 3),
      tick("Discussed and showed how"),
    ],
  },
  "7.d": {
    prompt: "Which items could be seen or heard from far away?",
    fields: [
      box("Items and how to signal with them (optional)", 4),
      tick("Showed how"),
    ],
  },
  "7.e": { fields: [box("SOS means", 2)] },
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
    fields: [
      split(
        [
          "Why eating wild plants is dangerous",
          "Why eating wild animals is dangerous",
        ],
        5,
      ),
    ],
  },
  "10.a": careers(undefined, "10a"),
  "10.b": hobby(),
};
export default plan;
