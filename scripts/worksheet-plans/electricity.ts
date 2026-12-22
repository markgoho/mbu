import {
  box,
  draw,
  grid,
  line,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "Where is the electrical panel in your home? How is it labeled?",
    fields: [
      split(
        ["Turning off a particular circuit", "Turning off the whole house"],
        4,
      ),
    ],
  },
  "1.b": {
    prompt: "What must happen before anyone touches the person?",
    fields: [
      box("Steps, in order (optional)", 3),
      tick("Demonstrated the rescue, without using a real live wire"),
    ],
  },
  "1.c": {
    prompt: "When is it safer to stay in the car?",
    fields: [box("What you would do, step by step", 5)],
  },
  "1.d": {
    prompt: "What do you check before you go near the person?",
    fields: [
      box("Steps, in order (optional)", 3),
      tick("Showed how to render first aid"),
    ],
  },
  "1.e": {
    prompt:
      "An electrical burn can look small. What might you not be able to see?",
    fields: [
      box("Steps, in order (optional)", 3),
      tick("Showed how to treat an electrical burn"),
    ],
  },
  "1.f": {
    prompt: "How is this different from putting out a campfire?",
    fields: [box("What to do", 4)],
  },
  "1.g": {
    prompt: "Which places look like shelter but would not protect you?",
    fields: [box("What to do", 4)],
  },
  "2": {
    prompt: "Which outlet in your home has the most plugged into it?",
    fields: [
      {
        kind: "grid",
        label: "What you found",
        rows: 6,
        cols: [
          { name: "Where in the home", w: 1 },
          { name: "What you found", w: 1.8 },
          { name: "How to make it safer (optional)", w: 1.6 },
        ],
        lines: 1.8,
      },
      tick(
        "Completed the inspection, using the pamphlet's checklist or one approved by counselor",
      ),
      discussed,
    ],
  },
  "3": {
    prompt:
      "What could you bring near it that it might push away, not only pull?",
    fields: [
      split(["What it attracted (optional)", "What it repelled (optional)"], 3),
      tick("Made a simple electromagnet"),
      tick("Used it to show magnetic attraction"),
      tick("Used it to show magnetic repulsion"),
    ],
  },
  "4.a": {
    prompt:
      "Read the small print on a phone charger. What goes in, and what comes out?",
    fields: [
      grid(
        "Comparing the two",
        [
          "How it differs from the other",
          "Advantages",
          "Disadvantages",
          "Practical example of its use",
        ],
        [
          ["Direct current", 1],
          ["Alternating current", 1],
        ],
        2.8,
      ),
    ],
  },
  "4.b": {
    prompt:
      "Think of a power plant you have seen or heard of. What does it start with?",
    fields: [
      grid(
        "Three ways",
        n(3),
        [
          ["Way", 1],
          ["How it produces electricity", 2.6],
        ],
        2.6,
      ),
    ],
  },
  "5": {
    prompt: "What makes the hammer strike the bell again and again?",
    fields: [
      draw(["How a battery and an electric bell work"], 230),
      grid(
        "Components",
        Array<string>(6).fill(""),
        [
          ["Component", 1],
          ["Its purpose", 2.4],
        ],
        1.6,
      ),
    ],
  },
  "6.a": {
    prompt: "What might you notice if too much was plugged into one circuit?",
    fields: [
      box("Overloading an electric circuit means", 2),
      box(
        "What you have done to make sure your home circuits are not overloaded",
        3,
      ),
    ],
  },
  "6.b": {
    prompt:
      "Look for the label on each piece of equipment. What numbers does it give?",
    fields: [
      line("Circuit you checked", "Fuse or breaker size (amps)"),
      {
        kind: "grid",
        label: "Everything plugged into the circuit",
        rows: 7,
        cols: [
          { name: "Equipment", w: 1.6 },
          { name: "Power and voltage, if you use the power equation", w: 1.6 },
          { name: "Current draw (amps)", w: 1 },
        ],
        lines: 1.5,
      },
      line("Total current draw (amps)"),
      box("Is there an overload? How you know", 2),
    ],
  },
  "6.c": {
    prompt: "What do the two have in common? What is different afterward?",
    fields: [split(["Why a fuse blows", "Why a circuit breaker trips"], 4)],
  },
  "6.d": {
    prompt:
      "How would the one with the problem look different from its neighbors?",
    fields: [
      split(
        ["How to find a blown fuse", "How to find a tripped circuit breaker"],
        4,
      ),
      tick("Showed how to safely reset the circuit breaker"),
    ],
  },
  "7": {
    prompt: "Is there an outlet hidden behind the furniture?",
    fields: [
      draw(["Floor plan wiring diagram of one room"], 255),
      tick("Included the lights, switches and outlets"),
      tick("Showed which fuse or circuit breaker protects each one"),
    ],
  },
  "8.a": {
    prompt: "Which number on the bill could you compare with your own reading?",
    fields: [
      line("Meter reading on the bill", "Your meter reading"),
      line("Total power used since the bill (kWh)", "Cost of that power"),
      box("Your work (leave out names, addresses and account numbers)", 3),
      tick("Read the meter"),
    ],
  },
  "8.b": {
    prompt: "Which lines on the bill are not for the electricity itself?",
    fields: [
      grid(
        "Taxes or fees (leave out anything private)",
        Array<string>(5).fill(""),
        [
          ["Charge", 1],
          ["What it is", 2.2],
        ],
        1.6,
      ),
    ],
  },
  "8.c": {
    prompt:
      "What in your home is using electricity right now that nobody needs?",
    fields: [
      grid(
        "Five ways: notes for your talk (optional)",
        n(5),
        [["How your family can conserve energy", 1]],
        1.6,
      ),
      discussed,
    ],
  },
  "9.a": {
    prompt:
      "Picture water in a hose. Which of these is like the pressure? Which is like a kink?",
    fields: [
      grid(
        "Terms",
        ["Current", "Energy", "Power", "Resistance", "Voltage"],
        [["What it means", 1]],
        1.8,
      ),
    ],
  },
  "9.b": {
    prompt:
      "Which of these can you find printed on a battery, a light bulb box or an electric bill?",
    fields: [
      grid(
        "Units",
        ["Ampere (amps)", "Ohms", "Volts", "Watts", "Watt-hours"],
        [["What it measures", 1]],
        1.6,
      ),
    ],
  },
  "9.c": {
    prompt:
      "Which of these are normal, and which mean that something is wrong?",
    fields: [
      grid(
        "Conditions",
        [
          "Generating source, with example",
          "Ground",
          "Open circuit",
          "Overvoltage",
          "Potential difference",
          "Short circuit",
        ],
        [["What it means", 1]],
        1.8,
      ),
    ],
  },
  "9.d": {
    prompt: "Which of these are in your home? Which could you see from a road?",
    fields: [
      grid(
        "Equipment",
        [
          "Circuit",
          "Conductor",
          "Ground Fault Circuit Interrupter (GFCI)",
          "Insulator",
          "Inverter",
          "Rectifier",
          "Rheostat",
          "Substation",
          "Surge protection",
          "Solar panel",
          "Transformer",
          "Transmission and distribution systems",
          "Wind turbine",
        ],
        [
          ["What it is", 1],
          ["Its use", 1],
        ],
        2,
      ),
    ],
  },
  "10.a": {
    prompt: "Trace the path with your finger. Where does the switch break it?",
    fields: [
      draw(["Drawing of your circuit (optional)"], 110),
      tick("Connected a buzzer, bell or light with a battery"),
      tick("Put a key or switch in the line"),
    ],
  },
  "10.b": {
    prompt: "What has to keep changing for it to keep turning?",
    fields: [
      box("What makes it turn (optional)", 3),
      tick("Made the motor and ran it"),
      tick("If you used a kit: counselor approved it ahead of time"),
    ],
  },
  "10.c": {
    prompt: "What could you connect to it so that anyone can see it working?",
    fields: [tick("Built a simple rheostat"), tick("Showed that it works")],
  },
  "10.d": {
    prompt: "What could you connect to show that both positions do something?",
    fields: [
      tick("Built a single-pole, double-throw switch"),
      tick("Showed that it works"),
    ],
  },
  "10.e": {
    prompt:
      "A stairway has a switch at each end. Can you tell from one switch whether the light is on?",
    fields: [
      draw(["Drawing of 3-way switch wiring (optional)"], 130),
      box("How 3-way switch wiring works", 4),
    ],
  },
  "10.f": {
    prompt:
      "In each circuit, what would happen to one light if the other burned out?",
    fields: [
      draw(
        [
          "Two lights in series (optional)",
          "Two lights in parallel (optional)",
        ],
        110,
      ),
      box("How the two circuits differed (optional)", 3),
      tick("Connected two lights in series, with a battery and a switch"),
      tick("Connected the same circuit in parallel"),
      discussed,
    ],
  },
  "11": threeCareers(),
};
export default plan;
