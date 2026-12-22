import {
  box,
  draw,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  talk,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const blank = (count: number): string[] => Array<string>(count).fill("");
const aspects = [
  "Prevention",
  "Protection",
  "Mitigation",
  "Response",
  "Recovery",
];

/** One of the five family activities: its hazards, proposals and reasons. */
const activityPlan = (i: string): PlanField[] => [
  line(`Activity ${i}`),
  box("Possible hazards", 3),
  grid(
    `Plan for activity ${i}`,
    ["Prevent", "Protect from", "Mitigate", "Respond to", "Recover from"],
    [
      ["What you propose", 1.2],
      ["Reasons", 1],
    ],
    2,
  ),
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
    list: true,
    prompt:
      "Start with the one most likely to happen where you live. What could you do about it today?",
    fields: [
      log(
        "Emergency situations chart",
        n(10),
        [
          { name: "Emergency situation", w: 1.1 },
          ...aspects.map(name => ({ name, w: 1.3 })),
        ],
        4.8,
      ),
      discussed,
    ],
  },
  "2.a": {
    prompt: "Who is at home at 4 p.m. on a Tuesday? Would the plan work then?",
    fields: [
      { kind: "see", id: "Emergency situations chart" },
      split(
        ["Plan for sheltering-in-place", "Plan for evacuation of your home"],
        13,
      ),
      tick("Discussed the situations on the chart at a family meeting"),
      discussed,
    ],
  },
  "2.b": {
    prompt: "Sit on your bed. How would you get out if the door were blocked?",
    fields: [
      box("Your family's plan of escape", 5),
      draw(["Map with a safe meeting place"], 170),
      draw(["Floor plan with escape routes"], 480),
      tick("Practiced the plan with your family"),
      discussed,
    ],
  },
  "2.c": {
    prompt:
      "What does your family use every day that would stop working without power or water?",
    fields: [
      grid(
        "Family disaster kit (optional record)",
        blank(14),
        [
          ["Item", 1.2],
          ["Need and use", 1.7],
          ["Sheltering, evacuation or both", 0.9],
        ],
        1.4,
      ),
      tick("Prepared or inspected the kit, using a checklist"),
      tick("Reviewed the needs and uses with counselor"),
    ],
  },
  "3.a": {
    prompt:
      "Look around from the height of a small child. What can you reach now?",
    fields: [
      line("Building you inspected"),
      grid(
        "Safety hazards you found (optional record)",
        blank(10),
        [
          ["Hazard", 1],
          ["What could be done about it", 1.4],
        ],
        1.5,
      ),
      tick("Inspected it with the help of an adult"),
      tick("Presented the completed checklist and discussed the findings"),
    ],
  },
  "3.b": {
    prompt:
      "Picture something going wrong there. What would be harder than if it happened at home?",
    fields: [
      tick("Counselor approved the five activities"),
      ...n(5).flatMap(activityPlan),
    ],
  },
  "4": {
    prompt: "In each one, what could hurt you if you rushed straight in?",
    each: [box("Notes to practice from (optional)", 3), tick("Showed how")],
  },
  "4.d": {
    fields: [
      box("Notes to practice from (optional)", 3),
      tick("Showed nonswimming rescues from the water"),
      tick("Showed how to rescue someone in an accident on ice"),
    ],
  },
  "5.a": {
    prompt:
      "From high above, what would make you stand out from everything around you?",
    fields: [
      grid(
        "Ways to attract and communicate with aircraft or drones (optional)",
        n(3),
        [["What to do", 1]],
        1.6,
      ),
      tick("Showed three ways"),
    ],
  },
  "5.b": {
    prompt:
      "What do you usually carry on a hike that could be seen or heard from far away?",
    fields: [
      box("Notes to practice from (optional)", 4),
      tick("Showed counselor"),
    ],
  },
  "5.c": {
    prompt: "How is it different to be seen or heard on open water?",
    fields: [
      box("Notes to practice from (optional)", 4),
      tick("Showed counselor"),
    ],
  },
  "6": {
    prompt:
      "How could you test a stretcher before an injured person has to trust it?",
    fields: [
      split(["First way (optional)", "Second way (optional)"], 5),
      tick(
        "Showed two ways to transport an injured person on improvised stretchers, with another person",
      ),
    ],
  },
  "7.a": {
    prompt:
      "At a big fire, who decides what happens next? How does everyone else find out?",
    fields: [
      split(
        [
          "National Incident Management System (NIMS)",
          "Local Incident Command System (ICS)",
        ],
        8,
      ),
    ],
  },
  "7.b": {
    prompt:
      "Who in your community would you expect to be in charge in a disaster?",
    fields: [
      split(
        [
          "How your community and its leaders manage disasters",
          "How they train for disasters",
        ],
        7,
      ),
      discussed,
    ],
  },
  "7.c": {
    prompt: "If your troop were asked to help, who should you report to first?",
    fields: [talk("how a troop can help, using ICS", 5)],
  },
  "8.a": {
    list: true,
    prompt:
      "Which of these jobs could your troop do well today? What would you need to learn for the others?",
    fields: [
      {
        kind: "log",
        id: "Emergency services",
        label: "Emergency services: notes for your talk (optional)",
        rows: "children",
        cols: [
          { name: "Duties", w: 1 },
          { name: "Training needed", w: 1 },
          { name: "Safety precautions", w: 1 },
        ],
        lines: 5,
      },
      discussed,
    ],
  },
  "8.b": {
    prompt:
      "If the call came right now, how would every Scout in your troop find out?",
    fields: [
      box(
        "Your written plan for mobilizing your troop, if it has none yet",
        13,
      ),
      box(
        "Your part in making the plan work, if your troop already has one",
        4,
      ),
      tick("Presented the troop's plan to counselor, if it already has one"),
    ],
  },
  "8.c": {
    prompt:
      "If you were away from home helping for a whole day, what would you miss first?",
    fields: [
      grid(
        "Personal emergency service pack: contents, needs and uses",
        blank(14),
        [
          ["Item", 1],
          ["Need and use", 1.6],
        ],
        1.4,
      ),
      tick("Prepared or inspected the pack, using a checklist"),
      tick("Explained the needs and uses to counselor"),
    ],
  },
  "8.d": {
    prompt: "Which part would you do differently next time?",
    fields: [
      line("Emergency service project"),
      box("What you learned and practiced (optional)", 5),
      tick("Took part in the project"),
      tick("Reviewed it with counselor"),
    ],
  },
  "9": { fields: [tick("Earned")] },
  "10.a": {
    prompt:
      "What would you like to know about this job that you can't look up?",
    fields: [
      line("Person you interviewed", "Their job"),
      split(["How they chose this career", "Their duties"], 5),
      tick("Interviewed them"),
      talk("what you learned, and whether you might be interested", 2),
    ],
  },
  "10.b": threeCareers(2),
  "10.c": hobby(),
};
export default plan;
