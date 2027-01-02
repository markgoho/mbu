import {
  box,
  careers,
  grid,
  hobby,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a boat, a rope and a rider on a busy lake. What could go wrong for each?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 3,
      },
    ],
  },
  "1.b": {
    prompt:
      "Which of these could come from a hard fall? Which from a long day on the water?",
    fields: [
      grid(
        "Notes for your review (optional)",
        [
          "Blisters",
          "Cold-water shock and hypothermia",
          "Dehydration",
          "Heat-related illnesses",
          "Sunburn",
          "Sprains",
          "Strains",
          "Minor cuts and bruises",
          "Spinal injury",
          "Concussions and head trauma",
        ],
        [
          ["Prevention", 1],
          ["Symptoms", 1],
          ["First-aid treatment", 1.1],
        ],
        2,
      ),
      tick("Reviewed"),
    ],
  },
  "1.c": {
    prompt: "Who has to be ready before the boat starts to pull anyone?",
    fields: [
      tick("Reviewed the Safety Afloat policy"),
      box("How it applies to water sports", 5),
    ],
  },
  "2.a": {
    prompt:
      "What does a life jacket have to do when you hit the water at speed?",
    fields: [
      split(
        [
          "Characteristics most appropriate for water sports (optional)",
          "Why one must always be worn while waterskiing or wakeboarding",
        ],
        5,
      ),
      tick("Discussed the characteristics with counselor"),
      tick("Demonstrated how to select a life jacket for water sports"),
      tick("Demonstrated how to fit it"),
    ],
  },
  "2.b": {
    prompt:
      "What can the boat operator see that the rider can't? What can the rider see?",
    fields: [
      {
        kind: "talk",
        label: "Notes for your talk: the Water Sports Safety Code",
        lines: 5,
        done: "Reviewed and discussed the code with counselor",
      },
      tick(
        "Promised to live up to it and follow it in all water work for this badge",
      ),
      box("Precautions the boat operator must use (optional)", 5),
      tick("Reviewed the boat operator's safety precautions"),
    ],
  },
  "3": {
    fields: [tick("Completed the swimmer test before requirements 4 to 6")],
  },
  "4": {
    fields: [
      tick("Skier safe"),
      tick("Faster"),
      tick("Slower"),
      tick("Turns"),
      tick("Back to dock"),
      tick("Cut motor"),
      tick("Skier in water"),
    ],
  },
  "5": {
    fields: [
      { kind: "pick", items: ["Two skis", "One ski", "Wakeboard"] },
      tick("Showed reasonable control in all of the skills below"),
    ],
  },
  "5.a": {
    fields: [
      tick("Showed how to enter the water from a boat"),
      tick("Made a deepwater start without help"),
    ],
  },
  "5.b": {
    fields: [
      tick(
        "From outside the wakes, crossed both wakes four times, back to center each time, without falling",
      ),
    ],
  },
  "5.c": {
    fields: [
      tick("Fell properly to avoid an obstacle"),
      tick(
        "Dropped the handle and coasted to a stop without losing your balance",
      ),
    ],
  },
  "6": {
    fields: [
      tick("On shore, properly adjusted the bindings to fit yourself"),
      tick("In deep water, adjusted the bindings to fit"),
      tick(
        "Recovered and put on your ski(s) or wakeboard that came off during a fall",
      ),
    ],
  },
  "7.a": careers(undefined, "7a"),
  "7.b": hobby(),
};
export default plan;
