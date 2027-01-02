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
      "What did people use for heat and light before electricity? What came before that?",
    fields: [box("How humans have used energy throughout history", 8)],
  },
  "1.b": {
    prompt:
      "Which change would you have noticed most if you had lived through it?",
    fields: [
      {
        kind: "grid",
        label: "Plan for your timeline: at least six major energy milestones",
        rows: 8,
        cols: [
          { name: "Date (optional)", w: 0.7, short: true },
          { name: "Milestone", w: 1.2 },
          { name: "How energy use changed society (optional)", w: 1.8 },
        ],
        lines: 2,
      },
      tick("Created the timeline poster, with drawings or printed images"),
      discussed,
    ],
  },
  "2.a": {
    prompt:
      "Walk through one room or one campsite. What is hot, plugged in or under pressure?",
    fields: [
      grid(
        "Five potential energy hazards",
        n(5),
        [
          ["Hazard", 1],
          ["How to prevent or manage it", 1.6],
        ],
        2,
      ),
    ],
  },
  "2.b": { each: [tick("Demonstrated safe use")] },
  "3.a": {
    prompt: "What can make something move, heat up or light up?",
    fields: [
      box("Energy is", 2),
      grid("At least five types of energy", n(5), [["Type", 1]], 1.3),
      discussed,
    ],
  },
  "3.b": {
    prompt:
      "For each device: what goes in to make it work, and what comes out?",
    fields: [
      grid(
        "Three devices from the list",
        n(3),
        [
          ["Device", 0.8],
          ["How it uses energy", 1.4],
          ["Its energy conversions", 1.4],
        ],
        4,
      ),
      discussed,
    ],
  },
  "3.c": {
    prompt:
      "What could you make turn, light up, warm up or ring? What would supply the energy?",
    fields: [
      tick("Constructed a system that makes at least two energy conversions"),
      box("Your system, and the energy conversions it makes (optional)", 5),
      discussed,
    ],
  },
  "4.a": {
    prompt:
      "Who sends the electric bill? What do they say about where the power comes from?",
    fields: [
      split(["Sources for your home", "Sources for your community"], 4),
      discussed,
    ],
  },
  "4.b": {
    prompt:
      "Start at your outlet and work backward. What is the first thing outside?",
    fields: [draw(["How electricity gets to your house"], 210), discussed],
  },
  "5": {
    prompt: "Which of these have you seen in use near you?",
    fields: [
      grid(
        "Your three options",
        n(3),
        [
          ["Option", 0.8],
          ["How it generates electricity", 1.5],
          ["Environmental impact", 1.5],
        ],
        4,
      ),
    ],
  },
  "5.a.1": {
    fields: [
      split(
        [
          "How batteries store chemical energy",
          "How it becomes electrical energy",
        ],
        5,
      ),
      talk(
        "the impact of battery production, and how to recycle or dispose of batteries",
        3,
        "Option A",
      ),
    ],
  },
  "5.a.2": {
    fields: [
      line("Battery you built", "Voltage, if you measured it"),
      tick("Built a voltaic pile or a fruit battery"),
      tick("Measured the voltage with a multimeter, or lit a small LED"),
    ],
  },
  "5.b.1": {
    fields: [
      split(
        [
          "How fossil fuels are mined",
          "How they are used to produce electricity",
        ],
        5,
      ),
    ],
  },
  "5.b.2": {
    fields: [
      box("What you noticed (Option B; optional)", 3),
      tick("Did the experiment"),
    ],
  },
  "5.c.1": {
    fields: [
      {
        kind: "grid",
        label: "Countries that use geothermal energy",
        rows: 4,
        cols: [
          { name: "Country", w: 1 },
          { name: "How it harnesses the energy", w: 2 },
        ],
        lines: 2,
      },
    ],
  },
  "5.c.2": {
    fields: [
      draw(["Plan for your model (Option C; optional)"], 120),
      tick("Built a model of the power plant and reservoir"),
    ],
  },
  "5.d.1": { fields: [box("Water energy is", 5)] },
  "5.d.2": {
    fields: [
      box("What happened in your test (Option D; optional)", 3),
      tick("Built a mini water wheel"),
      tick("Tested it"),
    ],
  },
  "5.e.1": {
    fields: [box("How infrared energy can be used to generate electricity", 5)],
  },
  "5.e.2": {
    fields: [
      {
        kind: "grid",
        label: "Temperatures you compared",
        rows: 6,
        cols: [
          { name: "What you measured", w: 2 },
          { name: "Temperature", w: 1, short: true },
        ],
        lines: 1.3,
      },
    ],
  },
  "5.f.1": {
    fields: [
      box("Nuclear energy is", 3),
      split(["Fission", "Small modular reactors"], 5),
    ],
  },
  "5.f.2": { fields: [tick("Simulated a chain reaction with dominoes")] },
  "5.g.1": {
    fields: [
      box("Why radio waves are a form of electromagnetic energy", 3),
      grid(
        "Three common devices that use radio waves",
        n(3),
        [
          ["Device", 1],
          ["Energy or information it transmits", 1.8],
        ],
        2,
      ),
    ],
  },
  "5.g.2.a": { fields: [tick("Demonstrated signals")] },
  "5.g.2.b": { fields: [box("Heating patterns you observed", 3)] },
  "5.h.1": {
    fields: [
      draw(["Your circuit (Option H; optional)"], 110),
      tick("Built a circuit that uses a solar cell as its energy source"),
    ],
  },
  "5.h.2": {
    fields: [
      line("What you cooked (optional)"),
      tick("Built a solar pizza box oven"),
      tick("Tested it by cooking something in it"),
    ],
  },
  "5.i.1": {
    fields: [
      split(
        [
          "U.S. states that use the most wind power",
          "Foreign countries that use the most",
        ],
        4,
      ),
    ],
  },
  "5.i.2": {
    fields: [
      {
        kind: "grid",
        label: "Blade variations you tested",
        rows: 4,
        cols: [
          { name: "Blades", w: 1 },
          { name: "What happened", w: 1.6 },
        ],
        lines: 1.6,
      },
      tick("Built a small windmill"),
    ],
  },
  "6.a": {
    prompt:
      "What should all the slices of a pie chart add up to? Which slice do you expect to be the biggest?",
    fields: [
      draw(
        [
          "First pie chart of U.S. energy use, if you don't use another sheet",
          "Second pie chart",
        ],
        190,
      ),
      line(
        "Where you got your information (optional)",
        "Year of the numbers (optional)",
      ),
      split(["Your findings (optional)", "Cost impacts (optional)"], 5),
      tick("Discussed the findings and cost impacts with counselor"),
    ],
  },
  "6.b": {
    prompt:
      "Walk through the building at a quiet time. What is on, warm, humming or letting air in?",
    fields: [
      line("Place you audited"),
      {
        kind: "grid",
        label: "What you found in the audit (optional)",
        rows: 8,
        cols: [
          { name: "Where", w: 1 },
          { name: "What you found", w: 2 },
        ],
        lines: 1.5,
      },
      tick("Performed the energy audit"),
      discussed,
    ],
  },
  "6.c": {
    prompt:
      "Follow one ordinary day from waking up to going to bed. When do you use the most energy?",
    fields: [
      box("Ways you and your family can use energy resources more wisely", 7),
      box("Sustainable energy sources are", 3),
      split(
        [
          "How reuse can change your energy use",
          "How recycling can change your energy use",
        ],
        5,
      ),
      discussed,
    ],
  },
  "7.a": {
    prompt: "What problem is each one trying to solve?",
    fields: [
      split(
        [
          "Emerging technologies for generating energy",
          "Emerging technologies for distributing energy",
        ],
        7,
      ),
      discussed,
    ],
  },
  "7.b": {
    prompt: "What energy around you goes unused today?",
    fields: [
      draw(["Your future energy solution"], 210),
      box("How it would work (optional)", 5),
      discussed,
    ],
  },
  "8.a": careers(undefined, "8a"),
  "8.b": hobby(),
};
export default plan;
