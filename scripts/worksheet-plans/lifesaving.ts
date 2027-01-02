import {
  box,
  careers,
  grid,
  hobby,
  line,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const spoke = tick("Spoke to the subject");
const approach = tick("Used a proper entry and a strong approach stroke");
const completed = tick("Completed the rescue");

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Think of a troop swim you went to. What was set up before anyone got in?",
    fields: [
      {
        kind: "talk",
        label: "Notes for your review",
        lines: 7,
        done: "Reviewed with counselor",
      },
    ],
  },
  "2.a": { fields: [tick("Earned")] },
  "2.b": {
    fields: [
      tick("Swam 400 yards continuously"),
      tick("Swam each of the four strokes for at least 50 continuous yards"),
    ],
  },
  "3.a": {
    prompt: "Which of these is closest to where you live or swim?",
    fields: [
      grid(
        "Common drowning situations",
        [
          "Unfenced residential pools",
          "Drop-offs",
          "River currents",
          "Rip currents",
          "Medical emergencies",
        ],
        [["How to avoid it", 1]],
        2,
      ),
    ],
  },
  "3.b": {
    prompt: "Would everyone in trouble be able to call out? Why or why not?",
    fields: [box("", 4)],
  },
  "3.c": {
    prompt: "Which rescue puts the rescuer in the least danger?",
    fields: [box("The methods, in order", 4)],
  },
  "3.d": {
    prompt: "How would the same rescue change from a pool to a river?",
    fields: [split(["The setting", "The condition of the person"], 4)],
  },
  "3.e": {
    prompt: "What could turn one person in trouble into two?",
    fields: [box("", 4)],
  },
  "4": {
    fields: [line("Items you used (optional)"), tick("Demonstrated")],
  },
  "5": {
    fields: [
      line("Items you used (optional)"),
      tick("Demonstrated throwing rescues"),
      tick("Placed an aid within reach of a practice victim at 25 feet"),
    ],
  },
  "6": {
    prompt: "What took the most time in the rescue? What went smoothly?",
    fields: [
      tick("Got counselor's approval"),
      { kind: "pick", items: ["Viewed in person", "Viewed on video"] },
      split(
        [
          "How effectively it was performed (optional)",
          "How efficiently it was performed (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },
  "7": {
    prompt: "What is within reach at your pool or lake that you could take?",
    fields: [
      split(
        ["Items that can be used as aids", "Why buoyant aids are preferred"],
        6,
      ),
    ],
  },
  "8": {
    fields: [line("The two buoyant aids you used (optional)")],
  },
  "8.a": {
    fields: [
      approach,
      spoke,
      tick("Presented and released the aid, then swam at a safe distance"),
    ],
  },
  "8.b": {
    fields: [
      approach,
      spoke,
      tick("Presented the other aid and towed the subject to safety"),
    ],
  },
  "9": {
    prompt: "How do wet jeans feel compared with dry ones?",
    fields: [
      talk("when to remove heavy clothing", 3),
      tick("Removed street clothes in 20 seconds or less"),
      tick("Entered the water and approached the subject"),
      spoke,
      tick("Towed the subject to safety with a nonbuoyant aid"),
    ],
  },
  "10": {
    prompt: "What would a panicking person grab first?",
    fields: [
      talk("why to avoid contact with an active subject", 3),
      tick("Demonstrated lead-and-wait techniques"),
    ],
  },
  "11": { each: [spoke, completed] },
  "12": {
    fields: [
      tick("Escaped from a wrist grasp"),
      tick("Escaped from a front hold about the head and shoulders"),
      tick("Escaped from a rear hold about the head and shoulders"),
    ],
  },
  "13": {
    each: [
      approach,
      tick("Spoke to the subject and splashed water before contact"),
      completed,
      tick("Removed the victim from the water and positioned for CPR"),
    ],
  },
  "14": {
    prompt: "What could help you remember the spot where you last saw someone?",
    fields: [talk("if a victim submerges before you reach them", 4)],
    each: [tick("Recovered")],
  },
  "15.a": {
    prompt: "Which activities around water could hurt someone's neck or back?",
    fields: [
      split(["Causes (optional)", "Signs (optional)", "Symptoms (optional)"]),
      discussed,
    ],
  },
  "15.b": { fields: [tick("Demonstrated")] },
  "15.c": { fields: [tick("Demonstrated")] },
  "16.a": {
    prompt: "What would you look for first if someone didn't answer you?",
    fields: [split(["Need for rescue breathing", "Need for CPR"], 4)],
  },
  "16.b": {
    fields: [
      line("CPR/AED instructor (optional)"),
      tick("Demonstrated CPR"),
      tick("Demonstrated rescue breathing"),
    ],
  },
  "17": {
    prompt: "Which of these could happen on a cloudy day? On a cool one?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Hypothermia",
          "Dehydration",
          "Heat-related illnesses",
          "Muscle cramps",
          "Sunburn",
          "Stings",
          "Hyperventilation",
        ],
        [
          ["Causes", 1],
          ["Prevention", 1],
          ["Treatment", 1.1],
        ],
        2.2,
      ),
      discussed,
    ],
  },
  "18.a": careers(undefined, "18a"),
  "18.b": hobby(),
};
export default plan;
