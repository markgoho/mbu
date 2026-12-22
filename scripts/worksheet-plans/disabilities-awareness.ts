import {
  box,
  grid,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed what you learned with counselor");
const notes = (label: string) =>
  grid(
    label,
    n(5),
    [
      ["Could be improved", 1],
      ["Friendly to people with disabilities", 1],
    ],
    1.5,
  );

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "Which two of these terms seem closest? What is the difference?",
    fields: [
      grid(
        "What each term means",
        [
          "Disability",
          "Accessibility",
          "Adaptation",
          "Accommodation",
          "Invisible disability",
          "Person-first language",
        ],
        [["Your explanation", 1]],
        2.2,
      ),
      tick("Discussed the terms with counselor"),
    ],
  },
  "1.b": {
    prompt:
      "How do you like people to offer you help? What can feel rude even when it is meant kindly?",
    fields: [
      box("Why proper disability etiquette is important", 4),
      grid(
        "Three examples of how it may differ",
        n(3),
        [
          ["Disability", 1],
          ["Proper etiquette", 2],
        ],
        2.2,
      ),
    ],
  },
  "2": {
    prompt:
      "What does the agency say about its own work? What would you like to know more about?",
    fields: [
      line("Agency you visited"),
      box("The agency's activities (optional)", 4),
      split(
        [
          "Opportunities for training",
          "Opportunities for employment",
          "Opportunities for education",
        ],
        6,
      ),
      tick("Visited the agency"),
      tick("Collected and read information about its activities"),
      discussed,
    ],
  },
  "3.a": {
    prompt:
      "Ask first if the Scout would like to talk about this. Which Scouting activities do you both like?",
    fields: [
      split(
        [
          "Experiences in Scouting activities (no names; only what the Scout agreed to share)",
          "Experiences earning different merit badges (no names; only what the Scout agreed to share)",
        ],
        6,
      ),
      tick("Talked with the Scout"),
      discussed,
    ],
  },
  "3.b": {
    prompt:
      "Ask first if the person would like to talk about this. Which activities do you both enjoy?",
    fields: [
      split(
        [
          "The person's experiences (no names; only what the person agreed to share)",
          "Activities the person likes to participate in (only what the person agreed to share)",
        ],
        6,
      ),
      tick("Talked with the person"),
      discussed,
    ],
  },
  "3.c": {
    prompt: "How do the rules, equipment or teamwork help people take part?",
    fields: [
      line("Adaptive sport or recreational activity"),
      box("How people with disabilities take part", 6),
      discussed,
    ],
  },
  "3.d": {
    prompt: "What does each aid let a person do on their own?",
    fields: [
      {
        kind: "grid",
        label: "Independent living aids (3d)",
        rows: 5,
        cols: [
          { name: "Aid", w: 1 },
          { name: "What you learned about it", w: 2.2 },
        ],
        lines: 2,
      },
      tick("Discussed with counselor how people use these aids"),
    ],
  },
  "3.e": {
    prompt:
      "What should people understand better when it is over? How will the activity stay respectful?",
    fields: [
      line("Activity you planned or participated in (3e)"),
      box("What you learned (optional)", 4),
      tick(
        "Planned or participated in an activity that helps others understand what a person with a visible or invisible disability experiences",
      ),
      discussed,
    ],
  },
  "4.option-a-visit-two-of-the-following-locations-and-take-notes-about-the-accessibility-to-people-with":
    {
      list: true,
      prompt:
        "How would a visitor get in, find the way, take part and use a restroom? What might get in the way?",
      fields: [
        line("Option A: first location", "Second location"),
        notes("Option A: notes on your first location"),
        notes("Option A: notes on your second location"),
        tick("Option A: visited both locations"),
        tick("Discussed your observations with counselor"),
      ],
    },
  "4.option-b-visit-two-of-the-following-locations-and-take-notes-while-observing-features-and-methods-t":
    {
      list: true,
      prompt:
        "Pause for a minute when you arrive. What do you notice? What does a visitor have to figure out?",
      fields: [
        line("Option B: first location", "Second location"),
        grid(
          "Option B: notes on accommodation (no names)",
          [
            "Features and methods used",
            "What staff members explained",
            "What could be done better",
          ],
          [
            ["First location", 1],
            ["Second location", 1],
          ],
          4.5,
        ),
        tick("Option B: visited both locations"),
        tick(
          "Asked staff members to explain any accommodation features that were not obvious",
        ),
        tick("Discussed your observations with counselor"),
      ],
    },
  "5": {
    prompt:
      "When has someone spoken up and got something changed? Who was it for?",
    fields: [box("Advocacy is", 4)],
  },
  "5.a": {
    prompt:
      "What do you know now that you wish you had known when you started this badge?",
    fields: [
      line("Group you presented to"),
      box("Plan for your program (5a, optional)", 5),
      tick("Got counselor's approval for the program"),
      tick("Presented it to a Cub Scout pack or other group"),
      tick("Explained person-first language during the presentation"),
      tick("Used person-first language during the presentation"),
    ],
  },
  "5.b": {
    prompt: "What are you good at that a program or agency could use?",
    fields: [
      box("Programs you found out about, or the agency you contacted (5b)", 3),
      {
        kind: "grid",
        label: "Volunteer time (5b, optional record)",
        rows: 4,
        cols: [
          { name: "Date", w: 0.9, short: true },
          { name: "What you did", w: 3 },
          { name: "Hours", w: 0.7, short: true },
        ],
        lines: 1.4,
      },
      tick("Volunteered with a program or agency for eight hours"),
    ],
  },
  "5.c": {
    prompt:
      "How do movies, shows and news stories show people with disabilities? What do they get wrong?",
    fields: [
      grid(
        "Ten myths and misconceptions (5c)",
        n(10),
        [
          ["Myth or misconception", 1],
          ["The facts", 1.4],
        ],
        2.2,
      ),
      tick("If you used the internet: had parent or guardian's permission"),
      tick("Shared your list with counselor"),
      tick("Used it to make a presentation to a Cub Scout pack or other group"),
    ],
  },
  "6": {
    prompt: "What could you start doing this week? What could become a habit?",
    fields: [
      split(
        [
          "What I will do to show a positive attitude about and toward people with disabilities",
          "What I will do to encourage positive attitudes among others",
        ],
        7,
      ),
      tick("Made this commitment to counselor"),
      talk("how your awareness has changed"),
    ],
  },
  "7": {
    prompt: "Whose work did you learn about while you did this badge?",
    fields: [
      grid("Five professions", n(5), [["Profession", 1]], 1.4),
      line("The one you picked"),
      split(["Education", "Training", "Experience"], 5),
      box("Why this profession interests you", 3),
      discussed,
    ],
  },
};
export default plan;
