import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Start with your head and work down to your feet. What would protect each part of you?",
    fields: [
      split(
        [
          "Safety equipment (optional)",
          "Tools (optional)",
          "Clothing (optional)",
        ],
        7,
      ),
      tick("Discussed with counselor"),
      tick("Used what was needed while meeting the other requirements"),
    ],
  },
  "1.b": {
    prompt:
      "Where would a tractor drive in? If something went wrong, what would you need to reach fast?",
    fields: [
      draw(["Plan of a well-equipped farm shop"], 330),
      {
        kind: "grid",
        label: "Mandatory safety devices and features (optional)",
        rows: 6,
        cols: [
          { name: "Device or feature", w: 1 },
          { name: "Where it is in the shop", w: 1 },
        ],
        lines: 1.5,
      },
      tick("Pointed out the shop's mandatory safety devices and features"),
    ],
  },
  "1.c": {
    prompt:
      "With the machine shut off, look at it from every side. Where would a warning do the most good?",
    fields: [
      line("Piece of equipment"),
      {
        kind: "grid",
        label: "Universal warning and safety symbols",
        rows: 8,
        cols: [
          { name: "Symbol", w: 1 },
          { name: "What it means", w: 2 },
        ],
        lines: 1.6,
      },
      tick("Found all the symbols on it"),
    ],
  },
  "1.d": {
    prompt:
      "If a product splashed in your eye, what would you want to know right away?",
    fields: [
      split(["A safety data sheet is", "Why it is used"], 4),
      box("Materials you use that have an SDS (optional)", 3),
      tick("Obtained the SDS for each hazardous material you used"),
    ],
  },
  "2.a": {
    prompt:
      "A diesel engine has no spark plugs to light the fuel. What happens inside the cylinder instead?",
    fields: [box("How a diesel engine produces or transfers power", 6)],
  },
  "2.b": {
    prompt:
      "Push on one end of a tube full of water. What happens at the other end?",
    fields: [box("How a hydraulic system produces or transfers power", 6)],
  },
  "2.c": {
    prompt:
      "On a bicycle, how does the push on the pedals get to the back wheel?",
    fields: [
      line("Transmission, or the other power system you picked"),
      box("How it produces or transfers power", 6),
    ],
  },
  "3": {
    prompt:
      "Before you start each job: what will hold the work still, and what will protect your eyes and hands?",
  },
  "3.a": {
    fields: [tick("Replaced the handle of a tool found on the farm")],
  },
  "3.b": {
    fields: [
      tick(
        "Organized a tool rack, or a storage system for nails, bolts, nuts and washers",
      ),
    ],
  },
  "3.c": {
    fields: [tick("Properly dressed the mushroomed head with a hand file")],
  },
  "3.d": {
    fields: [tick("Correctly dressed a screwdriver tip with a hand file")],
  },
  "4": {
    prompt:
      "How will you make sure that the machine is off and can't start or move? Which parts could burn you?",
  },
  "4.a": {
    fields: [
      line("Engine-powered machine (optional)"),
      tick("Greased all fittings"),
      tick("Changed the oil"),
      tick("Changed the oil filter"),
      tick("Cleaned the air filter"),
      tick("Cleaned the radiator fins"),
      tick("Replaced the fuel filters"),
    ],
  },
  "4.b": {
    prompt: "What does the operator's manual say to check before each use?",
    fields: [
      line("Engine-powered machine"),
      grid(
        "Your preoperational checklist (4b)",
        [
          "Engine coolant",
          "Engine oil",
          "Hydraulic and/or transmission fluid",
          "Battery voltage (with a voltmeter)",
        ],
        [
          ["What to check", 1],
          ["What you found", 1],
        ],
        2,
      ),
      {
        kind: "grid",
        label: "More checks for your checklist (4b, optional)",
        rows: 6,
        cols: [
          { name: "Item", w: 1 },
          { name: "What to check", w: 1.2 },
          { name: "What you found", w: 1.2 },
        ],
        lines: 1.6,
      },
      tick(
        "Created the checklist, including coolant, engine oil, hydraulic and/or transmission fluid, and battery voltage",
      ),
      tick("Used it to conduct a preoperational check of the machine"),
    ],
  },
  "4.c": {
    prompt:
      "What could cold, damp or mice do to a machine that sits for months?",
    fields: [
      line("Farm machine (optional)"),
      box("What you did to prepare it (optional)", 5),
      tick("Prepared the machine for winter storage"),
    ],
  },
  "5": {
    prompt:
      "What repair does the shop see again and again that could have been prevented?",
    fields: [
      line("Implement dealer", "Job of the person you interviewed"),
      grid(
        "What you learned",
        [
          "Hints on good preventive maintenance",
          "Why it is important",
          "The costs",
          "What causes wear or damage",
        ],
        [["Answer", 1]],
        2,
      ),
      tick("Visited the implement dealer"),
      tick("Interviewed the dealer technician or service manager"),
      tick("Reported what you learned"),
    ],
  },
  "6": {
    list: true,
    prompt:
      "After the machine is shut off, what could still be under pressure, hot or able to move? What will protect your eyes and hands?",
    fields: [
      {
        kind: "grid",
        label: "The procedure you picked, in order (6)",
        rows: 8,
        cols: [
          { name: "Step", w: 1 },
          { name: "Explanation", w: 1.8 },
        ],
        lines: 1.9,
      },
    ],
  },
  "7.a": careers(undefined, "7a"),
  "7.b": hobby(),
};
export default plan;
