import type {
  Column,
  PlanEntry,
  PlanField,
  WorksheetPlan,
} from "../lib/worksheet-plan.ts";

const n = (count: number): string[] =>
  Array.from({ length: count }, (_, i) => String(i + 1));

const box = (label: string, lines = 4): PlanField => ({
  kind: "box",
  label,
  lines,
});
const split = (labels: string[], lines = 4): PlanField => ({
  kind: "split",
  labels,
  lines,
});
const tick = (label: string): PlanField => ({ kind: "tick", label });
const grid = (
  label: string,
  rows: string[],
  cols: [name: string, w: number][],
  lines: number,
): PlanField => ({
  kind: "grid",
  label,
  rows,
  cols: cols.map(([name, w]) => ({ name, w })),
  lines,
});

const names: [string, number][] = [
  ["Common name", 1],
  ["Scientific name", 1],
];

/** "Tell about an insect that can damage corn …", the same for cotton. */
const insect = (crop: string): PlanEntry => ({
  prompt: "Which part of the plant does it feed on, and at what stage?",
  fields: [
    { kind: "line", labels: ["Insect"] },
    split([`How it affects ${crop} production`, "How it is controlled"], 4),
  ],
});

const treeLog = (id: string, place: Column): PlanField => ({
  kind: "log",
  id,
  label: id,
  rows: 28,
  cols: [
    { name: "Site (1 or 2)", w: 0.6, short: true },
    { name: "Number on map", w: 0.7, short: true },
    { name: "Tree", w: 2 },
    { name: "Diameter at 4½ feet", w: 1, short: true },
    place,
  ],
  lines: 1.6,
});

const twoSites: PlanEntry = {
  prompt: "What would make two sites worth comparing?",
  fields: [
    { kind: "line", labels: ["Site 1", "Site 2"] },
    tick("Visited both sites"),
  ],
};
const siteFactors = split(
  [
    "Site 1: soil and other influencing factors",
    "Site 2: soil and other influencing factors",
  ],
  5,
);
const resultsGraph = (study: string): PlanField => ({
  kind: "draw",
  labels: [`${study}: graph or chart of your results`],
  height: 200,
});
const siteMaps: PlanField = {
  kind: "draw",
  labels: ["Map of site 1", "Map of site 2"],
  height: 230,
};

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Look closely at a real flower if you can. Which parts would an insect touch?",
    fields: [
      {
        kind: "draw",
        labels: ["A flowering plant, with five or more parts identified"],
        height: 190,
      },
      grid(
        "What each part does",
        n(7),
        [
          ["Part", 1],
          ["What it does", 2.4],
        ],
        1.4,
      ),
    ],
  },
  "2": {
    prompt:
      "Trace your last meal back to a plant. Then look around the room: what else started as one?",
    fields: [
      split(["How photosynthesis works", "Why it is important"], 6),
      grid(
        "Five ways humans depend on plants",
        n(5),
        [["We depend on plants for", 1]],
        1.6,
      ),
    ],
  },
  "3": {
    prompt:
      "What does the insect want from the flower? What does the plant get out of it?",
    fields: [box("Why honeybees and other pollinating insects matter", 5)],
  },
  "4": {
    prompt:
      "Think of a plant you have seen struggling. What did it have too much or too little of?",
    fields: [
      grid(
        "How each one affects plants",
        ["Water", "Light", "Air", "Temperature", "Pests"],
        [["Effect on plants", 1]],
        2.2,
      ),
      split(["Nature of soil", "Function of soil", "Importance of soil"], 5),
      split(
        [
          "Texture of fertile soil",
          "Structure of fertile soil",
          "Composition of fertile soil",
        ],
        5,
      ),
      box("How soil may be improved", 3),
    ],
  },
  "5": {
    prompt:
      "If you had one plant and wanted ten, which method would you try first?",
    fields: [
      grid(
        "How to propagate plants by",
        ["Seeds", "Roots", "Cuttings", "Tubers", "Grafting"],
        [["How it is done", 1]],
        2.6,
      ),
      { kind: "line", labels: ["Plant you grew, and the method"] },
      tick("Grew a plant"),
    ],
  },
  "6": {
    prompt:
      "Pick a plant you can see from your door. How could you find out whether it is native here?",
    fields: [
      grid(
        "Plants that grow near your home, by common name",
        n(10),
        [
          ["Native plants", 1],
          ["Cultivated plants", 1],
        ],
        1.4,
      ),
      grid(
        "Invasive non-native plants in your area",
        n(5),
        [
          ["Plant", 1],
          ["How it may be harmful", 2],
        ],
        2,
      ),
      box("How their spread may be avoided or controlled without damage", 4),
    ],
  },
  "7.a": {
    prompt: "What would a normal Tuesday look like in this job?",
    fields: [
      { kind: "line", labels: ["Career you researched"] },
      grid(
        "What you found",
        [
          "Training and education",
          "Costs",
          "Job prospects",
          "Salary",
          "Job duties",
          "Career advancement",
        ],
        [["Findings", 1]],
        2,
      ),
      {
        kind: "talk",
        label: "Notes for your talk: what might make it interesting",
        lines: 3,
      },
    ],
  },
  "7.b": {
    prompt: "What could you start this month with what you already have?",
    fields: [
      { kind: "line", labels: ["Hobby or healthy lifestyle"] },
      split(["Training needed", "Expenses", "Organizations"], 5),
      {
        kind: "talk",
        label: "Notes for your talk: short-term and long-term goals",
        lines: 4,
      },
    ],
  },
  "8": { optionPages: true },
  "9": {
    prompt:
      "Think of your last visit to a natural area. What did you do to leave its plants unharmed?",
    fields: [
      {
        kind: "talk",
        label: "Notes for your talk: why they matter to plant science",
        lines: 4,
      },
      split(
        [
          "How you followed the Leave No Trace Seven Principles",
          "How you followed the Outdoor Code",
        ],
        7,
      ),
    ],
  },

  // Option A: Agronomy
  "8.a.1": {
    prompt: "What does a small seed need from the soil right around it?",
    fields: [box("How to prepare a seedbed", 4)],
  },
  "8.a.2": {
    prompt: "Before you count, guess which kind will sprout best.",
    fields: [
      grid(
        "Germination test: 50 seeds of each",
        n(4),
        [
          ["Plant", 2],
          ["Live seeds out of 50", 1],
          ["Percentage of live seeds", 1],
        ],
        1.6,
      ),
      tick("Made and used a germination tester"),
    ],
  },
  "8.a.3": {
    prompt:
      "If you walked through a damaged field, what would you see that tells an insect from a disease?",
    fields: [
      grid(
        "One important pest and one important disease",
        ["Corn", "Small grains", "Cotton"],
        [
          ["Insect pest, and the damage", 1],
          ["Disease, and the damage", 1],
        ],
        3,
      ),
      grid(
        "Five weeds that compete with local crops",
        n(5),
        [
          ["Weed", 1],
          ["How to control it without harm", 2],
        ],
        2,
      ),
      tick("Collected the five weeds"),
    ],
  },
  "8.a.4": {
    prompt:
      "Compare your crop map with a rainfall map and a temperature map. What lines up?",
    fields: [
      grid(
        "Where the crops grow",
        ["Corn", "Cotton", "Forage crops", "Small grain crops", "Oil crops"],
        [
          ["Chief regions", 1],
          ["How climate and location help", 1.6],
        ],
        2.6,
      ),
      tick("Identified the regions on a map"),
    ],
  },
  "8.a.5.a.1": {
    fields: [
      {
        kind: "line",
        labels: ["Seed variety or experimental code number"],
      },
      tick("Plot inspected by counselor"),
    ],
  },
  "8.a.5.a.2": {
    prompt: "How many things with corn in them have you used today?",
    fields: [
      box("Modern methods of commercial corn farming", 4),
      split(["What corn adds to food", "What corn adds to fuel"], 4),
    ],
  },
  "8.a.5.a.3": insect("corn"),
  "8.a.5.b.1": { fields: [tick("Plot inspected by counselor")] },
  "8.a.5.b.2": {
    prompt: "Check the labels on what you are wearing.",
    fields: [
      box("Modern methods of commercial cotton farming", 4),
      split(["Uses of the fiber", "Uses of the seed", "Economic value"], 4),
    ],
  },
  "8.a.5.b.3": insect("cotton"),
  "8.a.5.c.1": {
    fields: [
      {
        kind: "log",
        id: "Forage sample log",
        label: "Forage sample log",
        rows: 14,
        cols: [
          { name: "Kind (perennial or annual grass, legume, weed)", w: 1.4 },
          { name: "Sample", w: 1.4 },
          { name: "Count", w: 0.5, short: true },
          { name: "How the grass or legume is used", w: 1.6 },
          { name: "Site where you found it", w: 1.6 },
        ],
        lines: 1.6,
      },
      tick("Labeled the samples for display"),
      tick("Shared the log with counselor"),
    ],
  },
  "8.a.5.c.2": {
    prompt: "What goes back into the soil, and what is carried away?",
    fields: [
      split(["How legumes can enrich the soil", "How they may deplete it"], 4),
      split(
        ["How livestock may enrich the soil", "How they may deplete it"],
        4,
      ),
    ],
  },
  "8.a.5.c.3": {
    fields: [
      grid(
        "Plants that are dangerous to livestock",
        n(5),
        [["Poisonous plant", 1]],
        1.4,
      ),
      box("Ways of using forage crops as feed", 3),
    ],
  },
  "8.a.5.d.1": {
    fields: [
      { kind: "line", labels: ["Year of the figures"] },
      {
        kind: "grid",
        label: "Production figures",
        rows: 7,
        cols: [
          { name: "Small grain crop", w: 1 },
          { name: "Production", w: 1, short: true },
        ],
        lines: 1.4,
      },
    ],
  },
  "8.a.5.d.2": {
    prompt: "Where along the way could grain be left behind or spoiled?",
    fields: [
      { kind: "line", labels: ["Small grain crop"] },
      split(
        ["How to reduce harvesting losses", "Modern methods of growing it"],
        5,
      ),
      tick("Helped harvest a crop of grain"),
    ],
  },
  "8.a.5.d.3": {
    prompt:
      "Follow one truckload from the time it arrives. What happens to it first?",
    fields: [
      { kind: "line", labels: ["Place you visited"] },
      box("Your notes, and the processes used", 8),
      tick("Told patrol, troop or class"),
    ],
  },
  "8.a.5.e.1": { fields: [tick("Plot inspected by counselor")] },
  "8.a.5.e.2": {
    prompt: "Read a few food labels. Where does soy turn up?",
    fields: [
      box("Modern methods of growing soybeans on a commercial scale", 4),
      {
        kind: "talk",
        label: "Notes for your talk: soybeans and our food supply",
        lines: 3,
      },
    ],
  },
  "8.a.5.e.3": {
    prompt:
      "Find a picture of a soybean just after it comes up. What do you notice?",
    fields: [box("Why a hard frost can be dangerous then", 3)],
  },

  // Option B: Horticulture
  "8.b.1": {
    prompt: "What did the people there spend most of their time doing?",
    fields: [
      { kind: "line", labels: ["Place you visited"] },
      box("What you learned about horticulture", 6),
    ],
  },
  "8.b.2": {
    prompt:
      "Read a plant tag at a garden store. How many of these terms are on it?",
    fields: [
      grid(
        "Terms",
        [
          "Hardiness zone",
          "Shade tolerance",
          "pH",
          "Moisture requirement",
          "Native habitat",
          "Texture",
          "Cultivar",
          "Ultimate size",
          "Disease resistance",
          "Habit",
          "Evergreen",
          "Deciduous",
          "Annual",
          "Perennial",
        ],
        [["What it means", 1]],
        1.6,
      ),
      { kind: "line", labels: ["Your hardiness zone"] },
      grid(
        "Landscape plants you like that suit your climate",
        n(10),
        names,
        1.4,
      ),
    ],
  },
  "8.b.3.a": {
    fields: [
      box("The difference between vegetative and sexual propagation", 3),
      split(["Advantages of vegetative", "Advantages of sexual"], 4),
      tick("Grew a plant from a cutting or graft"),
    ],
  },
  "8.b.3.b": {
    fields: [
      {
        kind: "line",
        labels: ["Plants (optional)", "Date transplanted (optional)"],
      },
      tick("Grew all 12 for at least one month"),
    ],
  },
  "8.b.3.c": {
    fields: [
      box("Why pruning is important", 3),
      tick("Demonstrated good pruning techniques"),
    ],
  },
  "8.b.3.d": {
    fields: [
      { kind: "line", labels: ["Tree or shrub, and where (optional)"] },
      tick("Got permission"),
      tick("Planted it properly"),
    ],
  },
  "8.b.4": {
    prompt:
      "Find a plant near you that is in the wrong place. What went wrong?",
    each: [{ kind: "box", lines: 3 }],
  },
  "8.b.5.a.1": {
    fields: [
      split(["Why you chose the mix", "What is in it"], 3),
      tick("Grew bedding plants in pots or flats"),
    ],
  },
  "8.b.5.a.2": {
    fields: [
      {
        kind: "log",
        id: "Bedding plant record",
        label: "Bedding plant record",
        rows: 14,
        cols: [
          { name: "Date", w: 0.6, short: true },
          { name: "Activities", w: 1.6 },
          { name: "Observations", w: 1.8 },
          { name: "Materials used", w: 1.3 },
          { name: "Costs", w: 0.6, short: true },
        ],
        lines: 1.6,
      },
      tick("Transplanted plants to the bed"),
      tick("Maintained the bed to the end of the season"),
    ],
  },
  "8.b.5.a.3": {
    prompt: "What would you see in a month if you skipped each one?",
    fields: [
      grid(
        "How each practice helps your plants",
        ["Mulching", "Fertilizing", "Watering", "Weeding", "Deadheading"],
        [["How it helps", 1]],
        1.6,
      ),
      tick("Demonstrated all five"),
    ],
  },
  "8.b.5.a.4": {
    fields: [split(["Gardening with annuals", "Gardening with perennials"], 4)],
  },
  "8.b.5.b.1": {
    fields: [
      grid("What you planted (optional record)", n(5), [["Plant", 1]], 1.4),
      tick("Planted five"),
      tick("Took full care of them for one season"),
    ],
  },
  "8.b.5.b.2": {
    fields: [
      box("Why pruning is necessary", 3),
      tick("Pruned a tree, vine or shrub properly"),
    ],
  },
  "8.b.5.b.3": {
    prompt: "Why not grow the tree from its own seed?",
    fields: [
      { kind: "line", labels: ["Type of graft (optional)"] },
      box("Why this method is useful", 3),
      tick("Demonstrated the graft"),
    ],
  },
  "8.b.5.b.4": {
    fields: [
      { kind: "line", labels: ["Crop"] },
      box("How it is processed for use", 4),
    ],
  },
  "8.b.5.c.1": {
    fields: [
      grid(
        "What you planted (optional record)",
        n(5),
        [["Tree or shrub", 1]],
        1.4,
      ),
      tick("Planted five or more"),
      tick("Took full care of them for one season"),
    ],
  },
  "8.b.5.c.2": {
    fields: [
      box("Why pruning is necessary", 3),
      tick("Pruned a tree or shrub properly"),
    ],
  },
  "8.b.5.c.3": {
    prompt: "If this tree were gone, what would people there miss?",
    fields: [
      grid(
        "Ten more trees",
        n(10),
        [...names, ["How it is used in the landscape", 1.4]],
        1.6,
      ),
    ],
  },
  "8.b.5.c.4": {
    fields: [
      {
        kind: "log",
        id: "Trees and shrubs described",
        label: "Trees and shrubs described",
        rows: 10,
        cols: [
          { name: "Tree or shrub", w: 1.2 },
          { name: "Size", w: 0.7 },
          { name: "Texture", w: 0.8 },
          { name: "Color", w: 0.8 },
          { name: "Flowers", w: 0.9 },
          { name: "Leaves", w: 0.9 },
          { name: "Fruit", w: 0.8 },
          { name: "Hardiness", w: 0.8 },
          { name: "Cultural requirements", w: 1.2 },
          { name: "Special characteristics", w: 1.3 },
        ],
        lines: 2,
      },
    ],
  },
  "8.b.5.c.5": {
    prompt: "Stand under a big tree, then out in the open. What changes?",
    fields: [
      grid(
        "Five ways trees help",
        n(5),
        [["How trees improve our environment", 1]],
        1.6,
      ),
    ],
  },
  "8.b.5.d.1": {
    prompt: "Where is the sun at midday? How will you reach the middle?",
    fields: [
      {
        kind: "draw",
        labels: ["Your design, at least 10 by 10 feet"],
        height: 180,
      },
      tick("Planted it"),
    ],
  },
  "8.b.5.d.2": {
    fields: [
      grid(
        "Plants in your garden",
        n(10),
        [
          ["Plant and variety", 1],
          ["Why you selected it (vegetables and flowers)", 1.6],
        ],
        1.6,
      ),
      tick("Planted 10 or more types"),
      tick("Took care of the plants for one season"),
    ],
  },
  "8.b.5.d.3": {
    fields: [
      grid(
        "Why each technique is used",
        [
          "Soil preparation",
          "Staking",
          "Watering",
          "Weeding",
          "Mulching",
          "Composting",
          "Fertilizing",
          "Pest management",
          "Pruning",
        ],
        [["Why it is used", 1]],
        1.6,
      ),
      tick("Demonstrated all nine"),
    ],
  },
  "8.b.5.d.4": {
    prompt: "What does a bird need to stay all year, and not only to visit?",
    fields: [
      grid(
        "Four things you could provide",
        n(4),
        [["What you could provide", 1]],
        1.6,
      ),
      grid(
        "Native plants that are beneficial to birds and wildlife",
        n(10),
        names,
        1.4,
      ),
    ],
  },

  // Option C: Field Botany
  "8.c.1": {
    fields: [{ kind: "line", labels: ["Natural area you visited"] }],
  },
  "8.c.1.a": {
    prompt: "What is growing in the shade, and what only in the sun?",
    fields: [
      split(["Largest species", "Most abundant species"], 3),
      box("Whether they cast shade on other plants", 2),
    ],
  },
  "8.c.1.b": {
    prompt: "Which of these would change if you walked a mile?",
    fields: [
      grid(
        "Environmental factors at your site",
        [
          "Latitude",
          "Climate",
          "Air and soil temperature",
          "Soil type and pH",
          "Geology",
          "Hydrology",
          "Topography",
        ],
        [
          ["What it is like at your site", 1.3],
          ["How it may influence plants (optional)", 1],
        ],
        2,
      ),
    ],
  },
  "8.c.1.c": {
    fields: [
      grid(
        "Differences in the types of plants (for the places you see)",
        [
          "Edge of a forest",
          "Near water",
          "Burned areas",
          "Near a road or railroad",
        ],
        [["What is different", 1]],
        2,
      ),
    ],
  },
  "8.c.2": {
    fields: [
      { kind: "line", labels: ["Study site, at least 100 by 100 feet"] },
      grid(
        "Plants in the study site",
        n(10),
        [
          ["Woody plant", 1.4],
          ["Native or exotic", 0.8],
          ["Non-woody plant", 1.4],
          ["Native or exotic", 0.8],
        ],
        1.5,
      ),
    ],
  },
  "8.c.3": {
    prompt:
      "Try the key on a plant you already know. Which question decided it?",
    fields: [
      box("How an identification key works", 3),
      grid(
        "Ten more plants, identified with a key",
        n(10),
        [["Plant", 1]],
        1.3,
      ),
      split(
        [
          "Common names and scientific names: the difference",
          "Why scientific names are important",
        ],
        4,
      ),
    ],
  },
  "8.c.4": {
    prompt:
      "What would someone a hundred years from now need to know about your specimen?",
    fields: [
      box("Why voucher specimens are important", 3),
      grid(
        "Your specimens (optional record)",
        n(10),
        [
          ["Plant", 1.4],
          ["Where and when you collected it", 1.6],
        ],
        1.15,
      ),
      tick("Got permission to collect"),
      tick("Collected, identified, pressed, mounted and labeled all 10"),
    ],
  },
  "8.c.5": {
    prompt: "What made the plant rare: where it lives, or what happened there?",
    fields: [
      tick("Obtained the list for your state"),
      box("What is being done to protect rare plants and natural areas", 4),
      box("Your paragraph about one rare plant", 7),
    ],
  },
  "8.c.6.a.1": {
    fields: [{ kind: "line", labels: ["Area of your inventory"] }],
  },
  "8.c.6.a.2": {
    fields: [tick("Collected, pressed and labeled")],
  },
  "8.c.6.a.3": {
    prompt:
      "Pick one species. Before you measure, guess which of its trees is the largest.",
    fields: [
      {
        kind: "log",
        id: "Tree inventory",
        label: "Tree inventory",
        rows: 14,
        cols: [
          { name: "Scientific name", w: 1.4 },
          { name: "Common name", w: 1.4 },
          { name: "Number", w: 0.6, short: true },
          { name: "Diameters at 4½ feet", w: 1.8 },
          { name: "Largest diameter", w: 0.9, short: true },
        ],
        lines: 1.6,
      },
    ],
  },
  "8.c.6.a.4": {
    fields: [
      grid(
        "Species they identified (optional record)",
        n(5),
        [["Tree or shrub", 1]],
        1.4,
      ),
      tick("Showed two or more people"),
    ],
  },
  "8.c.6.b.1": twoSites,
  "8.c.6.b.2": {
    fields: [tick("Studied both sites with transects at least 500 feet long")],
  },
  "8.c.6.b.3": {
    fields: [siteFactors],
    after: [resultsGraph("Transect Study")],
  },
  "8.c.6.b.3.a": {
    fields: [
      treeLog("Transect trees", {
        name: "Distance along the line (optional)",
        w: 1.2,
      }),
    ],
  },
  "8.c.6.b.3.b": {
    fields: [
      { kind: "see", id: "Transect trees" },
      { kind: "draw", labels: ["Map of site 1"], height: 110 },
      { kind: "draw", labels: ["Map of site 2"], height: 110 },
    ],
  },
  "8.c.6.c.1": twoSites,
  "8.c.6.c.2": { fields: [tick("Marked off nested plots at both sites")] },
  "8.c.6.c.3": { fields: [siteFactors], after: [resultsGraph("Nested Plot")] },
  "8.c.6.c.3.a": {
    fields: [
      treeLog("Nested plot trees", { name: "Notes (optional)", w: 1.2 }),
      siteMaps,
    ],
  },
  "8.c.6.c.3.b": {
    fields: [
      grid(
        "Trees and shrubs in the 10-by-10-foot plots",
        n(8),
        [
          ["Site 1", 1.6],
          ["Count", 0.5],
          ["Site 2", 1.6],
          ["Count", 0.5],
        ],
        1.4,
      ),
    ],
  },
  "8.c.6.c.3.c": {
    fields: [
      grid(
        "Plants in the 4-by-4-foot plots",
        n(12),
        [
          ["Site 1", 1.4],
          ["Count, or estimate in square inches", 0.9],
          ["Site 2", 1.4],
          ["Count, or estimate in square inches", 0.9],
        ],
        1.15,
      ),
    ],
  },
  "8.c.6.d.1": {
    fields: [{ kind: "line", labels: ["Herbarium, or its website"] }],
  },
  "8.c.6.d.2": {
    prompt:
      "If you wanted one specimen out of thousands, how would you find it?",
    fields: [
      split(["How specimens are arranged", "How researchers use them"], 4),
      { kind: "line", labels: ["Rare plant specimen you saw (if possible)"] },
    ],
  },
  "8.c.6.d.3": {
    prompt: "What could ruin a dried plant in fifty years?",
    fields: [
      split(
        ["How a specimen is mounted and prepared", "How to handle specimens"],
        4,
      ),
    ],
  },
  "8.c.6.d.4": { fields: [split(["Tools", "References"], 4)] },
  "8.c.6.e.1": {
    fields: [{ kind: "line", labels: ["Organization or agency"] }],
  },
  "8.c.6.e.2": {
    prompt: "What do they have to find out before they can protect a plant?",
    fields: [split(["How it studies them", "How it protects them"], 5)],
  },
  "8.c.6.e.3": {
    fields: [
      { kind: "line", labels: ["Nature preserve you visited (if possible)"] },
      box("Land management practices, and the threats they deal with", 5),
    ],
  },
};
export default plan;
