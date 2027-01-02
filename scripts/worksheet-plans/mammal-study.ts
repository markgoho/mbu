import {
  box,
  careers,
  grid,
  hobby,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

/** The points of 3c, which 4c asks for again. */
const lifeHistory = (animal: string, option: string): PlanField[] => [
  line(animal),
  grid(
    `Life history of your ${animal.toLowerCase()} (${option})`,
    [
      "How it lived before humans affected its habitat",
      "How it reproduces",
      "What it eats",
      "Its natural habitat",
      "How it depends on plants and other animals, including humans",
      "How plants and other animals, including humans, depend on it",
      "How humans have benefited from it",
      "Whether it has benefited from humankind",
    ],
    [["What you learned", 1]],
    3.4,
  ),
];

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Compare a dog, a goldfish and a worm. What is the same? What is different?",
    fields: [
      grid(
        "Terms",
        ["Animal", "Invertebrate", "Vertebrate", "Mammal"],
        [["What it means", 1]],
        2.8,
      ),
      grid(
        "Three characteristics that only mammals have",
        n(3),
        [["Characteristic", 1]],
        2,
      ),
    ],
  },
  "2": {
    prompt:
      "How would you sort a big box of toy animals? Which group would you split first?",
    fields: [
      split(
        [
          "How the animal kingdom is classified",
          "Where mammals fit in the classification",
        ],
        6,
      ),
      grid(
        "Three mammals: phylum in the first row, species in the last",
        Array<string>(6).fill(""),
        [
          ["Level", 0.8],
          ["Mammal 1", 1],
          ["Mammal 2", 1],
          ["Mammal 3", 1],
        ],
        1.5,
      ),
      line("Name of mammal 1", "Name of mammal 2", "Name of mammal 3"),
    ],
  },
  "3.a": {
    prompt:
      "Many mammals hide from people. What might they leave behind that you could find?",
    fields: [
      line("First habitat or elevation", "Second habitat or elevation"),
      tick("Spent three hours in each one, six hours in total"),
      grid(
        "Mammals you identified by sight or sign (3a)",
        Array<string>(10).fill(""),
        [
          ["Species", 1.6],
          ["Sight or sign (optional)", 1],
          ["Number: first place", 0.9],
          ["Number: second place", 1],
        ],
        1.4,
      ),
      box("Why all mammals do not live in the same kind of habitat", 4),
    ],
  },
  "3.b": {
    prompt: "What time of day might different mammals be out?",
    fields: [
      line("Area of at least 4 acres"),
      line("The five dates (optional)"),
      tick("Spent three hours there on five different days, 15 hours in total"),
      grid(
        "Mammals you identified by sight or sign (3b)",
        Array<string>(10).fill(""),
        [
          ["Species", 1.6],
          ["Sight or sign (optional)", 1],
        ],
        1.4,
      ),
    ],
  },
  "3.c": {
    prompt: "What grew in your area before people changed it?",
    fields: lifeHistory("Nongame mammal", "3c"),
  },
  "4.a": {
    prompt: "Why might a museum keep many skins of the same kind of mouse?",
    fields: [
      tick(
        "Worked under the guidance of a nature center or natural history museum",
      ),
      tick("Made two study skins of rats or mice"),
      split(["Uses of study skins", "Uses of mounted specimens"], 4),
    ],
  },
  "4.b": {
    prompt: "What was the animal doing? What around it might explain that?",
    fields: [
      tick("Took good pictures of two kinds of mammals in the wild"),
      grid(
        "Your records (4b)",
        [
          "Kind of mammal",
          "Date(s)",
          "Time of day",
          "Weather conditions",
          "Approximate distance from the animal",
          "Habitat conditions",
          "Other factors that may have influenced it",
        ],
        [
          ["First mammal", 1],
          ["Second mammal", 1],
        ],
        2,
      ),
    ],
  },
  "4.c": {
    prompt:
      "Your state's wildlife agency sets hunting seasons. Which mammals are on its list?",
    fields: [
      ...lifeHistory("Native game mammal", "4c"),
      box("Your sources", 4),
    ],
  },
  "4.d": {
    prompt:
      "What could tell you which animal made a track? Look at toes, claws and size.",
    fields: [
      tick("Made the tracking pit"),
      tick("Baited the tracking pit"),
      split(
        [
          "Mammals that came to the bait",
          "Other animals that came to the bait",
        ],
        5,
      ),
    ],
  },
  "4.e": {
    prompt:
      "How would a scientist 100 years from now know where a specimen came from?",
    fields: [
      line("Natural history museum", "Date (optional)"),
      tick("Visited the museum"),
      split(
        ["How specimens are prepared (4e)", "How specimens are cataloged (4e)"],
        6,
      ),
      box("The purposes of museums", 4),
    ],
  },
  "4.f": {
    prompt: "What did the book tell you that surprised you?",
    fields: [
      line("Book title and author", "Mammal species"),
      box("Your 500-word report, if you don't use other paper", 18),
      box("Your 500-word report, continued (4f)", 18),
      tick("Shared and discussed the report with counselor"),
    ],
  },
  "4.g": {
    prompt:
      "Start at the end: what does the mammal eat? What did that animal eat?",
    fields: [
      grid(
        "Two possible food chains: soil in the first row, the carnivorous mammal in the last",
        Array<string>(6).fill(""),
        [
          ["Food chain 1", 1],
          ["Food chain 2", 1],
        ],
        1.6,
      ),
    ],
  },
  "5": {
    prompt:
      "Which mammals live near you? What do they need, and is there enough of it?",
    fields: [
      line("Project", "Mammal or mammals it will influence"),
      box(
        "What you did, and how it will influence their numbers (optional)",
        5,
      ),
      tick("Selected the project with counselor"),
      tick("Carried out the project"),
    ],
  },
  "6": {
    prompt: "How could an animal be harmed by a person who never touches it?",
    fields: [
      talk("why they matter to mammal study"),
      split(
        [
          "How you followed the Leave No Trace Seven Principles",
          "How you followed the Outdoor Code",
        ],
        7,
      ),
    ],
  },
  "7.a": careers(),
  "7.b": hobby(),
};
export default plan;
