import {
  box,
  careers,
  grid,
  line,
  log,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What was life like for a young person in a British city around 1900? What might have been missing?",
    fields: [
      box(
        "Why Baden-Powell felt a program like Scouting would be good for the young men of his day",
        5,
      ),
      grid(
        "Notes for your talk (optional)",
        [
          "Baden-Powell's life and times",
          "How Scouting was introduced in the United States",
          "Origins of Boy Scouting under Baden-Powell",
          "Origins of Cub Scouting under Baden-Powell",
        ],
        [["Notes", 1]],
        3,
      ),
      tick(
        "Discussed Baden-Powell's life and times, how Scouting was introduced in the United States, and the origins of Boy Scouting and Cub Scouting",
      ),
    ],
  },
  "2.a": {
    list: true,
    prompt: "What did this person care about besides Scouting?",
    fields: [
      line("First person (2a)", "Second person (2a)"),
      grid(
        "The two people you picked (2a)",
        [
          "Short biography",
          "Role in how Scouting developed and grew in the United States",
        ],
        [
          ["First person", 1],
          ["Second person", 1],
        ],
        6,
      ),
    ],
  },
  "2.b": {
    list: true,
    prompt: "What might Scouting be like today without it?",
    fields: [
      split(
        [
          "First pick: its significance to Scouting (optional)",
          "Second pick: its significance to Scouting (optional)",
        ],
        6,
      ),
      tick("Discussed the significance of two of these with counselor"),
    ],
  },
  "3": {
    prompt:
      "What would a 7-year-old enjoy that a 17-year-old might not? What about the other way around?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Cub Scouting", "Scouts BSA", "Exploring", "Venturing"],
        [
          ["How it developed over time", 1],
          ["Age group and interests it fits", 1],
        ],
        3.4,
      ),
      tick(
        "Discussed how the programs have developed over time and been adapted to fit different age groups and interests",
      ),
    ],
  },
  "4.a": {
    prompt: "What would you tell a friend who has never been there?",
    fields: [
      line("Jamboree or national high-adventure base (4a)", "Dates (optional)"),
      log(
        "Day-to-day journal (4a)",
        12,
        [
          { name: "Day or date", w: 0.8, short: true },
          {
            name: "Your experiences (optional if you keep a separate journal)",
            w: 6,
          },
        ],
        4,
      ),
      split(["What you did", "What you saw", "What you learned"], 5),
      tick("Attended the jamboree or national high-adventure base"),
      tick("Kept a journal of your day-to-day experiences while there"),
      tick("Reported to counselor after you returned"),
    ],
  },
  "4.b": {
    prompt: "What would be lost if nobody kept these things?",
    fields: [
      box("Information about the National Scouting Museum (4b)", 5),
      box("What you think its role is in the Scouting program", 5),
      tick("Wrote to or visited the museum and obtained information about it"),
      tick("Gave a short report"),
    ],
  },
  "4.c": {
    prompt:
      "Which item would you most like to know the story of? If you visit a person, which parent, guardian or leader will go with you?",
    fields: [
      line("Exhibit or museum, or the person's role, not name (4c)"),
      split(
        ["What you saw", "What you learned about Scouting America's history"],
        5,
      ),
      tick(
        "If you visited a historian or collector: got parent or guardian's permission and counselor's approval first",
      ),
      tick("Made the visit"),
      tick("Gave counselor a short report on what you saw and learned"),
    ],
  },
  "5": {
    prompt: "How did it get its name? Who might remember the early days?",
    fields: [
      line("Unit, council, summer camp or Order of the Arrow lodge (5)"),
      {
        kind: "grid",
        label: "Your research (leave out private details about people)",
        rows: 5,
        cols: [
          { name: "Where you looked or asked", w: 1 },
          { name: "What you learned about its history", w: 2 },
        ],
        lines: 2.2,
      },
      box("Plan for your report, presentation or video (5, optional)", 4),
      tick(
        "Got permission from parent or guardian for any searches, interviews or visits",
      ),
      tick("Prepared an oral or written report, a presentation or a video"),
      tick("Reviewed it with counselor"),
    ],
  },
  "6": {
    prompt: "Which item has the best story behind it?",
    fields: [
      {
        kind: "grid",
        label: "Items in your collection (optional; there can be any number)",
        rows: 7,
        cols: [
          { name: "Item", w: 1 },
          { name: "What you have learned about it", w: 2 },
        ],
        lines: 1.9,
      },
      tick(
        "Made a collection of some of your personal patches and other Scouting memorabilia",
      ),
      tick(
        "If you included items or photographs from other people: got their permission",
      ),
      tick("Showed the collection to counselor"),
      tick("Shared what you have learned about items in it"),
    ],
  },
  "7": {
    prompt: "What could you make the equipment from?",
    fields: [
      line("Old-time Scouting game (7)"),
      split(
        [
          "Equipment to reproduce (optional)",
          "Notes to help you teach the game (optional)",
        ],
        5,
      ),
      tick("If you found the game on your own: got counselor's approval"),
      tick("Reproduced the equipment"),
      tick("Taught the game to other Scouts"),
      tick("Played it with other Scouts"),
    ],
  },
  "8": {
    prompt:
      "Which question would make someone tell a story and not just say yes or no?",
    fields: [
      grid(
        "People over the age of 40 who were Scouts (no names)",
        ["Person 1", "Person 2", "Person 3"],
        [
          ["Their Scouting experiences", 1],
          ["Impact that Scouting has had on their lives", 1],
        ],
        4.4,
      ),
      tick(
        "Interviewed at least three people over the age of 40 who were Scouts",
      ),
      tick("Chose people different from any you interviewed for requirement 5"),
      tick("Shared what you learned with counselor"),
    ],
  },
  "9.a": careers(undefined, "9a"),
  "9.b": {
    prompt:
      "Which volunteer has helped you? What would you like to do for other Scouts?",
    fields: [
      box(
        "How you could serve as a unit, district, council, regional or national volunteer (9b)",
        4,
      ),
      split(["Training needed", "Expenses"], 4),
      talk("short-term and long-term goals", 4, "9b"),
    ],
  },
};
export default plan;
