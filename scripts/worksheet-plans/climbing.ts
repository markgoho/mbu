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

const example = line("Example of how it is used");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a climbing wall or a cliff. What could fall? What could come loose?",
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
    prompt: "Which of these would be harder to treat far from a road?",
    fields: [
      grid(
        "Notes to practice from (optional)",
        [
          "Heat reactions",
          "Cold reactions",
          "Dehydration",
          "Stopped breathing",
          "Sprains",
          "Abrasions",
          "Fractures",
          "Rope burns",
          "Blisters",
          "Snakebite",
          "Concussions",
          "Insect bites or stings",
        ],
        [
          ["First aid", 1.3],
          ["How to prevent it", 1],
        ],
        1.7,
      ),
      tick("Showed that you know first aid and prevention for each"),
    ],
  },
  "1.c": {
    prompt:
      "How could you tell that someone needs CPR and not other first aid?",
    fields: [box("The conditions", 3)],
  },
  "2": {
    prompt: "What marks could a group of climbers leave behind at a cliff?",
    fields: [
      grid(
        "Leave No Trace Seven Principles",
        n(7),
        [
          ["Principle", 1],
          ["What it means", 1.8],
        ],
        1.6,
      ),
      box("What the Outdoor Code means", 4),
    ],
  },
  "3": {
    prompt: "What on your clothes right now could catch in a rope or a device?",
    fields: [
      tick(
        "Presented yourself properly dressed for belaying, climbing and rappelling",
      ),
      {
        kind: "grid",
        label: "What you are wearing",
        rows: 6,
        cols: [
          { name: "Piece of gear", w: 1 },
          { name: "Why you are wearing it", w: 2 },
        ],
        lines: 1.5,
      },
      split(
        [
          "Clothing: easy movement (optional)",
          "Clothing: entanglement-free (optional)",
          "Clothing: weather protection, comfort (optional)",
        ],
        4,
      ),
      tick("Discussed these qualities with counselor"),
    ],
  },
  "4.a": {
    prompt:
      "Look at two routes. Which looks harder, and what makes you think so?",
    fields: [
      box("How the difficulty of climbs is classified", 5),
      {
        kind: "grid",
        label: "Where you will demonstrate your skills",
        rows: 4,
        cols: [
          { name: "Rock face or wall", w: 1.6 },
          { name: "Classification", w: 1 },
        ],
        lines: 1.6,
      },
    ],
  },
  "4.b": {
    prompt: "In each one, what stops a climber who slips?",
    fields: [split(["Top-rope climbing", "Lead climbing", "Bouldering"], 5)],
  },
  "4.c": {
    prompt: "Look up, down and all around the area. What has changed lately?",
    fields: [
      line("Climbing area"),
      grid(
        "What you considered",
        [
          "Weather",
          "Visibility",
          "Condition of the climbing surface",
          "Other environmental hazards",
        ],
        [["What you found", 1]],
        2,
      ),
      box("How safe the area is, and why", 3),
    ],
  },
  "4.d": {
    prompt: "How would a rescuer find the exact spot?",
    fields: [
      box("How to summon aid to the climbing area", 4),
      talk("medical training your group needs in remote areas", 4),
    ],
  },
  "5": {
    prompt:
      "What could happen if two people each guessed what the other meant?",
    fields: [
      box("Why verbal signals are important on every climb and rappel", 3),
      box("Why they are important while bouldering", 3),
    ],
    each: [tick("Demonstrated the signals with counselor or another Scout")],
  },
  "6.a": {
    prompt:
      "What does a rope have to do when someone falls? Does a rappel ask the same of it?",
    fields: [split(["For climbing", "For rappelling"], 4)],
  },
  "6.b": {
    fields: [
      box("Signs of wear or damage (optional)", 3),
      tick("Showed how to examine a rope for signs of wear or damage"),
    ],
  },
  "6.c": {
    prompt:
      "Follow a rope from its bag to the climb and back. What touches it?",
    fields: [talk("", 3)],
  },
  "6.d": {
    prompt: "Can you always see what has happened to a rope?",
    fields: [split(["When a rope should be retired", "How to retire it"], 3)],
  },
  "6.e": { fields: [tick("Coiled a rope properly")] },
  "7": { each: [example, tick("Tied the knot")] },
  "7.e": { fields: [example, tick("Tied the hitch onto a rope")] },
  "8": {
    each: [
      box("Its purpose", 2),
      tick("Demonstrated how to put it on correctly"),
    ],
  },
  "8.c": {
    fields: [
      box("Their purpose", 2),
      tick("Demonstrated how to put them on correctly"),
    ],
  },
  "9": {
    prompt:
      "What would you want someone to look at before you climb or rappel?",
    fields: [
      grid(
        "The CHECK system",
        ["C", "H", "E", "C", "K"],
        [
          ["Element", 1],
          ["What it means", 2],
        ],
        2,
      ),
    ],
  },
  "10.a": {
    prompt: "What would happen in a slip with nobody holding the rope?",
    fields: [split(["Why belaying is important", "When it is necessary"], 5)],
  },
  "10.b": {
    fields: [
      tick("Belayed three different climbers on three different routes"),
    ],
  },
  "10.c": {
    fields: [tick("Served as backup belayer on three different climbs")],
  },
  "10.d": {
    fields: [
      tick("Belayed three different rappellers on three different routes"),
    ],
  },
  "10.e": {
    fields: [tick("Served as backup belayer on three different rappels")],
  },
  "11.a": {
    fields: [
      tick(
        "Showed the correct way to tie a belay rope directly to your harness",
      ),
    ],
  },
  "11.b": {
    fields: [
      line(
        "First route (optional)",
        "Second route (optional)",
        "Third route (optional)",
      ),
      tick("Climbed three or more different routes with good technique"),
      tick("Used verbal signals with a belayer"),
    ],
  },
  "12.a": {
    fields: [
      tick(
        "Showed the correct way to tie a belay rope directly to your harness",
      ),
    ],
  },
  "12.b": {
    fields: [
      tick(
        "Attached a rappel rope to your harness with a carabiner and a rappel device",
      ),
    ],
  },
  "12.c": {
    fields: [
      line(
        "First rappel (optional)",
        "Second rappel (optional)",
        "Third rappel (optional)",
      ),
      tick("Rappelled three different faces or routes with good technique"),
      tick("Used verbal signals with a belayer"),
    ],
  },
  "13": {
    fields: [
      tick("Demonstrated ways to store rope"),
      tick("Demonstrated ways to store hardware"),
      tick("Demonstrated ways to store other gear"),
    ],
  },
  "14.a": careers(undefined, "14a"),
  "14.b": hobby(),
};
export default plan;
