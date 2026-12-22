import {
  box,
  careers,
  grid,
  hobby,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "What can a horse see, and what might startle it?",
    fields: [split(["When handling a horse", "When caring for a horse"], 5)],
  },
  "1.b": {
    prompt: "Picture a barn. What in it could burn, and what could start it?",
    fields: [split(["In a barn", "Around horses"], 4)],
  },
  "2": {
    prompt:
      "Start at the nose and work back. What does each part help the horse do?",
    fields: [
      grid(
        "Parts of a horse",
        n(15),
        [
          ["Part", 1],
          ["Its function (optional)", 2],
        ],
        1.5,
      ),
      tick("Discussed the function of each part with counselor"),
    ],
  },
  "3": {
    prompt:
      "Compare pictures of two breeds. What does each one look built to do?",
    fields: [
      grid(
        "Four breeds",
        n(4),
        [
          ["Breed", 1],
          ["Special features it is known for", 2.2],
        ],
        2.2,
      ),
    ],
  },
  "4": {
    prompt: "A horse can't say that it hurts. What could it do instead?",
    fields: [
      box("Symptoms of colic", 4),
      grid(
        "Four other horse health problems",
        n(4),
        [
          ["Problem", 1],
          ["Description", 2.2],
        ],
        2.2,
      ),
    ],
  },
  "5": {
    prompt:
      "Look at a horse, or a picture of one, from the side. How do its parts fit together?",
    fields: [
      split(["What conformation is", "Why it is important"], 4),
      box("The difference between lameness and unsoundness", 4),
    ],
  },
  "6": {
    prompt: "What does a hoof have to put up with in one day?",
    fields: [
      split(
        ["Why hoof care is important", "Why a horse might need to wear shoes"],
        5,
      ),
    ],
  },
  "7": {
    fields: [
      tick("Demonstrated how to groom a horse"),
      tick("Demonstrated how to pick its hooves"),
      tick("Demonstrated how to care for a horse after a ride"),
    ],
  },
  "8": {
    prompt:
      "One horse rests in a pasture and another works all day. What does each one need?",
    fields: [
      split(
        ["How to determine what to feed", "How to determine how much to feed"],
        5,
      ),
      split(
        [
          "Why amount and kind change with activity level",
          "Why amount and kind change with breed",
        ],
        4,
      ),
    ],
  },
  "9.a": {
    prompt: "Which parts touch the horse, and which touch the rider?",
    fields: [
      grid(
        "Ten parts of the saddle and bridle you will use",
        Array<string>(5).fill(""),
        [
          ["Part", 1],
          ["Part", 1],
        ],
        1.4,
      ),
      box("How to care for this equipment", 4),
    ],
  },
  "9.b": {
    fields: [
      tick("Showed how to properly saddle a horse"),
      tick("Showed how to properly bridle a horse"),
    ],
  },
  "9.c": {
    fields: [
      tick("Demonstrated how to safely mount"),
      tick("Demonstrated how to safely dismount"),
    ],
  },
  "10": {
    prompt: "How will the horse know that you are coming?",
    fields: [
      grid(
        "How to do each one",
        ["Approach safely", "Lead safely", "Tie securely"],
        [["Explanation", 1]],
        2.5,
      ),
      tick("Demonstrated how to approach a horse safely"),
      tick("Demonstrated how to lead it safely from a stall, corral or field"),
      tick("Demonstrated how to tie it securely"),
    ],
  },
  "11": {
    fields: [
      tick("Mounted safely"),
      tick("Did all the movements below continuously, on level ground"),
      tick("Did them correctly, at ease and in harmony with the horse"),
    ],
  },
  "11.a": { fields: [tick("Walked a straight line for 60 feet")] },
  "11.b": {
    fields: [tick("Walked a half-circle of 16 feet or less in radius")],
  },
  "11.c": { fields: [tick("Trotted or jogged a straight line for 60 feet")] },
  "11.d": {
    fields: [
      tick("Trotted or jogged a half-circle of 30 feet or less in radius"),
    ],
  },
  "11.e": { fields: [tick("Halted straight")] },
  "11.f": { fields: [tick("Backed up straight four paces")] },
  "11.g": { fields: [tick("Halted and dismounted")] },
  "12.a": careers(),
  "12.b": {
    ...hobby(),
    prompt: "How could someone spend time around horses without owning one?",
  },
};
export default plan;
