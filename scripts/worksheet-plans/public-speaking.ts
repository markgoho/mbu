import {
  box,
  careers,
  hobby,
  line,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What is one thing about you that this audience would like to know? Keep your address and other private details out of it.",
    fields: [
      line("Audience"),
      box("Notes for your introduction (optional)", 6),
      tick(
        "Gave a three- to five-minute introduction of yourself to an audience",
      ),
    ],
  },
  "2": {
    prompt:
      "Which part of your topic would be easier to show than to say in words?",
    fields: [
      line("Topic"),
      box("Notes for your talk (optional)", 6),
      split(
        [
          "Body language you plan to use (optional)",
          "Visual aids you plan to use (optional)",
        ],
        4,
      ),
      tick("Prepared a three- to five-minute talk"),
      tick("Included body language and visual aids"),
    ],
  },
  "3": {
    prompt:
      "If your mind goes blank, what question could you ask yourself about almost any subject?",
    fields: [
      tick(
        "Gave an impromptu talk of at least two minutes, in a group discussion or before counselor",
      ),
      tick(
        "Used a subject that counselor selected and that interests you, with no advance notice or time to prepare",
      ),
    ],
  },
  "4": {
    prompt:
      "What does your audience already know about this topic? What would they ask you?",
    fields: [
      line("Topic", "Audience"),
      box("Information you collected", 10),
      box("Outline", 15),
      box("Speech, if you don't use other sheets", 19),
      box("Speech, continued", 36),
      box("Speech, last part", 19),
      tick("Wrote an eight- to 10-minute speech"),
      tick("Practiced it"),
      tick("Delivered it in a conversational way"),
    ],
  },
  "5": {
    prompt:
      "How can a group let everyone be heard and still come to a decision?",
    fields: [
      box("Notes on the rules of order (optional)", 7),
      tick(
        "Led a discussion or meeting by accepted rules of order, or answered questions on the rules of order",
      ),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
