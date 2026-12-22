import {
  box,
  draw,
  grid,
  line,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const titleBlock = tick("Filled in all title block information");
const dimensions = tick(
  "Showed dimensions to communicate the actual size of features",
);

/** Shared by 2 and 3. Only 2 asks these two for a bill of materials. */
const architectural: PlanField[] = [
  line("Architectural project and type of drawing"),
  tick("Made a scale drawing using an architect's scale"),
  dimensions,
  tick(
    "Included any important sectional drawings, notes and considerations necessary for construction",
  ),
];
const mechanical: PlanField[] = [
  line("Device or object"),
  tick(
    "Made an orthographic (third-angle) or isometric scale drawing using an engineer's scale",
  ),
  dimensions,
  tick(
    "Included any important sectional drawings, notes and manufacturing considerations",
  ),
];
const electrical: PlanField[] = [
  line("Radio or electronic circuit"),
  tick("Drew a simple schematic using standard drawing symbols"),
  tick(
    "Properly printed a bill of materials with all of the major electrical components",
  ),
];

const plan: WorksheetPlan = {
  "1": {
    after: [
      tick(
        "Formatted two sheets with proper borders and title blocks: one for the manual project, one for the lettering project",
      ),
    ],
  },
  "1.a": {
    prompt:
      "What is the largest thing that has to fit on the sheet? How much room will the title block take?",
    fields: [
      draw(["Manual project (optional)", "Lettering project (optional)"], 200),
      tick("Made a rough sketch for each project drawing"),
      line("Paper size: manual project", "Paper size: lettering project"),
    ],
  },
  "1.b": {
    fields: [
      tick(
        "Filled in all important information in both title blocks, using single-stroke vertical or slant Gothic lettering",
      ),
    ],
  },
  "2": {
    prompt:
      "Could somebody make this from your drawing alone, without asking you anything?",
    fields: [
      {
        kind: "grid",
        label: "Draft of your bill of materials (2, optional)",
        rows: 6,
        cols: [
          { name: "Raw material or component", w: 2 },
          { name: "Quantity", w: 0.7, short: true },
          { name: "Notes", w: 1.5 },
        ],
        lines: 1.5,
      },
      tick(
        "Produced a pencil drawing, as it would be used for manufacturing, on the sheet you formatted",
      ),
      titleBlock,
    ],
  },
  "2.a": {
    fields: [
      ...architectural,
      tick(
        "Properly printed a bill of materials for at least three raw materials or components",
      ),
    ],
  },
  "2.b": {
    fields: [
      ...mechanical,
      tick(
        "Properly printed a bill of materials for at least three raw materials or components",
      ),
    ],
  },
  "2.c": { fields: electrical },
  "3": {
    prompt:
      "Which part of your drawing would you not want to draw by hand twice?",
    fields: [
      tick("Produced a CAD drawing as it would be used in manufacturing"),
      titleBlock,
    ],
  },
  "3.a": { fields: architectural },
  "3.b": { fields: mechanical },
  "3.c": { fields: electrical },
  "4.a": {
    fields: [
      tick(
        "Presented a copy of both drawings (2 and 3) to counselor, in paper or digital format",
      ),
    ],
  },
  "4.b": {
    prompt: "How will somebody holding the new drawing know what changed?",
    fields: [
      box("What the redlines tell you to change (optional)", 3),
      tick("Made the correction from the redline"),
      tick("Identified it on the drawings with a revision marker"),
      tick("Added a revision block"),
    ],
  },
  "5": {
    prompt:
      "Pick one line in each drawing. What would it take to move it on paper? In CAD?",
    fields: [
      split(
        [
          "The manual drawing (2, optional)",
          "The CAD drawing (3, optional)",
          "The corrections (4, optional)",
        ],
        5,
      ),
      box("Benefits of using CAD for requirements 3 and 4", 4),
      line("Software you used (optional)", "Other software options (optional)"),
      tick("Discussed how requirements 2, 3 and 4 differed from each other"),
      tick("Discussed the software you used and other options"),
    ],
  },
  "6": {
    prompt:
      "What did CAD do for you that somebody in that industry would care about?",
    fields: [
      line("Industry"),
      box("Draft of your explanation (optional)", 8),
      tick(
        "Wrote what you consider the most important benefit of CAD in that industry",
      ),
      tick(
        "Used your experience from requirements 2 through 5 to support your opinion",
      ),
      tick(
        "Lettered it in single-stroke slant or vertical Gothic, without a template or lettering guide",
      ),
      tick("Used the sheet you formatted for your lettering project"),
    ],
  },
  "7.a": {
    prompt: "Pick one drawing you see there. Who will look at it next?",
    fields: [
      line("Facility or workplace you visited"),
      box("What you saw (7a, optional)", 4),
      tick("Visited it"),
      tick(
        "Asked to see an example of the work, the different drafting facilities and the tools used",
      ),
    ],
  },
  "7.a.1": {
    fields: [
      split(["How much is manual (7a)", "How much is done using CAD (7a)"], 2),
      split(
        ["Software, if they use CAD (7a)", "How and why it was chosen (7a)"],
        4,
      ),
    ],
  },
  "7.a.2": {
    fields: [
      grid(
        "Drafting at this business (7a)",
        [
          "Drafting services provided",
          "Who uses the designs",
          "How the designs are used",
          "Cooperation within the drafting area (optional)",
          "Cooperation with other areas (optional)",
        ],
        [["What you learned", 1]],
        2.4,
      ),
      tick("Discussed how they cooperate, within the drafting area and beyond"),
    ],
  },
  "7.a.3": {
    fields: [
      split(
        [
          "How important drafting is to the end product or service (7a)",
          "How it contributes to the end product or service (7a)",
        ],
        5,
      ),
    ],
  },
  "7.b": {
    prompt:
      "How could you draw a perfect circle or a square corner without a computer?",
    fields: [
      tick(
        "Found resources on your own, with parent or guardian's permission for any internet use",
      ),
    ],
  },
  "7.b.1": {
    fields: [
      {
        kind: "grid",
        label: "Drafting tools used in the past (7b, optional)",
        rows: 6,
        cols: [
          { name: "Tool", w: 1 },
          { name: "Why it was used", w: 1.3 },
          { name: "How it was used", w: 1.3 },
        ],
        lines: 2,
      },
      {
        kind: "grid",
        label: "Tools still used today (7b)",
        rows: 4,
        cols: [
          { name: "Tool", w: 1 },
          { name: "How its use has changed with new tools", w: 2.2 },
        ],
        lines: 2,
      },
      box("Tools being made obsolete by newer tools (7b, optional)", 3),
      tick("Discussed past, present and obsolete tools with counselor"),
    ],
  },
  "7.b.2": {
    prompt:
      "How would you get a large paper drawing to somebody in another city? Where would you keep a thousand of them?",
    fields: [
      grid(
        "Drawings in the past (7b)",
        [
          "Media types used",
          "How drawings were used",
          "How they were stored",
          "How they were reproduced",
        ],
        [["What you learned", 1]],
        2.2,
      ),
      split(
        [
          "How CAD has changed the media used (7b)",
          "How that affects storage or reproduction (7b, optional)",
        ],
        6,
      ),
      tick("Discussed how the changes affect storage or reproduction"),
    ],
  },
  "7.b.3": {
    prompt:
      "What can you do with a drawing on a screen that you can't do with one on paper?",
    fields: [
      split(
        [
          "New uses for drawings or other outputs, if any (7b, optional)",
          "How new media types are used in the industry today (7b, optional)",
        ],
        6,
      ),
      tick("Discussed both with counselor"),
    ],
  },
  "8": threeCareers(),
};
export default plan;
