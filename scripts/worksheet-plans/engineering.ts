import {
  box,
  careers,
  draw,
  grid,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What job does each part you can see do? What could you find out without opening the item?",
    fields: [
      line("Manufactured item"),
      tick("Had counselor's approval to investigate it"),
      tick("Investigated it under adult supervision"),
      split(["How it works", "Why it works as it does"], 6),
      box("Engineering activities needed to create it", 5),
      box("How you got the information (optional)", 2),
      tick(
        "Discussed with counselor what you learned and how you got the information",
      ),
    ],
  },
  "2": {
    prompt: "What did people have to do before this existed?",
    fields: [
      line("Engineering achievement"),
      tick("If you used the internet: had permission from parent or guardian"),
      box("The engineers who made it possible", 3),
      box("Special obstacles they had to overcome", 3),
      box("How it has influenced the world today", 3),
      tick("Told counselor what you learned"),
    ],
  },
  "3": {
    prompt:
      "Think of a bridge, a phone and a medicine. Would the same engineer work on all three?",
    fields: [
      grid(
        "Six types of engineers",
        n(6),
        [
          ["Type of engineer", 1],
          ["The work they do", 2.4],
        ],
        1.9,
      ),
      grid(
        "Two of the six (3)",
        n(2),
        [
          ["Type of engineer", 1],
          ["How their work is related to engineering", 2.4],
        ],
        3.6,
      ),
    ],
  },
  "4": {
    fields: [
      line("Type of engineer you visited with (optional)"),
      tick("Visited with an engineer"),
    ],
  },
  "4.a": {
    prompt: "Which tool would be hardest for this engineer to do without?",
    fields: [
      split(["The work (optional)", "The tools (optional)"], 4),
      tick("Discussed the work this engineer does and the tools used"),
    ],
  },
  "4.b": {
    prompt: "Who else works on the project? What does each person count on?",
    fields: [
      split(
        ["Current project (optional)", "The engineer's role in it (optional)"],
        4,
      ),
      tick("Discussed both with the engineer"),
    ],
  },
  "4.c": {
    prompt: "What happens first? How does the engineer know that it worked?",
    fields: [split(["How the work is done", "How results are achieved"], 5)],
  },
  "4.d": {
    fields: [
      tick("Asked to see the reports the engineer writes about the project"),
    ],
  },
  "4.e": {
    prompt: "What surprised you?",
    fields: [talk("what you learned about engineering from this visit", 4)],
  },
  "5": {
    prompt: "Who will use it, and where? What must it do well for them?",
    fields: [
      line("What you designed"),
      grid(
        "The nine steps in the merit badge pamphlet (optional record)",
        [
          "1. Set up",
          "2. Describe the requirements",
          "3. Plan and schedule",
          "4. Research, get ideas",
          "5. Develop the best ideas",
          "6. Analyze them",
          "7. Select one",
          "8. Build it (if you do)",
          "9. Check that it works",
        ],
        [["Your notes", 1]],
        2.4,
      ),
      draw(["Your design, if you don't use another sheet"], 270),
      tick("Used the systems engineering approach to design it"),
      tick("The design is original"),
    ],
  },
  "6.a": {
    prompt:
      "When you push, pull or turn one part of your model, what does another part do?",
    fields: [
      tick(
        "Made a simple model that demonstrates motion, from common materials or a construction set",
      ),
      box(
        "How the model uses basic mechanical elements to demonstrate motion",
        4,
      ),
      box("A real product that uses this mechanism, and how", 3),
    ],
  },
  "6.b": {
    prompt:
      "Which do you think uses more in a month: something big that runs for a few minutes, or something small that is always on?",
    fields: [
      grid(
        "Ten electrical appliances in your home (6b)",
        n(10),
        [
          ["Appliance", 1.4],
          ["Approximate electricity used in one month, with its unit", 1],
        ],
        1.3,
      ),
      box(
        "How to find out the amount and cost of electricity your home uses in periods of light and heavy use (6b)",
        5,
      ),
      grid(
        "Five ways to conserve electricity (6b)",
        n(5),
        [["What to do", 1]],
        1.5,
      ),
    ],
  },
  "6.c": {
    prompt:
      "A message leaves one device and appears on another. What had to happen in between?",
    fields: [
      line("Electronic device (6c)"),
      box(
        "How sound, video, text or images travel from one location to another",
        6,
      ),
      split(
        [
          "Designed for ease of use (6c): how",
          "Designed for function (6c): how",
          "Designed for durability (6c): how",
        ],
        6,
      ),
    ],
  },
  "6.d": {
    prompt:
      "Before you test, guess: which material will win each test? How will you make each test fair and safe?",
    fields: [
      tick("Did an experiment on strength with wood, metal and plastic"),
      tick(
        "Did an experiment on heat conductivity with wood, metal and plastic",
      ),
      grid(
        "What your experiments showed (6d, optional record)",
        ["Wood", "Metal", "Plastic"],
        [
          ["Strength", 1],
          ["Heat conductivity", 1],
        ],
        2.6,
      ),
      talk("what you learned (6d)", 3),
    ],
  },
  "6.e": {
    prompt:
      "What moved, warmed up, lit up or changed in your experiment? What was happening just before that?",
    fields: [
      tick(
        "Did an experiment showing one or more types of energy converted to another",
      ),
      box("Your results, explained (6e)", 5),
      box("What energy is (6e)", 3),
      box("How energy is converted and used in your surroundings (6e)", 4),
    ],
  },
  "6.f": {
    prompt:
      "Where could you watch traffic from a safe place, well away from the road?",
    fields: [
      box("Different ways people in your community get to work (6f)", 4),
      grid(
        "Your study of traffic flow (6f)",
        ["Heavy traffic period", "Light traffic period"],
        [
          ["Number of vehicles", 1],
          ["Relative speed", 1],
          ["When you counted, and for how long (optional)", 1.3],
        ],
        2.6,
      ),
      talk(
        "what might make it easier for people to get where they need to go (6f)",
        4,
      ),
    ],
  },
  "6.g": {
    prompt: "What would someone who has never seen your project ask first?",
    fields: [
      line("Your project (6g)", "Fair or competition"),
      tick(
        "Entered the project, or took part on an engineering competition project team",
      ),
      box("What your project demonstrates (6g, optional)", 3),
      split(
        [
          "Kinds of questions visitors asked you (6g, optional)",
          "How well you were able to answer (6g, optional)",
        ],
        5,
      ),
      tick("Discussed all three with counselor (6g)"),
    ],
  },
  "7": {
    prompt:
      "Which engineering mistakes could hurt people who never met the engineer?",
    fields: [
      box("What it means to be a registered Professional Engineer (P.E.)", 4),
      box(
        "Types of engineering work for which registration is most important",
        3,
      ),
    ],
  },
  "8": {
    prompt:
      "Say the Scout Oath and Law slowly. Which words could an engineer promise too?",
    fields: [
      tick("Studied the Engineer's Code of Ethics"),
      split(
        ["How it is like the Scout Oath", "How it is like the Scout Law"],
        8,
      ),
    ],
  },
  "9": careers(),
};
export default plan;
