import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Think of a beach, lake or river you know. What there could surprise you?",
    fields: [
      {
        kind: "grid",
        label: "Notes for your talk (optional)",
        rows: 5,
        cols: [
          { name: "Likely hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.5 },
          { name: "Mitigate and respond", w: 1.5 },
        ],
        lines: 2.2,
      },
      discussed,
    ],
  },
  "1.b": {
    prompt: "Which of these could happen on a mild, cloudy day?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Cold-water shock and hypothermia",
          "Dehydration",
          "Heat-related illnesses",
          "Sunburn",
          "Stings",
          "Sprains",
          "Strains",
          "Bites",
        ],
        [
          ["Symptoms", 1],
          ["How to prevent", 1],
          ["First aid", 1.2],
        ],
        2.6,
      ),
      discussed,
    ],
  },
  "1.c": {
    fields: [
      split(
        [
          "What the Safety Afloat policy says",
          "How it applies to ocean exploration activities",
        ],
        8,
      ),
    ],
  },
  "2.a": {
    list: true,
    prompt:
      "Imagine all the water were gone. What would you cross on a walk from one continent to another?",
    fields: [
      draw(["Underwater topography, with all eight features labeled"], 300),
    ],
  },
  "2.b": {
    list: true,
    prompt:
      "Walk from the grass to deep water. Where does the ground rise and fall?",
    fields: [draw(["Beach profile, with all five features labeled"], 200)],
  },
  "2.c.1": {
    list: true,
    prompt: "Where does moving water drop its sand?",
    fields: [
      draw(
        ["Overhead view of a sandy shoreline, with all five features labeled"],
        230,
      ),
    ],
  },
  "2.c.2": {
    list: true,
    prompt: "Which parts would waves wear away first?",
    fields: [
      draw(
        ["Overhead view of a rocky shoreline, with all five features labeled"],
        230,
      ),
    ],
  },
  "2.d": {
    fields: [
      tick("Shared the drawings with counselor"),
      talk("the features you drew", 3),
    ],
  },
  "3.a": {
    prompt: "Picture a cork floating as a wave goes by. Where does it end up?",
    each: [box("Notes for your talk (optional)", 3), discussed],
  },
  "3.a.1": {
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Wavelength", "Crest", "Trough", "Steepness"],
        [["What it is", 1]],
        1.4,
      ),
      discussed,
    ],
  },
  "3.a.5": {
    prompt:
      "What would you feel like doing if you were caught in one? Would it help?",
    fields: [
      split(
        [
          "What rip currents are (optional)",
          "How to avoid them (optional)",
          "What to do if caught (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "3.a.6": {
    fields: [
      grid(
        "What they are and what causes them",
        ["Storm surges", "Tsunamis"],
        [
          ["What it is", 1],
          ["What causes it", 1],
        ],
        2.6,
      ),
      discussed,
    ],
  },
  "3.b.1": {
    fields: [talk("the factors that drive surface currents", 3)],
  },
  "3.b.2": {
    fields: [talk("how surface currents influence climate", 3)],
  },
  "3.b.3": {
    prompt: "Where would a toy dropped in the ocean near you wash up?",
    fields: [
      box("The 1992 accident and what it showed (optional)", 3),
      split(
        [
          "How currents affect where nutrients are (optional)",
          "How currents affect where marine organisms are (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },
  "3.c.1": { fields: [split(["What tides are", "What causes them"], 4)] },
  "3.c.2": { fields: [split(["Daily pattern", "Monthly pattern"], 4)] },
  "4.a": {
    prompt: "What would change if ice sank?",
    fields: [
      {
        kind: "grid",
        label: "Some important properties of water",
        rows: 5,
        cols: [
          { name: "Chemical or physical property", w: 1 },
          { name: "Why it is important for life", w: 1.5 },
        ],
        lines: 2,
      },
    ],
  },
  "4.b": {
    prompt: "When seawater dries on your skin, what stays behind?",
    fields: [split(["Main salts", "Main gases", "Main nutrients"], 4)],
  },
  "4.c": {
    fields: [
      box("How ocean organisms affect the chemical composition of seawater", 4),
    ],
  },
  "4.d": {
    fields: [
      split(
        [
          "Effect of evaporation on salt content",
          "Effect of precipitation on salt content",
        ],
        4,
      ),
    ],
  },
  "4.e": {
    fields: [
      box("The process of ocean acidification", 4),
      split(["Its causes", "Its impacts"], 4),
    ],
  },
  "5.a": {
    prompt: "Where in the water does each one live, and how does it move?",
    fields: [
      grid(
        "Three groups",
        ["Benthos", "Nekton", "Plankton"],
        [
          ["What it is (optional)", 1],
          ["Some plants and animals in it", 1.2],
        ],
        3,
      ),
      split(
        [
          "Place of phytoplankton in the oceanic food chain",
          "Its importance there",
        ],
        4,
      ),
      discussed,
    ],
  },
  "5.b": {
    prompt: "How does each one eat, move and protect itself?",
    fields: [
      line("First group", "Second group"),
      split(["How they are similar", "How they are different"], 6),
      {
        kind: "grid",
        label: "Unique structures that perform the same functions",
        rows: 4,
        cols: [
          { name: "Function", w: 1 },
          { name: "Structure in the first group", w: 1.2 },
          { name: "Structure in the second group", w: 1.2 },
        ],
        lines: 2,
      },
      line("Who you presented to"),
      tick("Presented to your patrol or another group that counselor approved"),
    ],
  },
  "6": {
    prompt: "What was happening in the oceans when each one was passed?",
    list: true,
    fields: [
      grid(
        "Your two laws or treaties",
        n(2),
        [
          ["Law or treaty", 0.8],
          ["Its purpose in ocean conservation", 1.2],
          ["Specific methods it uses to achieve it", 1.4],
        ],
        6,
      ),
    ],
  },
  "7.a": {
    prompt: "What do you expect to find in water that looks clear?",
    fields: [
      tick("Made the plankton net"),
      tick(
        "Towed it, waded with it or held it in a current for about 20 minutes",
      ),
      tick("Saved the sample"),
      tick("Examined it under a microscope or magnifying glass"),
      grid(
        "Three most common types of plankton in the sample",
        n(3),
        [
          ["Type", 1],
          ["What it looked like (optional)", 1.6],
        ],
        2,
      ),
    ],
  },
  "7.b": {
    prompt:
      "From one model to the next, what changes: the island, the coral or both?",
    fields: [
      tick("Made the series of models of a volcanic island"),
      tick("Showed an atoll growing from fringing reef through barrier reef"),
    ],
  },
  "7.c": {
    prompt:
      "Where can you reach all three depths safely, and who will be with you?",
    fields: [
      line("Body of water"),
      tick("Made the Secchi disk"),
      {
        kind: "log",
        id: "Water and air measurements",
        label: "Water and air measurements",
        rows: [1, 2, 3, 4, 5].flatMap(day =>
          [1, 2, 3, 4].map(time => `Day ${day}, time ${time}`),
        ),
        groups: [
          ["", 1],
          ["Water temperature", 3],
          ["", 4],
        ],
        cols: [
          { name: "Date and hour", w: 1.2 },
          { name: "Surface", w: 0.8, short: true },
          { name: "Midwater", w: 0.8, short: true },
          { name: "Bottom", w: 0.8, short: true },
          { name: "Air temperature", w: 0.9, short: true },
          { name: "Turbidity (Secchi disk)", w: 1 },
          { name: "Cloud cover", w: 1.1 },
          { name: "Roughness of the water", w: 1.2 },
        ],
        lines: 1.9,
      },
      tick(
        "Measured water temperature at all three depths four times daily for five consecutive days",
      ),
      draw(
        [
          "Graph for 7c: air and water temperature, and turbidity, if you don't use graph paper",
        ],
        180,
      ),
      box("How the water temperature changes with air temperature", 3),
    ],
  },
  "7.d": {
    prompt: "How might a beach look different after a big storm?",
    fields: [
      tick(
        "Made a model showing sediment moved by currents, tidal movement and wave action",
      ),
      tick(
        "Included high and low waterlines, low-tide terrace, berm and coastal cliffs",
      ),
      tick("Showed how offshore bars are built up and torn down"),
    ],
  },
  "7.e": {
    prompt:
      "What do you think a wave will do when it meets a wall at an angle?",
    fields: [
      tick("Made the wave generator"),
      tick("Showed reflection of waves"),
      tick("Showed refraction of waves"),
      grid(
        "How each one affects the patterns (optional record)",
        ["Groins", "Jetties", "Breakwaters"],
        [["What you saw", 1]],
        1.7,
      ),
      tick("Showed how groins, jetties and breakwaters affect these patterns"),
    ],
  },
  "8": {
    prompt:
      "Look at the same spot in two pictures. What is missing, and what is new?",
    list: true,
    fields: [
      line("Source of satellite images", "Major event"),
      tick("Got counselor's approval of the source"),
      grid(
        "Changes to the coastline over 10 years (notes)",
        ["Before the event", "After the event", "The full 10 years"],
        [
          ["Date of image (optional)", 0.8],
          ["What you see", 2.2],
        ],
        2.4,
      ),
      box("What you have learned", 5),
    ],
  },
  "9.a.1": {
    fields: [
      line("Book and author"),
      tick("Counselor approved the book"),
      tick("Read it"),
    ],
  },
  "9.a.2": {
    fields: [
      line("Place you visited", "In person or virtually (optional)"),
      tick("Visited it"),
    ],
  },
  "9.b": {
    prompt: "What would make your listeners want to hear the next sentence?",
    fields: [
      box("Plan for your presentation (optional)", 7),
      line("Who you presented to"),
      tick("Gave the 3-5 minute presentation"),
    ],
  },
  "10.a": careers(undefined, "10a"),
  "10.b": hobby(),
};
export default plan;
