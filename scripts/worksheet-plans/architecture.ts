import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const notes = (option: string): PlanField => ({
  kind: "grid",
  label: `Notes from your meeting (${option}, optional)`,
  rows: 4,
  cols: [
    { name: "Building material", w: 1 },
    { name: "Why it was selected", w: 1.4 },
    { name: "How it is attached to other parts", w: 1.4 },
  ],
  lines: 2,
});
const permission = tick(
  "Got permission and approval from parent or guardian, and from counselor",
);

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Look at the roofs, windows and doors. Which buildings look as if they were built around the same time?",
    fields: [
      {
        kind: "grid",
        label: "Buildings in your community",
        rows: 9,
        cols: [
          { name: "Type of building", w: 1 },
          {
            name: "Period of history or style, if you could identify one",
            w: 1.5,
          },
        ],
        lines: 1.6,
      },
      draw(["The building you most admire"], 230),
      tick("Toured your community"),
    ],
  },
  "1.b": {
    prompt:
      "What could people do after it was built that they could not do before? What do buildings today borrow from it?",
    fields: [
      line("Historical architectural achievement"),
      box("How it has influenced the world today", 7),
      tick("If you used the internet: had parent or guardian's permission"),
      tick("Told counselor what you learned"),
    ],
  },
  "2.a": {
    prompt:
      "What does a building use up every day? What could its design do about that?",
    fields: [
      grid(
        "Three features typical of green buildings",
        n(3),
        [["Feature", 1]],
        1.8,
      ),
      talk("what sustainable architecture means", 3),
    ],
  },
  "2.b": {
    prompt:
      "Pick one material in a building you know. Where did it come from? What happens to it if the building comes down?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Renewable building materials", "Recycled building materials"],
        [
          ["What the term means", 1],
          ["How they can be used in construction", 1],
        ],
        3.5,
      ),
      tick(
        "Discussed the difference, and how each can be used, with counselor",
      ),
    ],
  },
  "2.c": {
    prompt:
      "Picture one building moved to a very different place. What would no longer fit?",
    fields: [
      split(
        [
          "Architecture and its surrounding environment (optional)",
          "Architecture and the community (optional)",
        ],
        4,
      ),
      tick("Discussed both with counselor"),
    ],
  },
  "2.d": {
    prompt:
      "Think of a building that is empty or has changed its use. What about it is still good?",
    fields: [talk("how entire buildings can be reused", 3)],
  },
  "3.a": {
    prompt: "Pick one spot where two materials meet. What keeps them together?",
    fields: [
      permission,
      tick("Met with the architect"),
      tick(
        "Asked to see the scale model of a building and the drawings a builder would use",
      ),
      notes("3a"),
      tick("Discussed why the different building materials were selected"),
      tick(
        "Looked at the details in the drawings and the model to see how materials and components are attached",
      ),
    ],
  },
  "3.b": {
    prompt:
      "Before you go, what has the site manager told you to wear and do? Once there, which parts will be hidden when the building is finished?",
    fields: [
      permission,
      tick(
        "Got permission from the architect and the construction site manager",
      ),
      tick("Asked the architect to bring the drawings the builder uses"),
      tick("Met with the architect at the construction site"),
      tick("Wore a hard hat, protective eyewear and proper footwear"),
      tick(
        "Followed the site manager's directions and all the safety procedures, and stayed with the architect or site manager",
      ),
      notes("3b"),
      tick(
        "At the site: discussed why materials were selected and how materials and components are attached",
      ),
    ],
  },
  "3.c": {
    prompt:
      "What will people do there first when they arrive? What has to be close to what?",
    fields: [
      line("Type of client (no name or address)", "Home or business building"),
      tick(
        "Interviewed the person and found out the requirements for the design",
      ),
      box("Your program (3c): list of requirements for the project", 5),
      split(
        [
          "Your program (3c): functions of the building and site",
          "Your program (3c): how the functions relate to one another",
        ],
        5,
      ),
      box("Your program (3c): goals of the project", 3),
    ],
  },
  "4": {
    prompt:
      "Before you draw, turn your longest wall into inches on paper. Will it fit? What will you measure twice?",
    fields: [
      tick("Measured the room"),
      draw(
        [
          "Floor plan: 1/4 inch = 1 foot. If the room does not fit here, use a larger sheet. Keep private if it shows a home.",
        ],
        430,
      ),
      tick(
        "Drew the plan accurately to that scale, with the walls, doors, closets, windows and any built-in furniture or cabinets",
      ),
      tick(
        "Neatly labeled the drawing with your name, the date, what room you drew and the scale",
      ),
    ],
  },
  "5.a": careers(undefined, "5a"),
  "5.b": hobby(),
};
export default plan;
