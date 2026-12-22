import {
  box,
  draw,
  grid,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    list: true,
    prompt:
      "Stand under one tree. Look up, then look at the ground. What has it dropped?",
    fields: [
      tick("Prepared a field notebook"),
      tick("Made a collection"),
      tick("Identified 15 species in a local forested area"),
      log(
        "Description of your 15 species",
        n(15),
        [
          { name: "Tree, wild shrub or vine", w: 1 },
          { name: "Leaf, twig, cone or fruiting bodies", w: 1.5 },
          { name: "Habitat", w: 1.1 },
          { name: "Important uses by humans or wildlife", w: 1.4 },
          { name: "Native or introduced?", w: 0.8 },
          { name: "If not native: is it invasive or potentially so?", w: 1.1 },
        ],
        4.5,
      ),
    ],
  },
  "2.a": {
    prompt: "Compare two samples. Which is heavier, harder or darker?",
    fields: [
      grid(
        "Wood of 10 species",
        n(10),
        [
          ["Species", 1],
          ["Several ways the wood can be used", 2],
        ],
        2,
      ),
      tick("Collected and identified samples of all 10"),
    ],
  },
  "2.b": {
    prompt:
      "Find the widest ring and the narrowest ring. What might have been different when each one grew?",
    fields: [
      grid(
        "Notes for your field notebook (optional)",
        [
          "Location or origin",
          "Elevation",
          "Aspect",
          "Slope",
          "Position on the slope",
        ],
        [
          ["Example 1", 1],
          ["Example 2", 1],
          ["Example 3", 1],
        ],
        1.8,
      ),
      box("Possible reasons for the variations in each example (optional)", 5),
      draw(
        [
          "2b example 1, if no photo",
          "2b example 2, if no photo",
          "2b example 3, if no photo",
        ],
        120,
      ),
      tick("Found and examined three stumps, logs or core samples"),
      tick("Described all three in your field notebook, with possible reasons"),
      tick("Photographed or sketched each one"),
    ],
  },
  "2.c": {
    prompt:
      "Which part of the tree is damaged? What could have reached it there?",
    fields: [
      grid(
        "Notes for your field notebook (optional)",
        [
          "What the damage is",
          "How it was caused",
          "Effects of the damage on the trees",
        ],
        [
          ["Example 1", 1],
          ["Example 2", 1],
        ],
        2.6,
      ),
      draw(["2c example 1, if no photo", "2c example 2, if no photo"], 130),
      tick("Found and examined two types of damage"),
      tick(
        "In your field notebook: identified the damage, explained its cause and described its effects",
      ),
      tick("Photographed or sketched each one"),
    ],
  },
  "3.a": {
    prompt:
      "Imagine the forest nearest you were gone. What would people and animals miss first?",
    fields: [
      {
        kind: "grid",
        label: "What forests contribute",
        rows: "children",
        cols: [{ name: "Contributions", w: 2 }],
        lines: 2.8,
      },
    ],
  },
  "3.b": { fields: [line("Watershed or other source")] },
  "4": {
    prompt:
      "If you looked after a forest, what would you want it to be like in 50 years?",
    fields: [box("Forest management means", 3)],
  },
  "4.a": {
    prompt: "How many groups of people might want to use the same forest?",
    fields: [box("", 3)],
  },
  "4.b": {
    prompt: "What would you have to leave for people 100 years from now?",
    fields: [box("", 3)],
  },
  "4.c": {
    prompt:
      "Look at a group of trees, or a photo of one. Do they seem to be the same age?",
    fields: [
      grid(
        "Two kinds of management",
        ["Even-aged", "Uneven-aged"],
        [
          ["What it is", 1],
          ["Silvicultural systems", 1.3],
        ],
        4,
      ),
    ],
  },
  "4.d": {
    prompt: "What happens when young trees stand very close together?",
    fields: [box("", 3)],
  },
  "4.e": {
    prompt:
      "What builds up on a forest floor when many years go by without a fire?",
    fields: [
      split(
        [
          "The role of prescribed burning",
          "The role of related forest-management practices",
        ],
        4,
      ),
    ],
  },
  "5": {
    fields: [tick("Had approval from parent or guardian and counselor")],
  },
  "5.a": {
    prompt:
      "What does the manager hope this forest will be like years from now?",
    fields: [
      line("Managed forest you visited"),
      grid(
        "Your brief report",
        [
          "Type of forest",
          "Management objectives",
          "Forestry techniques used to achieve them",
        ],
        [["Your report", 2.4]],
        4,
      ),
      tick("Visited with the manager or a forester who is familiar with it"),
    ],
  },
  "5.b": {
    prompt: "Follow one tree from where it stood to where it ends up.",
    fields: [
      line("Logging operation or manufacturing plant"),
      tick("Visited with a knowledgeable individual"),
      {
        kind: "grid",
        label: "Your brief report for 5b",
        rows: "children",
        cols: [{ name: "Your report", w: 1.8 }],
        lines: 4,
      },
    ],
  },
  "5.c": {
    prompt: "What do you think starts most wildfires near you?",
    fields: [
      line("Who you cooperated with"),
      grid(
        "Your brief report",
        [
          "The campaign",
          "How it will help prevent wildfires",
          "Your part in it",
        ],
        [["Your report", 2.4]],
        4,
      ),
      tick("Took part in the forest-fire prevention campaign"),
    ],
  },
  "6": { fields: [line("Camp, recreation area or neighborhood")] },
  "6.a": {
    prompt:
      "From well back, look up. What could fall, and what is underneath it?",
    fields: [
      line("Specific area you inventoried", "Proper authority or agency"),
      log("Trees that may be a hazard", 14, [
        { name: "Species", w: 1 },
        { name: "Where it is (optional)", w: 1 },
        { name: "Hazardous condition", w: 1.6 },
        { name: "Remedy: removal or trimming", w: 1.2 },
      ]),
      tick("Made your list available to the proper authority or agency"),
    ],
  },
  "6.b": {
    prompt: "What did the professional notice that you would have missed?",
    fields: [
      box("What you saw (optional record)", 4),
      tick("Reviewed a hazardous tree report done by a professional"),
      tick("Visited those trees and saw the results of the work"),
    ],
  },
  "7.a": {
    prompt: "Which two of these might make each other worse?",
    fields: [
      log(
        "Five elements that affect forests",
        n(5),
        [
          { name: "Element", w: 0.9 },
          { name: "7a: Consequences to forests", w: 1.8 },
          { name: "7b: What can be done to reduce them", w: 1.8 },
        ],
        4.6,
      ),
    ],
  },
  "7.b": {
    prompt:
      "Which could one landowner change? Which would take a whole community?",
    fields: [{ kind: "see", id: "Five elements that affect forests" }],
  },
  "7.c": {
    prompt:
      "What would a firefighter want you to do first? What would they need to know from you?",
    fields: [
      box("What you should do if you discover a forest fire", 4),
      box("How a professional crew might control it", 4),
      line("State or local wildfire control agency"),
    ],
  },
  "8": {
    prompt: "What might a forester do on a winter day? On a summer day?",
    fields: [
      box(
        "About the forester or foresters you visited, or about a forester's occupation (education, qualifications, career opportunities and duties)",
        16,
      ),
      tick("If you wrote about a person: visited one or more local foresters"),
    ],
  },
};
export default plan;
