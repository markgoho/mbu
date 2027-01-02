import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Look closely at a handful of soil. Which bits might once have been something else?",
    fields: [split(["What soil is", "How it is formed"], 5)],
  },
  "1.b": {
    prompt: "How would each one feel if you rubbed it, dry and then wet?",
    fields: [
      grid(
        "Three kinds of soil",
        n(3),
        [
          ["Kind", 0.8],
          ["Description", 2.2],
        ],
        2,
      ),
      box("How they are different", 3),
    ],
  },
  "1.c": {
    prompt:
      "When a crop is harvested and taken away, what leaves the field with it?",
    fields: [
      grid(
        "Three main plant nutrients",
        n(3),
        [
          ["Nutrient", 0.8],
          ["How it can be put back", 2.2],
        ],
        2,
      ),
    ],
  },
  "2.a": {
    prompt: "Where does the mud in a puddle or stream come from?",
    fields: [box("Soil erosion is", 3)],
  },
  "2.b": {
    prompt:
      "Trace your last meal back to the soil. What if that soil had been carried away?",
    fields: [split(["Why it is important", "How it affects you"], 5)],
  },
  "2.c": {
    prompt: "What marks could moving water or wind leave on bare ground?",
    fields: [
      grid(
        "Three kinds of soil erosion",
        n(3),
        [
          ["Kind", 0.8],
          ["Description", 2.2],
        ],
        2,
      ),
    ],
  },
  "2.d": {
    fields: [
      draw(
        [
          "First kind of erosion, if no picture",
          "Second kind of erosion, if no picture",
        ],
        150,
      ),
      tick("Took pictures of or drew two kinds"),
    ],
  },
  "3.a": {
    prompt: "What does it mean to look after something so that it lasts?",
    fields: [box("Conservation practices are", 3)],
  },
  "3.b": {
    prompt:
      "Picture heavy rain on a steep, bare bank. What could slow the water or hold the soil?",
    fields: [
      grid(
        "Three kinds of erosion-control practices",
        n(3),
        [
          ["Practice", 1],
          ["Its effect", 2],
        ],
        2.4,
      ),
    ],
  },
  "3.c": {
    fields: [
      draw(
        [
          "First practice, if no picture",
          "Second practice, if no picture",
          "Third practice, if no picture",
        ],
        130,
      ),
      tick("Took pictures of or drew three kinds"),
    ],
  },
  "4.a": {
    prompt: "When rain runs off the ground near you, where does it go next?",
    fields: [box("A watershed is", 3)],
  },
  "4.b": {
    prompt:
      "Find a stream. Which way do the contour lines bend where they cross it?",
    fields: [
      line("Contour map (optional)"),
      tick("Outlined the smallest watershed you can find on it"),
    ],
  },
  "4.c": {
    fields: [
      tick(
        "Outlined the next larger watershed, with the smallest one in it, as far as the map allows",
      ),
    ],
  },
  "4.d": {
    prompt: "Who uses the river's water before you? Who uses it after you?",
    fields: [
      split(
        [
          "A river basin is",
          "Why all people living in it should be concerned about land and water use",
        ],
        5,
      ),
    ],
  },
  "4.e": {
    prompt: "Where is the water in a well before someone pumps it up?",
    fields: [
      split(["An aquifer is", "Why it can be important to communities"], 5),
    ],
  },
  "5.a": {
    prompt: "Where could one drop of rain go after it lands?",
    fields: [draw(["The hydrologic cycle"], 230)],
  },
  "5.b": {
    prompt: "Which of these could you show with a cup of soil and some water?",
    fields: [
      line("One action you demonstrated", "Another action you demonstrated"),
      tick("Demonstrated at least two, in relation to soil"),
    ],
  },
  "5.c": {
    prompt:
      "Picture hard rain on a grassy hill, then on the same hill with bare soil.",
    fields: [box("What changes about the way water runs off", 4)],
  },
  "5.d": {
    prompt:
      "What touches the water on its way from the sky to a stream or a well?",
    fields: [
      grid(
        "Effects on usable water supply",
        ["Uses of forest", "Uses of range", "Uses of farmland"],
        [["How they affect it", 1]],
        2.4,
      ),
    ],
  },
  "5.e": {
    prompt:
      "What might a factory need water for? What happens to it afterward?",
    fields: [box("How industrial use affects water supply", 4)],
  },
  "6.a": {
    prompt: "Can water look clean and still be polluted?",
    fields: [box("Water pollution is", 3)],
  },
  "6.b": {
    prompt: "What could rain wash off a street, a field or a building site?",
    fields: [
      {
        kind: "grid",
        label: "Common sources of water pollution",
        rows: 5,
        cols: [
          { name: "Source", w: 1 },
          { name: "Its effects", w: 2 },
        ],
        lines: 2,
      },
    ],
  },
  "6.c": {
    prompt: "What would you try to take out of dirty water first?",
    fields: [
      grid(
        "Terms",
        [
          "Primary water treatment",
          "Secondary waste treatment",
          "Biochemical oxygen demand",
        ],
        [["What it means", 2.4]],
        3,
      ),
    ],
  },
  "6.d": {
    prompt:
      "Follow the water from a drain until it is clean enough to let go. Where does it stop on the way?",
    fields: [draw(["Complete waste treatment"], 230)],
  },
  "7.a": {
    list: true,
    prompt: "What did you see at one place that you didn't see at the other?",
    fields: [
      line("First place you visited", "Second place you visited"),
      tick("Made a trip to both places"),
      tick("Wrote a report of more than 500 words"),
      box(
        "Report for 7a, more than 500 words, if you don't use another sheet",
        36,
      ),
      box("Report for 7a, continued", 17),
      tick("Shared and discussed the report with counselor"),
    ],
  },
  "7.b": {
    prompt: "What does this place need that trees, bushes or vines could give?",
    fields: [
      line("What you planted (optional)", "Its good purpose"),
      tick("Planted 100 trees, bushes and/or vines"),
    ],
  },
  "7.c": {
    prompt: "What is covering the ground there now, if anything?",
    fields: [
      line("Conservation purpose", "Suitable grasses or legumes you used"),
      tick("Seeded at least one-fifth of an acre"),
    ],
  },
  "7.d": {
    prompt: "Find a place you know on one of the maps. What is under it?",
    fields: [
      line("Soil survey report"),
      box("What is in the report", 4),
      tick("Traced over a soil map with tracing paper and a pen"),
      tick("Outlined an area with three or more kinds of soil"),
      {
        kind: "grid",
        label: "Every kind of soil in your outlined area",
        rows: 5,
        cols: [
          { name: "Full name", w: 2.4 },
          { name: "Map symbol", w: 0.8 },
        ],
        lines: 1.5,
      },
    ],
  },
  "7.e": {
    prompt: "After it rains, where does the water run brown or carry litter?",
    fields: [
      log(
        "Places with problems",
        8,
        [
          { name: "Place", w: 1 },
          { name: "Erosion, sedimentation or pollution problem", w: 1.3 },
          {
            name: "How it could be corrected through individual or group action",
            w: 2,
          },
        ],
        3,
      ),
    ],
  },
  "7.f": {
    prompt: "What soil or water problem near you would you most like to fix?",
    fields: [
      line("Your project"),
      tick("Counselor approved the project"),
      box("What you did (optional record)", 3),
      tick("Carried out the project"),
    ],
  },
  "8.a": careers(undefined, "8a"),
  "8.b": hobby(),
};
export default plan;
