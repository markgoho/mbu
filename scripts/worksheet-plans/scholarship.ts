import {
  box,
  grid,
  line,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What do you already have that shows your grades for the term or terms you need? Show it to your counselor, and keep your grades off this sheet.",
  },
  "1.a": {
    fields: [
      tick(
        "Showed counselor an average grade of B or higher (80% or higher) for one term or semester",
      ),
    ],
  },
  "1.b": {
    fields: [
      tick(
        "Showed counselor that your grades for one term or semester improved over the previous period",
      ),
    ],
  },
  "2.a": {
    prompt:
      "Where near you could you learn something new without going to a class?",
    fields: [
      {
        kind: "grid",
        label: "Educational places where you live, other than schools",
        rows: 6,
        cols: [
          { name: "Place", w: 1 },
          { name: "What you could learn there (optional)", w: 1.6 },
        ],
        lines: 1.5,
      },
      line("Place you visited (2a)"),
      box("How you used the place for self-education (2a)", 6),
      tick("Visited the place"),
      tick("Reported on how you used it"),
    ],
  },
  "2.b": {
    prompt:
      "Which jobs make you wonder how people got into them? Plan with a parent or guardian whom to ask, and how.",
    fields: [
      tick("Got approval from counselor and from parent or guardian"),
      grid(
        "What you found out (2b): no names or contact details",
        [
          "Career",
          "Where they were educated",
          "Training they received",
          "How education and training helped prepare them",
          "How they continue to educate themselves",
        ],
        [
          ["First professional", 1],
          ["Second professional", 1],
        ],
        3,
      ),
      tick(
        "Interviewed two professionals with established careers, neither of them from your school",
      ),
      discussed,
    ],
  },
  "2.c": {
    prompt: "Where do you look first to see what is due next?",
    fields: [
      tick(
        "Used a daily planner to show counselor how you keep track of assignments and activities",
      ),
      talk("how you manage your time", 4, "2c"),
    ],
  },
  "2.d": {
    prompt:
      "Think of a question from a school assignment. Where would you look first, and how would you know the answer was right?",
    fields: [
      grid(
        "Notes for your talk (2d, optional)",
        [
          "Library",
          "Books and periodicals",
          "Internet",
          "Another method you have",
        ],
        [
          ["Advantages", 1],
          ["Disadvantages", 1],
        ],
        3,
      ),
      tick("Discussed advantages and disadvantages of the different methods"),
    ],
  },
  "3": {
    prompt:
      "How much time might this person need to write the note? When could you ask?",
    fields: [
      tick(
        "Got a note from the principal, or from a school official the principal named; or, if home-schooled or without a principal, from a counterpart such as a parent or guardian",
      ),
      tick(
        "The note states that your behavior, leadership and service were satisfactory during the past year",
      ),
    ],
  },
  "4.a": {
    prompt: "What could the group do together that one person could not?",
    fields: [
      line("Extracurricular school activity"),
      split(
        [
          "Benefits of participation (optional)",
          "What you learned about the importance of teamwork (optional)",
        ],
        5,
      ),
      tick("Showed that you have taken part in the activity"),
      tick("Discussed the benefits and the importance of teamwork"),
    ],
  },
  "4.b": {
    prompt: "What would have been missing if you had not been on the team?",
    fields: [
      line("School project"),
      split(
        [
          "Positive contributions you made to the team",
          "Positive contributions you made to the project",
        ],
        5,
      ),
      tick(
        "Discussed your part in a team school project from the past semester",
      ),
    ],
  },
  "5": {
    list: true,
    prompt:
      "What have you learned in a class that you have already used somewhere else?",
    fields: [
      box("Report, 250 to 300 words, if you don't use another sheet", 26),
      tick("Wrote a report of 250 to 300 words"),
    ],
  },
};
export default plan;
