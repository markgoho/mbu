import {
  box,
  grid,
  line,
  n,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

const presented = [
  tick("Prepared a presentation"),
  tick("Shared it with counselor"),
];

const roles = (prompt: string, rows: string[], lines: number): PlanEntry => ({
  list: true,
  prompt,
  fields: [
    grid(
      "Notes for your talk (optional)",
      rows,
      [["Roles a veterinarian plays", 1]],
      lines,
    ),
    tick("Discussed all of these with counselor"),
  ],
});
const notes = (prompt: string): PlanEntry => ({
  prompt,
  fields: [box("Notes for your talk (optional)", 3)],
});

const plan: WorksheetPlan = {
  "1": roles(
    "Who calls the veterinarian in each one: a family, a farmer, a zoo? What for?",
    [
      "Companion or small animal",
      "Equine",
      "Food animal or large animal",
      "Exotic animal",
      "Marine mammal",
      "Marine fish",
      "Poultry",
      "Wildlife",
      "Aquaculture",
    ],
    1.95,
  ),
  "2": roles(
    "Some of these veterinarians rarely treat a pet. Who depends on their work?",
    [
      "Public health",
      "Zoonotic disease surveillance and control",
      "The military",
      "Food safety and inspection",
      "Laboratory animal medicine",
      "Laboratory research",
      "Teaching",
      "Government",
    ],
    2.6,
  ),
  "3": {
    prompt: "What would you need to finish before you could apply?",
    fields: [
      box("Training required to become a veterinarian", 5),
      line("Veterinary medical college in your state or nearest to you"),
      box("Prerequisites for applying to veterinary school", 5),
    ],
  },
  "4": {
    prompt: "At a clinic, who besides the veterinarian works with the animals?",
    fields: [
      box("What an R.V.T. or A.H.T. is", 3),
      box("Training required", 4),
      line("R.V.T. or A.H.T. school in your state or nearest to you"),
      grid(
        "The role in three practice types from requirement 1",
        n(3),
        [
          ["Practice type", 1],
          ["How an R.V.T. or A.H.T. would assist", 2.4],
        ],
        3.4,
      ),
    ],
  },
  "5": {
    prompt: "What changes for a person when an animal they love gets sick?",
    fields: [talk("the veterinarian and the human-animal bond", 5)],
  },
  "6.a": {
    prompt: "Watch one patient. Who helps it, and what does each person do?",
    fields: [
      line("Facility you visited", "Practice from requirement 1"),
      box("What you observed", 7),
      box("What you learned", 6),
      tick("Visited the facility"),
      tick(
        "Spent as much time as you could observing the veterinarians and staff",
      ),
      ...presented,
    ],
  },
  "6.b": {
    prompt: "What does this person do that a pet's veterinarian doesn't?",
    fields: [
      line("Veterinarian you spent time with", "Field from requirement 2"),
      box("Special training beyond veterinary school, if required", 4),
      box("Special or unusual activities, if any", 4),
      box("How this field serves the needs of the general public", 5),
      tick("Spent as much time as possible with the veterinarian"),
      ...presented,
    ],
  },
  "7": {
    fields: [line("Career you selected from requirement 1 or 2")],
    after: [tick("Discussed all five questions with counselor")],
  },
  "7.a": notes("What kind of problem would someone in this job want to solve?"),
  "7.b": notes("Which part of the day would you look forward to?"),
  "7.c": notes("What might be hard at the end of a long day in this job?"),
  "7.d": notes("What did you think this job was like before you looked?"),
  "7.e": notes("Medicine keeps changing. Who checks that a vet keeps up?"),
};
export default plan;
