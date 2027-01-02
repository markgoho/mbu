import {
  box,
  careers,
  draw,
  grid,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

const demo = (prompt: string): PlanEntry => ({
  prompt,
  fields: [
    split(
      [
        "Notes for your talk (optional)",
        "How you will demonstrate it (optional)",
      ],
      4,
    ),
    tick("Discussed and demonstrated"),
  ],
});

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "If someone asked you why anyone should go to space, what would you say first?",
  },
  "1.a": { fields: [box("Historical reasons", 4)] },
  "1.b": {
    prompt: "What question about space would you most like answered?",
    fields: [box("Immediate goals", 4)],
  },
  "1.c": {
    prompt: "How would a day be different if every satellite stopped working?",
    fields: [
      split(
        [
          "Benefits related to Earth resources",
          "Benefits related to technology",
          "Benefits related to new products",
        ],
        6,
      ),
    ],
  },
  "1.d": {
    prompt: "Why might countries that disagree still work together in space?",
    fields: [box("International relations and cooperation", 4)],
  },
  "2": {
    prompt:
      "What did this person do that no one had done before, or that you admire?",
    fields: [
      line("Your favorite space pioneer"),
      draw(["Front of the card: picture, if you don't use another sheet"], 190),
      box("Back of the card: information, if you don't use another sheet", 7),
      tick(
        "Designed the card, with a picture on the front and information on the back",
      ),
      tick("Shared your card with counselor"),
      grid(
        "Four other space pioneers (optional)",
        n(4),
        [
          ["Name", 1],
          ["Notes for your talk", 2],
        ],
        2,
      ),
      tick("Discussed four other space pioneers with counselor"),
    ],
  },
  "3": {
    fields: [
      tick(
        "Researched local laws and regulations on launching model rockets, with counselor",
      ),
    ],
  },
  "3.a": {
    prompt:
      "What will you do differently the second time to find out something new?",
    fields: [
      tick(
        "Had supervision from an experienced or qualified person approved by counselor",
      ),
      tick("Built, launched and recovered a model rocket"),
      line("Objective of your second launch"),
      tick("Made a second launch to accomplish that objective"),
      {
        kind: "grid",
        label: "Main parts of your rocket (3a)",
        rows: 9,
        cols: [
          { name: "Part, described", w: 1 },
          { name: "Its function", w: 1.6 },
        ],
        lines: 2,
      },
    ],
  },
  "3.b": {
    prompt: "What was this rocket built to carry, and where?",
    fields: [
      line("Real rocket you modeled (3b)"),
      tick("Made a scale model of it"),
      box("History of the rocket", 6),
      {
        kind: "grid",
        label: "Main parts of the real rocket (3b)",
        rows: 7,
        cols: [
          { name: "Part, described", w: 1 },
          { name: "Its function", w: 1.6 },
        ],
        lines: 2,
      },
    ],
  },
  "4.a": demo(
    "Imagine throwing a heavy ball while you stand on a skateboard. What would happen to you?",
  ),
  "4.b": demo(
    "Let go of a blown-up balloon without tying it. What comes out, and which way does the balloon go?",
  ),
  "4.c": demo(
    "A satellite is always being pulled toward Earth. What else must be true for it not to hit the ground?",
  ),
  "4.d": demo(
    "A digital picture is made of tiny squares. How could you describe one to a friend using only numbers?",
  ),
  "5.a": {
    prompt:
      "What did each mission find that no one expected? What could people do there that a robot couldn't, or the other way around?",
    fields: [
      line(
        "Robotic space exploration mission (5a)",
        "Historic crewed mission (5a)",
      ),
      grid(
        "Two missions (5a)",
        [
          "Major discoveries",
          "Importance",
          "What was learned about the places explored",
        ],
        [
          ["Robotic mission", 1],
          ["Crewed mission", 1],
        ],
        3.8,
      ),
      tick("Discussed both missions with counselor"),
    ],
  },
  "5.b": {
    prompt: "What is the mission doing now? What do you hope it finds?",
    fields: [
      line("Current mission (5b)"),
      box(
        "Plan for your pages, posts or slides (optional; keep personal details out of anything you put online)",
        4,
      ),
      tick(
        "Created a blog, website or slideshow with internet articles, photographs and text, or made a scrapbook with magazine photographs, news clippings and internet articles",
      ),
    ],
  },
  "5.c": {
    prompt:
      "How hot, cold, windy or rough is it there? How strong is the gravity? What would break first?",
    fields: [
      line("Planet, moon, comet or asteroid (5c)"),
      draw(["Your robotic mission (5c), if you don't use another sheet"], 205),
      box("How it will return samples of the surface to Earth (5c)", 4),
      {
        kind: "grid",
        label: "How your design will cope with the environment (5c)",
        rows: 5,
        cols: [
          { name: "Condition there", w: 1 },
          { name: "How your design copes with it", w: 1.6 },
        ],
        lines: 2.2,
      },
    ],
  },
  "6": {
    list: true,
    prompt: "What must it do to keep the people inside alive?",
    fields: [
      line("Name of the crewed orbital vehicle, if you chose 6a"),
      box("Purpose (6)", 4),
      box("Operation (6)", 6),
      {
        kind: "grid",
        label: "Components (6)",
        rows: 7,
        cols: [
          { name: "Component", w: 1 },
          { name: "Description", w: 2.2 },
        ],
        lines: 2,
      },
    ],
  },
  "7": {
    prompt:
      "What is already there that people could use? What would they have to bring with them?",
    fields: [
      line("Where your base is"),
      draw(["Drawings of your base (7), if you don't make a model"], 330),
      tick("Made drawings or a model of your base"),
    ],
  },
  "7.a": {
    prompt: "How much sunlight gets there? How long is the night?",
    fields: [box("Source of energy", 4)],
  },
  "7.b": {
    prompt:
      "Who or what does the work before it is safe for people to live there?",
    fields: [box("How it will be constructed", 5)],
  },
  "7.c": {
    prompt: "What does your body use up in one day, and what does it give off?",
    fields: [box("Life-support system", 6)],
  },
  "7.d": {
    prompt: "What would people do there that they can't do on Earth?",
    fields: [box("Purpose and function", 4)],
  },
  "8": careers(),
};
export default plan;
