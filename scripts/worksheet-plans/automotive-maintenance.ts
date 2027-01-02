import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  log,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Look at a parked vehicle, or a picture of one with its hood open. What could be hot, heavy, sharp, slippery or moving?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate or lessen", w: 1.6 },
        ],
        lines: 2.2,
      },
    ],
  },
  "1.b": {
    prompt:
      "Start with your eyes and work down to your feet. What would protect each part of you?",
    fields: [
      talk("safety equipment, tools and clothing", 2.5),
      tick("Used what was needed while meeting the other requirements"),
    ],
  },
  "1.c": {
    prompt:
      "Which vehicles stop at a gas station, which plug in, and which do neither?",
    fields: [
      {
        kind: "grid",
        label: "Ways vehicles are powered",
        rows: 5,
        cols: [
          { name: "Powered by", w: 1 },
          { name: "How it works", w: 2.4 },
        ],
        lines: 1.6,
      },
    ],
  },
  "1.d": {
    prompt:
      "What does the owner's manual say that only a trained technician should touch?",
    fields: [box("Safety considerations", 5)],
  },
  "1.e": {
    prompt: "Which job on the chart comes up most often? Which is rare?",
    fields: [
      tick("Reviewed the maintenance chart in the owner's manual"),
      {
        kind: "grid",
        label: "What the chart requires",
        rows: 6,
        cols: [
          { name: "Maintenance required", w: 1.6 },
          { name: "Time or mileage limit", w: 1 },
        ],
        lines: 1.5,
      },
    ],
  },
  "1.f": {
    prompt:
      "In a sudden stop, what keeps moving? Which of these work without anyone buckling or switching them on?",
    fields: [
      grid(
        "Protection in a crash",
        ["Safety belts", "Passive restraints"],
        [
          ["Purpose", 1],
          ["Importance", 1],
          ["Limitations", 1],
        ],
        4,
      ),
    ],
  },
  "1.g": {
    prompt: "Which state office or website would have the official answer?",
    fields: [
      grid(
        "Inspections in your state (write “none” if one does not apply)",
        ["Emissions inspection", "Safety inspection"],
        [
          ["Requirements", 2],
          ["How often", 1],
        ],
        2.8,
      ),
      tick("Discussed with counselor"),
    ],
  },
  "1.h": {
    prompt:
      "If a car were found with nobody in it, how could its owner be traced?",
    fields: [
      box("Why registering a vehicle is important", 3),
      line("Annual registration renewal fee"),
    ],
  },
  "2.a": {
    prompt:
      "Where does the owner's manual say to look for each one? Which should wait until the engine is cool?",
    each: [tick("Demonstrated")],
  },
  "2.a.7": {
    fields: [
      tick("If possible: demonstrated how to check the battery fluid"),
      tick("Demonstrated how to check the condition of the terminals"),
    ],
  },
  "2.b": {
    prompt: "What does the diagram for each fuse box tell you?",
    fields: [
      {
        kind: "grid",
        label: "Fuses you found",
        rows: 6,
        cols: [
          { name: "Fuse box location", w: 1.3 },
          { name: "Type of fuse", w: 1 },
          { name: "Size (amps)", w: 0.7, short: true },
          { name: "What it protects (optional)", w: 1.4 },
        ],
        lines: 1.5,
      },
      tick("Located the fuse boxes"),
      tick("Demonstrated the proper replacement of burned-out fuses"),
    ],
  },
  "2.c": {
    prompt:
      "How will you make sure that the engine is off, cool and can't start while your hands are near it?",
    fields: [
      tick(
        "Demonstrated how to check the condition and tension of belts and hoses",
      ),
    ],
  },
  "2.d": {
    prompt:
      "Which lights can't you see from the driver's seat? How could you check them while the vehicle stays parked?",
    fields: [
      tick("Checked the interior overhead lights"),
      tick("Checked the instrument lights"),
      tick("Checked the warning lights"),
      tick("Checked the exterior bulbs"),
      line("Any light that did not work (optional)"),
    ],
  },
  "2.e": {
    prompt: "Does this vehicle have more than one? What does each one clean?",
    fields: [
      tick("Located the air filter(s)"),
      tick("Checked the air filter(s)"),
    ],
  },
  "3.a": {
    prompt: "Which one would you look at before a long trip?",
    fields: [
      grid(
        "Gauges",
        [
          "Fuel gauge",
          "Speedometer",
          "Tachometer",
          "Oil pressure",
          "Engine temperature gauge",
        ],
        [["Its function", 1]],
        1.7,
      ),
      tick("Pointed each one out on the instrument cluster"),
    ],
  },
  "3.b": {
    prompt:
      "What do yellow and red mean on a traffic light? Is it the same here?",
    fields: [
      split(["Yellow symbols mean", "Red symbols mean"], 3),
      {
        kind: "grid",
        label: "Indicators on the dashboard",
        rows: 12,
        cols: [
          { name: "Symbol or indicator", w: 1 },
          { name: "What it means", w: 2 },
        ],
        lines: 1.5,
      },
    ],
  },
  "3.c": {
    prompt: "Which messages can wait until you get home, and which can't?",
    fields: [
      {
        kind: "grid",
        label: "Messages and alerts, including maintenance reminders",
        rows: 6,
        cols: [
          { name: "Message or alert", w: 1 },
          { name: "What it means", w: 2 },
        ],
        lines: 1.5,
      },
    ],
  },
  "4.a": {
    prompt:
      "Who knows how strong the tire is? Who knows how heavy the vehicle is?",
    fields: [
      grid(
        "How the two differ",
        ["Tire manufacturer's", "Vehicle manufacturer's"],
        [
          ["What they are for", 1.6],
          ["Where to find them", 1],
        ],
        2.8,
      ),
      tick("Showed where to find both"),
    ],
  },
  "4.b": {
    prompt:
      "Has the vehicle been driven in the last few hours? Why might that matter?",
    fields: [
      line(
        "Recommended pressure (optional)",
        "Pressure you measured (optional)",
      ),
      tick("Demonstrated how to check tire pressure"),
      tick("Demonstrated how to properly inflate a tire"),
      tick("Checked the spare tire and made sure it is ready for use"),
    ],
  },
  "4.c": {
    prompt:
      "What happens to the bottom of a shoe that drags a little with every step?",
    fields: [
      box("Why wheel alignment is important to the life of a tire", 3),
      grid(
        "Alignment adjustments",
        ["Caster", "Camber", "Toe-in"],
        [["What it is, and what adjusting it changes", 1]],
        1.9,
      ),
    ],
  },
  "4.d": {
    prompt:
      "Look into the grooves of a tire on a parked vehicle. Where is the groove not as deep?",
    fields: [box("Its purpose", 3)],
  },
  "4.e": {
    prompt: "Who in your area takes old tires? Is there a fee or a limit?",
    fields: [box("How to dispose of old tires where you live", 3)],
  },
  "5.a": {
    prompt:
      "What goes into a cylinder, what happens there, and what comes out?",
    fields: [
      box("How an internal combustion engine operates", 6),
      split(
        [
          "What is different about a gasoline engine",
          "What is different about a diesel engine",
        ],
        4,
      ),
      box("How a gasoline-electric hybrid is powered", 3),
    ],
  },
  "5.b": {
    prompt:
      "Rub your dry hands together fast. What do you feel? What would that do inside an engine?",
    fields: [
      talk("the purpose of engine oil", 2.5),
      grid(
        "On the oil container",
        ["API service code", "SAE number", "Viscosity rating"],
        [["What it tells you", 1]],
        1.9,
      ),
    ],
  },
  "5.c": {
    prompt:
      "Two cars need different oil. How could you find out what each one needs without guessing?",
    fields: [
      split(
        [
          "Where to find the recommended oil type",
          "Where to find the amount of oil",
        ],
        2,
      ),
    ],
  },
  "6.a": {
    prompt:
      "Where does the heat from burning fuel go? What does plain water do on a freezing night?",
    fields: [
      split(
        [
          "Why the cooling system needs coolant",
          "Why the correct type is important",
        ],
        5,
      ),
    ],
  },
  "6.b": {
    prompt:
      "Why must the engine be cool first? Why must pets and small children stay away from the drain pan?",
    fields: [
      box("How to flush and change the coolant", 7),
      box("How to properly dispose of the used coolant", 3),
    ],
  },
  "7.a": {
    prompt:
      "A fire needs more than fuel. What else? What could get in along with it?",
    fields: [
      box("How the air and fuel systems work together", 4),
      split(
        ["Why an air filter is necessary", "Why a fuel filter is necessary"],
        4,
      ),
    ],
  },
  "7.b": {
    prompt:
      "The driver presses the pedal. How does the engine find out how much fuel to use?",
    fields: [
      split(
        [
          "How a fuel injection system works",
          "How the onboard computer works with it",
        ],
        5,
      ),
    ],
  },
  "8.a": {
    list: true,
    prompt:
      "Follow the electricity on a printed diagram. Where does it start, and where does it end up?",
    fields: [
      draw(["Diagram of the system you picked"], 230),
      {
        kind: "grid",
        label: "Parts of the system you picked (8a)",
        rows: 6,
        cols: [
          { name: "Part", w: 1 },
          { name: "What it does", w: 2.2 },
        ],
        lines: 1.6,
      },
    ],
  },
  "8.b": {
    prompt:
      "What would it feel like if every cylinder fired at the same moment?",
    fields: [box("The engine's firing order", 4)],
  },
  "8.c": {
    prompt:
      "What has to jump across it? What if it were too wide or too narrow?",
    fields: [box("Purpose of the spark gap", 3)],
  },
  "8.d": {
    prompt:
      "What does the owner's manual say about where each clamp goes, and in what order? What will protect your eyes?",
    fields: [
      box("Steps, in order (optional)", 4),
      tick(
        "Demonstrated how to safely connect jumper cables to the car battery",
      ),
    ],
  },
  "8.e": {
    prompt:
      "Think about a trip in January and the same trip in May. What could change how far the vehicle goes?",
    fields: [
      talk("what can affect range", 4),
      box("How to recharge an electric or plug-in hybrid vehicle", 4),
    ],
  },
  "8.f": {
    prompt: "If the battery went dead, what would stop working?",
    fields: [
      {
        kind: "grid",
        label: "Other systems that depend on it",
        rows: 6,
        cols: [
          { name: "Vehicle system", w: 1 },
          { name: "What it needs electricity for", w: 2 },
        ],
        lines: 1.6,
      },
    ],
  },
  "9.a": {
    prompt:
      "Start at the engine or electric motor. What does the power pass through on its way to the road?",
    fields: [
      draw(["Diagram of the drive train"], 210),
      {
        kind: "grid",
        label: "Parts of the drive train",
        rows: 6,
        cols: [
          { name: "Part", w: 1 },
          { name: "What it does", w: 2.2 },
        ],
        lines: 1.6,
      },
    ],
  },
  "9.b": {
    prompt: "How many pedals would each one have? Why?",
    fields: [split(["Automatic transmission", "Standard transmission"], 5)],
  },
  "9.c": {
    prompt:
      "Look at the labels in a store or online. What does each one say it is made for?",
    fields: [
      {
        kind: "grid",
        label: "Automatic transmission fluid",
        rows: 4,
        cols: [
          { name: "Type", w: 1 },
          { name: "What makes it different", w: 2 },
        ],
        lines: 1.8,
      },
    ],
  },
  "9.d": {
    prompt: "Would an owner's manual name the same lubricant for each part?",
    fields: [
      grid(
        "Lubricants",
        ["Standard transmission", "Differential", "Transfer case"],
        [["Types used", 1]],
        2,
      ),
    ],
  },
  "9.e": {
    prompt: "Which wheels pull or push the vehicle in each one?",
    fields: [
      grid(
        "Three kinds of drive",
        ["Front-wheel drive", "Rear-wheel drive", "Four-wheel drive"],
        [["How it is different", 1]],
        2.2,
      ),
    ],
  },
  "10.a": {
    prompt:
      "A foot presses a pedal, and heavy wheels stop. What happens in between?",
    fields: [
      box("The brake system and how it operates", 6),
      box("Antilock systems and how they operate", 4),
    ],
  },
  "10.b": {
    prompt: "In each one, what squeezes or pushes, and on what?",
    fields: [split(["Disc brakes", "Drum brakes"], 6)],
  },
  "10.c": {
    prompt: "What can you check while all the wheels are still on the ground?",
    fields: [
      tick("Demonstrated how to check the condition of the brake system"),
      box("Repairs you recommend, or “none needed”", 4),
    ],
  },
  "11.a": {
    prompt: "Which costs would you pay even if the vehicle never left home?",
    fields: [
      grid(
        "Three vehicles (11a)",
        [
          "Year, make and model",
          "Value",
          "Insurance requirements",
          "Cost: basic liability",
          "Cost: collision option",
          "Cost: comprehensive option",
          "Cost: towing option",
          "Cost: rental car option",
        ],
        [
          ["New vehicle", 1],
          ["Used vehicle", 1],
          ["Third vehicle (new or used)", 1],
        ],
        1.9,
      ),
      log(
        "Operation and maintenance chart",
        [
          "Gas (or charging) for 10,000 miles",
          "Oil changes",
          "Air and fuel filters",
          "Tune-ups",
          "Other maintenance",
          "Tire rotation and balance",
          "Wheel alignment",
          "Insurance",
          "License, registration and taxes",
          "Car washes and cleaning supplies",
          "Accessories",
          "Loan payments, if financed (optional)",
          "Total driving costs (add all rows)",
          "Total miles driven",
          "Cost per mile (costs ÷ miles)",
        ],
        [
          { name: "New vehicle", w: 1 },
          { name: "Used vehicle", w: 1 },
          { name: "Third vehicle (new or used)", w: 1 },
        ],
      ),
      tick(
        "Completed the operation/maintenance chart with counselor's assistance",
      ),
      tick("Discussed what you learned with counselor"),
    ],
  },
  "11.b": {
    prompt:
      "What do the labels on the cleaner and wax say they are safe for? What do they warn about?",
    fields: [
      line("Car cleaner you chose", "Wax product you chose"),
      split(["Clear-coat paint is", "Precautions needed to care for it"], 4),
      box("Why a vinyl and rubber protectant is important", 3),
      tick("Cleaned the vehicle, both inside and out"),
      tick("Waxed the exterior"),
      tick("Used a vinyl and rubber protectant"),
    ],
  },
  "11.c": {
    prompt:
      "Before the jack goes up: is the ground flat and firm? What will keep the vehicle from rolling?",
    fields: [
      tick("Located the manufacturer's jack"),
      tick("Demonstrated how to engage the jack correctly on the vehicle"),
      tick("Changed a tire correctly"),
    ],
  },
  "11.d": {
    prompt:
      "If the vehicle is raised, what will hold it up safely besides a jack? Has the oil had time to cool?",
    fields: [
      tick("Changed the oil"),
      tick("Changed the oil filter"),
      box("How to properly dispose of the used oil and filter", 4),
    ],
  },
  "12.a": careers(undefined, "12a"),
  "12.b": hobby(),
};
export default plan;
