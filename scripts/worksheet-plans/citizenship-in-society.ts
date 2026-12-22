import {
  box,
  grid,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Which of these words have you heard before? Which two are easy to mix up? Which point of the Scout Law comes to mind first?",
    fields: [
      log(
        "Terms to research",
        [
          "Identities",
          "Diversity",
          "Equality",
          "Equity",
          "Inclusion",
          "Discrimination",
          "Ethical leadership",
          "Upstander",
        ],
        [
          { name: "What you found out", w: 1 },
          {
            name: "How you feel it relates to the Scout Oath and Scout Law",
            w: 1.2,
          },
        ],
        2.9,
      ),
      tick("Did this before beginning work on the other requirements"),
    ],
  },
  "2": {
    prompt:
      "Think of a time when a group worked well together. What did the leader do? What did the leader not do?",
    fields: [
      box("What leadership means to you", 4),
      box("What it means to make ethical decisions (optional)", 3),
      tick(
        "Discussed what leadership means to you, and shared what it means to make ethical decisions",
      ),
    ],
  },
  "2.a": {
    prompt: "Who had to choose between what was easy and what was right?",
    fields: [
      line("The leader (a role is enough)"),
      box(
        "What you found out about this person's leadership (nothing private)",
        4,
      ),
      tick("Shared this person with counselor"),
    ],
  },
  "2.b": {
    prompt: "What might have happened if the leader had done nothing?",
    fields: [
      box("The decision or options the leader had (nothing private)", 3),
      split(["Why you believe the leader chose that action", "The outcome"], 5),
    ],
  },
  "3.a": {
    prompt:
      "It can be a small decision. Someone besides your counselor will be there. Which one are you comfortable sharing?",
  },
  "3.a.1": {
    fields: [
      box("Your own notes (optional; keep private, no names)", 4),
      tick("Discussed the situation, what you did and how it made you feel"),
    ],
  },
  "3.a.2": {
    fields: [
      tick("Shared if you would do anything differently, and if so, what"),
    ],
  },
  "3.b": {
    prompt:
      "When might it be hard to be honest, fair or kind? What would make it hard?",
    fields: [
      grid(
        "Three decisions you might have to make (no names)",
        n(3),
        [
          ["The decision", 1],
          ["What you would do", 1],
        ],
        3,
      ),
    ],
  },
  "3.b.1": {
    prompt:
      "Go through the Scout Law one point at a time. Which points do you see in what you would do?",
    fields: [
      box(
        "How your actions align with the Scout Oath and Scout Law (optional)",
        3,
      ),
      tick("Shared this with counselor"),
    ],
  },
  "3.c": {
    prompt:
      "What could help you stop and think first? If it isn't safe to step in, who could you go to for help?",
    fields: [
      split(
        [
          "How you plan to use what you have learned",
          "What you can do to serve as an upstander and help other people at all times",
        ],
        6,
      ),
    ],
  },
  "4": {
    prompt:
      "Who in the scenario needs help first? What could you do right then, and what could you do later? When would you bring in an adult you trust?",
    fields: [tick("Repeated the Scout Oath and Scout Law for counselor")],
  },
  "4.a": { fields: [talk("what you could do", 5, "4a")] },
  "4.b": { fields: [talk("what you could do", 5, "4b")] },
  "4.c": { fields: [talk("what you could do", 5, "4c")] },
  "5.a": {
    prompt:
      "What is a new Scout's first meeting like? What would make it easier?",
    fields: [
      box("What you can do to create a welcoming environment", 5),
      tick("Discussed your ideas"),
    ],
  },
  "5.b": {
    prompt:
      "It can be something small, such as making room at a table. What did you do that you didn't have to do?",
    fields: [
      split(
        [
          "The experience (no names, nothing private about the other Scout)",
          "What you did so that the Scout felt included and welcomed",
        ],
        5,
      ),
      tick("Discussed this experience with counselor"),
    ],
  },
  "5.c": {
    prompt:
      "When your unit makes a plan, who speaks first? How do quieter Scouts get their ideas in?",
    fields: [
      box(
        "What you can do so that all Scouts are heard and included in decision-making and planning",
        5,
      ),
      tick("Discussed your ideas"),
    ],
  },
  "6": {
    prompt:
      "You each decide how much to share. What would help you both feel comfortable? Which adult could help you set this up?",
    fields: [
      tick("Got parent or guardian's approval first"),
      tick(
        "Connected with another Scout or youth your own age who has an identity that is different from yours",
      ),
    ],
  },
  "6.a": {
    fields: [
      tick(
        "Shared with each other, as much as each of you wanted to, what makes the different aspects of your identity meaningful or special",
      ),
    ],
  },
  "6.b.i": {
    list: true,
    fields: [
      box("Option 1: your own notes (optional; keep private, no names)", 4),
      tick(
        "Option 1: shared with each other a time you felt excluded, using these questions",
      ),
    ],
  },
  "6.b.ii": {
    list: true,
    fields: [
      box("Option 2: your own notes (optional)", 4),
      tick("Option 2: shared with each other your answers to these questions"),
    ],
  },
  "6.c": {
    prompt: "What surprised you? What do you understand better now?",
    fields: [
      talk(
        "what you learned (no private details; if you worry about someone's safety, tell a trusted adult)",
        4,
      ),
    ],
  },
  "7": {
    prompt:
      "Who has helped people feel that they belong? If it is someone you don't know, which adult could help you arrange the interview?",
    fields: [
      line("The person's role, or the name of the historical figure"),
      tick(
        "Interviewed the person; or, if you felt there was no such person locally, researched a historical figure and discussed that person with counselor",
      ),
    ],
  },
  "7.a": {
    prompt: "What kept this person going when it was hard?",
    fields: [
      split(
        [
          "What inspired the person",
          "The challenges the person faced (only what may be shared)",
        ],
        6,
      ),
      box("What you feel led to the person's success (optional)", 3),
      tick("Shared what you feel led to the person's success"),
    ],
  },
  "7.b": {
    prompt: "What is one thing this person did that you could do too?",
    fields: [talk("what you learned and how you can apply it in your life", 4)],
  },
  "8": {
    prompt:
      "What could people do, or feel welcome to do, after this event that they could not before?",
    fields: [
      line("The event"),
      split(
        [
          "What happened, and how it changed the way society viewed a group of people",
          "What you learned",
        ],
        7,
      ),
      tick("Studied the event with the help of parent or guardian"),
    ],
  },
  "9": {
    // "Three or more" counts areas of the Scout's life, not the letters.
    list: "plain",
    prompt:
      "Think of the places where you spend time with other people. Who gets left out or talked over there?",
    fields: [
      {
        kind: "grid",
        label: "Three or more areas (no names)",
        rows: 5,
        cols: [
          { name: "Area in your life outside of Scouting", w: 1.3 },
          { name: "Which of a to e (one or more)", w: 0.9, short: true },
          { name: "What you could do (optional)", w: 1.7 },
        ],
        lines: 1.8,
      },
      tick("Discussed three or more areas with counselor"),
    ],
  },
  "10": {
    prompt:
      "Think of a character in a book or show whom people judged too soon. What did they get wrong?",
    fields: [
      box(
        "How stereotyping can be harmful, and how it can lead to prejudice and discrimination (optional)",
        5,
      ),
      split(
        [
          "Ideas for challenging assumptions (optional)",
          "Ideas for celebrating individuality (optional)",
        ],
        5,
      ),
      tick(
        "Discussed how stereotypes can be harmful and what they can lead to",
      ),
      tick(
        "Shared your ideas for challenging assumptions and celebrating individuality",
      ),
    ],
  },
  "11.a": {
    prompt:
      "What could you say or do so that someone who hasn't spoken yet gets a chance?",
    fields: [
      box(
        "How you can and will support others with different identities to feel included and heard",
        6,
      ),
    ],
  },
  "11.b.1": {
    prompt: "How do you act toward someone who has really listened to you?",
    fields: [box("How it can make your interactions more positive", 3)],
  },
  "11.b.2": {
    prompt:
      "When did somebody else's idea turn out better than your first one?",
    fields: [box("How it can help everyone benefit", 3)],
  },
  "11.c": {
    prompt:
      "Who might be missing when a decision is made? What would the group not find out?",
    fields: [
      grid(
        "How limiting diverse input can be harmful",
        n(3),
        [["Example", 1]],
        2.2,
      ),
    ],
  },
  "11.d": {
    prompt:
      "Think of an invention, a team or a plan that got better because people saw it differently. What did each one add?",
    fields: [
      grid(
        "How considering diverse opinions can lead to innovation and success",
        n(3),
        [["Example", 1]],
        2.2,
      ),
    ],
  },
};
export default plan;
