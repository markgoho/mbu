import { box, grid, split, tick } from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const demonstrated = tick("Demonstrated");
const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture the place where you swim most. Which of these could happen there?",
    fields: [
      grid(
        "Notes for your review (optional)",
        [
          "Unfenced residential pools",
          "Nonswimmers entering deep water",
          "Risky behaviors",
          "Medical impairment in the water",
          "Drop-offs",
          "Cold water",
          "Murky water",
          "River currents",
          "Rip currents",
          "Surf",
        ],
        [["How Safe Swim Defense anticipates and deals with it", 1]],
        2,
      ),
      tick("Reviewed with counselor"),
    ],
  },
  "1.b": {
    prompt:
      "Which of these could sneak up on a swimmer who is having a good time?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Hypothermia",
          "Dehydration",
          "Sunburn",
          "Heat exhaustion",
          "Heatstroke",
          "Muscle cramps",
          "Hyperventilation",
          "Spinal injury",
          "Stings and bites",
          "Cuts and scrapes",
        ],
        [
          ["Prevention", 1],
          ["Treatment", 1.2],
        ],
        2,
      ),
      discussed,
    ],
  },
  "2": { fields: [tick("Completed the test")] },
  "3": { each: [demonstrated] },
  "4": {
    fields: [
      tick("Swam 150 yards continuously"),
      tick(
        "Swam elementary backstroke for 50 yards and each other stroke for 25",
      ),
    ],
  },
  "5.a": {
    prompt:
      "What might a frightened person do when someone swims within reach?",
    fields: [
      tick("Reached with an arm or leg"),
      tick("Reached with a suitable object"),
      tick("Threw lines and objects"),
      box("Why not to swim when a reaching or throwing rescue is possible", 2),
      split(
        [
          "Why a rescue swimmer should avoid contact",
          "How a rescue swimmer can avoid contact",
        ],
        3,
      ),
    ],
  },
  "5.b": {
    fields: [tick("Showed it as tender"), tick("Showed it as rescuer")],
  },
  "6.a": { fields: [tick("Floated 3 minutes")] },
  "6.b": { fields: [tick("Floated 5 minutes")] },
  "6.c": {
    fields: [
      tick("Demonstrated the HELP position"),
      tick("Demonstrated the huddle position"),
      split(["Purpose of the HELP position", "Purpose of the huddle"], 2),
    ],
  },
  "6.d": {
    prompt:
      "Remember standing still in a cool pool. What did you feel when you started to move?",
    fields: [box("", 4)],
  },
  "7.a": { fields: [tick("Brought it up")] },
  "7.b": { fields: [tick("Brought it up")] },
  "7.c": { fields: [tick("Did the sequence, then repeated it twice")] },
  "8": {
    fields: [
      tick("Showed a standing headfirst dive"),
      tick("Showed a long shallow dive"),
    ],
  },
  "9": {
    prompt: "How do your knees and ankles feel after a run? After a swim?",
    fields: [
      box("Health benefits of regular aerobic exercise", 4),
      split(
        [
          "Why swimming is favored as fitness exercise (optional)",
          "Why it is favored as therapeutic exercise (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },
};
export default plan;
