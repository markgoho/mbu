import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  n,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Think of a scene you remember well. Where was the camera, and what did it do?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Visual storytelling",
          "Rhythm",
          "180-axis rule",
          "Camera movement",
          "Framing and composition of shots",
          "Lens selection",
        ],
        [["What it does for a motion picture", 1]],
        2.4,
      ),
      tick("Discussed all six with counselor"),
      tick("Demonstrated the proper elements of a good motion picture"),
    ],
  },
  "2.a": {
    prompt:
      "Close your eyes and play the opening of your film. What do you see first?",
    fields: [
      box("Your treatment, in three or four paragraphs", 28),
      tick("Shared and discussed it with counselor"),
    ],
  },
  "2.b": {
    prompt:
      "If nobody could hear your film, which pictures would they need to follow the story?",
    fields: [
      draw(
        ["Storyboard: opening shot (optional)", "Next shot (optional)"],
        125,
      ),
      draw(["Next shot (optional)", "Next shot (optional)"], 125),
      draw(["Next shot (optional)", "Next shot (optional)"], 125),
      tick("Prepared a storyboard for your motion picture"),
    ],
  },
  "2.c": { each: [tick("Demonstrated")] },
  "2.d": {
    prompt:
      "Who will watch it? What do you want them to feel, or be able to do, at the end?",
    fields: [
      box("Your treatment and plan, with the shooting techniques to use", 9),
      tick("Started with a treatment for this program"),
    ],
    after: [
      tick(
        "Presented the program you picked to a pack, troop, class or other approved group",
      ),
    ],
  },
  "2.d.1": {
    fields: [
      tick("Filmed a court of honor"),
      tick("Showed the film to an audience"),
    ],
  },
  "2.d.2": {
    fields: [
      tick(
        "Created a short feature of your own design, using the techniques you learned",
      ),
    ],
  },
  "2.d.3": {
    fields: [
      line("Scouting skill it teaches"),
      tick("Shot a vignette that could be used to train a new Scout"),
    ],
  },
  "3.a": {
    prompt: "Pick one person at work. Who is waiting for them to finish?",
    fields: [
      tick("Got permission from parent or guardian"),
      tick("Got counselor's approval"),
      line("Film set or studio you visited"),
      box("How production work is done there (optional)", 5),
      tick("Visited it and watched how production work is done"),
    ],
  },
  "3.b": {
    prompt:
      "Compare a wide shot and a close shot taken from the same spot. What had to change?",
    fields: [
      box("The elements of the zoom lens", 5),
      grid(
        "Three important parts of the zoom lens (3b)",
        n(3),
        [
          ["Part", 1],
          ["Your explanation", 2.2],
        ],
        2.4,
      ),
    ],
  },
  "4.a": careers(),
  "4.b": hobby(),
};
export default plan;
