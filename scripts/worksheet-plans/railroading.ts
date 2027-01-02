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
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const signs = (label: string, rows: string[]): PlanField =>
  grid(
    label,
    rows,
    [
      ["What it looks like", 1],
      ["What it means", 1],
    ],
    2.2,
  );
const approved = tick(
  "Got parent or guardian's and counselor's approval before you began",
);

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "A train carries many kinds of cars to many places. What has to happen along the way?",
    fields: [
      line("First type of freight train", "Second type", "Third type"),
      box("Why unit trains are more efficient than mixed freight trains", 5),
    ],
  },
  "1.b": {
    prompt:
      "Look at the railroad's system map. Where do many lines come together?",
    fields: [
      line("Class I or regional railroad"),
      grid(
        "About this railroad",
        [
          "Major cities it serves",
          "Locations of major terminals",
          "Locations of service facilities",
          "Locations of crew change points",
          "Major commodities it carries",
        ],
        [["Your notes", 1]],
        1.7,
      ),
    ],
  },
  "1.c": {
    prompt: "Who or what rides in each car? How do they get on and off?",
    fields: [
      grid(
        "10 types of railroad cars (1c)",
        n(10),
        [
          ["Type of car", 1],
          ["Its purpose", 2],
        ],
        1.5,
      ),
      tick("Identified all 10 using models or pictures"),
    ],
  },
  "1.d": {
    prompt:
      "Where does the locomotive's energy come from? What finally turns the wheels?",
    fields: [
      box("How a modern diesel or electric locomotive develops power (1d)", 6),
      split(["Dynamic braking is", "Radial steering trucks are"], 5),
    ],
  },
  "2.a": {
    prompt:
      "Will your trip cross midnight or a time zone? How can you tell from the timetable?",
    fields: [
      split(["Purpose of Amtrak", "How Amtrak was formed"], 5),
      line("Trip from (2a)", "To (at least 500 miles away)"),
      line("Departure time", "Arrival time at your destination"),
      line("Train number", "Train name", "Type of service you want"),
      box("Changes of train, or other parts of your plan (optional)", 2),
      tick("Explained the plan by the use of a timetable"),
    ],
  },
  "2.b": {
    prompt:
      "How far does each one go? How often does it stop? What else uses the same space?",
    fields: [
      {
        kind: "grid",
        label: "Public or mass transit using rail",
        rows: 6,
        cols: [
          { name: "Form of transit", w: 1 },
          { name: "Explanation", w: 2.2 },
        ],
        lines: 1.9,
      },
    ],
  },
  "3.a": {
    prompt: "What work has to be done before one train can leave on time?",
    fields: [
      grid(
        "Four departments of a railroad company (3a)",
        n(4),
        [
          ["Department", 1],
          ["What it does", 2.2],
        ],
        2.2,
      ),
    ],
  },
  "3.b": {
    prompt:
      "What do you like doing: fixing things, planning, working outdoors, helping people?",
    fields: [split(["Opportunities that interest you most", "Why"], 6)],
  },
  "3.c": {
    prompt:
      "What does a railroad use every day that it probably doesn't make itself?",
    fields: [
      grid(
        "Four rail support industries (3c)",
        n(4),
        [
          ["Industry", 1],
          ["Its function", 2.2],
        ],
        2.2,
      ),
    ],
  },
  "3.d": {
    prompt: "What would you like to know that a job ad doesn't say?",
    fields: [
      tick(
        "Got parent or guardian's and counselor's approval before the interview",
      ),
      tick("Interviewed someone employed in the rail industry"),
      line("Position of the person you interviewed (3d)"),
      split(
        [
          "What this person does",
          "How this person became interested in railroading",
        ],
        5,
      ),
      split(["Schooling required", "Training required"], 4),
    ],
  },
  "4.a": {
    prompt: "Look at the name. Whose lives might it be about?",
    fields: [split(["Purpose of Operation Lifesaver", "Its mission"], 5)],
  },
  "4.b": {
    prompt:
      "How long do you think it takes a loaded freight train to stop? Can it swerve?",
    fields: [grid("Basic safety tips around a track", n(9), [["Tip", 1]], 1.5)],
  },
  "4.c": {
    prompt:
      "Look at a photo of a train from the front. How far past the rails does it stick out? Who owns the land beside it?",
    fields: [
      grid(
        "Safety considerations when walking near a track",
        n(9),
        [["Consideration", 1]],
        1.5,
      ),
    ],
  },
  "4.d": {
    prompt: "Why might a driver misjudge a train that is coming?",
    fields: [
      box("What a driver can do to safely operate near tracks", 6),
      tick("Told counselor what a driver can do"),
    ],
  },
  "4.e": {
    prompt:
      "Think of waiting, getting on, riding and getting off. What could go wrong each time?",
    fields: [box("Safety precautions on a light rail or commuter train", 6)],
  },
  "5": {
    prompt:
      "Use pictures; there is no need to go near a track. What do you notice first: shape, color, words or lights?",
  },
  "5.a": {
    fields: [
      signs("Passive and active signs", ["Passive signs", "Active signs"]),
    ],
  },
  "5.b": {
    fields: [
      signs("Devices at the crossing", [
        "Flashing red lights, with or without bells",
        "Flashing red lights and gates",
        "Cantilever flashing lights",
      ]),
    ],
  },
  "5.c": {
    fields: [signs("Markings on the road", ["Pavement markings", "Stop bars"])],
  },
  "5.d": {
    fields: [
      signs("Signs before the crossing", [
        "Advance warning",
        "Advance warning for side streets",
        "No train horn",
        "Low ground clearance grade crossing",
      ]),
    ],
  },
  "5.e": {
    fields: [signs("Signs along the railroad property", ["No trespassing"])],
  },
  "5.f": {
    fields: [
      signs("Signs at the crossing", [
        "Crossbuck",
        "Emergency notification system",
        "Multiple track",
        "Stop",
        "Yield",
      ]),
    ],
  },
  "6.a": {
    prompt:
      "How is a railroad signal like a traffic light? How might it be different?",
    fields: [
      box("How railroad signals operate", 5),
      draw(["First signal type (optional)", "Second (optional)"], 100),
      tick("Showed two basic signal types using color or configuration"),
    ],
  },
  "6.b": {
    prompt: "Who needs to hear the horn? What do they need to know?",
    fields: [
      grid(
        "Three horn signals",
        n(3),
        [
          ["Horn signal", 1],
          ["Meaning", 1.6],
        ],
        1.7,
      ),
    ],
  },
  "6.c": {
    prompt:
      "A train needs a long way to stop. How could a railroad worker get the crew's attention in time?",
    fields: [box("A way to signal a train for an emergency stop", 4)],
  },
  "6.d": {
    prompt:
      "Freight trains once had a caboose with crew at the end. What did they do there?",
    fields: [box("Use and function of the EOTD or FRED", 5)],
  },
  // Option A: Model Railroading
  "7.a": { fields: [approved] },
  "7.a.1": {
    prompt: "How much room is there? What will the trains do on your layout?",
    fields: [
      draw(["Your model railroad layout (7a1)"], 300),
      tick(
        "Designed a point-to-point track, or a loop with different routings",
      ),
      tick("Included one of these: turnaround, terminal, yard or siding"),
    ],
  },
  "7.a.2": {
    fields: [tick("Built one model railroad car kit or one locomotive kit")],
  },
  "7.a.3": {
    prompt:
      "How many copies of one model, end to end, would be as long as the real thing?",
    fields: [
      grid(
        "Four popular model railroad gauges (7a3)",
        n(4),
        [
          ["Gauge", 1],
          ["Scale", 1],
        ],
        1.4,
      ),
      grid(
        "Four model cars or locomotives (7a3)",
        n(4),
        [
          ["Model", 1],
          ["Scale", 1],
        ],
        1.4,
      ),
    ],
  },
  "7.a.4": {
    prompt: "What does each one offer to someone who is just starting?",
    fields: [
      grid(
        "Four manufacturers or magazine publishers (7a4)",
        n(4),
        [
          ["Name", 1],
          ["Website", 1.3],
        ],
        1.4,
      ),
      tick("Printed information about their products and services"),
      tick("Discussed the information with counselor"),
    ],
  },
  "7.a.5": {
    fields: [
      tick("Built one railroad structure, from scratch or using a kit"),
      tick("Painted it"),
      tick("Weathered it"),
      tick("Mounted it on your layout or diorama"),
      tick("Made the surrounding area scenic"),
    ],
  },
  "7.a.6": {
    prompt: "Which part would you do again tomorrow?",
    fields: [
      tick(
        "Alone or with others, built a model railroad or modular layout, including ballast and scenery",
      ),
      tick("Made electrical connections"),
      tick("Operated a train"),
      box("What you enjoyed most (7a6)", 4),
    ],
  },
  "7.a.7": {
    fields: [
      line("Your time (7a7)"),
      tick("Participated in a switching contest on a timesaver layout"),
    ],
  },
  "7.a.8": {
    prompt:
      "Two trains are on the same track. How could you make only one of them move?",
    fields: [
      grid(
        "The difference between the two systems (7a8)",
        ["Powering the railroad", "Controlling the railroad"],
        [
          ["Direct current", 1],
          ["Digital command control", 1],
        ],
        4,
      ),
    ],
  },
  // Option B: Railfanning
  "7.b": { fields: [approved] },
  "7.b.1": {
    prompt: "What would you show a friend who couldn't come with you?",
    fields: [
      line("Museum, display or railroad-sponsored event (7b1)"),
      box("What you saw (7b1)", 6),
      tick("Visited it"),
      tick(
        "With permission, photographed, digitally recorded or sketched items of interest",
      ),
      tick(
        "Explained what you saw and described your photos, sketches or video",
      ),
    ],
  },
  "7.b.2": {
    prompt: "Who rode this line, or what did it carry, when it was new?",
    fields: [
      line("Scenic or historic railroad (7b2)"),
      tick("Purchased tickets and rode it"),
      tick("Under supervision, photographed the equipment"),
      talk("the historic significance of the operation", 5, "7b2"),
    ],
  },
  "7.b.3": {
    prompt: "What would have been lost if this group had not started?",
    fields: [
      grid(
        "Four rail historical groups (7b3)",
        n(4),
        [
          ["Group and website", 1],
          ["History of its preservation operations", 1.3],
          ["Purpose of the group", 1],
        ],
        4,
      ),
      tick("Talked with a member of one of the groups"),
      box("How you might help (7b3)", 3),
    ],
  },
  "7.b.4": {
    prompt: "Which stops will you pass on the way? What might you see there?",
    fields: [
      line("From (7b4)", "To"),
      grid(
        "Two intermediate points (7b4)",
        n(2),
        [
          ["Place", 1.6],
          ["When the train should arrive", 1],
        ],
        1.4,
      ),
      tick("Obtained a schedule"),
      tick("Purchased the tickets and made the trip"),
      box("What you saw (7b4)", 6),
      tick("Explained to counselor what you saw"),
    ],
  },
  "8.a": careers(undefined, "8a"),
  "8.b": hobby(),
};
export default plan;
