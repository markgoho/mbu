import type {
  Column,
  PlanEntry,
  PlanField,
  WorksheetPlan,
} from "../lib/worksheet-plan.ts";

const terms = (rows: string[]): PlanField => ({
  kind: "grid",
  label: "Terms",
  rows,
  cols: [{ name: "Definition", w: 1 }],
  lines: 1.5,
});

const visit = (prompt: string): PlanEntry => ({
  prompt,
  fields: [
    { kind: "line", labels: ["Where you went, or what you watched or read"] },
    {
      kind: "box",
      label: "What you saw and learned, or your findings",
      lines: 9,
    },
  ],
});

const records = (id: string, first: Column[]): PlanEntry => ({
  fields: [
    {
      kind: "log",
      id,
      label: id,
      rows: 28,
      cols: [
        { name: "Date", w: 0.7, short: true },
        ...first,
        { name: "Medication", w: 1.2 },
        { name: "Vaccination", w: 1.2 },
        { name: "Mortality", w: 0.9 },
        { name: "Notes (optional)", w: 1.6 },
      ],
      lines: 1.6,
    },
    { kind: "tick", label: "Presented the records to counselor" },
  ],
});
const intakeAndGain: Column[] = [
  { name: "Feed intake", w: 1.1 },
  { name: "Weight gain", w: 0.9 },
];

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Which of these animals live near you? What do people keep each breed for, and what is it better at than others?",
    fields: [
      {
        kind: "grid",
        label: "Two breeds of each",
        rows: [
          "Horses 1",
          "Horses 2",
          "Dairy cattle 1",
          "Dairy cattle 2",
          "Beef cattle 1",
          "Beef cattle 2",
          "Sheep 1",
          "Sheep 2",
          "Hogs 1",
          "Hogs 2",
          "Poultry 1",
          "Poultry 2",
          "Goats 1",
          "Goats 2",
        ],
        cols: [
          { name: "Breed", w: 1 },
          { name: "Principal uses and merits", w: 1.8 },
          { name: "Where it originated", w: 1 },
        ],
        lines: 2.2,
      },
    ],
  },
  "2": {
    prompt:
      "How would you know an animal was sick? What could have brought the disease to it?",
    fields: [
      {
        kind: "log",
        id: "Livestock diseases",
        label: "Livestock diseases",
        rows: [
          "Horses 1",
          "Horses 2",
          "Dairy cattle 1",
          "Dairy cattle 2",
          "Beef cattle 1",
          "Beef cattle 2",
          "Sheep 1",
          "Sheep 2",
          "Hogs 1",
          "Hogs 2",
          "Poultry 1",
          "Poultry 2",
          "Goats 1",
          "Goats 2",
        ],
        cols: [
          { name: "Disease", w: 1 },
          { name: "Symptoms", w: 1.6 },
          { name: "How it is contracted", w: 1.4 },
          { name: "How it could be prevented", w: 1.6 },
        ],
        lines: 3.4,
      },
    ],
  },
  "3": {
    prompt:
      "Follow one mouthful of feed from start to finish. Where does it spend the most time in each animal? What can one animal eat that another can't?",
    fields: [
      { kind: "draw", labels: ["Ruminant", "Horse"], height: 190 },
      { kind: "draw", labels: ["Pig", "Poultry"], height: 190 },
      {
        kind: "grid",
        label: "How the differences affect feeding",
        rows: ["Ruminants", "Horses", "Pigs", "Poultry"],
        cols: [
          { name: "Different structure and function", w: 1 },
          { name: "How that affects nutritional management", w: 1 },
        ],
        lines: 4,
      },
    ],
  },
  "4": {
    prompt:
      "Picture one day of looking after this animal. What does it need every day, and what only a few times a year?",
    fields: [
      { kind: "line", labels: ["Animal"] },
      {
        kind: "grid",
        label:
          "How you would manage it: notes (optional; use the rows that apply)",
        rows: [
          "Nutritional (feeding) concerns",
          "Housing",
          "Disease prevention",
          "Waste control or removal",
          "Breeding programs",
          "Biosecurity",
        ],
        cols: [{ name: "Your plan", w: 1 }],
        lines: 4,
      },
    ],
  },
  "5.a": {
    prompt:
      "Pick one trait a producer might want more of. How would they get it into the next generation?",
    fields: [{ kind: "box", lines: 5 }],
  },
  "5.b": {
    fields: [
      { kind: "split", labels: ["Pure breeding", "Cross breeding"], lines: 4 },
    ],
  },
  "5.c": {
    prompt: "What was slower, harder or impossible before this technology?",
    fields: [
      {
        kind: "grid",
        label: "Two modern technologies",
        rows: ["1", "2"],
        cols: [
          { name: "Technology, and the animals it is used for", w: 1 },
          { name: "Advantages", w: 1.3 },
        ],
        lines: 3,
      },
    ],
  },
  "6": { optionPages: true },
  "7": {
    prompt:
      "Which part of this badge did you like most? Who gets paid to do that?",
    fields: [
      { kind: "line", labels: ["Career 1", "Career 2", "Career 3"] },
      { kind: "line", labels: ["The one you picked"] },
      {
        kind: "split",
        labels: ["Education", "Training", "Experience"],
        lines: 5,
      },
      { kind: "box", label: "Why it might interest you", lines: 3 },
      { kind: "tick", label: "Discussed with counselor" },
    ],
  },

  "6.beef-cattle.a": {
    list: true,
    prompt:
      "Before a visit, write three questions for the operator. What surprised you? What would be the hardest part of the job?",
    fields: [
      { kind: "line", labels: ["Where you went, or what you watched or read"] },
      {
        kind: "grid",
        label: "From the operator, if you visited: how the cattle were",
        rows: ["Handled", "Fed", "Weighed", "Shipped"],
        cols: [{ name: "What you learned", w: 1 }],
        lines: 2,
      },
      {
        kind: "box",
        label: "What you saw and learned, or your findings",
        lines: 7,
      },
    ],
  },
  "6.beef-cattle.b": {
    prompt:
      "Follow the cattle from arriving to leaving. Where might they stop, turn or bunch up?",
    fields: [
      { kind: "draw", labels: ["Feedlot plan, or corral plan"], height: 380 },
    ],
  },
  "6.beef-cattle.c": {
    prompt:
      "Which cuts have you eaten? Find where they come from on your sketch.",
    fields: [
      {
        kind: "draw",
        labels: ["Principal wholesale and retail cuts of beef"],
        height: 260,
      },
      {
        kind: "grid",
        label: "USDA dual grading system",
        rows: ["What it grades"],
        cols: [
          { name: "First system", w: 1 },
          { name: "Second system", w: 1 },
        ],
        lines: 1.5,
      },
      {
        kind: "split",
        labels: [
          "First system: grades, and the basis of each",
          "Second system: grades, and the basis of each",
        ],
        lines: 9,
      },
    ],
  },
  "6.beef-cattle.d": {
    prompt:
      "Sort them first: which are male, which are female, which are young?",
    fields: [
      terms([
        "Bull",
        "Steer",
        "Bullock",
        "Cow",
        "Heifer",
        "Freemartin",
        "Heiferette",
        "Calf",
      ]),
    ],
  },

  "6.dairy.a": {
    fields: [
      {
        kind: "box",
        label: "How a cow or goat turns forage and grain into milk",
        lines: 5,
      },
      {
        kind: "split",
        labels: ["Feeds typical for dairy cows", "Feeds fed to beef cows"],
        lines: 4,
      },
      { kind: "box", label: "How they differ", lines: 2 },
    ],
  },
  "6.dairy.b": {
    prompt:
      "What do you think milk is mostly made of? What does a carton label list, and what does it leave out?",
    fields: [
      { kind: "pick", items: ["Cow's milk", "Goat's milk"] },
      {
        kind: "grid",
        label: "Components of milk",
        rows: 7,
        cols: [
          { name: "Component", w: 2 },
          { name: "Amount", w: 1, short: true },
        ],
        lines: 1.4,
      },
    ],
  },
  "6.dairy.c": {
    fields: [
      { kind: "box", label: "Requirements for grade A milk", lines: 5 },
      {
        kind: "split",
        labels: ["How milk is pasteurized", "Why"],
        lines: 4,
      },
    ],
  },
  "6.dairy.d": {
    prompt:
      "Follow the milk from the cow to the truck. What touches it, and how is that kept clean?",
    fields: [
      {
        kind: "split",
        labels: ["Milking equipment", "Sanitation standards"],
        lines: 7,
      },
    ],
  },
  "6.dairy.e": {
    prompt: "Sort them first: which are cattle and which are goats?",
    fields: [
      terms([
        "Bull",
        "Cow",
        "Steer",
        "Heifer",
        "Springer",
        "Buck",
        "Doe",
        "Kid",
      ]),
    ],
  },
  "6.dairy.f": visit(
    "What was cleaner, louder or bigger than you expected? What would you ask the people who work there?",
  ),

  "6.horse.a": {
    prompt:
      "Where would you keep feed, tack and water? How would you lead a horse out safely?",
    fields: [{ kind: "draw", labels: ["Barn and exercise yard"], height: 200 }],
  },
  "6.horse.b": {
    prompt: "What did people have to do another way before they had horses?",
    fields: [
      {
        kind: "split",
        labels: ["History of the horse", "Benefits to people"],
        lines: 4,
      },
      {
        kind: "grid",
        label:
          "Notes for your talk (optional): your two breeds from requirement 1, and two more",
        rows: ["1", "2", "3", "4"],
        cols: [
          { name: "Breed", w: 1 },
          { name: "Special uses", w: 2 },
        ],
        lines: 1.5,
      },
      { kind: "tick", label: "Discussed with counselor" },
    ],
  },
  "6.horse.c": {
    prompt:
      "Sort them first: which are about age or sex, which about type, and which about color?",
    fields: [
      terms([
        "Mare",
        "Stallion",
        "Gelding",
        "Foal",
        "Colt",
        "Filly",
        "Mustang",
        "Quarter horse",
        "Draft horse",
        "Pacer",
        "Trotter",
        "Pinto",
        "Calico",
        "Palomino",
        "Roan",
        "Overo",
        "Tobiano",
      ]),
    ],
  },
  "6.horse.d": visit(
    "What does the first hour of the day look like there? Which jobs can't wait?",
  ),
  "6.horse.e": {
    prompt: "What would change if the same horse worked twice as hard?",
    fields: [
      {
        kind: "box",
        label: "Feeding a horse that does light work",
        lines: 5,
      },
      {
        kind: "split",
        labels: [
          "Why feed changes with the kind of horse",
          "Why feed changes with the work",
        ],
        lines: 4,
      },
      {
        kind: "split",
        labels: ["Colic is", "What can cause it", "Symptoms"],
        lines: 4,
      },
    ],
  },

  "6.sheep-or-goat": { fields: [{ kind: "pick", items: ["Sheep", "Goat"] }] },
  "6.sheep-or-goat.a": {
    fields: [
      {
        kind: "draw",
        labels: ["Live lamb or goat, with the wholesale and retail cuts"],
        height: 215,
      },
    ],
  },
  "6.sheep-or-goat.b": {
    prompt: "Compare two wool things you own. Which one itches, and why?",
    fields: [{ kind: "talk", lines: 4 }],
  },
  "6.sheep-or-goat.c": {
    prompt: "Look for goat or sheep milk on store labels, not only on food.",
    fields: [{ kind: "box", label: "Products", lines: 4 }],
  },
  "6.sheep-or-goat.d.1": records("Lamb or goat records", intakeAndGain),
  "6.sheep-or-goat.d.2": visit(
    "What did the animals do when people came close? What takes most of the farmer's time?",
  ),
  "6.sheep-or-goat.e": {
    fields: [
      {
        kind: "grid",
        label: "Terms for the animal you chose",
        rows: 5,
        cols: [
          { name: "Term", w: 1 },
          { name: "Definition", w: 4 },
        ],
        lines: 1.5,
      },
    ],
  },

  "6.hog.a": {
    prompt: "Which part of the animal does bacon come from?",
    fields: [
      {
        kind: "draw",
        labels: ["Principal wholesale and retail cuts of pork"],
        height: 260,
      },
      {
        kind: "grid",
        label: "Recommended USDA grades of pork",
        rows: 5,
        cols: [
          { name: "Grade", w: 1 },
          { name: "Basis", w: 2.4 },
        ],
        lines: 2,
      },
    ],
  },
  "6.hog.b": {
    prompt:
      "Put the stages from breeding to weaning in order. What is the sow's body doing in each one?",
    fields: [
      {
        kind: "box",
        label: "Outline: from breeding through weaning",
        lines: 10,
      },
      {
        kind: "talk",
        label: "Notes for your talk: growth and finishing periods",
        lines: 4,
      },
    ],
  },
  "6.hog.c.1": records("Feeder pig records", intakeAndGain),
  "6.hog.c.2": visit("How are the pigs, or the meat, protected from germs?"),
  "6.hog.d": { fields: [terms(["Gilt", "Sow", "Barrow", "Boar"])] },

  "6.avian.a": {
    prompt:
      "Walk through the house as a bird. What do you need in a day, and how does fresh air reach you?",
    fields: [
      { kind: "draw", labels: ["Layer house or broiler house"], height: 215 },
      {
        kind: "grid",
        label: "Protecting birds from heat, cold and bad weather",
        rows: [
          "Insulation",
          "Ventilation",
          "Temperature controls",
          "Automatic lights",
          "Other controls",
        ],
        cols: [{ name: "How it is used", w: 1 }],
        lines: 2,
      },
      {
        kind: "box",
        label: "Why light is important for egg production",
        lines: 3,
      },
    ],
  },
  "6.avian.b": { fields: [{ kind: "box", lines: 4 }] },
  "6.avian.c": {
    prompt: "What does an egg carton at the store tell you?",
    fields: [
      { kind: "box", label: "How eggs are graded", lines: 4 },
      {
        kind: "grid",
        label: "Classes of chicken meat",
        rows: 6,
        cols: [
          { name: "Class", w: 1 },
          { name: "Description", w: 2 },
        ],
        lines: 1.6,
      },
    ],
  },
  "6.avian.d.1": records("Egg flock records", [
    { name: "Feed purchased", w: 1.1 },
    { name: "Eggs sold", w: 0.9 },
  ]),
  "6.avian.d.2": records("Chicken records", intakeAndGain),
  "6.avian.d.3": visit(
    "How many birds does one person look after? What do machines do there that people used to do?",
  ),
  "6.avian.e": {
    prompt: "Sort them first: by age, then by male and female.",
    fields: [terms(["Chick", "Pullet", "Hen", "Cockerel", "Cock", "Capon"])],
  },
};
export default plan;
