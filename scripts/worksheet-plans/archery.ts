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
import type {
  Column,
  PlanEntry,
  PlanField,
  WorksheetPlan,
} from "../lib/worksheet-plan.ts";

const SCORECARD = "Scorecard for your round";

const scoreColumns: Column[] = [
  { name: "End or target", w: 1.2, short: true },
  ...n(5).map(i => ({ name: `Arrow ${i}`, w: 1, short: true })),
  { name: "Total", w: 1.1, short: true },
];

/** Requirement 5's own condition, under the option the Scout picks. */
const bowParts = (option: string, bow: string): PlanEntry => ({
  fields: [
    box(`${option}: parts of the ${bow} (optional)`, 4),
    tick(
      `${option}: named and pointed to the parts of the bow you are shooting`,
    ),
  ],
});

const bowCare = (option: string, lines: number): PlanEntry => ({
  prompt: "Where would you never leave a bow? Why?",
  fields: [
    split(
      [`${option}: caring for the bow`, `${option}: storing the bow`],
      lines,
    ),
  ],
});

const elevenSteps = (option: string): PlanEntry => ({
  prompt: "Which steps come before the bowstring moves?",
  fields: [
    grid(
      `${option}: the 11 Steps of Shooting`,
      n(11),
      [
        ["Step", 1],
        ["What you do", 2],
      ],
      1.5,
    ),
    tick(`${option}: demonstrated all 11 steps with the bow you are shooting`),
  ],
});

const singleRound = (option: string, card: PlanField): PlanEntry => ({
  list: true,
  fields: [
    line("Your score (optional)"),
    card,
    tick(
      `${option}: shot a single round with a finger release and made the score`,
    ),
  ],
});

const sixEnds = (option: string, rows: string[]): PlanField => ({
  kind: "grid",
  label: `${option}: scorecard for 30 arrows (optional)`,
  rows,
  cols: [
    ...n(5).map(i => ({ name: `Arrow ${i}`, w: 1, short: true })),
    { name: "Total", w: 1.2, short: true },
  ],
  lines: 1.3,
});

const plan: WorksheetPlan = {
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
    prompt: "Picture a busy range. What could go wrong without each rule?",
    fields: [
      grid(
        "Range safety rules",
        n(5),
        [
          ["Rule", 1],
          ["What it means", 1.4],
        ],
        1.8,
      ),
    ],
  },
  "1.c": {
    prompt: "Why might a whistle work better than a voice on a range?",
    fields: [
      grid(
        "Whistle commands",
        n(4),
        [
          ["Whistle signal", 1],
          ["What everyone does", 2],
        ],
        1.6,
      ),
    ],
  },
  "1.d": {
    prompt: "An arrow comes loose all at once. Who or what is behind it?",
    fields: [
      split(
        ["Removing arrows from the target", "Returning them to your quiver"],
        5,
      ),
    ],
  },
  "1.e": {
    prompt:
      "Whose website would you trust for this? How can you tell that it is up to date?",
    fields: [
      grid(
        "Laws for archery equipment",
        ["Local", "State"],
        [
          ["Owning it", 1],
          ["Using it", 1],
        ],
        3.5,
      ),
    ],
  },
  "2.a": {
    fields: [
      box("Parts of an arrow (optional)", 3),
      tick("Named and pointed to the parts of an arrow"),
    ],
  },
  "2.b": {
    prompt:
      "Look at the tips of a few different arrows. What might each be made to hit?",
    fields: [
      grid(
        "Types of arrows",
        ["1", "2", "3", "4 (optional)"],
        [
          ["Type of arrow", 1],
          ["Description", 2],
        ],
        1.8,
      ),
    ],
  },
  "2.c": {
    fields: [
      line(
        "First material",
        "Second material",
        "Third material",
        "Fourth material",
      ),
    ],
  },
  "2.d.1": { fields: [tick("Made a complete arrow from a bare shaft")] },
  "2.d.2": {
    fields: [
      tick("Inspected the shafts"),
      tick("Prepared and replaced at least three vanes"),
      tick("Prepared and replaced one point"),
      tick("Prepared and replaced one nock"),
    ],
  },
  "2.e": {
    prompt: "Look closely at an arrow. Which part would wear out first?",
    fields: [split(["Caring for arrows", "Storing arrows"], 4)],
  },
  "3.a": {
    prompt: "Which part of you does each one protect, if any?",
    fields: [
      grid(
        "Why and how you use each one",
        ["Tabs", "Arm guards", "Shooting gloves", "Quivers"],
        [
          ["Reasons for using it", 1],
          ["Proper use", 1],
        ],
        2.4,
      ),
      grid(
        "How you look after each one",
        ["Tabs", "Arm guards", "Shooting gloves", "Quivers"],
        [
          ["Care", 1],
          ["Storage", 1],
        ],
        2,
      ),
    ],
  },
  "3.b": {
    prompt: "Which of these would be different for you and for a tall adult?",
    fields: [
      grid(
        "Archery terms",
        ["Draw length", "Draw weight", "Mechanical release", "Barebow"],
        [["What it means", 1]],
        1.6,
      ),
    ],
  },
  "4.a": {
    prompt: "When do archers stop to collect their arrows?",
    fields: [split(["An end is", "A round is"], 3)],
  },
  "4.b": {
    prompt: "Look at a picture of each. Where are the archers standing?",
    fields: [split(["Field archery", "Target archery", "3-D archery"], 4)],
  },
  "4.c": {
    prompt: "Which color is hardest to hit? How should that change its points?",
    fields: [
      {
        kind: "grid",
        label: "Scoring the five-color target",
        rows: 5,
        cols: [
          { name: "Color", w: 1 },
          { name: "Points", w: 1.5 },
        ],
        lines: 1.3,
      },
    ],
  },
  "4.d": {
    prompt: "Put pictures of the two side by side. How do the rings differ?",
    fields: [split(["Black-and-white field target", "Blue indoor target"], 5)],
  },
  // Option A: recurve bow or longbow
  "5": {
    fields: [
      tick(
        "Supervised by a certified USA Archery Level 1 Instructor or certified long-term camp staff member",
      ),
    ],
  },
  // Option B: compound bow
  "5.compound-bow.a": bowParts("Option B", "compound bow"),
  "5.compound-bow.b": bowCare("Option B", 4),
  "5.compound-bow.c": elevenSteps("Option B"),
  "5.compound-bow.d": {
    prompt:
      "Look at a picture of a compound bow. What is pulling on the limbs?",
    fields: [box("Option B: why an archery shop replaces it", 4)],
  },
  "5.compound-bow.e": {
    fields: [
      tick("Option B: located the nocking point"),
      tick("Option B: marked the nocking point on the bowstring"),
    ],
  },
  "5.compound-bow.f.1": singleRound("Option B", {
    kind: "see",
    id: SCORECARD,
  }),
  "5.compound-bow.f.2": {
    fields: [
      sixEnds("Option B", [
        "10 yards, end 1",
        "10 yards, end 2",
        "10 yards, end 3",
        "15 yards, end 1",
        "15 yards, end 2",
        "15 yards, end 3",
      ]),
      tick("Option B: shot 15 arrows in five-arrow ends at 10 yards"),
      tick("Option B: shot 15 arrows in five-arrow ends at 15 yards"),
      tick(
        "Option B: made at least 160 points in all on an 80 cm five-color target, using the 10 scoring regions",
      ),
    ],
  },
  "5.recurve-bow-or-longbow.a": bowParts("Option A", "recurve bow or longbow"),
  "5.recurve-bow-or-longbow.b": bowCare("Option A", 5),
  "5.recurve-bow-or-longbow.c": elevenSteps("Option A"),
  "5.recurve-bow-or-longbow.d": { fields: [tick("Option A: demonstrated")] },
  "5.recurve-bow-or-longbow.e": {
    fields: [
      tick("Option A: located the nocking point with a bow square"),
      tick("Option A: marked the nocking point on the bowstring"),
    ],
  },
  "5.recurve-bow-or-longbow.f.1": singleRound("Option A", {
    kind: "log",
    id: SCORECARD,
    label: `${SCORECARD} (optional)`,
    rows: 14,
    cols: [...scoreColumns, ...scoreColumns],
    lines: 1.6,
  }),
  "5.recurve-bow-or-longbow.f.2": {
    fields: [
      sixEnds(
        "Option A",
        n(6).map(i => `End ${i}`),
      ),
      tick(
        "Option A: shot 30 arrows in five-arrow ends at 10 yards at an 80 cm five-color target",
      ),
      tick("Option A: made at least 150 points, using the 10 scoring regions"),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
