import {
  box,
  careers,
  grid,
  hobby,
  line,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Picture a sculptor at work. Where are both hands? What is in the air?",
    fields: [
      grid(
        "Safe use and operation",
        ["Tools", "Equipment", "Other materials"],
        [["Precautions that must be followed", 1]],
        2.8,
      ),
    ],
  },
  "2.a": {
    prompt:
      "Look at a head from the side. Which parts stick out, and which go in?",
    fields: [
      tick("Modeled a life-size human head in clay"),
      tick(
        "Made a small-scale model of an animal or person: sculpted in modeling clay, carved in wood or plaster, or made with 3D modeling software",
      ),
      split(
        [
          "Method you used to sculpt the figure (2a)",
          "Tools you used to sculpt the figure (2a)",
        ],
        4,
      ),
    ],
  },
  "2.b": {
    prompt:
      "Where could hard plaster lock around your fruit or vegetable and not let go?",
    fields: [
      tick("Made a plaster mold of a fruit or vegetable"),
      tick("Made a copy of the fruit or vegetable in this mold"),
      split(
        [
          "Method you used to make the copy (2b)",
          "Tools you used to make the copy (2b)",
        ],
        4,
      ),
    ],
  },
  "2.c": {
    prompt: "Which piece made you stop and look? What did it make you wonder?",
    fields: [
      tick("Got permission from parent or guardian, and counselor's approval"),
      line("Place you visited (2c)", "Date (optional)"),
      box("What you learned (2c)", 4),
      tick("Visited the place"),
      tick("Shared what you learned with counselor"),
      grid(
        "Importance of visual arts: notes for your talk (2c, optional)",
        [
          "Why visual arts are important",
          "Social tolerance",
          "Cultural development",
          "Intellectual development",
          "Personal development",
        ],
        [["Your ideas", 1]],
        1.5,
      ),
      tick(
        "Discussed with counselor the importance of visual arts, and how it strengthens social tolerance and helps stimulate cultural, intellectual and personal development",
      ),
    ],
  },
  "3.a": careers(),
  "3.b": hobby("Hobby"),
};
export default plan;
