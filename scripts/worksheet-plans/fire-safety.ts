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
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

/** A table with unnumbered rows, for lists with no number in the text. */
const pairs = (
  label: string,
  rows: number,
  first: string,
  second: string,
  lines = 1.6,
): PlanField => ({
  kind: "grid",
  label,
  rows,
  cols: [
    { name: first, w: 1 },
    { name: second, w: 1.7 },
  ],
  lines,
});

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "Is fire a thing, or something that is happening?",
    fields: [box("The concept of fire", 2)],
  },
  "1.b": {
    prompt: "How many faces does a tetrahedron have?",
    fields: [
      split(["Parts of the fire tetrahedron", "Products of combustion"], 3),
    ],
  },
  "1.c": {
    prompt:
      "Picture a campfire from the first spark to cold ashes. What changes along the way?",
    fields: [box("The life cycle of a fire", 4)],
  },
  "1.d": {
    prompt:
      "How can a campfire warm your hands when you aren't touching the flames?",
    fields: [
      grid(
        "Three methods of heat transfer",
        n(3),
        [
          ["Method", 1],
          ["How the heat moves", 2.2],
        ],
        1.4,
      ),
    ],
  },
  "2.a": {
    prompt:
      "What do the letters and pictures on a fire extinguisher's label tell you?",
    fields: [
      pairs("Classes of fires", 5, "Class", "What kind of fire it is", 1.4),
    ],
  },
  "2.b": {
    prompt: "Which fires could water make worse?",
    fields: [
      pairs(
        "Classes of fire extinguishers",
        5,
        "Class of extinguisher",
        "Class of fire to use it on",
        1.4,
      ),
    ],
  },
  "2.c": {
    prompt:
      "Before anyone tries to put out a real fire, who should know about it? Which way is out?",
    fields: [
      tick("Demonstrated how to use a fire extinguisher"),
      tick("Demonstrated how to use a fire blanket"),
    ],
  },
  "3.a": {
    prompt: "What would running do to the flames?",
    fields: [
      grid(
        "The technique",
        ["Stop", "Drop", "Roll", "Cool", "Call"],
        [["What to do", 1]],
        1.5,
      ),
      tick("Demonstrated the technique, with no real flames"),
    ],
  },
  "3.b": {
    prompt:
      "Near a stove, what would worry you more: a loose sleeve or a snug one?",
    fields: [
      split(["How clothing fires occur", "How to prevent them"], 3),
      split(
        [
          "How clothing can prevent burn injuries",
          "How clothing can contribute to burn injuries",
        ],
        3,
      ),
    ],
  },
  "3.c": {
    prompt: "What in a kitchen can burn you without any flame?",
    fields: [
      pairs(
        "Most frequent causes of burn injuries",
        5,
        "Cause",
        "How to prevent it",
      ),
    ],
  },
  "3.d": {
    prompt: "Why might nobody notice carbon monoxide in a room?",
    fields: [
      grid(
        "Airway burns and carbon monoxide",
        ["Prevention", "Symptoms and signs", "Treatment"],
        [
          ["Airway burns", 1],
          ["Carbon monoxide (CO) poisoning", 1],
        ],
        2.4,
      ),
    ],
  },
  "4.a": {
    prompt: "After a fire is out, what clues could be left to show its cause?",
    fields: [
      grid(
        "Classifications of fire origin",
        ["Natural", "Accidental", "Incendiary", "Undetermined"],
        [
          ["What it means", 1.3],
          ["Example", 1],
        ],
        1.7,
      ),
    ],
  },
  "4.b": {
    prompt: "What would a court want to know besides where the fire started?",
    fields: [box("From an incendiary fire to an arson charge", 3)],
  },
  "5.a": {
    prompt: "Which of these could start a fire while nobody is in the room?",
    fields: [
      grid(
        "Frequent causes of home fires",
        [
          "Unattended cooking",
          "Electricity",
          "Smoking",
          "Clothes dryers",
          "Rechargeable batteries",
          "Another cause (optional)",
        ],
        [["How to prevent it", 1]],
        1.6,
      ),
    ],
  },
  "5.b": {
    prompt: "What is close to each of these that could catch fire?",
    fields: [
      grid(
        "Seasonal and holiday-related fires",
        ["Home heating", "Holiday trees", "Candles", "Fireworks"],
        [["How to prevent it", 1]],
        1.6,
      ),
    ],
  },
  "5.c": {
    prompt: "What around a candle could move, fall or catch fire?",
    fields: [
      box("How to use candles safely: notes for your talks (optional)", 2),
      tick("Demonstrated how to safely light and extinguish a candle"),
      tick("Discussed safe use of candles with counselor, then with family"),
    ],
  },
  "5.d": {
    prompt:
      "With your adult, start in the room where the most heat is made. What is close to the heat?",
    fields: [
      line("Kind of building you inspected (no address)"),
      box("Notes on your findings (optional; keep private)", 3),
      tick(
        "Inspected it with the help of an adult, using the pamphlet's checklist or one approved by counselor",
      ),
      tick("Presented the completed checklist and discussed your findings"),
    ],
  },
  "5.e": {
    prompt: "With an adult's help, look at an alarm. What dates are on it?",
    fields: [
      box(
        "Alarms required in homes in your community: whether they are, and what types",
        2,
      ),
      {
        kind: "grid",
        label: "Smoke and CO alarms in your home (keep private)",
        rows: 6,
        cols: [
          { name: "Type of alarm", w: 1.2 },
          { name: "Location", w: 1.2 },
          { name: "Expiration date", w: 0.8, short: true },
        ],
        lines: 1.4,
      },
    ],
  },
  "5.f": {
    prompt: "How would you know if an alarm had stopped working?",
    fields: [
      tick("Demonstrated maintenance of smoke and CO alarms to counselor"),
      tick("Reviewed plans to replace expired alarms"),
    ],
  },
  "5.g": {
    prompt:
      "If smoke or fire blocked your usual way out, what other way could you use?",
    fields: [
      box("Home fire-escape plan (keep private)", 5),
      {
        kind: "grid",
        label: "Fire-drill schedule (keep private)",
        rows: 4,
        cols: [
          { name: "When", w: 1 },
          { name: "Notes (optional)", w: 2 },
        ],
        lines: 1.4,
      },
      draw(
        ["Map to your family meeting point (keep private; no address)"],
        160,
      ),
      draw(["Floor plan with exits marked (keep private; no address)"], 330),
      tick("Developed the plan and the schedule with your family"),
      tick("Conducted a home fire drill"),
    ],
  },
  "5.h": {
    prompt: "Which everyday actions could make a spark?",
    fields: [
      grid(
        "If you smell it",
        ["Natural gas", "Smoke"],
        [
          ["What to do", 1],
          ["What not to do", 1],
        ],
        3,
      ),
    ],
  },
  "5.i": {
    prompt: "Where should you be when you make the call?",
    fields: [box("How you would report a fire", 3)],
  },
  "6.a": {
    prompt:
      "With an adult, read the warning labels without opening anything. Which words do you see again and again?",
    fields: [
      pairs(
        "Flammable and combustible liquids in homes",
        6,
        "Liquid",
        "How to store it safely",
        1.4,
      ),
    ],
  },
  "6.b": {
    prompt: "What nearby could light fuel vapors that you can't see?",
    fields: [
      line("Engine you picked (optional)"),
      box("How to refuel it safely, from start to finish", 5),
    ],
  },
  "6.c": {
    prompt:
      "Who in your community takes things that must not go in the trash or down the drain?",
    fields: [box("Options for safe disposal in your community", 3)],
  },
  "7.a": {
    prompt: "Picture a full theater. What would help everyone get out quickly?",
    fields: [box("How public buildings are designed for fire safety", 4)],
  },
  "7.b": {
    prompt:
      "What have you seen on the walls and ceiling of a school, a store or a library?",
    fields: [box("Fire safety systems and equipment", 4)],
  },
  "7.c": {
    prompt: "What could you find out in your first minute inside?",
    fields: [box("Precautions to take in a public building", 4)],
  },
  "8.a": {
    prompt: "What can a campfire leave behind after it is out?",
    fields: [
      split(
        [
          "How the Leave No Trace Seven Principles apply",
          "How the Outdoor Code applies",
        ],
        6,
      ),
    ],
  },
  "8.b": {
    prompt: "What does each kind of match have to rub against to light?",
    fields: [
      tick("Demonstrated lighting a match safely"),
      tick("Demonstrated the proper way to extinguish and dispose of it"),
      split(
        [
          "Safety and strike-anywhere matches: similarities",
          "Safety and strike-anywhere matches: differences",
        ],
        4,
      ),
    ],
  },
  "8.c": {
    prompt: "What kind of material could catch fire from one tiny spark?",
    fields: [
      box("How to make sparks and turn one into a flame", 4),
      tick(
        "Demonstrated making sparks with flint and steel or a ferro rod, and catching one to create a flame",
      ),
      tick(
        "Extinguished the flame safely, using a principle of the fire tetrahedron",
      ),
    ],
  },
  "8.d": {
    prompt: "Where must charcoal never be burned?",
    fields: [tick("Demonstrated the safe way to start a charcoal fire")],
  },
  "8.e": {
    prompt: "How does air reach the middle of each one?",
    fields: [
      grid(
        "Three common campsite fire lays",
        n(3),
        [
          ["Fire lay", 1],
          ["Description", 2.2],
        ],
        1.8,
      ),
      tick(
        "Collected, prepared and set up tinder, kindling and fuel, following Leave No Trace and the Outdoor Code",
      ),
      tick("Ignited your fire lay"),
      tick("Safely extinguished your fire"),
    ],
  },
  "8.f": {
    prompt:
      "What do the stove's instructions say to check before you light it?",
    fields: [tick("Demonstrated using a camp stove")],
  },
  "8.g": {
    prompt: "If a spark landed at your campsite, what would burn easily?",
    fields: [box("How to set up a campsite and keep it safe from fire", 4)],
  },
  "8.h": {
    prompt:
      "What mistake could someone make with this? How will your lesson help prevent it?",
    fields: [
      line("Skill or topic you will teach"),
      grid(
        "Your lesson plan",
        ["Explain", "Demonstrate", "Guide", "Enable"],
        [["What you will say and do", 1]],
        2.4,
      ),
      tick("Reviewed the lesson plan with counselor"),
      tick("Taught it to one or more Scouts, using the EDGE method"),
    ],
  },
  "9.a": {
    prompt: "Which wildland fires do people start without meaning to?",
    fields: [
      split(["Causes of wildland fires", "Ways to prevent wildland fires"], 5),
    ],
  },
  "9.b": {
    prompt: "A year after a wildland fire, what could still be different?",
    fields: [
      grid(
        "Consequences of wildland fires",
        ["Social", "Economic", "Environmental"],
        [["Your explanation", 1]],
        2,
      ),
    ],
  },
  "10.a": {
    prompt: "What does each vehicle carry that the others don't?",
    fields: [
      line("Fire station you visited (10a)"),
      pairs(
        "Types of fire service vehicles (10a)",
        5,
        "Type of vehicle",
        "What it is used for (optional)",
        1.3,
      ),
      split(
        [
          "Fire prevention activities in your community (10a)",
          "The firefighters' careers (10a, no names)",
        ],
        4,
      ),
      tick("Visited the fire station in person"),
      tick("Discussed what you learned with counselor"),
    ],
  },
  "10.b": threeCareers(3, "10b"),
};
export default plan;
