import {
  box,
  careers,
  draw,
  grid,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Sunlight, a radio signal and an X-ray are all radiation. What might make one of them more harmful than another?",
    fields: [
      box("Radiation is", 3),
      split(["Ionizing radiation", "Nonionizing radiation"], 5),
    ],
  },
  "1.b": {
    prompt:
      "Which activities in this badge could use a radiation source? What would you ask before each one starts?",
    fields: [
      split(
        [
          "How limiting time reduces exposure",
          "How increasing distance reduces it",
          "How shielding reduces it",
        ],
        5,
      ),
      box(
        "Steps you would take to minimize exposure while completing this badge",
        5,
      ),
    ],
  },
  "1.c": {
    prompt:
      "Who needs this warning? Where would they have to see it in time to stay safe?",
    fields: [
      split(["What the symbol looks like", "Where it should be used"], 4),
    ],
  },
  "1.d": {
    prompt:
      "Some of it comes from above us and some from below. What could be sending it?",
    fields: [
      split(
        [
          "How we are exposed from outside the earth",
          "How we are exposed on earth",
        ],
        6,
      ),
      grid(
        "Four examples of NORM in your house or grocery store",
        n(4),
        [
          ["Example", 1],
          ["Why it is radioactive", 2],
        ],
        2.2,
      ),
    ],
  },
  "1.e": {
    prompt:
      "You stand near a campfire, then you get ash on your sleeve. When you walk away, what comes with you?",
    fields: [
      split(["Radiation exposure", "Radiation contamination"], 4),
      split(
        [
          "Hazards to humans",
          "Hazards to the environment",
          "Hazards to wildlife",
        ],
        6,
      ),
      box(
        "How you worked out your dose (optional; leave out anything private)",
        4,
      ),
      line(
        "Your approximate annual dose, with its unit",
        "Typical expected dose of a nuclear power plant worker",
      ),
      box("How the two compare", 3),
    ],
  },
  "2.a": {
    prompt:
      "Which of these are parts of something else on the list? Which ones travel away from an atom?",
    fields: [
      grid(
        "What each term means",
        [
          "Atom",
          "Nucleus",
          "Proton",
          "Neutron",
          "Electron",
          "Quark",
          "Isotope",
          "Alpha particle",
          "Beta particle",
          "Gamma ray",
          "X-ray",
          "Ionization",
          "Radioactivity",
          "Radioisotope",
          "Stability",
        ],
        [["Your explanation", 1]],
        1.9,
      ),
    ],
  },
  "2.b": {
    prompt:
      "What stays the same in all three isotopes of your element? What changes?",
    fields: [
      line("Element you chose"),
      grid(
        "Three isotopes",
        n(3),
        [
          ["Isotope notation, with atomic and mass numbers", 1.5],
          ["Protons (optional)", 0.8],
          ["Neutrons (optional)", 0.8],
          ["Electrons (optional)", 0.8],
        ],
        2,
      ),
      tick(
        "Constructed 3-D models of the atoms of all three, showing neutrons, protons and electrons",
      ),
      draw(
        ["How quarks make up protons and neutrons, if you don't make a model"],
        126,
      ),
      tick(
        "Explained or showed how quarks make up protons and neutrons, in a separate model or diagram",
      ),
    ],
  },
  "3.a": {
    prompt:
      "What would you need to do to a tiny charged particle to speed it up, steer it and see what it hits?",
    fields: [box("How a particle accelerator works", 6)],
  },
  "3.b.1": {
    prompt: "How can someone study a thing that is too small to see?",
    fields: [
      line("Accelerator, research lab or university"),
      tick("Visited an accelerator, research lab or university"),
      box("How they study the nucleus or nucleons (3b1, optional)", 4),
      tick(
        "Discussed with a scientist how they study the properties of the nucleus or nucleons",
      ),
    ],
  },
  "3.b.2": {
    prompt:
      "What question were the scientists trying to answer? Who uses the answer now?",
    fields: [
      line("Accelerator 1 (3b2)", "Accelerator 2", "Accelerator 3"),
      {
        kind: "grid",
        label: "Several experiments conducted (3b2)",
        rows: 4,
        cols: [
          { name: "Experiment", w: 1.2 },
          { name: "Basic science", w: 1.2 },
          { name: "Practical applications", w: 1.2 },
        ],
        lines: 2.8,
      },
    ],
  },
  "4.a": {
    prompt:
      "Watch the moving part of the electroscope. What do you think made it move?",
    fields: [
      tick("Built an electroscope (4a)"),
      tick("Showed how it works"),
      tick("Placed a radiation source near the electroscope ball"),
      box("The effect the source causes, explained (4a)", 4),
    ],
  },
  "4.b": {
    prompt:
      "A jet too high to see can leave a white trail. What does the trail tell you?",
    fields: [
      tick("Built a cloud chamber (4b)"),
      tick("Showed how it can be used to see the tracks caused by radiation"),
      tick("Adults handled any dry ice"),
      box("What is happening in the chamber (4b)", 4),
    ],
  },
  "4.c": {
    prompt:
      "Can you tell which piece will change next? Can you guess about how many will?",
    fields: [
      {
        kind: "grid",
        label: "Your half-life experiment (4c, optional record)",
        rows: 5,
        cols: [
          { name: "Round", w: 0.7, short: true },
          { name: "Items left", w: 1, short: true },
          { name: "Round", w: 0.7, short: true },
          { name: "Items left", w: 1, short: true },
        ],
        lines: 1.3,
      },
      tick(
        "Performed an experiment demonstrating half-life with nonradioactive materials",
      ),
      talk("decay chains (4c)", 4),
    ],
  },
  "5.a": {
    prompt:
      "Before each reading, guess: will the count go up, go down or stay about the same?",
    fields: [
      tick(
        "Used a radiation survey meter to show how the counts per minute change as the source gets closer or farther",
      ),
      {
        kind: "grid",
        label: "Readings at different distances (5a, optional record)",
        rows: 4,
        cols: [
          { name: "Distance", w: 1, short: true },
          { name: "Counts per minute", w: 1, short: true },
        ],
        lines: 1.4,
      },
      tick("Placed three different materials between source and detector"),
      grid(
        "Readings with each material (5a, optional record)",
        n(3),
        [
          ["Material", 1],
          ["Counts per minute", 1],
        ],
        1.4,
      ),
      box(
        "The differences in the counts per minute, if any, explained (5a)",
        4,
      ),
      split(
        [
          "How time can reduce a dose (5a)",
          "How distance can reduce a dose (5a)",
          "How shielding can reduce a dose (5a)",
        ],
        5,
      ),
    ],
  },
  "5.b": {
    prompt:
      "You can't see or smell radon. Where in a building might a gas from the ground collect?",
    fields: [
      box("How radon is detected in homes (5b)", 4),
      grid(
        "The two kinds of test (5b)",
        ["Long-term", "Short-term"],
        [
          ["Steps taken (optional)", 1.3],
          ["How to interpret the results", 1.1],
          ["When it should be used", 1.1],
        ],
        6,
      ),
      tick("Discussed the steps taken for both test methods"),
      split(
        [
          "Health concerns related to radon gas (5b)",
          "Steps to reduce radon in buildings (5b)",
        ],
        6,
      ),
    ],
  },
  "5.c": {
    prompt:
      "Where is each person when the button is pressed? What is between them and the X-ray unit?",
    fields: [
      line("Place you visited (5c)"),
      tick("Visited a place where X-rays are used"),
      draw(
        [
          "Floor plan (5c), if you don't use another sheet: the unit, the unit operator and the patient",
        ],
        260,
      ),
      split(
        [
          "Precautions taken (5c)",
          "Why they are important for the operator's safety (5c)",
        ],
        6,
      ),
    ],
  },
  "6": {
    after: [
      {
        kind: "talk",
        label:
          "Notes for your talk (6): how nuclear energy is used to produce electricity",
        lines: 2,
      },
    ],
  },
  "6.a": {
    prompt:
      "In the mousetrap reactor, what does one ball do? What would change with fewer traps, or with traps farther apart?",
    fields: [
      draw(
        ["How nuclear fission happens (6a), if you don't use another sheet"],
        180,
      ),
      tick("Observed a mousetrap reactor set up by an adult"),
      box(
        "How a chain reaction could be started, using the mousetrap reactor (6a)",
        4,
      ),
      box("How it could be stopped or controlled in a nuclear reactor (6a)", 4),
      box('"Critical mass" means (6a)', 3),
    ],
  },
  "6.b": {
    prompt:
      "Do you expect your state to be above or below the figure for the whole country?",
    fields: [
      line("Plant or reactor (6b)"),
      tick("Had permission from parent or guardian"),
      tick("Visited it in person or online"),
      split(
        [
          "How a reactor works (6b)",
          "How the plant generates electricity (6b)",
        ],
        5,
      ),
      {
        kind: "grid",
        label: "How electricity is generated (6b)",
        rows: 7,
        cols: [
          { name: "Method (nuclear power plants, then others)", w: 1.6 },
          { name: "Percentage in the United States", w: 1 },
          { name: "Percentage in your state", w: 1 },
        ],
        lines: 1.4,
      },
      draw(["Graph (6b), if you don't use another sheet"], 175),
    ],
  },
  "7": {
    prompt:
      "What problem does each one solve? Why does nuclear science suit the job?",
    fields: [
      log(
        "Applications of nuclear science",
        [
          "Nuclear medicine",
          "Environmental applications",
          "Industrial applications",
          "Space exploration",
          "Radiation therapy",
        ],
        [
          { name: "Example", w: 1 },
          { name: "The application, and how nuclear science is used", w: 1.8 },
          { name: "Its significance to nuclear science", w: 1.4 },
        ],
        4.8,
      ),
    ],
  },
  "8": careers(),
};
export default plan;
