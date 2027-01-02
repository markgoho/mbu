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
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const skateParts = (label: string): PlanField => ({
  kind: "grid",
  label,
  rows: 6,
  cols: [
    { name: "Part", w: 1 },
    { name: "Its function", w: 2 },
  ],
  lines: 1.6,
});

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a busy place to skate. What could trip you, and who could run into you?",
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
        lines: 3,
      },
    ],
  },
  "1.b": {
    prompt: "Which of these could happen on ice, on pavement, or on both?",
    fields: [
      grid(
        "Notes to practice from (optional)",
        [
          "Hypothermia",
          "Frostbite",
          "Lacerations",
          "Abrasions",
          "Fractures",
          "Sprains and strains",
          "Concussions",
          "Blisters",
          "Heat-related reactions",
          "Shock",
        ],
        [["First aid", 1]],
        1.6,
      ),
      tick("Showed that you know first aid for each"),
    ],
  },
  "2": {
    optionPages: true,
    fields: [tick("Worked under the supervision of an experienced adult")],
  },
  // Option A: Ice Skating
  "2.a.1": {
    prompt: "What would you want a faster skater near you to do?",
    fields: [split(["Ice skating safety", "Ice skating courtesy"], 5)],
  },
  "2.a.2": {
    prompt: "What can't you tell about pond ice by looking at it from shore?",
    fields: [
      talk("preparations for skating on natural ice", 4),
      box("How to make an ice rescue", 5),
    ],
  },
  "2.a.3": {
    prompt:
      "Compare the blades of two kinds of ice skates, or pictures of them. What is different?",
    fields: [
      {
        kind: "grid",
        label: "Ice skates: notes for your talk (optional)",
        rows: 4,
        cols: [
          { name: "Type of ice skate", w: 1 },
          { name: "Its parts and their functions", w: 2.4 },
        ],
        lines: 2.5,
      },
      discussed,
    ],
  },
  "2.a.4": {
    prompt: "What could a bare blade damage, and what could damage it?",
    fields: [
      split(["Carrying ice skates at the rink", "Carrying them for travel"], 3),
    ],
  },
  "2.a.5": {
    prompt: "What could months in a damp bag do to a skate?",
    fields: [box("Storing ice skates for a long time", 3)],
  },
  "2.a.6": {
    fields: [
      tick("Skated forward at least 40 feet"),
      tick(
        "Came to a complete stop with a two-foot or a one-foot snowplow stop",
      ),
    ],
  },
  "2.a.7": {
    fields: [
      tick("After skating forward, glided forward on two feet"),
      tick("Glided on the right foot, then on the left"),
    ],
  },
  "2.a.8": {
    fields: [
      tick("Stroked forward around the test area from a T position"),
      tick("If wearing figure skates: avoided using the toe picks"),
    ],
  },
  "2.a.9": {
    fields: [
      tick("Glided backward on two feet for at least two times your height"),
    ],
  },
  "2.a.10": {
    fields: [tick("Skated backward at least 20 feet on two skates")],
  },
  "2.a.11": {
    fields: [
      tick(
        "With forward speed, turned 180 degrees right around a cone on two feet",
      ),
      tick(
        "With forward speed, turned 180 degrees left around a cone on two feet",
      ),
    ],
  },
  "2.a.12": {
    fields: [tick("Performed forward crossovers in a figure-eight pattern")],
  },
  "2.a.13": {
    prompt: "How is a race different from skating on your own?",
    fields: [box("Safety in an ice-skating race", 4)],
  },
  "2.a.14": { fields: [tick("Performed a hockey stop")] },
  // Option B: Roller Skating
  "2.b.1": {
    prompt: "What would you want a faster skater near you to do?",
    fields: [
      split(["Roller skating safety rules", "Roller skating etiquette"], 4),
    ],
  },
  "2.b.2": {
    prompt:
      "Look at a roller skate from the bottom up. What does each part do?",
    fields: [
      skateParts("Roller skate: notes for your talk (optional)"),
      discussed,
    ],
  },
  "2.b.3": {
    prompt: "Which parts of a skate get dirty, loose or worn?",
    fields: [
      grid("Five steps to good roller skate care", n(5), [["Step", 1]], 1.5),
    ],
  },
  "2.b.4": {
    fields: [
      tick(
        "Roller skated forward on two feet at least 100 feet with smooth, linked strokes",
      ),
      tick("Did it in both directions around the rink"),
      tick("Demonstrated proper techniques for stopping"),
    ],
  },
  "2.b.5": {
    fields: [
      tick("Glided forward at least 15 feet on one roller skate"),
      tick("Glided forward at least 15 feet on the other roller skate"),
    ],
  },
  "2.b.6": { fields: [tick("Performed a forward crossover")] },
  "2.b.7": {
    fields: [
      tick("Skated backward at least 40 feet on two roller skates"),
      tick("Then skated backward at least 15 feet on one roller skate"),
    ],
  },
  "2.b.8": {
    fields: [
      tick("Skated a forward slalom at least 40 feet on two skates"),
      tick("Then skated a forward slalom at least 20 feet on one skate"),
    ],
  },
  "2.b.9": {
    fields: [tick("Skated a backward slalom at least 15 feet on two skates")],
  },
  "2.b.10": {
    fields: [
      tick(
        "Shuttle skated once around the rink, bending twice, without stopping",
      ),
    ],
  },
  "2.b.11": {
    fields: [
      tick(
        "Did two consecutive spins, or hopped, skipped and jumped at least 10 feet",
      ),
    ],
  },
  "2.b.12": { fields: [tick("Performed a stepover")] },
  "2.b.13": {
    fields: [
      tick(
        "Skating, dribbled a basketball or pushed a hockey ball with a stick, 40 feet or more and back",
      ),
    ],
  },
  // Option C: In-Line Skating
  "2.c.1": {
    prompt: "Who else uses the places where people skate?",
    fields: [
      split(["In-line skating safety rules", "In-line skating courtesy"], 5),
    ],
  },
  "2.c.2": {
    prompt:
      "Look at an in-line skate from the bottom up. What does each part do?",
    fields: [skateParts("Parts of an in-line skate")],
  },
  "2.c.3": {
    prompt: "If you fell forward, which parts of you would land first?",
    fields: [
      split(
        ["Required for in-line skating", "Recommended for in-line skating"],
        4,
      ),
    ],
  },
  "2.c.4": {
    prompt: "Which parts of a skate get dirty, loose or worn?",
    fields: [
      grid("Four steps to good in-line skate care", n(4), [["Step", 1]], 1.8),
    ],
  },
  "2.c.5": {
    fields: [
      tick(
        "Skated forward on two feet at least 100 feet with smooth, linked strokes",
      ),
    ],
  },
  "2.c.6": {
    fields: [
      tick("Glided forward at least 15 feet on one in-line skate"),
      tick("Glided forward at least 15 feet on the other in-line skate"),
    ],
  },
  "2.c.7": {
    fields: [tick("Stopped on command on flat pavement with the heel brake")],
  },
  "2.c.8": { fields: [tick("Performed a forward crossover")] },
  "2.c.9": {
    fields: [tick("Performed forward, linked swizzles for at least 40 feet")],
  },
  "2.c.10": {
    fields: [tick("Performed backward, linked swizzles for at least 40 feet")],
  },
  "2.c.11": {
    fields: [
      tick("From a strong pace, did a lunge turn around counselor's object"),
    ],
  },
  "2.c.12": { fields: [tick("Performed a mohawk")] },
  "2.c.13": {
    fields: [
      tick(
        "Did four or more one-footed downhill slaloms on gently sloping pavement",
      ),
    ],
  },
  "2.c.14": {
    prompt: "What would you want to know if someone came up behind you?",
    fields: [box("Passing from behind on in-line skates", 3)],
  },
  "2.c.15": {
    prompt: "What choices do you have besides stopping?",
    fields: [
      grid(
        "Three or more ways to avoid an obstacle on in-line skates",
        n(3),
        [["Way", 1]],
        1.8,
      ),
    ],
  },
  "2.c.16": {
    prompt: "Where is your weight when one skate is up and one is down?",
    fields: [
      grid(
        "Two ways to get on and off a curb on in-line skates",
        n(2),
        [["How it is done", 1]],
        2.2,
      ),
      tick("Demonstrated at least one of them"),
    ],
  },
  // Option D: Skateboarding
  "2.d.1": {
    prompt: "What might people have built the first skateboards from?",
    fields: [box("History and evolution of skateboarding", 6)],
  },
  "2.d.2": {
    prompt: "What does it take to learn a trick that you keep missing?",
    fields: [
      grid(
        "Benefits of skateboarding",
        [
          "Physical fitness",
          "Balance",
          "Coordination",
          "Perseverance",
          "Creativity",
        ],
        [["How skateboarding helps", 1]],
        1.7,
      ),
    ],
  },
  "2.d.3": {
    prompt: "Two skaters want the same ramp. How do they avoid a crash?",
    fields: [
      split(
        ["Skateboarding safety rules", "Skateboarding courtesy guidelines"],
        4,
      ),
      grid(
        "Skateboarding with others",
        ["Right-of-way", "Communication signals", "Warnings"],
        [["How it works", 1]],
        1.8,
      ),
    ],
  },
  "2.d.4": {
    prompt: "If you fell off a board, which parts of you would land first?",
    fields: [
      grid(
        "Protective gear for skateboarding",
        ["Helmet", "Knee pads", "Elbow pads", "Wrist guards"],
        [["Why you need it", 1]],
        1.7,
      ),
      tick("Showed how to wear all the gear correctly"),
    ],
  },
  "2.d.5": {
    prompt: "Picture a skatepark. Which parts look like things on a street?",
    fields: [
      split(["Street style", "Vert style"], 3),
      grid(
        "Skatepark features",
        ["Ramps", "Manual pad", "Rails", "Spine", "Others (optional)"],
        [["Description", 1]],
        1.7,
      ),
    ],
  },
  "2.d.6": {
    prompt: "Turn a board over, or find a picture. What holds it together?",
    fields: [
      grid(
        "Skateboard anatomy",
        ["Deck", "Trucks", "Wheels", "Hardware", "Others (optional)"],
        [["What it is and does", 1]],
        1.7,
      ),
    ],
  },
  "2.d.7": {
    fields: [tick("Built a board from all its pieces in the proper order")],
  },
  "2.d.8": {
    prompt: "How would a board sound or feel if something were wrong with it?",
    fields: [
      grid(
        "Skateboard maintenance",
        ["Cleaning", "Adjusting bolts", "Replacing parts"],
        [["How or when to do it", 1]],
        1.8,
      ),
    ],
  },
  "2.d.9": {
    prompt: "If you slid across a smooth floor, which foot would go first?",
    fields: [
      box("Difference between regular and goofy stance", 2),
      tick("Demonstrated your preferred stance"),
    ],
  },
  "2.d.10": {
    fields: [
      tick("Demonstrated how to push on flat ground"),
      tick("Demonstrated how to cruise on flat ground"),
      tick("Demonstrated how to carve on flat ground"),
    ],
  },
  "2.d.11": {
    fields: [tick("Showed two or more ways to brake and stop on a skateboard")],
  },
  "2.d.12": {
    fields: [
      tick("Did a basic ollie"),
      tick("Did at least one variation of it"),
    ],
  },
  "2.d.13": { fields: [tick("Showed how to drop in from coping")] },
  "2.d.14": {
    list: true,
    fields: [
      line("Trick 1 (optional)", "Trick 2 (optional)", "Trick 3 (optional)"),
      tick("Demonstrated three skateboarding tricks from these types"),
    ],
  },
  "3.a": careers(undefined, "3a"),
  "3.b": hobby(),
};
export default plan;
