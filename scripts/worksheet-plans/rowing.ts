import {
  box,
  careers,
  grid,
  hobby,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "A rower faces the back of the boat. What could be hard to notice in time?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards, including weather and water",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 3,
      },
    ],
  },
  "1.b": {
    prompt:
      "Which parts of your body work hardest when you pull on an oar? Which are out in the sun?",
    fields: [
      grid(
        "Notes for your review (optional)",
        [
          "Blisters",
          "Hypothermia",
          "Heat-related illnesses",
          "Dehydration",
          "Sunburn",
          "Sprains",
          "Strains",
        ],
        [
          ["Prevention", 1],
          ["Symptoms", 1],
          ["First-aid treatment", 1.1],
        ],
        2.3,
      ),
      tick("Reviewed"),
    ],
  },
  "1.c": {
    prompt: "Who has to be ready before the first rowboat leaves shore?",
    fields: [
      tick("Reviewed the Safety Afloat policy"),
      box("How it applies to rowing", 4),
    ],
  },
  "2": {
    fields: [tick("Completed the swimmer test before requirements 4 to 7")],
  },
  "3": {
    prompt: "Sit down and pretend to row. Where would a life jacket rub?",
    fields: [
      split(
        [
          "Characteristics most appropriate for rowing (optional)",
          "Why one must always be worn while rowing (optional)",
        ],
        5,
      ),
      tick("Reviewed both"),
      tick("Demonstrated how to select a life jacket"),
      tick("Demonstrated how to fit it"),
    ],
  },
  "4.a": {
    fields: [
      { kind: "pick", items: ["Fixed-seat rowboat", "Sliding-seat rowboat"] },
      { kind: "pick", items: ["Alone", "With a passenger"] },
    ],
  },
  "4.a.1": { fields: [tick("Launched")] },
  "4.a.2": {
    fields: [
      tick("Rowed in a straight line for 100 yards"),
      tick("Stopped, pivoted and returned to the starting point"),
    ],
  },
  "4.a.3": {
    fields: [
      tick("Backwatered in a straight line for 25 yards"),
      tick("Made a turn underway and returned to the starting point"),
    ],
  },
  "4.a.4": {
    fields: [tick("Landed"), tick("Moored or racked your craft")],
  },
  "4.a.5": {
    fields: [
      tick("Clove hitch"),
      tick("Roundturn with two half-hitches"),
      tick("Bowline"),
      tick("Wellman's knot"),
      tick("Mooring hitch"),
    ],
  },
  "4.b": {
    fields: [
      {
        kind: "grid",
        label: "Team practice before the meet (optional)",
        rows: 6,
        cols: [
          { name: "Date", w: 1, short: true },
          { name: "Hours", w: 1, short: true },
          { name: "What the team practiced", w: 3 },
        ],
        lines: 1.4,
      },
      tick("Completed at least 10 hours of team practice before the meet"),
      tick("Took part in the meet as a member of a rowing team"),
      tick(
        "The meet had two or more teams with different sponsors competing against each other",
      ),
    ],
  },
  "5.a": {
    fields: [
      tick("Came alongside a pier and helped a passenger into the boat"),
      tick("Pulled away and changed positions with your passenger"),
      tick("Demonstrated sculling over the stern or side"),
      tick("Resumed your rowing position and returned alongside the pier"),
      tick("Helped your passenger out of the boat"),
    ],
  },
  "5.b": {
    fields: [
      tick(
        "Came alongside a pier and got out onto it, with your buddy assisting",
      ),
      tick("Helped your buddy into the boat"),
      tick("Reversed roles with your buddy and repeated the procedure"),
    ],
  },
  "6": {
    prompt:
      "Picture yourself in the water, far from shore, beside a swamped boat. What can the boat still do for you?",
    fields: [
      tick("Righted and stabilized the craft"),
      tick("Reboarded in deep water"),
      tick("Made headway"),
      box("Why you should stay with a swamped boat", 4),
    ],
  },
  "7": {
    fields: [
      tick("Alone in the rowboat, pushed off from the shore or a pier"),
      tick("Rowed 20 yards to a swimmer"),
      tick(
        "Gave the swimmer instructions while pivoting so that they could hold on to the stern",
      ),
      tick("Towed the swimmer to shore"),
    ],
  },
  "8.a": {
    prompt:
      "Who rows for work, who rows to win and who rows for fun? What would each want from a boat?",
    fields: [split(["Commercial", "Competitive", "Recreational"], 6)],
  },
  "8.b": {
    prompt:
      "What would each boat look like after years outside, or after hitting a rock?",
    fields: [
      {
        kind: "grid",
        label: "Four common boatbuilding materials",
        rows: 4,
        cols: [
          { name: "Material", w: 1 },
          { name: "Positive points", w: 1.6 },
          { name: "Negative points", w: 1.6 },
        ],
        lines: 2.2,
      },
    ],
  },
  "8.c": {
    prompt:
      "What does an oarlock have to hold still, and what must it let move?",
    fields: [split(["In competitive rowing", "In recreational rowing"], 4)],
  },
  "9.a": {
    prompt:
      "Move a flat hand through the air palm first, then edge first. What changes?",
    fields: [talk("", 2.5)],
  },
  "9.b": {
    prompt: "What would you check before you left shore on a windy day?",
    fields: [
      split(
        [
          "Precautions: strong winds and heavy waves (optional)",
          "Boat handling: rough water and windstorms (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },
  "9.c": {
    prompt: "What could water, sun and freezing weather each do to a boat?",
    fields: [
      split(
        [
          "Fitting out and maintaining in season (optional)",
          "Preparing and storing for winter (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },
  "9.d": {
    prompt: "What would go wrong with oars that were much too short?",
    fields: [talk("", 2.5)],
  },
  "9.e": {
    prompt: "Pretend to row in each kind of seat. What do your legs do?",
    fields: [
      split(["Fixed-seat (optional)", "Sliding-seat (optional)"], 4),
      discussed,
    ],
  },
  "9.f": {
    prompt: "How many oars does a sculler use in each kind of boat, and where?",
    fields: [
      split(
        [
          "Sculling in fixed-seat rowing (optional)",
          "Sculling in sliding-seat rowing (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },
  "9.g": {
    prompt:
      "Pretend to row for a minute. Which parts of your body are working?",
    fields: [talk("", 2.5)],
  },
  "10.a": careers(undefined, "10a"),
  "10.b": hobby(),
};
export default plan;
