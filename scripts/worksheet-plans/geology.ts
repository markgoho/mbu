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
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const toldCounselor = tick("Told counselor");

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Look at sand, mud or gravel near you. How might someone recognize it a million years from now?",
    fields: [
      box("Geology is", 2),
      talk("how geologists learn about rock formations"),
      box("Why studying the present helps us understand the past", 4),
    ],
  },
  "2": {
    prompt:
      "Pick up something that wasn't grown. What from the Earth is it made of?",
    fields: [
      grid(
        "Three resources: notes for your talk (optional)",
        n(3),
        [
          ["Resource", 1],
          ["How it is discovered", 1.5],
          ["How it is processed", 1.5],
        ],
        2.6,
      ),
      discussed,
    ],
  },
  "3": {
    prompt:
      "Find a place you know on the map and read its color in the key. What is next to it?",
    fields: [
      line("Map you reviewed"),
      grid(
        "Rocks on the map",
        n(5),
        [
          ["Rock type (optional)", 1.2],
          ["Estimated age (optional)", 1],
          ["Sedimentary, metamorphic or igneous", 1.3],
        ],
        1.4,
      ),
      box("Horizontal, folded, faulted or intrusive, and how you know", 4),
      discussed,
    ],
  },
  "4": { optionPages: true },
  "5.a": { fields: [talk("why they matter to the study of geology", 5)] },
  "5.b": {
    prompt: "What did you leave where you found it?",
    fields: [
      split(
        [
          "How you practiced the Leave No Trace Seven Principles",
          "How you practiced the Outdoor Code",
        ],
        6,
      ),
    ],
  },
  "6.a": careers(),
  "6.b": hobby(),

  // Option A: Surface and Sedimentary Processes
  "4.a.1": {
    prompt: "Before you start, predict what the jar will look like in an hour.",
    fields: [
      box("Your experiment (optional record)", 2),
      split(["What it shows", "Why it is important"], 4),
      tick("Conducted the approved experiment"),
    ],
  },
  "4.a.2": {
    prompt: "On the map, what do close contour lines tell you about a stream?",
    fields: [
      grid(
        "Stream gradients",
        ["Straight", "Meandering", "Dendritic", "Trellis"],
        [
          ["Difference in elevation", 1],
          ["Distance", 1],
          ["Gradient (difference in elevation ÷ distance)", 1.2],
        ],
        1.6,
      ),
      draw(["Plot of the four gradients"], 120),
      split(
        [
          "Which ones flow fastest, and why",
          "Which carry larger grains, and why",
        ],
        5,
      ),
    ],
  },
  "4.a.3": {
    prompt:
      "Where would you wade, and where would you not? What is different there?",
    fields: [
      draw(["Stream diagram, if you don't use another sheet"], 165),
      grid(
        "Sediment in each feature",
        [
          "Cut bank",
          "Fill bank",
          "Point bar",
          "Medial channel bars",
          "Lake delta",
        ],
        [["Relative grain size", 1]],
        1.6,
      ),
    ],
  },
  "4.a.4": {
    prompt:
      "Is clear-looking water always free of sediment? How could you find out?",
    fields: [
      box("What you did and saw (optional record)", 4),
      tick("Conducted the approved experiment"),
    ],
  },
  "4.a.5": {
    prompt: "Pick one rock or log in the stream. How do its two sides differ?",
    fields: [
      line("Stream you visited"),
      box("Observations for your notebook", 4),
      draw(["Clues that show the direction of flow"], 150),
      discussed,
    ],
  },

  // Option B: Energy Resources
  "4.b.1": {
    prompt: "Guess the order first, then look it up. What surprised you?",
    fields: [
      grid(
        "Top five resources used to generate electricity",
        n(5),
        [["Earth resource", 1]],
        1.4,
      ),
    ],
  },
  "4.b.2": {
    prompt:
      "What would happen to the oil or gas if one of the three were missing?",
    fields: [
      split(
        [
          "Source rock (optional)",
          "Trap (optional)",
          "Reservoir rock (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "4.b.3": {
    prompt:
      "Which of these could you use before drilling, and which need a well?",
    fields: [
      grid(
        "How each is used to locate oil or gas",
        [
          "Reflection seismic",
          "Electric well logs",
          "Stratigraphic correlation",
          "Offshore platform",
          "Geologic map",
          "Subsurface structure map",
          "Subsurface isopach map",
          "Core and cutting samples",
        ],
        [["How it is used", 1]],
        2.6,
      ),
    ],
  },
  "4.b.4": {
    prompt:
      "Are your numbers depths or elevations? Which point is really the highest?",
    fields: [
      draw(["Subsurface structure map, if you don't use another sheet"], 300),
      tick("Used at least 20 data points"),
      box("How these maps are used to find oil, gas or coal", 4),
    ],
  },
  "4.b.5.a": {
    prompt: "What would someone who knows nothing about it ask you first?",
    fields: [
      split(
        ["How it is found", "How it is extracted", "How it is processed"].map(
          label => `${label} (optional)`,
        ),
        6,
      ),
      tick("Made the display or presentation"),
      tick("Shared it in a five-minute presentation"),
    ],
  },
  "4.b.5.b": {
    prompt: "What would you most like to ask a geologist at the rig?",
    fields: [
      line("Drilling rig you visited"),
      box("What the geologist does, and the samples you saw (optional)", 6),
      tick("Got permission"),
      tick("Talked with a geologist"),
      tick("Asked to see what the geologist does"),
      tick("Asked to see cutting samples"),
    ],
  },

  // Option C: Mineral Resources
  "4.c.1": {
    prompt:
      "Put two different rocks side by side. What can you tell without any tools?",
    fields: [
      box("A rock is", 2),
      grid(
        "Three classes of rocks: notes for your talk (optional)",
        n(3),
        [
          ["Class", 0.8],
          ["Origin", 1.3],
          ["Characteristics", 1.3],
        ],
        3,
      ),
      discussed,
    ],
  },
  "4.c.2": {
    prompt: "Two minerals look the same. What would you test first?",
    fields: [
      box("A mineral is", 2),
      split(
        ["Origin of minerals (optional)", "Chemical composition (optional)"],
        4,
      ),
      grid(
        "Identification properties: notes for your talk (optional)",
        [
          "Hardness",
          "Specific gravity",
          "Color",
          "Streak",
          "Cleavage",
          "Luster",
          "Crystal form",
        ],
        [["What it is, and how you check it", 1]],
        1.8,
      ),
      discussed,
    ],
  },
  "4.c.3.a": {
    prompt: "Start with one you can already name. What makes you sure?",
    fields: [
      log(
        "Rock and mineral collection",
        n(10),
        [
          { name: "Rock or mineral", w: 1.1 },
          { name: "Where you obtained it (found, bought, traded)", w: 1.5 },
          { name: "Class and origin", w: 1.3 },
          { name: "Chemical composition", w: 1.2 },
          { name: "Physical properties", w: 1.7 },
        ],
        2,
      ),
      tick("Labeled each specimen"),
      tick("Shared the collection with counselor"),
    ],
  },
  "4.c.3.b": {
    prompt: "Start with the ones that look most alike. What tells them apart?",
    fields: [
      log("Rocks and minerals identified", n(15), [
        { name: "Name", w: 1.2 },
        { name: "Rock or mineral", w: 0.8, short: true },
        { name: "Class (if it is a rock)", w: 1.1 },
        {
          name: "Identifying physical properties (if it is a mineral)",
          w: 2.4,
        },
      ]),
    ],
  },
  "4.c.4": {
    prompt:
      "Look at a road being built or repaired. How many layers can you see?",
    fields: [
      grid(
        "Common road-building materials in your area",
        n(3),
        [
          ["Material", 0.9],
          ["How it is produced", 1.4],
          ["How it is used in road building", 1.4],
        ],
        3.2,
      ),
    ],
  },
  "4.c.5.a": {
    prompt: "Pick one load leaving the site. Where might it end up?",
    fields: [
      line("Site you visited"),
      split(["Resources extracted there", "How society uses them"], 5),
      tick("Got approval"),
      toldCounselor,
    ],
  },
  "4.c.5.b": {
    fields: [
      grid(
        "Your four examples",
        ["Rock 1", "Rock 2", "Mineral 1", "Mineral 2"],
        [
          ["Name", 0.9],
          ["How it is mined (optional)", 1.4],
          ["How society uses it", 1.4],
        ],
        2.6,
      ),
      discussed,
    ],
  },
  "4.c.5.c": {
    prompt: "What could go wrong with a building if no one checked the ground?",
    fields: [
      line("Office you visited"),
      tick("Got approval"),
      talk("how geology is used in construction", 5),
    ],
  },

  // Option D: Earth History
  "4.d.1": {
    prompt:
      "Put the oldest at the bottom, as rock layers are. Where do you fit?",
    fields: [
      {
        kind: "grid",
        label: "Your chart, oldest at the bottom",
        rows: 14,
        cols: [
          { name: "Era", w: 1 },
          { name: "Period", w: 1.2 },
          { name: "When (optional)", w: 1 },
        ],
        lines: 1.3,
      },
      line("Period when rocks in your region might have formed"),
    ],
  },
  "4.d.2": {
    prompt: "Look at a map of recent earthquakes. What pattern do you see?",
    fields: [
      box("The theory of plate tectonics", 5),
      draw(
        ["Chart of how the processes work, if you don't discuss them instead"],
        170,
      ),
      split(
        [
          "Where most volcanoes are, and why (optional)",
          "Where most earthquakes are, and why (optional)",
          "Where most mountain belts are, and why (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "4.d.3": {
    prompt: "Most living things never become fossils. What has to go right?",
    fields: [
      split(["Burial", "Fossilization"], 5),
      talk("the concept of extinction"),
    ],
  },
  "4.d.4": {
    prompt: "If you found a shell on a mountain, what would you want to know?",
    fields: [
      split(["Ancient life", "Ancient environment"], 4),
      split(["Ancient climate", "Ancient geography"], 4),
      grid(
        "Habitats",
        [
          "Benthonic",
          "Pelagic",
          "Littoral",
          "Lacustrine",
          "Open marine",
          "Brackish",
          "Fluvial",
          "Eolian",
          "Protected reef",
        ],
        [
          ["What it means (optional)", 1],
          ["How animals there obtain food", 1.2],
        ],
        2.2,
      ),
      discussed,
    ],
  },
  "4.d.5": {
    prompt: "Look at its shape. What clues does it give about how it lived?",
    fields: [
      log(
        "Fossil record",
        n(15),
        [
          { name: "Fossil plant or animal", w: 1.2 },
          { name: "Where you obtained it (found, bought, traded)", w: 1.5 },
          { name: "Classification", w: 1.2 },
          { name: "How it might have survived and obtained food", w: 2.2 },
        ],
        1.6,
      ),
      { kind: "pick", items: ["Collected 10", "Identified 15"] },
      box("What else you can learn from these fossils", 5),
    ],
  },
  "4.d.6.a": {
    prompt: "How did one fossil get from the ground to its display case?",
    fields: [
      line("Museum or department"),
      box("How fossils are preserved and prepared (optional)", 5),
      tick("Got approval"),
      tick("Made an appointment"),
      tick("Visited"),
    ],
  },
  "4.d.6.b": {
    fields: [
      line("Structure you visited", "Kind of rock"),
      box("Fossil evidence you found", 4),
      toldCounselor,
    ],
  },
  "4.d.6.c": {
    fields: [
      line("Outcrop you visited", "Kind of rock with the fossils"),
      box("Fossil evidence you found", 4),
      toldCounselor,
    ],
  },
  "4.d.6.d": {
    prompt: "Why do you think your state picked this one?",
    fields: [
      line("State fossil", "Age", "Classification"),
      tick("Prepared the display or presentation"),
      tick("Included an image"),
      tick("Shared the display"),
    ],
  },
};
export default plan;
