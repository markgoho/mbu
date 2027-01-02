import {
  box,
  careers,
  draw,
  grid,
  hobby,
  log,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const aspects = [
  "Prevention",
  "Protection",
  "Mitigation",
  "Response",
  "Recovery",
];

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Remember a time the power went out or a storm came. What do you wish you had asked the day before?",
    fields: [
      grid(
        "Questions to ask yourself: notes for your talk (optional)",
        aspects,
        [["Questions", 1]],
        2.6,
      ),
      discussed,
    ],
  },
  "1.b": {
    prompt:
      "In each group, start with the one most likely to happen where you live. What could you do about it today?",
    list: true,
    fields: [
      log(
        "Emergency management chart",
        ["Home", "Vehicle", "Outdoor", "Community", "Landform", "Weather"],
        [
          { name: "Emergency situation", w: 1.1 },
          ...aspects.map(name => ({ name, w: 1.3 })),
        ],
        6,
      ),
      tick(
        "Showed counselor how families and communities apply the five phases",
      ),
    ],
  },
  "2.a": {
    prompt:
      "Look around from the height of a small child. What can you reach now?",
    fields: [
      split(["Common causes of home injuries", "How to prevent them"], 6),
    ],
  },
  "2.b": {
    prompt: "How close do people stand? Who cleans up, and when?",
    fields: [talk("the dangers of using fireworks")],
  },
  "2.c": {
    prompt: "What in your home gets hot every day?",
    fields: [split(["Common causes of home fires", "How to prevent them"], 6)],
  },
  "2.d": {
    prompt: "Which hazard could your family fix today?",
    fields: [
      {
        kind: "grid",
        label: "Safety hazards you found (optional record)",
        rows: 8,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "What could be done about it", w: 1.4 },
        ],
        lines: 1.5,
      },
      tick("Inspected your home with your family, using a checklist"),
      tick("Reviewed the checklist and findings with counselor"),
    ],
  },
  "2.e": {
    prompt: "Sit on your bed. How would you get out if the door were blocked?",
    fields: [
      draw(
        [
          "Fire-escape plan: exit routes from each room, and a meeting place outside",
        ],
        480,
      ),
      tick("Conducted a fire-escape drill with your family"),
      tick("Reviewed the plan and the drill with counselor"),
    ],
  },
  "2.f": {
    prompt:
      "Which is safer: staying in, or going out? What would change your mind?",
    fields: [
      split(
        ["When to shelter in place (optional)", "When to evacuate (optional)"],
        6,
      ),
      discussed,
    ],
  },
  "2.g": {
    prompt:
      "What does your family use every day that would stop working without power or water?",
    fields: [
      {
        kind: "grid",
        label: "Emergency supplies kit",
        rows: 12,
        cols: [
          { name: "Supplies", w: 1 },
          { name: "How a family would use them in an emergency", w: 1.7 },
        ],
        lines: 1.5,
      },
      tick("Assembled or inspected the kit, using a checklist"),
    ],
  },
  "3": {
    prompt: "In each one, what could hurt you if you rushed straight in?",
    each: [box("Notes to practice from (optional)", 3), tick("Showed how")],
  },
  "3.d": {
    fields: [
      box("Notes to practice from (optional)", 3),
      tick("Showed nonswimming rescues"),
      tick("Showed how to respond to an accident on ice"),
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
  "4.c": {
    prompt: "What would you do if you had no service?",
    each: [
      box("Notes to practice from (optional)", 3),
      tick("Discussed and showed how"),
    ],
  },
  "4.d": {
    prompt:
      "What do you usually carry on a hike that could be seen or heard from far away?",
    fields: [
      box("Items and how to signal with them (optional)", 4),
      tick("Showed how"),
    ],
  },
  "4.e": { fields: [box("SOS means", 2)] },
  "5.a": {
    prompt:
      "At a big fire, who decides what happens next? How does everyone else find out?",
    fields: [
      split(
        [
          "How a local ICS is organized",
          "How it compares with the patrol method",
        ],
        7,
      ),
    ],
  },
  "5.b": {
    prompt: "Who kept track of everything at your last big campout?",
    fields: [split(["ICS at Scouting events", "ICS in Scouting projects"], 6)],
  },
  "5.c": {
    prompt:
      "Who in your community would you expect to be in charge in a disaster?",
    fields: [
      split(
        [
          "How local agencies train together",
          "How they manage emergencies together",
        ],
        6,
      ),
    ],
  },
  "6": { fields: [tick("Earned")] },
  "7.a": careers(undefined, "7a"),
  "7.b": hobby(),
};
export default plan;
