import {
  box,
  careers,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const characteristics = (label: string, name: string): PlanField =>
  grid(
    label,
    n(3),
    [
      [name, 1.1],
      ["Positive characteristics", 1.2],
      ["Negative characteristics", 1.2],
      ["Uses", 1.1],
    ],
    3,
  );
const sds = (label: string): PlanField =>
  grid(
    label,
    n(3),
    [
      ["Toxicity", 1],
      ["Disposal", 1],
      ["Safe handling", 1],
    ],
    3.4,
  );

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Think through a job from opening the container to cleaning up. What could reach your skin, your eyes or your lungs, even after the piece is hard?",
    fields: [
      log(
        "Hazards of composite materials",
        6,
        [
          { name: "Hazard", w: 1.2 },
          { name: "How to anticipate it", w: 1 },
          { name: "How to mitigate it", w: 1 },
          { name: "How to prevent it", w: 1 },
          { name: "How to respond to it", w: 1 },
        ],
        3.8,
      ),
      {
        kind: "grid",
        label: "Safety gear and clothing",
        rows: 7,
        cols: [
          { name: "Gear or clothing", w: 1 },
          { name: "Description", w: 1.8 },
        ],
        lines: 1.7,
      },
    ],
  },
  "1.b": {
    prompt:
      "What does the label or safety data sheet say about heat, fresh air and leftovers? Does it say the same for liquid resin and for hardened resin?",
    fields: [
      grid(
        "Precautions",
        ["Resins", "Reinforcements", "Other materials"],
        [
          ["Handling", 1],
          ["Storing", 1],
          ["Disposing", 1],
        ],
        4.4,
      ),
      split(
        [
          "Importance of health responsibility and awareness",
          "Importance of safety responsibility and awareness",
          "Importance of environmental responsibility and awareness",
        ],
        5,
      ),
    ],
  },
  "1.c": {
    prompt:
      "If a product splashed on someone, what would a helper want to know right away?",
    fields: [split(["A safety data sheet is", "Why it is used"], 4)],
  },
  "2.a": {
    prompt:
      "Why might someone put two materials together and not use just one? Who could have been the first to try it?",
    fields: [
      box("Composite materials are", 4),
      box("Brief history, and how they have developed", 7),
    ],
  },
  "2.b": {
    prompt:
      "Look at things around you made of these materials. Why might the maker have picked that one and not another?",
    fields: [
      log(
        "Properties of five materials",
        ["Composites", "Wood", "Aluminum", "Copper", "Steel"],
        [
          { name: "Physical", w: 1 },
          { name: "Electrical", w: 1 },
          { name: "Mechanical", w: 1 },
          { name: "Corrosive", w: 1 },
          { name: "Flammability", w: 1 },
          { name: "Cost", w: 0.8 },
          { name: "Other", w: 0.9 },
        ],
        4.6,
      ),
      split(
        [
          "Similarities between composites and the others",
          "Differences between them",
        ],
        6,
      ),
      grid(
        "One example for each material (2b)",
        ["Composites", "Wood", "Aluminum", "Copper", "Steel"],
        [
          ["How it can be shaped", 1],
          ["Specific application", 1],
        ],
        2.2,
      ),
    ],
  },
  "3": {
    prompt:
      "Before they are joined, what form is each ingredient in? What makes them stay together?",
    fields: [box("How composite materials are made", 6)],
  },
  "3.a": {
    prompt:
      "Which would you choose for something light? For something that has to take a hard knock?",
    fields: [
      characteristics(
        "Three reinforcement materials (optional)",
        "Reinforcement",
      ),
      sds(
        "What their safety data sheets say (reinforcements 1 to 3, optional)",
      ),
      tick("Obtained the SDS for each of the three reinforcement materials"),
      tick(
        "Discussed with counselor their characteristics and uses, and the toxicity, disposal and safe-handling sections",
      ),
    ],
  },
  "3.b": {
    prompt: "How does each one go from soft or liquid to hard?",
    fields: [
      characteristics(
        "Three resins (optional)",
        "Resin (thermoset or thermoplastic?)",
      ),
      sds("What their safety data sheets say (resins 1 to 3, optional)"),
      tick("Obtained the SDS for each of the three resins"),
      tick(
        "Discussed with counselor their characteristics and uses, and the toxicity, disposal and safe-handling sections",
      ),
      tick(
        "Included thermoset resins and thermoplastic resins in the discussion",
      ),
    ],
  },
  "3.c": {
    prompt:
      "What breaks, rusts or weighs too much? Could one of your resins help?",
    fields: [
      grid(
        "A new application for each resin",
        n(3),
        [
          ["Resin", 1],
          ["New application that might be worth developing", 2.2],
        ],
        2.4,
      ),
    ],
  },
  "4": {
    fields: [
      tick("Got permission from parent or guardian, and counselor's approval"),
    ],
  },
  "4.a": {
    prompt: "What do the workers wear, and why? Which step takes the longest?",
    fields: [
      line("Company you visited (4a)"),
      tick(
        "Visited the company, which manufactures or repairs products made with composites",
      ),
      talk("what you learned", 6, "4a"),
    ],
  },
  "4.b": {
    prompt:
      "Who runs each website? Is it there to teach, to sell or something else?",
    fields: [
      grid(
        "Three composites-related websites (4b)",
        n(3),
        [
          ["Website", 1],
          ["What you learned (optional)", 2],
        ],
        2.8,
      ),
      tick("Shared and discussed what you learned with counselor"),
    ],
  },
  "5.a": {
    prompt:
      "What does each project need: which materials, how much time, and what kind of space?",
    fields: [
      line("Project from the merit badge pamphlet", "Second project"),
      tick(
        "If you selected the second project on your own: had counselor's approval in advance",
      ),
      tick("Used composite materials to complete both projects"),
    ],
  },
  "5.b": {
    prompt:
      "What do the labels and safety data sheets say about fresh air, dust, skin and eyes? Does the site have what they call for?",
    fields: [
      line("Site for the projects (no home address)"),
      tick("Found an appropriate, safe site with counselor's assistance"),
      tick(
        "Did both projects under the supervision of counselor, or of an adult who is knowledgeable about composites and approved by counselor",
      ),
    ],
  },
  "5.c": {
    prompt:
      "What would make you say that a finished piece came out well? How could you check it?",
    fields: [
      box("How the finished projects will be evaluated", 5),
      grid(
        "Your evaluation (optional)",
        ["First project", "Second project"],
        [["What you and your counselor found", 1]],
        3,
      ),
      tick("Decided with counselor how the projects will be evaluated"),
      tick(
        "Evaluated both completed projects with counselor, using those guidelines",
      ),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby("Hobby or interest (6b)"),
};
export default plan;
