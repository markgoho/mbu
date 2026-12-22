import {
  box,
  grid,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const approval = tick("Got approval from parent or guardian, and counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "A doctor treats one patient at a time. Who looks after the health of a whole town?",
    fields: [box("Public health is", 3)],
  },
  "1.b": {
    prompt:
      "Which of these can pass from one person to another, and which can't?",
    fields: [
      grid(
        "How each one is contracted",
        [
          "E. coli",
          "Tetanus",
          "AIDS",
          "Encephalitis",
          "Salmonellosis",
          "Lyme disease",
          "Coronavirus (COVID-19)",
        ],
        [["Your explanation", 1]],
        1.7,
      ),
    ],
  },
  "1.c": {
    fields: [
      grid(
        "Four diseases you chose",
        n(4),
        [
          ["Disease", 0.8],
          ["How it is contracted", 1.3],
          ["How it might be prevented", 1.3],
        ],
        1.9,
      ),
    ],
  },
  "1.d": {
    prompt: "Which of the ten are not caused by a germ?",
    fields: [
      log(
        "All 10 diseases from 1c",
        [
          "Gonorrhea",
          "West Nile virus",
          "Botulism",
          "Influenza",
          "Syphilis",
          "Hepatitis",
          "Emphysema",
          "Meningitis",
          "Herpes",
          "Lead poisoning",
        ],
        [
          { name: "Type or form", w: 0.8 },
          { name: "Possible vectors for transmission", w: 1.1 },
          { name: "Ways to help prevent exposure or spread", w: 1.4 },
          { name: "Available treatments", w: 1.2 },
        ],
        2.3,
      ),
    ],
  },
  "2.a": {
    prompt: "How could a body get ready for a germ it has never met?",
    fields: [box("Immunization means", 2)],
  },
  "2.b": {
    prompt:
      "Where could you find a current vaccine schedule? Who could help you read it?",
    fields: [
      split(
        [
          "Eight for a young child",
          "Two to repeat periodically",
          "One for everyone, every year",
        ],
        8,
      ),
    ],
  },
  "2.c": {
    prompt:
      "For each name in your 1b table, does any vaccine exist, even one only for travelers?",
    fields: [talk("which ones have no immunization available", 3)],
  },
  "3": {
    prompt: "Can water look clean and still make you sick?",
    fields: [
      box("Why safe drinking water matters: notes for your talk (optional)", 3),
      grid(
        "Ways to make water safe to drink at camp (optional)",
        n(2),
        [["Notes for your demonstration", 1]],
        2,
      ),
      grid(
        "Dishes and utensils",
        ["Washed", "Dried", "Kept sanitary"],
        [
          ["At home", 1],
          ["In camp", 1],
        ],
        2.2,
      ),
      tick("Discussed safe drinking water and the spread of disease"),
      tick(
        "Demonstrated two ways to make water safe to drink that can be used at camp",
      ),
      tick("Explained the care of dishes and utensils in your demonstration"),
    ],
  },
  "4": {
    prompt: "What do mosquitoes and mice need to live near people?",
    fields: [
      box("A vector is", 2),
      grid(
        "How they can be controlled",
        ["In your home", "In your community", "At camp"],
        [
          ["Insects", 1],
          ["Rodents", 1],
        ],
        2.6,
      ),
      box("Why this is important", 3),
      split(
        [
          "Vectors that individuals can easily control",
          "Vectors that need long-term, collective action",
        ],
        4,
      ),
    ],
  },
  "5": { fields: [approval] },
  "5.a": {
    fields: [
      line("Facility or operation you visited (5a)"),
      tick("Visited it"),
    ],
  },
  "5.a.1": {
    prompt: "Follow one flush, or one bag of trash. Where does it end up?",
    fields: [box("How it safely treats and disposes of the waste (5a)", 6)],
  },
  "5.a.2": { fields: [tick("Discussed with counselor")] },
  "5.a.3": {
    prompt: "At a camp with no toilet and no trash can, what has to change?",
    fields: [
      split(["Disposing of sewage (5a)", "Disposing of solid waste (5a)"], 5),
    ],
  },
  "5.b": {
    fields: [
      line("Food service facility you visited (5b)"),
      tick("Visited it"),
    ],
  },
  "5.b.1": {
    prompt:
      "Follow one food from delivery to the plate. Where could it pick up germs?",
    fields: [
      tick("Observed food preparation, handling and storage"),
      box("How the facility keeps food from becoming contaminated (5b)", 5),
    ],
  },
  "5.b.2": {
    prompt: "Why does food keep longer in a refrigerator than on a counter?",
    fields: [
      grid(
        "Microorganisms in food (5b)",
        [
          "Conditions that let them multiply",
          "What helps prevent them from growing and spreading",
          "How to kill them",
        ],
        [["What you found out", 1.4]],
        2.6,
      ),
    ],
  },
  "5.b.3": {
    prompt: "Can you tell by looking whether food is hot enough inside?",
    fields: [talk("checking food temperatures", 3, "5b")],
  },
  "5.b.4": {
    fields: [tick("Discussed your visit and what you learned with counselor")],
  },
  "6.a": {
    prompt: "Which of these could harm you without you noticing?",
    fields: [
      grid(
        "Health dangers from pollution",
        ["Air", "Water", "Noise"],
        [["Dangers", 1]],
        2.2,
      ),
    ],
  },
  "6.b": {
    prompt: "Which harm starts right away, and which takes years to show?",
    fields: [
      grid(
        "Health dangers (no names)",
        ["Tobacco use", "Alcohol abuse", "Drug abuse"],
        [["Dangers", 1]],
        2.2,
      ),
    ],
  },
  "6.c": {
    prompt:
      "Why can a medicine that helps one person be dangerous for another?",
    fields: [
      grid(
        "Health dangers from abusing them (no names)",
        ["Illegal drugs", "Prescription drugs"],
        [["Dangers", 1]],
        2.6,
      ),
    ],
  },
  "7": { fields: [approval] },
  "7.a": { fields: [line("Public health agency")] },
  "7.a.1": { fields: [tick("Visited the agency")] },
  "7.a.2": { fields: [tick("Got to know the agency's website")] },
  "7.b.1": {
    prompt: "Does anything appear in both lists? Why might the lists differ?",
    fields: [
      line("Your community", "Year of the figures on deaths"),
      grid(
        "Four leading causes in your community",
        n(4),
        [
          ["Causes of death (mortality)", 1],
          ["Causes of disease", 1],
        ],
        1.6,
      ),
      box("How the two lists compare", 3),
      box(
        "How the agency is trying to reduce illness and death from these causes",
        5,
      ),
    ],
  },
  "7.b.2": {
    prompt:
      "Several people in one town get the same illness. How would anyone notice?",
    fields: [box("The agency's role in an outbreak", 5)],
  },
  "7.b.3": {
    prompt:
      "After the water from a flood is gone, what could still harm people?",
    fields: [talk("help the agency can provide in a disaster", 5)],
  },
  "8": {
    prompt: "Which part of this badge would you like to work on every day?",
    fields: [
      line("Profession you picked"),
      split(["Education", "Training", "Experience"], 5),
      tick("Discussed what you learned with counselor"),
    ],
  },
};
export default plan;
