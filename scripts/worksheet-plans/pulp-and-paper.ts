import {
  box,
  grid,
  line,
  n,
  pickedCareer,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What did people write on before they had paper? What would today be like if all the paper disappeared?",
    fields: [
      box("The history of papermaking", 9),
      split(
        [
          "The part paper products play in our society",
          "The part they play in our economy",
        ],
        6,
      ),
    ],
  },
  "2.a": {
    prompt: "How long does a tree have to grow before it is big enough to use?",
    fields: [
      grid(
        "What the industry does",
        ["Plants trees", "Grows trees", "Harvests trees"],
        [["Ways it is done", 1]],
        2.8,
      ),
    ],
  },
  "2.b": {
    prompt:
      "If you cut some trees every year, how could you be sure never to run out?",
    fields: [box("How the supply of trees keeps pace with the demand", 5)],
  },
  "2.c": {
    prompt:
      "Besides wood, what else does a forest provide? Who or what depends on it?",
    fields: [
      box("How the industry has incorporated sustainable forest management", 5),
    ],
  },
  "2.d": {
    prompt: "What goes into a paper mill, and what comes out besides paper?",
    fields: [
      grid(
        "How the industry has addressed pollution",
        n(2),
        [["What it has done", 1]],
        2.8,
      ),
    ],
  },
  "3": {
    prompt:
      "Which trees have needles, and which have broad leaves? Do paper mills use both?",
    fields: [
      line("First type of tree", "Second type", "Third type", "Fourth type"),
    ],
  },
  "3.a": {
    prompt:
      "What else is made from a tree? What else can happen in a forest while the trees grow?",
    fields: [
      split(
        [
          "Other uses of the trees (optional)",
          "Other uses of the forestland (optional)",
        ],
        5,
      ),
      tick("Discussed both with counselor"),
    ],
  },
  "3.b": {
    prompt: "Wood fibers are held tightly together. What could loosen them?",
    fields: [
      split(["One way of getting fibers from wood", "Another way"], 6),
      box("The major differences between them", 4),
    ],
  },
  "3.c": {
    prompt:
      "Compare a brown paper bag with a sheet of printer paper. What is different?",
    fields: [
      split(["Why some pulps are bleached", "The bleaching process"], 6),
    ],
  },
  "4": {
    prompt:
      "Tear a scrap of paper and look closely at the edge. What do you see?",
    fields: [
      box("How paper is made", 7),
      talk("how paper is recycled", 5, "4"),
      tick("Made a sheet of paper by hand"),
    ],
  },
  "5": {
    prompt:
      "Compare a page from a glossy magazine with a page from a newspaper. How do they feel? How do the photos look?",
    fields: [
      split(["Coated paper is", "Why it is coated"], 4),
      {
        kind: "grid",
        label: "Coated papers",
        rows: 5,
        cols: [
          { name: "Kind of coated paper", w: 1 },
          { name: "Major uses", w: 1.6 },
        ],
        lines: 1.8,
      },
      box(
        "One other way paper is changed, by chemical or mechanical means, and the new use this makes possible",
        4,
      ),
    ],
  },
  "6": {
    prompt:
      "Go from room to room. Which products are made of paper but are not for writing on?",
    fields: [
      grid(
        "Pulp or paper products in your home (nothing private, such as letters or bills)",
        n(15),
        [
          ["Product", 2.4],
          ["Shared an example (10 of them)", 1],
        ],
        1.5,
      ),
      tick("Shared examples of 10 of these products with counselor"),
    ],
  },
  "7": {
    fields: [tick("Got approval from parent or guardian, and from counselor")],
  },
  "7.a": {
    prompt: "Follow the wood from the gate. What happens to it first?",
    fields: [
      line("Pulp mill you visited (7a)"),
      box("How the mill converts wood to cellulose fibers", 7),
      tick("Visited the pulp mill"),
    ],
  },
  "7.b": {
    prompt: "Where does the wet pulp start to look like paper?",
    fields: [
      line("Paper mill you visited (7b)", "Paper you got a sample of"),
      box("Processes used for making this paper", 7),
      box("How this paper will be used", 3),
      tick("Visited the paper mill and got a sample of the paper made there"),
    ],
  },
  "7.c": {
    prompt: "What arrives at the plant, and what leaves it?",
    fields: [
      line("Container plant or box plant you visited (7c)"),
      box("How the plant's products are made", 6),
      tick("Visited the plant"),
    ],
  },
  "7.d": {
    prompt:
      "What is mixed in with the paper that should not be there? What happens to it?",
    fields: [
      line("Collection or sorting facility you visited (7d)"),
      box("The operations there", 6),
      tick("Visited the facility"),
    ],
  },
  "7.e": {
    prompt:
      "Think of a paper product that works better than an older one. Who worked out how to make it?",
    fields: [
      split(
        [
          "How paper products are developed (7e)",
          "Role of research and development (7e)",
        ],
        5,
      ),
      tick("If you used the internet: had parent or guardian's permission"),
      tick("Shared what you learned with counselor"),
    ],
  },
  "8": pickedCareer(),
};
export default plan;
