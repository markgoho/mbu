import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

/** The official text gives 4c and 4d the same steps. */
const electronicLayout: PlanField[] = [
  tick("Created a layout in electronic form"),
  tick(
    "Downloaded it to the press or printer or, if there was no electronic interface, printed and scanned a paper copy",
  ),
];

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Find something printed that is not a flat sheet of paper. How might the image have gotten there?",
    fields: [
      grid(
        "Printing processes: notes for your talk (optional)",
        [
          "Offset lithography",
          "Screen printing",
          "Electronic/digital",
          "Relief",
          "Gravure",
        ],
        [["How it works", 1]],
        2.6,
      ),
      grid(
        "Samples, if you collect them",
        n(3),
        [
          ["Product", 1],
          ["Printing process used", 1],
        ],
        1.5,
      ),
      draw(["Diagram for 1, if you draw instead", "Another diagram"], 135),
      tick(
        "Collected samples of three products, each produced using a different process, or drew diagrams",
      ),
      tick("Reviewed all five processes with counselor"),
    ],
  },
  "2": {
    prompt:
      "Look very closely at a picture in a book or magazine, then from across the room. What changes?",
    fields: [
      grid(
        "Three kinds of artwork",
        ["Continuous tone", "Line", "Halftone"],
        [["How it differs from the other two", 1]],
        2.4,
      ),
      box("How digital images can be created and/or stored in a computer", 5),
    ],
  },
  "3": {
    prompt: "Who will see your piece, and from how far away?",
    fields: [
      line("What you are designing"),
      draw(["Sketch of your design (optional)"], 180),
      split(
        [
          "Why you chose the typeface or typefaces",
          "Why you arranged the elements this way",
        ],
        5,
      ),
      box("The printing process best suited to your design, and why", 3),
      split(
        [
          "Hardware for output, if desktop publishing is available",
          "Software, if desktop publishing is available",
        ],
        3,
      ),
      tick("Designed the printed piece"),
    ],
  },
  "4": {
    prompt:
      "Which parts of the equipment move, get hot or are sharp? Who will show you how to use it safely?",
    fields: [tick("Used the design you created for requirement 3")],
  },
  "4.a": {
    fields: [
      tick("Made a layout"),
      tick("Produced a plate using a process approved by counselor"),
      tick("Ran the plate and printed at least two copies"),
    ],
  },
  "4.b": {
    fields: [
      tick("Prepared a screen"),
      tick(
        "Made a hand-cut or photographic stencil and attached it to the screen",
      ),
      tick("Masked the screen and printed at least two copies"),
    ],
  },
  "4.c": {
    fields: [
      ...electronicLayout,
      tick("Printed two copies by digital printing"),
    ],
  },
  "4.d": {
    fields: [
      ...electronicLayout,
      tick("Printed two copies by relief printing"),
    ],
  },
  "5.a": {
    prompt:
      "What happened after printing to a notepad? To a page in a ring binder?",
    fields: [
      grid(
        "Finishing operations: notes for your talk (optional)",
        ["Padding", "Drilling", "Cutting", "Trimming"],
        [["What it does to the printed piece", 1]],
        2,
      ),
      tick("Discussed all four with counselor"),
    ],
  },
  "5.b": {
    prompt: "Open a few books and booklets. What holds the pages in?",
    fields: [
      grid(
        "Types of binding",
        ["Perfect", "Spiral", "Plastic comb", "Saddle stitch", "Case"],
        [["Example you collected, described or identified", 1]],
        1.8,
      ),
    ],
  },
  "6": {
    prompt:
      "What have you wondered about how printed things get made, or how people learn to make them?",
    after: [box("Highlights of your visit (6)", 7)],
  },
  "6.a": {
    fields: [
      line("Newspaper printing plant"),
      tick("Visited the plant"),
      tick("Followed a story from the editor to the press"),
    ],
  },
  "6.b": {
    fields: [
      line("Printing facility"),
      tick("Visited a retail, commercial or in-plant facility"),
      tick("Followed a project from beginning to end"),
    ],
  },
  "6.c": {
    fields: [
      line("School"),
      split(["Courses available (6c)", "Prerequisites (6c)"], 5),
      tick("Visited its graphic arts program"),
    ],
  },
  "6.d": {
    prompt:
      "What can you print or save without giving a site your name or email?",
    fields: [
      tick("Got permission from parent or guardian"),
      line("Website 1", "Website 2", "Website 3"),
      tick(
        "Visited three websites of graphic arts professional organizations and/or printing-related companies",
      ),
      tick(
        "Printed out or downloaded product or service information from two of them",
      ),
    ],
  },
  "7.a": careers(undefined, "7a"),
  "7.b": hobby(),
};
export default plan;
