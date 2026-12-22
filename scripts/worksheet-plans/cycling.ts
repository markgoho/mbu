import {
  box,
  draw,
  grid,
  line,
  log,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const demonstrated = tick("Demonstrated");
const showed = tick("Showed");

const rideReport = (title: string, miles: number[]): PlanField =>
  log(
    title,
    miles.flatMap(m => [`${m} miles, first ride`, `${m} miles, second ride`]),
    [
      { name: "Date", w: 0.7, short: true },
      { name: "Route traveled", w: 2 },
      { name: "Interesting things seen", w: 2.4 },
    ],
    4,
  );

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture the last street or trail you rode. What made you slow down or look twice?",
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
        lines: 2.5,
      },
      grid(
        "How to ride",
        ["Ride predictably", "Be conspicuous", "Think ahead", "Ride ready"],
        [["How you do it", 1]],
        1.6,
      ),
    ],
  },
  "1.b": {
    prompt: "Which of these could happen on a short ride near home?",
    fields: [
      grid(
        "Notes to practice from (optional)",
        [
          "Cuts",
          "Scratches",
          "Concussions",
          "Blisters",
          "Sunburn",
          "Heat exhaustion",
          "Heatstroke",
          "Hypothermia",
          "Frostbite",
          "Dehydration",
          "Insect stings",
          "Tick bites",
          "Snakebite",
        ],
        [["First aid", 1]],
        1.8,
      ),
      tick("Showed counselor"),
      box("Why you should be able to identify poisonous plants and animals", 3),
    ],
  },
  "2": {
    prompt:
      "Watch a bicycle and a car at the same intersection. What does each one have to do?",
    fields: [
      split(["State bicycle laws", "Local bicycle laws"], 5),
      split(
        [
          "Same as for motor vehicles (optional)",
          "Different from motor vehicles (optional)",
        ],
        4,
      ),
      tick("Discussed with counselor"),
      grid(
        "Riding on roads and streets",
        [
          "Lane position",
          "Changing lanes",
          "Left turns",
          "Right turns",
          "Riding through intersections",
        ],
        [["Where and how you should ride", 1]],
        2,
      ),
    ],
  },
  "3": {
    prompt: "Put on your helmet and shake your head. Does it move?",
    fields: [
      split(
        [
          "Why the right clothing and gear matter",
          "Why the helmet must be the right size and fit",
        ],
        5,
      ),
      tick("Know the Bike Safety Guidelines"),
    ],
  },
  "4": {
    fields: [
      tick("Used a bicycle safety checklist"),
      tick("Cleaned and adjusted the bicycle"),
      tick("Presented it to counselor for inspection"),
    ],
  },
  "4.a": {
    prompt: "Start at the front wheel and work back. What could come loose?",
    fields: [box("Points to check (optional)", 3), showed],
  },
  "4.b": {
    fields: [
      tick("Showed how to adjust the saddle"),
      tick("Showed how to adjust the handlebars"),
    ],
  },
  "4.c": {
    fields: [
      tick("Showed how to adjust the brakes"),
      tick("Showed how to adjust the gear shifting"),
    ],
  },
  "4.d": {
    prompt: "Which parts rub or turn against another part?",
    fields: [box("Points to lubricate (optional)", 3), showed],
  },
  "4.e": { fields: [showed] },
  "4.f": { fields: [showed] },
  "5": {
    fields: [
      tick("Mounted properly"),
      tick("Started and stopped"),
      tick("Made emergency stops"),
      tick("Rode in a straight line"),
      tick("Turned"),
      tick("Shifted gears"),
      tick("Scanned"),
      tick("Signaled"),
    ],
  },
  "6": { fields: [tick("Used the buddy system")] },

  // Option A: Road Biking
  "6.a.1": { each: [demonstrated] },
  "6.a.1.a": {
    fields: [
      tick("Made a left turn from the center of the street"),
      tick("Demonstrated an alternate left turn for heavy traffic"),
    ],
  },
  "6.a.1.d": {
    fields: [
      tick("Showed curbside and road-edge riding"),
      tick("Showed how to ride along a row of parked cars"),
    ],
  },
  "6.a.2": {
    prompt: "What did you see that you would have missed from a car?",
    fields: [
      rideReport("Road ride report", [10, 15, 25]),
      tick("Completed all six rides, avoiding main highways"),
    ],
  },
  "6.a.3.a": {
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
  "6.a.3.b": {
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

  // Option B: Trail or Mixed Surface Biking
  "6.b.1.a": {
    fields: [
      tick("Neutral position"),
      tick("Ready position"),
      tick("Bike body separation, side to side"),
      tick("Bike body separation, forward and back"),
      tick("Body positioning for cornering"),
    ],
  },
  "6.b.1.b": {
    fields: [
      tick("Showed shifting for climbs"),
      tick("Showed shifting for obstacles"),
    ],
  },
  "6.b.1.c": {
    prompt: "Where does your weight need to be to keep both wheels gripping?",
    fields: [
      split(
        [
          "When to ride seated (optional)",
          "When to ride crouched (optional)",
          "When to ride standing (optional)",
        ],
        3,
      ),
      tick("Showed riding uphill"),
      tick("Showed riding downhill"),
    ],
  },
  "6.b.2.a": {
    prompt:
      "You are walking a trail and hear a bike behind you. What do you want its rider to do?",
    fields: [
      box("When to yield the right-of-way (optional)", 3),
      tick("Showed etiquette to hikers"),
      tick("Showed etiquette to other cyclists"),
    ],
  },
  "6.b.2.b": { fields: [demonstrated] },
  "6.b.2.c": {
    fields: [
      tick("Crossed rocks"),
      tick("Crossed gravel"),
      tick("Crossed roots"),
    ],
  },
  "6.b.3": {
    prompt:
      "What might you see at a trailhead that would make you turn around?",
    fields: [
      split(["Rules of trail riding", "How to know a trail is unsuitable"], 6),
    ],
  },
  "6.b.4": {
    prompt: "What did you notice when you stopped that you missed riding?",
    fields: [
      rideReport("Trail ride report", [2, 5, 8]),
      tick("Got counselor's approval of the trails"),
      tick("Completed all six rides"),
    ],
  },
  "6.b.5": {
    prompt: "Where could you leave the trail early if someone got tired?",
    fields: [
      line("Date (optional)", "Trails (optional)"),
      tick("Laid out a 22-mile trip on a trail map, away from main highways"),
      tick("Completed the ride using the map, in one day"),
    ],
  },
};
export default plan;
