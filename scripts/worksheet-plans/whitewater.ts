import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  log,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type {
  PlanEntry,
  PlanField,
  WorksheetPlan,
} from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const satisfied = tick("Demonstrated to your counselor's satisfaction");
const earned = (badge: string): PlanField =>
  tick(`Earned the ${badge} merit badge before requirements 4 to 12`);

/** Requirement 7 asks the same of canoes and of kayaks. */
const boatTypes = (boat: string): PlanEntry => ({
  prompt: `Look at pictures of several ${boat}s from the side and from above. Which would turn fastest?`,
  fields: [
    {
      kind: "grid",
      label: `Types of ${boat}s used on moving water, and how they differ`,
      rows: 4,
      cols: [
        { name: `Type of ${boat}`, w: 1 },
        { name: "Design", w: 1.3 },
        { name: "Materials", w: 1 },
        { name: "Purpose", w: 1.3 },
      ],
      lines: 2.8,
    },
  ],
});

const equipment = (whose: string): PlanField => ({
  kind: "grid",
  label: `${whose} equipment: notes for your review (optional)`,
  rows: 6,
  cols: [
    { name: "Item", w: 1 },
    { name: "How it is used", w: 1.4 },
    { name: "Why it is used", w: 1.4 },
  ],
  lines: 1.8,
});

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Which of these would be hardest to spot from upstream, in time to do something about it?",
    fields: [
      grid(
        "What you should do about each hazard",
        [
          "Branches and trees in water along a shore",
          "Branches and trees across the stream",
          "Rocks",
          "Hydraulics over ledges or low-head dams",
          "Strong wind",
          "Low water or air temperature",
          "Thunder and lightning storms",
          "Any other (optional)",
        ],
        [
          ["Anticipate and help prevent", 1],
          ["Mitigate and respond", 1],
        ],
        2.4,
      ),
    ],
  },
  "1.b": {
    prompt:
      "Which of these would be hardest to notice in someone who says they are fine?",
    fields: [
      grid(
        "Notes for your review (optional)",
        [
          "Cold-water shock",
          "Hypothermia",
          "Head, neck and back injuries",
          "Heat-related illnesses",
          "Sunburn",
          "Dehydration",
          "Blisters",
          "Bruises",
          "Cuts",
          "Sprains and strains",
          "Shoulder dislocation",
          "Submersion injuries",
        ],
        [
          ["Prevention", 1],
          ["Symptoms", 1],
          ["First-aid treatment", 1.1],
        ],
        2.4,
      ),
      tick("Reviewed with counselor"),
    ],
  },
  "1.c": {
    prompt: "What does moving water add to the dangers of a calm lake?",
    fields: [
      split(
        [
          "Safety Afloat policy (optional)",
          "American Whitewater safety guidelines (optional)",
        ],
        5,
      ),
      box("Use of helmet and life jackets (optional)", 2),
      discussed,
    ],
  },
  "2.a": {
    prompt:
      "Imagine a leaf floating through each one. Where would it go, and where would it slow down?",
    fields: [
      draw(["Upstream V", "Downstream V"], 78),
      draw(["Riffle", "Eddy with an eddy line"], 78),
      draw(["Ledge", "River bend"], 78),
      draw(["Shallows", "Current at different depths"], 78),
      draw(["Drop", "Horizon line"], 78),
      draw(["Hydraulic"], 78),
    ],
  },
  "2.b": {
    prompt:
      "Waves at a beach roll toward you. What do the waves in a river do?",
    fields: [split(["How waves form", "Standing waves", "Wave trains"], 4.5)],
  },
  "2.c": {
    prompt:
      "As you leave still water, which side of your boat does the current reach first?",
  },
  "2.c.1": { fields: [split(["Entering an eddy", "Exiting an eddy"], 3)] },
  "2.c.2": {
    fields: [split(["Ferrying downstream", "Ferrying upstream"], 3)],
  },
  "2.d": {
    prompt: "What can you see from the bank that you can't see from a boat?",
    fields: [
      grid(
        "Scouting a river",
        ["While ashore", "While on the river"],
        [
          ["When", 1],
          ["Why", 1],
          ["How", 1],
        ],
        4.5,
      ),
      box("When you should portage your boat", 3),
    ],
  },
  "3.a": { fields: [earned("Canoeing"), satisfied] },
  "3.b": { fields: [earned("Kayaking"), satisfied] },
  "4.a.1": {
    fields: [
      tick("Cross forward, in the bow"),
      tick("Bow draw, in the bow"),
      tick("Cross bow draw, in the bow"),
      tick("Bow pry, in the bow"),
      tick("Sculling draw, in the bow"),
    ],
  },
  "4.a.2": {
    fields: [
      tick("Stern draw, in the stern"),
      tick("Stern pry, in the stern"),
      tick("Sculling draw, in the stern"),
      tick("Forward with stern pry, in the stern"),
    ],
  },
  "4.a.3": {
    fields: [tick("High brace"), tick("Low brace"), tick("Righting pry")],
  },
  "4.b.1": {
    fields: [
      tick("Cross forward"),
      tick("Bow draw"),
      tick("Cross bow draw"),
      tick("Stern draw"),
      tick("Pry"),
      tick("Stern pry"),
      tick("Sculling draw"),
      tick("Forward with stern pry"),
    ],
  },
  "4.b.2": {
    fields: [tick("High brace"), tick("Low brace"), tick("Righting pry")],
  },
  "4.c.1": {
    fields: [tick("Bow draw"), tick("Rudder"), tick("Sculling draw")],
  },
  "4.c.2": { fields: [tick("High brace"), tick("Low brace")] },
  "5.a": {
    prompt:
      "What would make one stretch of river harder to paddle than another?",
    fields: [
      {
        kind: "grid",
        label: "International Scale of River Difficulty",
        rows: 6,
        cols: [
          { name: "Class", w: 1 },
          { name: "What it means", w: 4 },
        ],
        lines: 2,
      },
      line("Stretch of river your counselor approved", "Its class"),
    ],
  },
  "5.b": {
    prompt:
      "Follow the water from the top of the stretch to the bottom. What does it have to go over or around?",
    fields: [
      {
        kind: "grid",
        label: "What you found on this river",
        rows: 5,
        cols: [
          { name: "Characteristic", w: 1 },
          { name: "How it was a factor in your classification", w: 1.6 },
        ],
        lines: 1.8,
      },
    ],
  },
  "5.c": {
    prompt:
      "Picture the same rock with water just around it, then with water pouring over it. What changed?",
    fields: [
      split(
        [
          "How the class changes (optional)",
          "Effects on features (optional)",
          "Effects on hazards (optional)",
        ],
        6,
      ),
      discussed,
    ],
  },
  "6": {
    prompt: "How would you get a message to someone across a loud rapid?",
    fields: [
      box("Why communication is important during every whitewater outing", 4),
      grid(
        "River signals: notes to practice from (optional)",
        [
          "Stop",
          "Are you OK?",
          "Help/emergency",
          "Run river right",
          "Run river left",
          "All clear, come ahead",
        ],
        [
          ["Visual", 1],
          ["Auditory, if there is one", 1],
        ],
        1.8,
      ),
      tick("Demonstrated the visual signals for these messages"),
      tick("Demonstrated the auditory signals that go with these messages"),
    ],
  },
  "7.a": boatTypes("canoe"),
  "7.b": boatTypes("kayak"),
  "8": {
    prompt:
      "Which things does every paddler need, and which can the group share?",
    fields: [
      equipment("Personal"),
      equipment("Group"),
      tick("Reviewed with counselor"),
      box("How to pack and protect these items", 4),
    ],
  },
  "9": {
    prompt:
      "Look downstream. Where is most of the water going, and what is in its way?",
    fields: [
      line("Class II section your counselor approved"),
      split(
        [
          "Most desirable paths or lines of travel",
          "Alternative routes and options",
        ],
        5,
      ),
      split(
        [
          "How to use the water features (optional)",
          "How to best avoid the hazards present",
        ],
        5,
      ),
      tick("Demonstrated your ability to read the section"),
      tick("Pointed out how to use the water features to your advantage"),
    ],
  },
  "10": {
    fields: [
      {
        kind: "pick",
        items: ["Tandem canoe", "Solo canoe", "Solo kayak"],
      },
      tick(
        "Wore a proper life jacket and dressed for the weather and water conditions",
      ),
      tick(
        "Did the skills in moving water, in a properly equipped whitewater craft",
      ),
      tick(
        "If you used a tandem canoe: showed every skill below in both the bow and the stern",
      ),
    ],
  },
  "10.a": { fields: [tick("Launched"), tick("Landed")] },
  "10.b": {
    fields: [tick("Straight, 10+ boat lengths")],
  },
  "10.c": {
    fields: [tick("Straight, 5+ boat lengths")],
  },
  "10.d": {
    fields: [tick("Did it from both sides")],
  },
  "10.e": {
    fields: [tick("Did it from both sides")],
  },
  "10.f": { fields: [tick("Did it from both sides")] },
  "10.g": { fields: [tick("Did it from both sides")] },
  "11.a": {
    prompt:
      "You and your boat are drifting downstream. Where would you not want to be?",
    fields: [
      box("Your explanation", 4),
      tick("Demonstrated, including a wet exit if necessary"),
    ],
  },
  "11.b": {
    prompt: "What should be true about where you stand before you throw?",
    fields: [box("Your explanation", 4), tick("Demonstrated the rescue")],
  },
  "11.c": {
    prompt:
      "The rope pulls tight while the river pushes you. What would you want your body to do?",
    fields: [box("Your explanation", 4), tick("Demonstrated the technique")],
  },
  "11.d": {
    prompt: "What would make carrying a boat the better choice?",
    fields: [
      split(
        ["Where it would be appropriate", "When to do it", "How to do it"],
        5,
      ),
      tick("Demonstrated portaging"),
    ],
  },
  "11.e": {
    prompt: "If one boat is in trouble, what can each of the others do?",
    fields: [
      box("Your explanation", 4),
      tick("Demonstrated with at least three persons and three craft"),
    ],
  },
  "12": {
    fields: [
      {
        kind: "grid",
        label: "Trip record (optional)",
        rows: 3,
        cols: [
          { name: "Date", w: 1, short: true },
          { name: "River and class", w: 2.4 },
          { name: "Canoe or kayak", w: 1.2 },
          { name: "Hours paddled", w: 1, short: true },
        ],
        lines: 1.5,
      },
      tick(
        "Paddled at least six hours in all, on a Class I and/or Class II river",
      ),
    ],
  },
  "12.a": {
    prompt:
      "Imagine the trip from the car to the water and back. What has to be settled before you leave?",
    fields: [
      log(
        "Written trip plan",
        [
          "Route (put-ins and takeouts)",
          "Schedule",
          "Equipment",
          "Safety precautions",
          "Emergency procedures",
        ],
        [
          { name: "First trip", w: 1 },
          { name: "Second trip, if you take one", w: 1 },
          { name: "Third trip, if you take one", w: 1 },
        ],
        4,
      ),
      tick("Helped to prepare a written plan for each trip"),
    ],
  },
  "12.b": {
    prompt: "Who owns or looks after the land where you get in and out?",
    fields: [
      box("Local rules for each trip", 3),
      tick(
        "Obtained permission from landowners and land managers before each trip",
      ),
    ],
  },
  "12.c": {
    prompt: "What was done before the trip? What will go on during it?",
    fields: [
      split(
        [
          "Steps taken for Safety Afloat, for each trip",
          "Steps taken for American Whitewater, for each trip",
        ],
        5,
      ),
    ],
  },
  "12.d": {
    fields: [
      tick("Showed how to protect personal and group equipment from water"),
      tick("Showed how to load and secure the containers in the boats"),
      tick("Executed the plans with other paddlers on each trip"),
    ],
  },
  "12.e": {
    prompt: "What happened that the plan didn't expect?",
    fields: [box("How well your plans worked for each trip", 5)],
  },
  "13.a": careers(undefined, "13a"),
  "13.b": hobby(),
};
export default plan;
