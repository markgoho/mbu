import {
  box,
  careers,
  draw,
  grid,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const shared = tick("Shared what you learned with counselor");
const permission = tick("Got permission from parent or guardian");
const approval = tick(
  "Got permission from parent or guardian, and counselor's approval",
);
const fromVisit = [
  tick("Took photographs, if allowed"),
  tick("Requested brochures"),
  tick(
    "Shared what you learned with counselor, with any photos and brochures you got",
  ),
];

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Look around the room. What here did not grow? What is it made from?",
    fields: [
      grid(
        "Ten minerals",
        n(10),
        [
          ["Mineral", 1],
          ["Product it is used for", 1.2],
          ["Countries where it can be found (for 1c)", 1.6],
        ],
        1.8,
      ),
    ],
  },
  "1.b": {
    prompt:
      "Follow one food from the field to the store. Where was metal or rock used?",
    fields: [split(["Producing things that are grown", "Processing them"], 5)],
  },
  "1.c": {
    prompt:
      "Look at the countries in your table. Which come up more than once?",
    fields: [talk("where your minerals can be found", 3)],
  },
  "2": {
    prompt: "What is each mine close to on the map? Why might that matter?",
    fields: [
      tick(
        "Obtained a map of your state or region that shows major cities, highways, rivers and railroads",
      ),
      tick("Marked five mining enterprises on it"),
      grid(
        "Five mining enterprises",
        n(5),
        [
          ["Location", 1.1],
          ["Resource processed", 1],
          ["Surface or underground", 0.9],
          ["How it is used (optional)", 1.3],
        ],
        2.2,
      ),
      discussed,
    ],
  },
  "3": {
    prompt:
      "Picture a mine at work: the machines, the rock, the air. What could go wrong?",
    fields: [
      {
        kind: "grid",
        label: "Notes for your talk (optional)",
        rows: 5,
        cols: [
          { name: "Hazard at an active mine", w: 1 },
          { name: "How miners are protected from it", w: 1.6 },
        ],
        lines: 2,
      },
    ],
    after: [tick("Discussed hazards and protective measures with counselor")],
  },
  "3.a": {
    prompt: "What does each one keep safe?",
    fields: [
      grid(
        "Personal protective equipment",
        [
          "Hard hat",
          "Safety glasses",
          "Earplugs",
          "Dust mask or respirator",
          "Self-rescue device",
          "High-visibility vest",
        ],
        [
          ["How it is worn", 1],
          ["How it is used", 1],
        ],
        2.2,
      ),
    ],
  },
  "3.b": {
    prompt: "Which of these could happen to a hand, and which to a foot?",
    fields: [
      grid(
        "Hazards to hands and feet",
        ["Impact", "Pinch", "Vibration", "Slipping", "Tripping or falling"],
        [["How miners protect themselves", 1]],
        2,
      ),
    ],
  },
  "3.c": {
    prompt: "Which dangers can't a person see, hear or smell?",
    fields: [
      box("How monitoring equipment warns miners of imminent danger", 4),
      grid(
        "How each may be used in mine rescues",
        ["Robots", "Drones", "Other technology"],
        [["Use", 1]],
        2,
      ),
    ],
  },
  "4": {
    prompt:
      "Look at a photo of an abandoned mine or quarry. What danger can you see? What could be hidden?",
    fields: [talk("the dangers at an abandoned mine or quarry", 6)],
  },
  "5.a": {
    prompt: "What is the first difference you notice between the two?",
    fields: [
      tick("Got approval from parent or guardian"),
      grid(
        "Two types of mines",
        [
          "Type of mine",
          "Resource exploration",
          "Mine planning and permitting",
          "Types of equipment used",
          "Minerals produced",
        ],
        [
          ["Mine 1", 1],
          ["Mine 2", 1],
        ],
        2.8,
      ),
      split(
        [
          "Similarities between the two mines (for 5a)",
          "Differences between them (for 5a)",
        ],
        5,
      ),
      tick("Took both virtual tours, with counselor's assistance"),
      discussed,
    ],
  },
  "5.b": {
    prompt:
      "Pick one mineral in the exhibit. What did people do before they had it?",
    fields: [
      approval,
      line("Museum and exhibit you visited"),
      split(["History of the exhibit", "Type of mining it represents"], 5),
      grid(
        "How mineral resources have influenced history",
        n(3),
        [["Example", 1]],
        3,
      ),
      tick("Visited the exhibit"),
    ],
  },
  "5.c": {
    prompt: "What has to happen before the first load leaves the mine?",
    fields: [
      approval,
      line("Active mine you visited", "Resource mined there"),
      grid(
        "Tasks required",
        ["Explore", "Plan", "Permit", "Mine", "Process"],
        [["What you found out", 1]],
        3.5,
      ),
      tick("Visited the active mine"),
      ...fromVisit,
    ],
  },
  "5.d": {
    prompt: "Pick one machine. What job would be hard to do without it?",
    fields: [
      approval,
      line("Equipment manufacturer or supplier you visited"),
      {
        kind: "grid",
        label: "Mining equipment: notes for your talk (optional)",
        rows: 5,
        cols: [
          { name: "Type of equipment", w: 1 },
          { name: "Part of the mining process where it is used", w: 1.6 },
        ],
        lines: 1.6,
      },
      tick("Visited the manufacturer or supplier"),
      tick("Discussed the equipment and where in mining it is used"),
      ...fromVisit,
    ],
  },
  "5.e": {
    prompt: "Why would a miner want smaller pieces?",
    fields: [
      split(
        [
          "Method that uses a chemical process (optional)",
          "Another method (optional)",
        ],
        4,
      ),
      box("The difference between smelting and refining", 3),
      tick("Discussed the two methods with counselor"),
    ],
  },
  "5.f": {
    prompt: "What in your area might not be there without the mine?",
    fields: [
      line(
        "Local mine",
        "Historian, community leader or business person you learned from",
      ),
      grid(
        "History of the mine",
        [
          "What is or was mined",
          "How the deposit was found",
          "Mining techniques and processes",
          "How the resource is or was used",
        ],
        [["What you learned", 1]],
        2.6,
      ),
      box("How mining has affected your community", 4),
      grid(
        "Consequences of mining in your area, if any",
        ["Social", "Cultural", "Economic"],
        [["What you noted", 1]],
        2,
      ),
      shared,
    ],
  },
  "6.a": {
    prompt: "What could leave the site in the air or water? Who checks?",
    fields: [
      line("Modern mining site"),
      box("What is being done to help control environmental impacts", 6),
      box("What you learned about mining and sustainability", 4),
      tick("Shared what you learned"),
    ],
  },
  "6.b": {
    prompt: "What would you want this land to look like in 50 years?",
    fields: [
      box("Reclamation in mining is", 4),
      split(
        [
          "How it pertains to the Leave No Trace Seven Principles",
          "How it pertains to the Outdoor Code",
        ],
        7,
      ),
    ],
  },
  "6.c": {
    prompt:
      "Compare photos of the Summit Bechtel Reserve then and now. What changed?",
    fields: [
      split(
        [
          "Values: land for wildlife (optional)",
          "Values: land for people (optional)",
        ],
        5,
      ),
      box("The Summit Bechtel Reserve: from mine site to today (optional)", 5),
      tick("Discussed both topics with counselor"),
    ],
  },
  "7.a": {
    prompt: "What would you have to bring with you that a mine on Earth has?",
    fields: [
      box("Anticipated benefits of interplanetary mining", 4),
      grid(
        "How NASA and private investors may do each one",
        ["Search for minerals", "Extract minerals", "Process minerals"],
        [["What you learned", 1]],
        2.2,
      ),
      box(
        "Primary reasons for mining the moon, other planets or near-Earth asteroids",
        4,
      ),
      split(
        [
          "How exploration in space differs from Earth",
          "How mineral processing differs",
        ],
        5,
      ),
      grid(
        "Difficulties with samples in space (optional)",
        ["Exploring", "Collecting", "Analyzing"],
        [["Notes for your talk", 1]],
        2,
      ),
      shared,
      tick("Discussed the difficulties with counselor"),
    ],
  },
  "7.b": {
    prompt: "What lives on the ocean floor? What might mining do to it?",
    fields: [
      grid(
        "Three minerals dissolved in seawater or found on the ocean floor",
        n(3),
        [["Mineral", 1]],
        1.4,
      ),
      grid(
        "Three places where the ocean is mined today",
        n(3),
        [["Place", 1]],
        1.4,
      ),
      split(
        [
          "Chief incentives (optional)",
          "Reclamation necessary (optional)",
          "Special concerns (optional)",
        ],
        7,
      ),
      box("Sustainability problems that arise from mining the oceans", 5),
      tick("Shared the minerals and places with counselor"),
      discussed,
    ],
  },
  "7.c": {
    prompt: "What happens to a can or a phone after someone is done with it?",
    fields: [
      grid(
        "Recycled metals and nonmetals",
        [
          "Metal 1",
          "Metal 2",
          "Metal 3",
          "Metal 4",
          "Nonmetal 1",
          "Nonmetal 2",
        ],
        [
          ["Name", 1],
          ["How it can be recycled", 2.2],
        ],
        2.6,
      ),
      split(
        [
          "Effect on sustainability of natural resources",
          "How this idea is related to mining",
        ],
        9,
      ),
      discussed,
    ],
  },
  "7.d": {
    prompt:
      "Which of these is in something you use? Do you think its price went up or down?",
    fields: [
      permission,
      {
        kind: "grid",
        label: "Current prices",
        rows: 4,
        cols: [
          { name: "Commodity", w: 1.2 },
          { name: "Price", w: 1, short: true },
          { name: "Unit (optional)", w: 1 },
          { name: "Date (optional)", w: 0.8, short: true },
        ],
        lines: 1.5,
      },
      grid(
        "Five-year price trend for two of them",
        n(2),
        [
          ["Commodity", 1],
          ["What the price did", 2.2],
        ],
        2.6,
      ),
      draw(["First price graph (optional)", "Second (optional)"], 130),
      tick("Reported your findings to counselor"),
    ],
  },
  "8": careers(),
};
export default plan;
