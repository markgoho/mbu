import {
  box,
  careers,
  grid,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

/** Numbered rows for "at least `count`", and one to spare. */
const atLeast = (count: number): string[] => [
  ...n(count),
  `${count + 1} (optional)`,
];

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "At 55 miles per hour, a car goes about 80 feet every second. How far does it go while a driver looks away?",
    fields: [
      box("Why a distracted driver must not drive", 3),
      grid("Five common distractions", n(5), [["Distraction", 1]], 1.3),
      split(
        [
          "How distractions contribute to accidents",
          "How drivers can minimize distractions",
        ],
        5,
      ),
    ],
  },
  "1.b": {
    prompt: "Does your state set the same alcohol limit for every driver?",
    fields: [
      box("Why an impaired driver must not drive", 3),
      grid(
        "Effects on driving abilities",
        ["Alcohol", "Cold medications", "Prescription drugs", "Illegal drugs"],
        [["What it does", 1]],
        1.8,
      ),
      split(
        [
          "Your state's legal blood alcohol concentration",
          "Your state's open-container law",
        ],
        4,
      ),
      box(
        "Your state's consequences for driving while intoxicated or under the influence",
        4,
      ),
    ],
  },
  "1.c": {
    prompt:
      "When does a safe long drive begin: at the start of the trip, or before?",
    fields: [
      split(
        [
          "Why a fatigued driver must not drive",
          "How drivers must plan to be alert",
        ],
        4,
      ),
    ],
  },
  "1.d": {
    prompt: "What might an experienced driver notice that a new driver misses?",
    fields: [
      {
        kind: "grid",
        label: "Mistakes that new drivers make",
        rows: 4,
        cols: [
          { name: "Mistake", w: 1 },
          { name: "How it increases the risk of a collision", w: 1.2 },
          { name: "How drivers can reduce the risk", w: 1.2 },
        ],
        lines: 2.6,
      },
      box("How driving behavior affects insurance rates", 3),
    ],
  },
  "2.a": {
    prompt: "When a car stops suddenly, what keeps moving?",
    fields: [
      tick("Demonstrated how to wear a lap and shoulder belt properly"),
      box(
        "Why the driver and all passengers, including children, must always be belted in",
        4,
      ),
    ],
  },
  "2.b": {
    prompt:
      "Which features help prevent a crash? Which protect people during one?",
    fields: [
      grid(
        "Five safety features (no occupant restraint systems)",
        n(5),
        [
          ["Feature", 0.8],
          ["What it is and how it works", 1.4],
          ["How it contributes to safety", 1.2],
        ],
        2.6,
      ),
    ],
  },
  "3": {
    prompt:
      "Before you start: is the vehicle away from traffic? What keeps it from moving?",
    fields: [
      tick(
        "Did requirement 3 with adult supervision, using a vehicle you have access to",
      ),
    ],
  },
  "3.a": {
    prompt: "What can a driver tell other drivers without a word?",
    fields: [
      tick(
        "Demonstrated that all driving and signaling lights are clear and operational",
      ),
      tick("Showed where the switches are for these lights"),
      split(
        [
          "Using lights to drive safely and courteously",
          "Using lights to communicate with other drivers",
        ],
        4,
      ),
    ],
  },
  "3.b": {
    prompt: "Why might a driver need the wipers on a sunny day?",
    fields: [
      box(
        "What might affect the view through the front, rear and side windows",
        4,
      ),
      tick(
        "Used a smear-and-clear test to show if the wiper blades clear the windshield or need replacing",
      ),
      split(
        [
          "When wipers are important: good weather",
          "When wipers are important: bad weather",
        ],
        3,
      ),
    ],
  },
  "3.c": {
    prompt:
      "There is also a pressure printed on the side of the tire. Is it the one to use?",
    fields: [
      tick("Demonstrated how to find the recommended tire pressures"),
      tick("Demonstrated how to check tire pressures"),
      tick("Demonstrated how to check for adequate tread depth"),
      grid(
        "Why they are important",
        ["Traction", "Stopping distances", "Tire wear", "Fuel economy"],
        [["Why proper tire pressure and tread depth matter", 1]],
        2,
      ),
    ],
  },
  "3.d": {
    prompt:
      "What will the jack stand on? What will keep the vehicle from rolling?",
    fields: [
      tick(
        "Checked the vehicle for tools needed to change a flat tire or to use tire sealant",
      ),
      tick("Demonstrated that you know how to change a flat tire"),
      tick("Demonstrated that you know how to use tire sealant"),
    ],
  },
  "3.e": {
    prompt: "If the speed doubles, does the braking distance just double?",
    fields: [
      grid(
        "Distances you marked off (optional record)",
        ["25 mph", "55 mph", "70 mph"],
        [
          ["Reaction distance", 1],
          ["Braking distance, dry", 1],
          ["Braking distance, wet", 1],
        ],
        1.4,
      ),
      tick(
        "Marked off reaction and braking distances for 25, 55 and 70 mph, on level dry and level wet pavement",
      ),
      tick(
        "Worked away from traffic hazards, using the pamphlet's graphics template or one approved by counselor",
      ),
      grid(
        "How the distances change: notes for your talk (optional)",
        [
          "Normal and impaired drivers",
          "Day and night driving",
          "Weather conditions",
        ],
        [["Notes", 1.5]],
        1.8,
      ),
      tick("Discussed how the distances change"),
    ],
  },
  "4.a": {
    prompt:
      "Picture a car and a bicycle at the same corner. What must they both do?",
    fields: [
      grid(
        "Traffic laws for drivers and bicyclists",
        atLeast(3),
        [["Law, and how it applies to both", 1]],
        1.9,
      ),
    ],
  },
  "4.b": {
    prompt:
      "What could a driver do to keep the stop calm and safe for everyone?",
    fields: [
      box("Procedures and etiquette when an officer stops the vehicle", 6),
    ],
  },
  "4.c": {
    prompt: "What comes first: the people, the cars or the paperwork?",
    fields: [box("What drivers should do after an accident", 6)],
  },
  "4.d": {
    prompt: "What would an officer ask a driver to show?",
    fields: [line("First document", "Second document", "Third document")],
  },
  "5.a": {
    prompt:
      "What do you see on a city street that you never see on an interstate?",
    fields: [
      grid(
        "How road designs contribute to safety",
        ["Intersections", "Medians", "Road shoulders"],
        [["Your explanation", 1]],
        2,
      ),
      talk("safety features of interstate highways", 3),
    ],
  },
  "5.b": {
    prompt: "Which sign would you still know if snow covered the words?",
    fields: [
      split(["How color helps drivers", "How shape helps drivers"], 4),
      grid(
        "Different types and their purpose",
        ["Signs", "Signals", "Pavement markings"],
        [["Types, and what they are for", 1]],
        3,
      ),
    ],
  },
  "6.a": {
    prompt:
      "In the headlights, which would a driver see first? How much sooner?",
    fields: [
      split(
        [
          "Proper lights and reflective material",
          "No lights, dark clothing, nothing reflective",
        ],
        5,
      ),
    ],
  },
  "6.b": {
    prompt: "What changes when there is no sidewalk?",
    fields: [
      grid(
        "Safety measures for pedestrians and hikers",
        atLeast(4),
        [["What to do", 1]],
        1.5,
      ),
    ],
  },
  "6.c": {
    prompt: "Where could a child be that a driver can't see?",
    fields: [
      grid(
        "Safety measures for drivers near a school bus",
        atLeast(4),
        [["What to do", 1]],
        1.5,
      ),
    ],
  },
  "6.d": {
    prompt: "What could be next to a truck that its mirrors don't show?",
    fields: [
      split(
        [
          "Risks of blind spots on cars and trucks (optional)",
          "How to prevent lane change crashes (optional)",
        ],
        5,
      ),
      tick("Discussed blind spots and lane change crashes"),
    ],
  },
  "7.a": {
    prompt: "How could a parent, guardian or counselor help you set this up?",
    fields: [
      line("Job of the person you interviewed (7a)"),
      grid(
        "Three traffic safety problems they are most concerned about (7a)",
        n(3),
        [["Problem", 1]],
        1.6,
      ),
      tick(
        "Interviewed a traffic law enforcement officer or traffic safety professional",
      ),
      talk("possible ways to solve one of the problems", 4, "7a"),
    ],
  },
  "7.b": {
    prompt:
      "What can you control as a passenger, a walker or a rider, even if you don't drive?",
    fields: [
      box("Your pledge, addressing three issues (7b)", 9),
      tick("Discussed your pledge with counselor"),
    ],
  },
  "7.c": {
    prompt:
      "Who would you most like to reach? Where are they already together?",
    fields: [
      line("Activity or event (7c)"),
      box("Your plan (7c, optional)", 4),
      tick(
        "Initiated and organized an activity or event to demonstrate the importance of traffic safety",
      ),
    ],
  },
  "8": careers(),
};
export default plan;
