import {
  box,
  draw,
  line,
  pickedCareer,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const sketches = (technique: string): PlanField[] => [
  draw([`${technique} sketch (optional)`, "Next sketch (optional)"], 120),
  draw(["Next sketch (optional)", "Next sketch (optional)"], 120),
];

const shared = (technique: string): PlanField[] => [
  split(
    [
      `${technique}: how you created it`,
      "Improvements that could be made (optional)",
    ],
    6,
  ),
  tick("Shared the animation with counselor"),
  tick("Discussed any improvements that could be made"),
];

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "When a cartoon character walks across a screen, what are you really looking at?",
    fields: [box("In your own words, animation is", 4)],
  },
  "1.b": {
    prompt: "How could you make a drawing seem to move without electricity?",
    fields: [talk("a brief history of animation", 7)],
  },
  "2": {
    prompt:
      "Pick one move an animated character makes. What would look wrong if it were done badly?",
    fields: [
      {
        kind: "grid",
        label: "Five principles: notes for your talk (optional)",
        rows: 5,
        cols: [
          { name: "Principle", w: 1 },
          { name: "How it makes an animation more believable", w: 2.2 },
        ],
        lines: 2.6,
      },
      tick("Discussed how each of the five makes an animation more believable"),
    ],
  },
  "3": {
    prompt:
      "What do you like working with most: drawings, things you can touch, or a computer?",
    fields: [
      line("Technique 1", "Technique 2"),
      tick("Got counselor's approval for both techniques"),
    ],
  },
  "3.a.1": {
    prompt:
      "What is the first thing your audience will see? What has changed by the end?",
    fields: [
      ...sketches("Technique 1"),
      tick(
        "Planned it using thumbnail sketches and/or layout drawings, on paper or in an animation program",
      ),
    ],
  },
  "3.a.2": { fields: [tick("Created it")] },
  "3.a.3": {
    prompt: "Which few seconds do you like best? Which would you do over?",
    fields: shared("Technique 1"),
  },
  "3.b.1": {
    prompt: "What does this technique need you to decide before you start?",
    fields: [
      ...sketches("Technique 2"),
      tick("Planned it using thumbnail sketches and/or layout drawings"),
    ],
  },
  "3.b.2": { fields: [tick("Created it")] },
  "3.b.3": {
    prompt: "What was easier with this technique? What was harder?",
    fields: shared("Technique 2"),
  },
  "4.a": {
    prompt:
      "Who is the animation there made for? What should they think, feel or do after they see it?",
    fields: [
      line("Studio or business you toured"),
      box("What you learned", 6),
      tick("Toured it in person, via video or via the internet"),
      tick("Shared what you learned with counselor"),
    ],
  },
  "4.b": {
    prompt:
      "What is hard to understand from words alone? Could a moving picture help?",
    fields: [
      split(
        [
          "Making your life more enjoyable (optional)",
          "Making it more productive (optional)",
        ],
        5,
      ),
      tick("Discussed both with counselor"),
    ],
  },
  "5": pickedCareer(),
};
export default plan;
