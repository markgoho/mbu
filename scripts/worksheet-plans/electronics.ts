import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt: "What could still hurt you after you unplug a device?",
    fields: [
      grid(
        "When you are",
        ["Using", "Building", "Altering", "Repairing"],
        [["Safety precautions", 1]],
        3.6,
      ),
    ],
  },
  "2.a": {
    prompt:
      "Look at the schematic of a simple circuit. Which symbols do you already know?",
    fields: [
      draw(["Schematic diagram, with all parts labeled"], 260),
      tick(
        "Shows resistors, capacitors, and transistors or integrated circuits",
      ),
      tick("Uses the correct symbols"),
    ],
  },
  "2.b": {
    prompt: "What would change if you took this part out?",
    fields: [
      grid(
        "Parts in your diagram",
        Array<string>(6).fill(""),
        [
          ["Part", 1],
          ["Its purpose", 2.4],
        ],
        1.6,
      ),
    ],
  },
  "3.a": {
    prompt:
      "What does a good solder joint look like? What does a bad one look like?",
    fields: [
      split(["Steps to solder (optional)", "Steps to desolder (optional)"], 5),
      tick("Showed the right way to solder"),
      tick("Showed the right way to desolder"),
    ],
  },
  "3.b": {
    prompt: "Where does the heat go when the iron touches a lead?",
    fields: [
      box("Ways to avoid heat damage (optional)", 3),
      tick("Showed how to avoid heat damage"),
    ],
  },
  "3.c": {
    prompt:
      "Look at both sides of a bare circuit board, or pictures of one. How could electricity get from one part to the next?",
    fields: [
      split(
        ["What a printed circuit board does", "Precautions when soldering one"],
        5,
      ),
    ],
  },
  "4.a": { after: [tick("Discussed all three with counselor")] },
  "4.a.1": {
    prompt: "What in your home turns itself on or off? How does it know when?",
    fields: [box("Notes for your talk (optional)", 4)],
  },
  "4.a.2": {
    prompt:
      "How many positions does a light switch have? What could you do with two switches that you can't do with one?",
    fields: [box("The basic principles", 5)],
  },
  "4.a.3": {
    prompt:
      "What can change smoothly, a little at a time, instead of only being on or off?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        n(3),
        [
          ["Analog application", 1],
          ["How electronics are used", 2],
        ],
        2.2,
      ),
    ],
  },
  "4.b": {
    prompt:
      "In a decimal number, each place is worth ten times the one to its right. What about in binary?",
    fields: [
      grid(
        "Decimal to binary",
        n(3),
        [
          ["Decimal number", 1],
          ["Your work", 2.4],
          ["Binary number", 1.2],
        ],
        3.4,
      ),
      grid(
        "Binary to decimal",
        n(3),
        [
          ["Binary number", 1.2],
          ["Your work", 2.4],
          ["Decimal number", 1],
        ],
        3.4,
      ),
      tick("Showed how to change three numbers each way"),
    ],
  },
  "4.c": {
    list: true,
    prompt: "What goes into your circuit, and what comes out?",
    fields: [
      line("Your project"),
      draw(["Schematic diagram, found or created, or attach it"], 260),
      tick("Built the circuit"),
      box("How the circuit operates", 6),
    ],
  },
  "5.a": {
    prompt: "Which of the three does your problem leave out?",
    fields: [
      grid(
        "Your problem",
        ["Current", "Voltage", "Resistance"],
        [["Value and unit, or “to find”", 1]],
        1.4,
      ),
      box("Your work and answer", 5),
      tick("Showed how to solve it using Ohm's law"),
    ],
  },
  "5.b": {
    prompt:
      "A circuit doesn't work and nothing looks broken. What would you want to know?",
    fields: [
      split(["Why test equipment is needed", "How it is used"], 4),
      grid(
        "Three types of test equipment",
        n(3),
        [
          ["Type", 1],
          ["How it operates", 2.4],
        ],
        2.6,
      ),
    ],
  },
  "5.c": {
    prompt: "How can you tell which end to start reading from?",
    fields: [
      grid(
        "Resistors you read (optional record)",
        Array<string>(4).fill(""),
        [
          ["Colors, in order", 2],
          ["Resistance value", 1],
        ],
        1.5,
      ),
      tick(
        "Demonstrated how to read the colored bands to find the resistance value",
      ),
    ],
  },
  "5.d": {
    prompt:
      "Look closely at a circuit board, or a picture of one. Are all the parts attached the same way?",
    fields: [
      box("How they differ", 4),
      grid(
        "Advantages",
        n(3),
        [
          ["Through Hole", 1],
          ["Surface Mount", 1],
        ],
        2,
      ),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
