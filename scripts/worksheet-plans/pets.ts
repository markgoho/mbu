import {
  box,
  careers,
  grid,
  hobby,
  line,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt: "What does your pet need every day, and what only now and then?",
    fields: [
      line(
        "Your pet",
        "Date approved (optional)",
        "Date you started (optional)",
      ),
      grid(
        "Care record (optional; one kind of evidence)",
        ["Month 1", "Month 2", "Month 3", "Month 4"],
        [["What you did to care for your pet", 1]],
        3.8,
      ),
      tick("Got approval before you started"),
      tick("Cared for the pet for four months"),
      tick("Did not use work done for another merit badge"),
      tick("Presented the evidence"),
    ],
  },
  "2": {
    prompt:
      "If a friend looked after your pet for a week, what would they need to know?",
    fields: [
      box("Care, feeding and housing of your pet, in 200 words or more", 20),
      tick("Discussed what you wrote with counselor"),
      box("Interesting facts about your experience with your pet", 4),
      box("Why you have this kind of pet", 3),
      box("Local laws about keeping it, if there are any", 3),
    ],
  },
  "3": {
    prompt: "What did it say that you didn't know? Does your pet do that?",
    fields: [
      line("Book or pamphlet you read"),
      tick("Counselor approved the book or pamphlet"),
      tick("Showed that you have read it"),
      talk("what you learned from it", 6),
    ],
  },
  "4.a": {
    prompt: "What would help your pet stay calm around people and animals?",
    fields: [
      line("Pet show", "Date (optional)"),
      tick("Showed your pet in the show"),
    ],
  },
  "4.b": {
    prompt: "What does your pet already like to do? What does it enjoy most?",
    fields: [
      {
        kind: "grid",
        label: "Tricks or special abilities",
        rows: 4,
        cols: [
          { name: "Trick or ability", w: 1 },
          { name: "How you trained it (optional)", w: 2 },
        ],
        lines: 2.2,
      },
      tick("Trained a pet in three or more tricks or special abilities"),
    ],
  },
  "5.a": careers(),
  "5.b": hobby(),
};
export default plan;
