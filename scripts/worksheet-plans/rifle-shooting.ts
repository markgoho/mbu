import {
  box,
  grid,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

/** Requirement 1 without 1.i: the same words in Rifle and Shotgun Shooting. */
export const firearmBasics: WorksheetPlan = {
  "1.a": {
    prompt:
      "Once you let go of something you threw, what can you still control?",
    fields: [
      box("A projectile is", 2),
      split(
        [
          "Why the device needs care and respect",
          "Why it is used only in approved locations",
        ],
        4,
      ),
    ],
  },
  "1.b": {
    prompt:
      "Which rule would you want a new shooter to know before anything else?",
    fields: [
      {
        kind: "grid",
        label: "Basic rules of safe gun handling",
        rows: 4,
        cols: [
          { name: "Rule", w: 1 },
          { name: "What it means", w: 1.4 },
        ],
        lines: 1.8,
      },
    ],
  },
  "1.c": {
    prompt: "What would you say first? Which adult could help?",
    fields: [box("", 4)],
  },
  "1.d": {
    prompt: "What does everyone on a range wear, even people who only watch?",
    fields: [
      grid(
        "Protection",
        ["Eyes", "Hearing"],
        [
          ["Why you need it", 1],
          ["Types", 1],
          ["How to use it", 1],
        ],
        4,
      ),
    ],
  },
  "1.e": {
    prompt:
      "Whose website would you trust for this? How can you tell that it is up to date?",
    fields: [
      grid(
        "Main points of the laws",
        ["Your community", "Your state"],
        [
          ["Owning guns", 1],
          ["Using guns", 1],
        ],
        4,
      ),
    ],
  },
  "1.f": {
    prompt:
      "Who decides how many animals can be hunted in a year? What would they need to know first?",
    fields: [box("", 5)],
  },
  "1.g": {
    fields: [
      {
        kind: "pick",
        items: ["Completed the course", "Obtained a copy of the hunting laws"],
      },
    ],
  },
  "1.g.1": {
    prompt:
      "Pick one animal. What would a hunter have to check before the season starts?",
    fields: [
      split(
        [
          "Main points of the hunting laws",
          "Special laws on guns and ammunition",
        ],
        6,
      ),
    ],
  },
  "1.g.2": {
    prompt: "Which animals on the list have you seen in the wild?",
    fields: [box("Wildlife that can be legally hunted", 5)],
  },
  "1.h": {
    prompt: "What could be on your hands after you shoot?",
    fields: [box("", 4)],
  },
  "1.j": {
    prompt:
      "How can you tell a source that gives facts from one that only wants to sell you something?",
    fields: [
      {
        kind: "grid",
        label: "Notes for your talk (optional)",
        rows: 5,
        cols: [
          { name: "Source", w: 1 },
          { name: "What you could find out from it", w: 1.4 },
        ],
        lines: 1.5,
      },
      discussed,
    ],
  },
};

/** Requirement 3: the same words in both badges. */
export const safeUseCareerOrHobby: PlanEntry = {
  prompt: "Who uses these safety skills at work, or for fun?",
  fields: [
    line("Career or personal hobby"),
    box("How you could apply what you learned", 2),
    split(
      ["Additional training and experience", "Expenses", "Organizations"],
      4,
    ),
    talk("what you learned, and your short-term and long-term goals", 3),
  ],
};

/** Requirement 2's own conditions, whichever option the Scout picks. */
export const supervised = (instructor: "rifle" | "Shotgun"): PlanEntry => ({
  fields: [
    tick(
      `Worked under a certified NRA ${instructor} instructor and a certified range safety officer`,
    ),
    tick(
      "Worked at a nationally authorized camp property or commercial firearm range",
    ),
  ],
});

export const storing = (option: string, gun: string, lines = 5): PlanEntry => ({
  prompt: `What could go wrong if someone put ${gun} away in a hurry?`,
  fields: [
    split(
      [
        `${option}: rules for safe storing`,
        `${option}: rules for safe handling`,
      ],
      lines,
    ),
    tick("Demonstrated the rules for safe storing"),
    tick("Demonstrated the rules for safe handling"),
  ],
});

export const onTheRange = (option: string, gun: string): PlanEntry => ({
  fields: [
    tick(
      `${option}: showed the knowledge, skills and attitude to shoot ${gun} safely`,
    ),
    tick(
      `${option}: showed that you understand and follow range procedures and commands`,
    ),
  ],
});

export const cleaningRules = (option: string, lines = 4): PlanEntry => ({
  prompt: "What has to be checked before any cleaning starts?",
  fields: [
    split(
      [
        `${option}: basic safety rules for cleaning`,
        `${option}: materials needed`,
      ],
      lines,
    ),
  ],
});

export const demonstrated = (option: string): PlanEntry => ({
  fields: [tick(`${option}: demonstrated`)],
});

export const selecting = (
  option: string,
  gun: string,
  lines = 3,
): PlanEntry => ({
  prompt: "If two of them cost the same, how would you choose?",
  fields: [talk(`selecting ${gun} (${option})`, lines)],
});

export const failureToFire = (option: string): PlanEntry => ({
  prompt:
    "A shot doesn't look, sound or feel the way you expected. What don't you know yet?",
  fields: [
    box(`${option}: causes of a failure to fire`, 4),
    grid(
      `${option}: three kinds of failure`,
      ["Misfire", "Hangfire", "Squib fire"],
      [
        ["What it is", 1],
        ["How to prevent it", 1],
        ["What to do if it happens", 1.2],
      ],
      4,
    ),
    tick("Demonstrated the preventive measures for each"),
    tick("Demonstrated the procedures to follow for each"),
  ],
});

/** Parts a to l of the muzzleloading option, the same in both badges. */
export const muzzleloading = (
  path: string,
  option: string,
  gun: "rifle" | "shotgun",
): WorksheetPlan => {
  const aGun = `a muzzleloading ${gun}`;
  const entries: Record<string, PlanEntry> = {
    a: {
      prompt: "How long might it have taken to get ready for a second shot?",
      fields: [talk(`history of the muzzleloading ${gun} (${option})`, 5)],
    },
    b: {
      prompt:
        "Look at a drawing of one. Which parts have you never seen on anything else?",
      fields: [
        {
          kind: "grid",
          label: `${option}: principal parts of ${aGun}`,
          rows: 6,
          cols: [
            { name: "Part", w: 1 },
            { name: "How it functions (optional)", w: 1.8 },
          ],
          lines: 1.6,
        },
        tick("Discussed how they function with counselor"),
      ],
    },
    c: storing(option, aGun),
    d: {
      prompt:
        "Look at a chart of the grades. What changes from one to the next?",
      fields: [
        {
          kind: "grid",
          label: `${option}: grades of black powder`,
          rows: 5,
          cols: [
            { name: "Grade", w: 0.6 },
            { name: "Proper and safe use", w: 2 },
          ],
          lines: 1.6,
        },
      ],
    },
    e: {
      prompt: "What could set black powder off by accident?",
      fields: [talk(`storing black powder safely (${option})`, 3)],
    },
    f: {
      prompt: "What goes into the barrel for one shot?",
      fields: [talk(`components of a load (${option})`, 3)],
    },
    g: {
      prompt:
        "What would you want to know about the barrel before anything goes into it?",
      fields: [
        split(
          [
            `${option}: safe loading procedures`,
            `${option}: accessories used for loading`,
          ],
          6,
        ),
      ],
    },
    h: failureToFire(option),
    i: onTheRange(option, aGun),
    j: cleaningRules(option),
    k: demonstrated(option),
    l: selecting(option, aGun),
  };
  return Object.fromEntries(
    Object.entries(entries).map(([id, entry]) => [`${path}.${id}`, entry]),
  );
};

const fundamentals = (option: string, lines = 1.9): PlanEntry => ({
  prompt: "Stretch out your arm, look at your thumb and breathe. What moves?",
  fields: [
    grid(
      `${option}: the five fundamentals`,
      [
        "Aiming",
        "Breath control",
        "Hold control",
        "Trigger control",
        "Follow-through",
      ],
      [["What it is and how you do it", 1]],
      lines,
    ),
    tick("Demonstrated all five fundamentals"),
  ],
});

const mainParts = (option: string, gun: string): PlanEntry => ({
  prompt: `Look at a drawing of ${gun}. What is each big section for?`,
  fields: [
    grid(
      `${option}: three main parts of ${gun}`,
      n(3),
      [
        ["Part", 1],
        ["How it functions", 2],
      ],
      2.2,
    ),
  ],
});

/** Sights adjusted, or explained where the instructor says so; then groups of five. */
const scoredGroups = (
  option: string,
  groups: string[],
  fired: string,
  coveredBy: string,
): PlanEntry => ({
  fields: [
    {
      kind: "pick",
      items: [
        "Adjusted to center the group",
        "Instructor said not practical: explained how",
      ],
    },
    box(`${option}: how to adjust the sights, if you explain it instead`, 2),
    {
      kind: "grid",
      label: `${option}: lowest-scoring shot in each group (optional record)`,
      rows: 1,
      cols: groups.map(name => ({ name, w: 1, short: true })),
      lines: 1.3,
    },
    tick(fired),
    tick(
      `If you explained instead: all shots in each group can be ${coveredBy}`,
    ),
  ],
});

const five = n(5).map(i => `Group ${i}`);
const three = n(3).map(i => `Group ${i}`);

const plan: WorksheetPlan = {
  ...firearmBasics,
  "1.i": {
    prompt: "Who might know where people near you go to shoot safely?",
    fields: [
      {
        kind: "grid",
        label: "Places in your community",
        rows: 4,
        cols: [
          { name: "Place", w: 1 },
          { name: "How you can join or take part (optional)", w: 1.4 },
        ],
        lines: 1.6,
      },
    ],
  },
  // Option A: modern cartridge
  "2": {
    ...supervised("rifle"),
    optionPages: {
      "2.a": "Modern Cartridge",
      "2.b": "Air Rifle",
      "2.c": "Muzzleloading",
    },
  },
  "2.a.a": mainParts("Option A", "a rifle"),
  "2.a.b": storing("Option A", "a rifle"),
  "2.a.c": {
    prompt:
      "Look at a picture of the flat end of each type. What is different?",
    fields: [
      grid(
        "Option A: two types of cartridges",
        n(2),
        [
          ["Type", 0.8],
          ["Its parts", 1],
          ["How the parts function", 1.6],
        ],
        4,
      ),
    ],
  },
  "2.a.d": {
    prompt:
      "A shot doesn't look, sound or feel the way you expected. What don't you know yet?",
    fields: [
      grid(
        "Option A: three kinds of failure",
        ["Misfire", "Hangfire", "Squib fire"],
        [
          ["What it is", 1],
          ["Procedures to follow", 1.4],
        ],
        3,
      ),
    ],
  },
  "2.a.e": fundamentals("Option A"),
  "2.a.f": onTheRange("Option A", "a rifle"),
  "2.a.g": cleaningRules("Option A"),
  "2.a.h": demonstrated("Option A"),
  "2.a.i": selecting("Option A", "a rifle"),
  "2.a.j": {
    prompt:
      "Your shots land close together but off to one side. What does that tell you?",
    fields: [
      tick(
        "Option A: used a bolt-action .22 rimfire rifle from a benchrest or supported prone position",
      ),
      tick(
        "Option A: fired five groups of three shots at 50 feet, each group touched by a quarter",
      ),
      box("Option A: how to adjust the sights to zero a rifle", 3),
    ],
  },
  "2.a.k": scoredGroups(
    "Option A",
    five,
    "Option A: fired five groups of five shots, every shot at or above the minimum for the target",
    "touched by a quarter",
  ),

  // Option B: air rifle
  "2.b.a": mainParts("Option B", "an air rifle"),
  "2.b.b": storing("Option B", "an air rifle", 4),
  "2.b.c": {
    fields: [
      line("Option B: first type of ammunition", "Option B: second type"),
    ],
  },
  "2.b.d": fundamentals("Option B", 1.6),
  "2.b.e": onTheRange("Option B", "an air rifle"),
  "2.b.f": cleaningRules("Option B", 3),
  "2.b.g": demonstrated("Option B"),
  "2.b.h": selecting("Option B", "an air rifle", 2),
  "2.b.i": {
    fields: [
      {
        kind: "pick",
        items: ["BB gun at 15 feet", "Pellet rifle at 33 feet"],
      },
      tick(
        "Option B: benchrest or supported prone, five groups of three shots, each touched by a quarter",
      ),
    ],
  },
  "2.b.j": scoredGroups(
    "Option B",
    five,
    "Option B: fired five groups of five shots, every shot at or above the minimum for the target",
    "touched by a quarter",
  ),

  // Option C: muzzleloading rifle
  ...muzzleloading("2.c", "Option C", "rifle"),
  "2.c.m": {
    fields: [
      tick(
        "Option C: used a .45 or .50 caliber rifle from a benchrest or supported prone position",
      ),
      tick(
        "Option C: fired three groups of three shots at 50 feet, each covered by the base of the can",
      ),
    ],
  },
  "2.c.n": scoredGroups(
    "Option C",
    three,
    "Option C: fired three groups of five shots at the distance for the target used, every shot at or above its minimum",
    "covered by the base of the can",
  ),

  "3": safeUseCareerOrHobby,
};
export default plan;
