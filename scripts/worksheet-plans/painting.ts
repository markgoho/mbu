import {
  box,
  careers,
  grid,
  hobby,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const COATINGS = ["Enamel paint", "Flat paint", "Wood stain", "Varnish"];

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What could get in your eyes, on your skin or into the air at each stage?",
    fields: [
      split(
        [
          "Safety procedures for preparing surfaces",
          "Safety procedures for applying coatings",
        ],
        7,
      ),
    ],
  },
  "2.a": {
    prompt:
      "Compare bare wood or metal that has been outside for years with a painted piece. What do you notice?",
    fields: [
      grid(
        "Three ways coatings can improve a surface",
        n(3),
        [["Way", 1]],
        1.8,
      ),
    ],
  },
  "2.b": {
    prompt: "What does each label say about drying and cleaning up?",
    fields: [
      grid(
        "Three kinds of paint",
        ["Oil-based", "Acrylic-based", "Water-based"],
        [["How it differs from the others", 1]],
        2.4,
      ),
    ],
  },
  "2.c": {
    prompt:
      "Look at the walls, doors and wood around you. Which surfaces are shiny, and which are not?",
    fields: [
      grid("Four coatings", COATINGS, [["Where you would apply it", 1]], 1.7),
      box("Why sheen is important", 3),
    ],
  },
  "2.d": {
    prompt:
      "What does each surface have to put up with? How do you want it to look?",
    fields: [
      grid(
        "The same four coatings",
        COATINGS,
        [["Why it is best for that use", 1]],
        2,
      ),
    ],
  },
  "3": {
    prompt: "What would still show if you painted the surface as it is now?",
    fields: [
      tick("Counselor preapproved both projects"),
      grid(
        "Your two projects (optional record)",
        ["Surface", "Patching material or caulking", "Primer", "Topcoat"],
        [
          ["Project 1", 1],
          ["Project 2", 1],
        ],
        1.8,
      ),
      tick(
        "Prepared and painted the first surface, using patching material or caulking and the proper primer and topcoat",
      ),
      tick(
        "Prepared and painted a second, different surface, using patching material or caulking and the proper primer and topcoat for it",
      ),
    ],
  },
  "4": {
    prompt: "Which color do you want to use most? Where is it on the wheel?",
    fields: [
      line("Item (optional)", "Colors you selected (optional)"),
      tick(
        "Selected harmonizing colors, using the color wheel in the Painting pamphlet",
      ),
      tick("Prepared the item and painted it in those colors"),
    ],
  },
  "5": {
    fields: [
      tick("Showed the right way to use painting equipment"),
      tick("Showed the right way to clean it"),
      tick("Showed the right way to maintain it"),
      tick("Showed the right way to store it"),
    ],
  },
  "6": {
    prompt: "What could happen to a painter who skipped each one?",
    fields: [
      grid(
        "Painting safely",
        ["Ladder safety", "Personal hygiene", "Personal protective equipment"],
        [["Why it is important", 1]],
        2.6,
      ),
    ],
  },
  "7": {
    prompt:
      "Where do old paint chips, fumes and leftover paint go? Who or what do they reach?",
    fields: [
      grid(
        "Some of the issues",
        ["Removing paint", "Applying paint", "Discarding old paint"],
        [["Environmental and health issues", 1]],
        3.4,
      ),
    ],
  },
  "8.a": careers(),
  "8.b": hobby(),
};
export default plan;
