import {
  box,
  careers,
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
      "Picture someone looking at a screen while they walk. What might they not see?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 2.6,
      },
    ],
  },
  "1.b": {
    prompt: "Where might a cache be hidden that you shouldn't reach into?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Cuts",
          "Scrapes",
          "Snakebite",
          "Insect stings",
          "Tick bites",
          "Exposure to poisonous plants",
          "Sunburn",
          "Heatstroke",
          "Heat exhaustion",
          "Hypothermia",
          "Dehydration",
        ],
        [
          ["First aid", 1.3],
          ["Prevention", 1],
        ],
        2,
      ),
      discussed,
    ],
  },
  "1.c": {
    prompt: "What would you do if the GPS battery died halfway?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Using the buddy system",
          "Sharing your plan with others",
          "Weather",
          "Route",
          "Proper attire",
        ],
        [["How to plan for it", 1]],
        1.5,
      ),
      discussed,
    ],
  },
  "2.a": {
    prompt: "What would the ground look like after 50 people had searched it?",
    fields: [talk("why you should never bury a cache", 3)],
  },
  "2.b": {
    prompt:
      "How would you want to find a cache that someone else had just left?",
    fields: [
      split(
        [
          "Etiquette when hiding a cache (optional)",
          "Etiquette when seeking a cache (optional)",
        ],
        4,
      ),
      grid(
        "A geocache: notes for your talk (optional)",
        ["Hide", "Post", "Maintain", "Dismantle"],
        [["How to do it properly", 1]],
        2,
      ),
      discussed,
    ],
  },
  "2.c": {
    prompt: "Which principle would be easiest to forget when you are close?",
    fields: [
      grid(
        "Leave No Trace Seven Principles: notes for your talk (optional)",
        n(7),
        [
          ["Principle", 1],
          ["How it applies to geocaching", 1.6],
        ],
        1.6,
      ),
      box("How the Outdoor Code applies to geocaching (optional)", 4),
      discussed,
    ],
  },
  "3": {
    prompt: "Which of these words mean something else away from geocaching?",
    fields: [
      grid(
        "Geocaching terms",
        [
          "Waypoint",
          "Log",
          "Cache",
          "Accuracy",
          "Difficulty rating",
          "Terrain rating",
          "Attributes",
          "Trackable",
        ],
        [["What it means", 1]],
        1.7,
      ),
      grid(
        "Five additional terms you chose",
        n(5),
        [
          ["Term", 1],
          ["What it means", 2.2],
        ],
        1.7,
      ),
    ],
  },
  "4": {
    prompt: "Why might a GPS unit lose your position inside a building?",
    fields: [
      box("How the Global Positioning System works", 4),
      box("How you will use EDGE to demonstrate the GPS unit (optional)", 3),
      tick("Used EDGE to demonstrate a GPS unit"),
      tick("Demonstrated marking a waypoint"),
      tick("Demonstrated editing a waypoint"),
      tick("Demonstrated changing field functions"),
      tick("Demonstrated changing the coordinate system in the unit"),
    ],
  },
  "5.a": {
    prompt: "What can a map show you that an arrow and a distance can't?",
    fields: [
      box("Why this is important for geocaching", 3),
      tick("Showed how to use a map and compass"),
    ],
  },
  "5.b": {
    prompt: "Which one would you trust in thick fog? In a deep canyon?",
    fields: [
      split(["Similarities", "Differences"], 3),
      split(
        [
          "Benefits of GPS navigation",
          "Benefits of standard map-reading skills",
        ],
        3,
      ),
    ],
  },
  "6": {
    prompt: "You are standing where the unit says to stop. Now what?",
    fields: [
      grid("Steps to finding your first cache", n(4), [["What to do", 1]], 1.8),
      tick("Marked a waypoint"),
      tick("Edited the waypoint"),
    ],
  },
  "7": {
    prompt: "What in a cache's posting makes you want to look for it?",
    fields: [
      tick("Got your parent or guardian's permission before going to the site"),
      tick(
        "Asked your parent or guardian for permission and help, then set up a free user account",
      ),
      grid(
        "Three public geocaches in your area (optional record)",
        n(3),
        [
          ["Name", 1],
          ["Posted information", 2.2],
        ],
        2.6,
      ),
      tick(
        "Shared the posted information about three geocaches with counselor",
      ),
      tick("Found one of the three caches"),
    ],
  },
  "8.a": {
    prompt: "What would a visitor who isn't a Scout learn at each stop?",
    fields: [
      grid(
        "Cache to Eagle locations you visited",
        n(4),
        [
          ["Cache", 1],
          ["Project it highlights", 2],
        ],
        2.2,
      ),
      box("How Cache to Eagle helps share our Scouting service", 4),
      tick("Visited at least three locations in the Cache to Eagle series"),
    ],
  },
  "8.b": {
    prompt: "Where would you like your Travel Bug to end up?",
    fields: [
      line("Value of Scouting your Travel Bug promotes"),
      tick("Created a Scouting-related Travel Bug"),
      tick("Released the Travel Bug into a public geocache"),
      {
        kind: "grid",
        label: "Travel Bug log",
        rows: 10,
        cols: [
          { name: "Date", w: 0.7, short: true },
          { name: "Progress", w: 3 },
        ],
        lines: 1.5,
      },
      tick(
        "Monitored the Travel Bug online for 30 days, with parent or guardian's permission",
      ),
      tick("Shared the Travel Bug log with counselor after the 30 days"),
    ],
  },
  "8.c": {
    prompt: "What could happen to your geocache in a month of bad weather?",
    fields: [
      grid(
        "Three-month maintenance plan for your geocache",
        [
          "Month 1",
          "Month 2",
          "Month 3",
          "When you stop maintaining it: how you will archive it",
        ],
        [["What you will do", 1]],
        2,
      ),
      tick(
        "Shared the maintenance plan with counselor before hiding the geocache",
      ),
      tick(
        "Set up and hid a public geocache, following the guidelines in the pamphlet",
      ),
      {
        kind: "grid",
        label: "Online logs of your geocache (optional record)",
        rows: 6,
        cols: [
          { name: "Date", w: 0.7, short: true },
          { name: "What the log said", w: 3 },
        ],
        lines: 1.5,
      },
      tick(
        "Followed the geocache's logs for 30 days, with parent or guardian's permission",
      ),
      tick("Shared the geocache's logs with counselor"),
      tick("If you no longer maintain the geocache: archived it"),
    ],
  },
  "8.d": {
    prompt: "What have you seen left behind near a trail or a park?",
    fields: [
      split(["Cache In Trash Out means", "How you have practiced CITO"], 5),
      tick(
        "Created CITO containers to leave at public caches, or hosted a CITO event for your unit or for the public",
      ),
    ],
  },
  "9": {
    prompt: "What does this group already like? Could that be your theme?",
    fields: [
      line("Youth group", "Theme"),
      grid(
        "Waypoints on your geohunt course (optional)",
        n(6),
        [
          ["Coordinates or place", 1],
          ["What players find or do there", 1.6],
        ],
        1.6,
      ),
      box("How you will teach the players to use a GPS unit (optional)", 4),
      tick("Planned the geohunt and chose a theme"),
      tick("Set up a course with at least four waypoints"),
      tick("Taught the players how to use a GPS unit"),
      tick("Played the game"),
      box("Your experience", 5),
      tick("Told counselor about your experience"),
      tick("Shared the materials you used and developed for the geohunt"),
    ],
  },
  "10.a": careers(undefined, "10a"),
  "10.b": hobby(),
};
export default plan;
