import {
  box,
  grid,
  hobby,
  line,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

/** The calls the text names in requirement 3, spelled as it spells them. */
const calls = [
  "First Call",
  "Reveille",
  "Assembly",
  "Mess",
  "Drill",
  "Fatigue",
  "Officers",
  "Recall",
  "Church",
  "Swimming",
  "Fire",
  "Retreat",
  "To the Colors",
  "Call to Quarters",
  "Taps",
];

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Before radios and loudspeakers, how could one person tell a whole camp what to do?",
    fields: [box("A brief history of the bugle", 6)],
  },
  "2.a": {
    prompt:
      "Try just breathing into the instrument. What do you have to do differently to get a note?",
    fields: [
      box("How the bugle makes sound", 3.5),
      tick("Demonstrated how the bugle makes sound"),
      box("How it is related to other brass wind instruments", 3.5),
    ],
  },
  "2.b": {
    prompt:
      "Play the notes you can sound well. Which short pattern could your patrol recognize from across a camp?",
    fields: [
      line("Group activity your call signals"),
      tick("Composed the call for your troop or patrol"),
      tick("Played it before your unit or patrol"),
    ],
  },
  "3": {
    prompt: "Which of these have you heard before? Start with those.",
    fields: [{ kind: "pick", items: calls }, tick("Sounded 10 of these calls")],
  },
  "4": {
    prompt:
      "Put the calls you know in order, from morning to night. Which ones don't belong to a set time?",
    fields: [grid("The calls", calls, [["When it is used", 1]], 1.7)],
  },
  "5": {
    prompt:
      "Look at the instrument after you play it. What is on it or in it that wasn't there before?",
    fields: [split(["Caring for it", "Cleaning it", "Maintaining it"], 7)],
  },
  "6": {
    fields: [
      line("Dates you served (optional)"),
      tick("Served as bugler in your troop for three months"),
    ],
  },
  "7": hobby(),
};
export default plan;
