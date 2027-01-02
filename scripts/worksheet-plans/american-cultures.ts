import {
  box,
  careers,
  grid,
  hobby,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const reported = tick("Reported on what you saw and learned");

const plan: WorksheetPlan = {
  "1": {
    prompt: "Which traditions have made you curious? Whose are they?",
    fields: [
      line(
        "First of the three groups you chose (for 1, 2 and 3)",
        "Second group",
        "Third group",
      ),
      tick(
        "Chose three groups with different racial, cultural, national or ethnic backgrounds, one of them from your own background",
      ),
      tick("Did two of these, with a different group for each"),
    ],
  },
  "1.a": {
    prompt: "What are people celebrating or remembering? How can you tell?",
    fields: [
      line("Group", "Festival, celebration or other event"),
      split(["What you saw", "What you learned"], 6),
      tick("Went to the event"),
      reported,
    ],
  },
  "1.b": {
    prompt:
      "How could you find out, before you go, how visitors are asked to dress and behave?",
    fields: [
      line("Group", "Place of worship, school or other institution"),
      split(["What you saw", "What you learned"], 6),
      tick("Went to the place"),
      reported,
    ],
  },
  "1.c": {
    prompt:
      "What would you like to know that a book can't tell you? Which adult you trust could help you find someone to talk with?",
    fields: [
      line("Group"),
      split(
        [
          "What you learned about its heritage (no names)",
          "What you learned about its traditions (no names)",
        ],
        6,
      ),
      tick("Talked with a person from the group"),
      tick("Reported on what you learned"),
    ],
  },
  "1.d": {
    prompt:
      "When do people share it, and what does it mean to them? Are they glad for others to learn it?",
    fields: [
      line("Group", "Song, dance, poem or story"),
      box("Notes to help you teach it (optional)", 5),
      tick("Learned it"),
      tick("Taught it to a group of your friends"),
    ],
  },
  "1.e": {
    prompt: "Which one thing would you show a friend? Why that one?",
    fields: [
      line("Group", "Library or museum", "Program or exhibit"),
      split(["What you saw", "What you learned"], 6),
      tick("Went to see the program or exhibit"),
      reported,
    ],
  },
  "2": {
    prompt:
      "Think of a food, a game and a word that you like. How did each one reach you?",
    fields: [
      line("The group you imagined living alone"),
      split(
        [
          "What the city or country might be like today with only that group",
          "What it might be like with all three groups there at the same time",
        ],
        7,
      ),
    ],
  },
  "3": {
    prompt:
      "How does each group mark a special day? Does everyone in a group do it the same way?",
    fields: [
      grid(
        "Some differences between the customs of the three groups",
        ["Religious customs", "Social customs"],
        [
          ["First group", 1],
          ["Second group", 1],
          ["Third group", 1],
        ],
        4.6,
      ),
      box("Ideas or ways of doing things that are similar in the three", 5),
    ],
  },
  "4": {
    prompt:
      "Pick something that makes life in this country better. Who helped to bring it about?",
    fields: [
      grid(
        "Three people, each from a different background",
        n(3),
        [
          ["Person", 1],
          ["Racial, ethnic or religious background", 1.1],
          ["Contribution to our country", 2],
        ],
        3.4,
      ),
    ],
  },
  "5": {
    prompt:
      "When have you seen people who are different from each other work well together? What helped?",
    fields: [
      box(
        "Your talk: how people from different groups have gotten along together (optional)",
        7,
      ),
      box("Questions to ask in the discussion (optional)", 4),
      tick("Gave the talk to your Scout unit or class at school"),
      tick(
        "Led a discussion on what can be done to help various groups understand one another better",
      ),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
