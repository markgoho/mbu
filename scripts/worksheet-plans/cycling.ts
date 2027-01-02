import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const showed = tick("Showed");

const rideReport = (title: string, rides: string[]): PlanField =>
  log(
    title,
    rides,
    [
      { name: "Date", w: 0.7, short: true },
      { name: "Route traveled", w: 1.6 },
      { name: "Challenges encountered", w: 2 },
      { name: "Interesting things seen", w: 2 },
    ],
    5,
  );

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture the last street or trail you rode. What made you slow down or look twice?",
    fields: [
      grid(
        "Four situations that could happen during a ride",
        n(4),
        [
          ["Situation", 1],
          ["What may have caused it", 1],
          ["How it could have been prevented", 1],
          ["How you could help or treat it", 1],
          ["When emergency services may be needed", 1],
        ],
        3.4,
      ),
    ],
  },
  "1.b": {
    prompt: "Look at today's forecast. Would you ride?",
    fields: [
      grid(
        "Weather conditions",
        [
          "You should not start a ride",
          "Ride with awareness and caution",
          "Stop at once and seek shelter",
        ],
        [["Current or forecast conditions", 1]],
        2.6,
      ),
    ],
  },
  "1.c": {
    prompt: "Put on your helmet and shake your head. Does it move?",
    fields: [
      box("Why a properly sized and adjusted helmet is important", 4),
      talk("other clothing and safety gear for your type of cycling", 3),
    ],
  },
  "1.d": {
    prompt:
      "You are an hour from home and something goes wrong. What do you wish you had?",
    fields: [
      grid(
        "What to carry or have available",
        [
          "Hydration",
          "Nutrition",
          "Protection from the elements",
          "Repair tools",
          "First aid supplies",
        ],
        [["Items", 1]],
        1.8,
      ),
    ],
  },
  "1.e": {
    fields: [
      grid(
        "How you will ride",
        ["Ride predictably", "Be conspicuous", "Think ahead", "Ride ready"],
        [["How you will do it", 1]],
        1.8,
      ),
    ],
  },
  "2.a": {
    prompt:
      "Watch a bicycle and a car at the same intersection. What does each one have to do?",
    fields: [
      split(
        ["State bicycle laws (optional)", "Local bicycle laws (optional)"],
        5,
      ),
      split(["Same as for motor vehicles", "Different from motor vehicles"], 4),
      tick("Discussed the laws with counselor"),
    ],
  },
  "2.b": {
    prompt:
      "Which signs or markings have you passed without knowing what they mean?",
    fields: [
      {
        kind: "grid",
        label: "Markings and signs where you will ride",
        rows: 6,
        cols: [
          { name: "Marking or sign", w: 1 },
          { name: "What it means", w: 1.6 },
        ],
        lines: 1.8,
      },
    ],
  },
  "2.c": {
    prompt:
      "You are walking a trail and hear a bike behind you. What do you want its rider to do?",
    fields: [
      split(["Etiquette toward hikers", "Etiquette toward other cyclists"], 5),
      box("When to yield the right-of-way", 3),
    ],
  },
  "3": {
    fields: [
      tick("Cleaned the bicycle"),
      tick("Adjusted the bicycle"),
      tick("Presented it to counselor for inspection"),
    ],
  },
  "3.a": {
    fields: [
      box("How to determine proper saddle height", 3),
      tick("Showed how to adjust the saddle"),
    ],
  },
  "3.b": {
    prompt: "Which parts rub or turn against another part?",
    fields: [box("Points to lubricate (optional)", 3), showed],
  },
  "3.c": {
    prompt: "Squeeze a brake lever slowly. What moves?",
    fields: [
      line("Type of brakes on your bicycle"),
      box("How to adjust them", 4),
    ],
  },
  "3.d": {
    fields: [
      line("Correct tire pressure (optional)"),
      tick("Showed how to determine it"),
      tick("Confirmed that the tires are properly inflated"),
    ],
  },
  "3.e": {
    fields: [
      tick("Removed a tire"),
      tick("Replaced or patched a tube"),
      tick("Remounted the tire"),
    ],
  },
  "3.f": {
    prompt: "Could a driver see you at dusk?",
    fields: [
      box("Requirements for lights and reflectors on your bike, if any", 3),
      tick("Showed that they are in working order, if they are needed"),
    ],
  },
  "4": {
    fields: [
      tick("Mounted properly"),
      tick("Started and stopped"),
      tick("Rode in a straight line"),
      tick("Shifted gears, if your bike has them"),
      tick("Turned"),
      tick("Scanned for traffic or hazards"),
      tick("Signaled"),
    ],
  },
  "5": { fields: [tick("Used the buddy system")] },
  "5.a.1.a": {
    prompt: "How busy would a street have to be before you got off and walked?",
    fields: [
      tick("Signaled and made a left turn from the center of the street"),
      box(
        "How and why you might dismount and use the crosswalk in heavy traffic",
        3,
      ),
    ],
  },
  "5.a.1.b": { fields: [tick("Signaled and made a right turn")] },
  "5.a.1.c": { fields: [showed] },
  "5.a.1.d": {
    fields: [
      tick("Showed curbside and road-edge riding"),
      tick("Showed how to ride along a row of parked cars"),
    ],
  },
  "5.a.1.e": { fields: [tick("Crossed railroad tracks")] },
  "5.a.2": {
    list: true,
    prompt: "What did you see that you would have missed from a car?",
    fields: [
      rideReport("Road ride report", [
        "10 miles, first ride",
        "10 miles, second ride",
        "15 miles",
        "25 miles",
      ]),
      tick("Got counselor's approval of the roads"),
      tick("Completed all four rides, avoiding main highways"),
      tick("Shared the reports with counselor"),
    ],
  },
  "5.a.3.a": {
    prompt: "Where along the way could you rest and refill your water?",
    fields: [
      line(
        "Date (optional)",
        "Route (optional)",
        "Start and finish times (optional)",
      ),
      tick("Laid out a 50-mile trip on a road map, away from main highways"),
      tick("Made the ride using the map, in eight hours or less"),
    ],
  },
  "5.a.3.b": {
    prompt: "Which turns on the cue sheet do you remember best?",
    fields: [
      line(
        "Tour (optional)",
        "Date (optional)",
        "Start and finish times (optional)",
      ),
      tick(
        "Rode an organized tour of at least 50 miles in eight hours or less",
      ),
      draw(["Map of the ride, if you don't use another sheet"], 165),
      tick("Made a map from the cue sheet"),
    ],
  },
  "5.b.1.a": {
    fields: [
      tick("Showed shifting skills"),
      tick("Showed bike and body position uphill"),
      tick("Showed bike and body position downhill"),
    ],
  },
  "5.b.1.b": {
    fields: [tick("Sharp turns"), tick("Banked turns"), tick("Switchbacks")],
  },
  "5.b.1.c": { fields: [tick("Pumped on rollers"), tick("Pumped in corners")] },
  "5.b.1.d": {
    fields: [tick("Logs"), tick("Rocks"), tick("Gravel"), tick("Roots")],
  },
  "5.b.1.e": {
    prompt:
      "What might you see at a trailhead that would make you turn around?",
    fields: [
      split(
        [
          "How to know when a trail is unsuitable for riding",
          "How to know when it is inappropriate for your skill level",
        ],
        5,
      ),
    ],
  },
  "5.b.2": {
    list: true,
    prompt: "What did you notice when you stopped that you missed riding?",
    fields: [
      rideReport("Mountain bike ride report", [
        "2 miles, first ride",
        "2 miles, second ride",
        "4 miles",
        "6 miles",
      ]),
      tick("Got counselor's approval of the trails"),
      tick("Completed all four rides"),
      tick("Shared the reports with counselor"),
    ],
  },
  "5.b.3": {
    prompt: "Where could you leave the trail early if someone got tired?",
    fields: [
      line(
        "Date (optional)",
        "Trails (optional)",
        "Start and finish times (optional)",
      ),
      tick("Laid out a 12-mile ride on a single-track trail map"),
      tick("Completed the ride using the map, in eight hours or less"),
    ],
  },
  "5.c.1.a": {
    fields: [
      tick("Showed correct positioning in a lane or space"),
      tick("Passed correctly"),
      tick("Communicated with users ahead and behind"),
    ],
  },
  "5.c.1.b": {
    prompt: "Who can see whom where the path meets the street?",
    fields: [
      box(
        "Who has the right-of-way where trails or paths cross local streets",
        4,
      ),
      tick("Showed the safe and correct way through"),
    ],
  },
  "5.c.1.c": { fields: [showed] },
  "5.c.2": {
    list: true,
    prompt: "Who else was using the path? How did you share it?",
    fields: [
      rideReport("Path and street ride report", [
        "2 miles, first ride",
        "2 miles, second ride",
        "5 miles",
        "8 miles",
      ]),
      tick("Got counselor's approval of the route"),
      tick("Completed all four rides"),
      tick("Shared the reports with counselor"),
    ],
  },
  "5.c.3": {
    prompt:
      "Where does the surface change? What will you do differently there?",
    fields: [
      line(
        "Date (optional)",
        "Route (optional)",
        "Start and finish times (optional)",
      ),
      tick("Laid out a 22-mile ride on a map"),
      tick(
        "Completed the ride using the map, in eight hours or less (24 hours for adaptive riders)",
      ),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
