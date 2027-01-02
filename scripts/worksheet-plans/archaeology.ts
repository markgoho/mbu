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

const discussed = tick("Discussed your findings with counselor");

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Someone digs up an old cup. What would each kind of expert want to know about it?",
    fields: [
      box("Archaeology is", 2),
      grid(
        "Archaeology and other fields of study",
        ["Anthropology", "Geology", "Paleontology", "History"],
        [["How archaeology differs from it or relates to it", 1]],
        2.4,
      ),
      split(
        [
          "How archaeology is different from artifact collecting",
          "How it is different from treasure hunting",
        ],
        5,
      ),
    ],
  },
  "2": {
    prompt: "What would you want to know before anyone starts to dig?",
    fields: [
      grid(
        "Steps of the archaeological process",
        [
          "Site location",
          "Background research and research design",
          "Site survey and fieldwork",
          "Artifact identification and examination",
          "Interpretation",
          "Preservation",
          "Information sharing",
        ],
        [["What happens in this step", 1]],
        2.4,
      ),
    ],
  },
  "3": {
    prompt:
      "Two things lie in the ground, one above the other. What can that tell you, and what can't it?",
    fields: [
      {
        kind: "grid",
        label: "Ways to determine age (at least two)",
        rows: 3,
        cols: [
          { name: "Method", w: 1 },
          { name: "How it works", w: 2.4 },
        ],
        lines: 3,
      },
      split(["Absolute dating is", "Relative dating is"], 4),
    ],
  },
  "4": {
    prompt: "Which place or people from the past have you wondered about?",
    fields: [
      tick("Learned about five sites, some in the United States and some not"),
    ],
  },
  "4.a": {
    fields: [
      log(
        "Five archaeological sites",
        n(5),
        [
          { name: "Site, and where it is", w: 1 },
          { name: "How it became known to archaeologists", w: 1.2 },
          { name: "Information about the past found there", w: 1.4 },
          { name: "Questions it helps answer", w: 1.2 },
          { name: "Why it may be important to modern people", w: 1.3 },
          { name: "Age", w: 0.7 },
        ],
        6.6,
      ),
      box("How the ages of the five sites compare", 4),
      tick("Pointed out each site on a map"),
    ],
  },
  "4.b": {
    prompt: "What one thing about this site would you tell a friend first?",
    fields: [
      line("Site you chose", "Group"),
      box("Plan for your presentation (optional)", 6),
      tick("Gave the short presentation to the group"),
    ],
  },
  "5.a": {
    prompt: "Who owns the ground a site is on? Does that change the rules?",
    fields: [
      split(["Federal laws", "International conventions"], 7),
      box("State, county or local regulations, if there are any", 4),
    ],
  },
  "5.b": {
    fields: [
      line("Organization"),
      box("How it helps protect sites (optional)", 3),
    ],
  },
  "6.a": {
    prompt: "What is lost if a site is damaged before anyone studies it?",
    fields: [box("Why it is important", 4)],
  },
  "6.b": {
    prompt: "What could an archaeologist learn from exactly where it lies?",
    fields: [box("What people should do", 4)],
  },
  "6.c": {
    prompt: "What could you do at a site, and what could you do far from one?",
    fields: [box("Ways you can be a protector of the past", 5)],
  },
  "7.a": {
    prompt: "Pick one artifact. What does it tell you that a book could not?",
    fields: [
      line("Museum you visited"),
      box("How artifacts there help convey history", 5),
      tick("Visited the museum"),
      discussed,
    ],
  },
  "7.b": {
    prompt: "Who used it first? How did it come to your family?",
    fields: [
      line("Family artifact or heirloom"),
      box("Its history (optional)", 5),
      tick("Presented it to counselor"),
      tick("Discussed its history with counselor"),
    ],
  },
  "7.c": {
    prompt:
      "Can you write things down as they are thrown out, so that nobody has to dig through the trash?",
    fields: [
      grid(
        "One week of trash (leave out anything private)",
        Array.from({ length: 7 }, (_, i) => `Day ${i + 1}`),
        [["What was thrown out", 1]],
        2.2,
      ),
      box(
        "What archaeologists might learn from your trash (for 7c; optional)",
        5,
      ),
      discussed,
    ],
  },
  "8": {
    prompt:
      "Who lived in your area long ago? Do their descendants live there, or somewhere else, today?",
    fields: [
      line(
        "Group who lived in your area more than 100 years ago",
        "When they lived in your area (optional)",
      ),
      grid(
        "Their ways of life",
        [
          "Housing",
          "Clothing",
          "Arts and crafts",
          "Tools",
          "Trade and markets",
          "Rituals and religions",
          "Diets",
          "Relationships with other groups in the area",
        ],
        [["What you found out", 1]],
        2.4,
      ),
      box("What you would expect to find at a site where they lived", 5),
      box("How they influenced your current community", 5),
    ],
  },
  "9.a": {
    prompt:
      "What was your part in the project? How did it help the archaeologist?",
    fields: [
      tick("Got permission from parent or guardian and from counselor"),
      line("Project", "Archaeologist you assisted"),
      {
        kind: "grid",
        label: "Hours on the project (optional record)",
        rows: 5,
        cols: [
          { name: "Date", w: 0.7, short: true },
          { name: "Hours", w: 0.5, short: true },
          { name: "What you did", w: 3 },
        ],
        lines: 1.5,
      },
      split(
        [
          "Your involvement in the project",
          "What you learned about archaeology",
        ],
        7,
      ),
      box("The steps of archaeological inquiry (for 9a)", 5),
      tick("Assisted a qualified archaeologist for at least eight hours"),
      tick("Followed the archaeologist's directions and all safety procedures"),
    ],
  },
  "9.b": {
    prompt: "Which things lie close together? What might that mean?",
    fields: [
      tick("Got counselor's approval"),
      line("Qualified archaeologist who designed the project"),
      draw(
        [
          "Simulated site: where the artifacts and features are, and how far apart",
        ],
        250,
      ),
      {
        kind: "grid",
        label: "Your analysis of the simulated site",
        rows: 8,
        cols: [
          { name: "Artifact or feature", w: 1 },
          { name: "What is near it", w: 1.1 },
          { name: "What you think it shows", w: 1.6 },
        ],
        lines: 2.2,
      },
      split(
        [
          "How the environment can affect the interpretation",
          "How time can affect the interpretation",
        ],
        7,
      ),
      split(
        [
          "How you would share results with other researchers",
          "How you would share them with the public",
        ],
        6,
      ),
      tick(
        "Took part in the project, at a simulated site with artifacts and features",
      ),
      tick("Used the steps of archaeological inquiry"),
    ],
  },
  "10": {
    fields: [tick("Was supervised by a qualified archaeologist or instructor")],
  },
  "10.a": {
    prompt: "What should a visitor notice first?",
    fields: [
      line("Exhibit", "Where it is displayed"),
      box("What you did (optional)", 3),
      tick("Helped prepare the exhibit for display in a public area"),
    ],
  },
  "10.b": {
    prompt:
      "What was harder than you expected? What might that say about the people who did it long ago?",
    fields: [
      line("Item you re-created, or skill you practiced"),
      box("Your brief report: the experiment", 7),
      box("Your brief report: its results", 6),
      tick("Used the methods of experimental archaeology"),
    ],
  },
  "11.a": careers(undefined, "11a"),
  "11.b": hobby(),
};
export default plan;
