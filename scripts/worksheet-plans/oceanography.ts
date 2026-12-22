import {
  box,
  draw,
  grid,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "How might the ocean have touched your life today, even if you live far from it?",
    fields: [
      grid(
        "Four branches of oceanography",
        n(4),
        [
          ["Branch", 1],
          ["What it studies (optional)", 1.6],
        ],
        1.5,
      ),
      grid(
        "Why it is important to learn about the oceans",
        n(5),
        [["Reason", 1]],
        1.8,
      ),
    ],
  },
  "2": {
    prompt:
      "Is it easier to float in salt water or in fresh water? Why might that be?",
    fields: [
      grid(
        "Three properties of seawater",
        ["Salinity", "Temperature", "Density"],
        [
          ["What it means", 1],
          ["How an oceanographer measures it", 1.2],
        ],
        3,
      ),
      box("Circulation and currents of the ocean (optional)", 4),
      tick("Discussed circulation and currents with counselor"),
      split(["Effects of the oceans on weather", "Effects on climate"], 5),
    ],
  },
  "3": {
    prompt: "Picture a cork floating as a wave goes by. Where does it end up?",
    fields: [box("Characteristics of ocean waves", 4)],
  },
  "3.a": {
    prompt: "Which of these do you think the tide has a part in?",
    fields: [
      grid(
        "The differences",
        ["Storm surge", "Tsunami", "Tidal wave", "Tidal bore"],
        [["How it differs from the others", 1]],
        1.7,
      ),
    ],
  },
  "3.b": {
    prompt:
      "Follow a wave from far out at sea to the beach. How does it change?",
    fields: [
      grid(
        "The difference",
        ["Sea", "Swell", "Surf"],
        [["What it is", 1]],
        1.6,
      ),
    ],
  },
  "3.c": {
    prompt: "What does the bottom of a wave meet as it nears the shore?",
    fields: [box("How breakers are formed", 3)],
  },
  "3.d": {
    prompt:
      "What would you feel like doing if you were caught in one? Would it help?",
    fields: [
      box("A rip current is", 2),
      split(["How to avoid them", "What to do if you are caught in one"], 4),
    ],
  },
  "4": {
    list: true,
    prompt:
      "Imagine all the water were gone. What would you cross on a walk from one continent to another?",
    fields: [
      draw(
        ["Cross-section with all six named features and 4a, 4b and 4c"],
        330,
      ),
      box("Depths in the oceans compared with heights of mountains on land", 4),
    ],
  },
  "5": {
    prompt: "When seawater dries on your skin, what stays behind?",
    fields: [
      split(["Main salts", "Main gases", "Main nutrients"], 4),
      box("Some important properties of water", 4),
      split(
        [
          "How ocean animals affect the chemical composition of seawater",
          "How ocean plants affect it",
        ],
        4,
      ),
      box(
        "How differences in evaporation and precipitation affect the salt content",
        4,
      ),
    ],
  },
  "6": {
    prompt:
      "If you lived in the sea, what would you need from the water around you?",
    fields: [
      box("Some biologically important properties of seawater", 4),
      grid(
        "Three groups",
        ["Benthos", "Nekton", "Plankton"],
        [
          ["Definition", 1],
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
      tick("Examined it under a microscope or high-power glass"),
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
      box("The Darwinian theory of coral reef formation", 4),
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
        "Made a model showing sediment moved by littoral currents, tidal movement and wave action",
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
  "7.f": {
    prompt:
      "What could change there in three weeks that you could see from space?",
    fields: [
      tick("Had approval and permission from counselor and parent or guardian"),
      line("Specific location"),
      tick("Tracked and monitored the images for three weeks"),
      box("What you have learned", 5),
    ],
  },
  "8": {
    after: [
      box(
        "8a or 8b only: your 500-word report, if you don't use another sheet",
        36,
      ),
      box("8a or 8b only: your 500-word report, continued", 16),
    ],
  },
  "8.a": {
    prompt: "What would you tell a friend about this book first?",
    fields: [
      line("Book and author"),
      tick("Counselor approved the book"),
      tick("Wrote the 500-word report (there is space for it after 8c)"),
    ],
  },
  "8.b": {
    list: true,
    prompt: "What were people there trying to find out or show?",
    fields: [
      line("Place you visited", "Date (optional)"),
      tick("Visited the place"),
      tick("Wrote the 500-word report (there is space for it after 8c)"),
    ],
  },
  "8.c": {
    prompt: "What would make your troop want to hear the next sentence?",
    fields: [
      line("Which of the two topics"),
      box("Speech outline", 9),
      tick("Counselor approved the outline before the speech"),
      tick("Gave the five-minute prepared speech to your troop"),
    ],
  },
  "9": {
    prompt: "How could you learn about a place too deep and dark to visit?",
    fields: [
      grid(
        "Four methods marine scientists use",
        n(4),
        [
          ["Method", 0.9],
          ["Description", 2.1],
        ],
        3,
      ),
    ],
  },
};
export default plan;
