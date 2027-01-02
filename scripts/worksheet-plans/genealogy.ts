import {
  box,
  careers,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Say each word aloud. Where have you heard it, or part of it, before?",
    fields: [
      grid(
        "What each word means",
        ["Genealogy", "Ancestor", "Descendant"],
        [
          ["Your explanation", 1.4],
          ["Example from a family (leave out anything private)", 1],
        ],
        2,
      ),
    ],
  },
  "1.b": {
    prompt: "Why might someone draw a family as branches?",
    fields: [
      split(
        ["A pedigree chart is", "Information that may be recorded there"],
        5,
      ),
    ],
  },
  "1.c": {
    prompt: "Look at a blank form. Who has a place on it?",
    fields: [
      split(
        ["A family group sheet is", "Information that may be recorded there"],
        5,
      ),
    ],
  },
  "2.a": {
    prompt:
      "Which moments would you put in a film about your life? Which came first?",
    fields: [
      {
        kind: "grid",
        label:
          "Timeline of your life, with at least five significant events (leave out anything private)",
        rows: 8,
        cols: [
          { name: "Year", w: 0.6, short: true },
          { name: "What happened", w: 3 },
        ],
        lines: 1.5,
      },
      box(
        "Short biography (2a), with at least one complete sentence for each event",
        14,
      ),
    ],
  },
  "2.b": {
    prompt:
      "What happened this week that you would like to remember in 20 years?",
    fields: [
      log(
        "Three-week journal (2b)",
        [
          "Week 1, first day",
          "Week 1, second day",
          "Week 1, third day",
          "Week 2, first day",
          "Week 2, second day",
          "Week 2, third day",
          "Week 3, first day",
          "Week 3, second day",
          "Week 3, third day",
        ],
        [
          { name: "Date", w: 0.7, short: true },
          {
            name: "What you wrote, in at least two sentences (optional if you keep a separate journal; leave out anything private)",
            w: 6,
          },
        ],
        3,
      ),
      tick(
        "Kept a journal for three weeks, with entries on three different days of each week",
      ),
    ],
  },
  "3": {
    prompt:
      "What do you wonder about this person's life when they were your age?",
    fields: [
      tick(
        "Chose an older relative or family acquaintance, with the help of a trusted adult",
      ),
      grid(
        "Your interview. Leave out names and anything the person would want kept private",
        [
          "Challenges they lived through",
          "How they overcame them",
          "Lessons you can apply to your life today",
        ],
        [["What they told you", 1]],
        4,
      ),
      box("Your paragraph about what you learned about their life", 8),
      tick("Interviewed the person"),
      tick("Discussed the lessons you learned with counselor"),
    ],
  },
  "4.a": {
    prompt:
      "What papers or objects does a life leave behind? Who might have kept them?",
    fields: [
      grid(
        "Five types of resources",
        n(5),
        [
          ["Type of resource", 1],
          ["Information it might include", 1.8],
        ],
        2,
      ),
    ],
  },
  "4.b": {
    prompt:
      "Which event do you want to be sure about? Who would have written it down at the time?",
    fields: [
      line("Type of document (no names or dates)", "What it is evidence of"),
      tick(
        "Obtained at least one historical document with evidence you could record on your chart or group sheet",
      ),
    ],
  },
  "4.c": {
    prompt: "Who made this document, and why?",
    fields: [
      split(
        [
          "How to analyze it",
          "How to identify the family history information in it",
        ],
        6,
      ),
    ],
  },
  "4.d": {
    prompt: "What if two records give two different birth years?",
    fields: [
      talk("why it is important to verify information with different sources"),
    ],
  },
  "5": {
    list: true,
    prompt:
      "Which of these would you most like to ask a question? How could your parent or guardian help you get in touch?",
    fields: [
      line("Individual or institution you contacted (5)"),
      box(
        "What you found out about its genealogical services, records or activities",
        6,
      ),
      tick(
        "Contacted the individual or institution and asked what services, records or activities it provides",
      ),
      tick("Reported the results"),
    ],
  },
  "6.a": {
    prompt:
      "Your parent or guardian and counselor can help you decide how to show a family.",
    fields: [
      tick(
        "Completed at least three generations on a pedigree chart: the primary person, their parents and both sets of grandparents",
      ),
      tick("Included dates and places of known life events"),
      box("What you still need to find out (6a; optional)", 3),
    ],
  },
  "6.b": {
    prompt: "Who is on both sheets?",
    fields: [
      tick(
        "Completed a family group sheet that lists the person as a parent with their children",
      ),
      tick(
        "Completed another that lists the same person as a child with their parents",
      ),
      talk("your research process", 4, "6b"),
    ],
  },
  "6.c": {
    prompt: "Which item would you save first?",
    fields: [
      grid("Scrapbook items (optional record)", n(10), [["Item", 1]], 1.2),
      tick("Created a family scrapbook with at least 10 items"),
      talk("what you learned about yourself and your family", 4, "6c"),
    ],
  },
  "6.d": {
    prompt: "Who made it first? Has the recipe changed?",
    fields: [
      line("Family recipe"),
      tick("Prepared it with at least one member of your family"),
      talk("your experience", 4, "6d"),
    ],
  },
  "6.e": {
    prompt: "What does each source show that the others don't?",
    fields: [
      grid(
        "Five historical sources about one person",
        n(5),
        [
          ["Source", 1],
          ["What you see", 1.2],
          ["What you think", 1.2],
          ["What you wonder", 1.2],
        ],
        3.4,
      ),
      box("Summary of what you learned (6e)", 7),
      talk("your research process", 3, "6e"),
    ],
  },
  "6.f": {
    prompt: "What in your home or your family's habits might come from there?",
    fields: [
      line("Ancestral homeland"),
      grid(
        "What you learned about it",
        ["History", "Heritage", "Language", "Culture"],
        [["Notes", 1]],
        2.6,
      ),
      tick("Created a visual display of what you learned"),
      tick("Shared it with your troop or a member of your family"),
      talk("your research process", 3, "6f"),
    ],
  },
  "6.g": {
    prompt: "Who has kept it all this time? Why did they?",
    fields: [
      line("Photo, heirloom or record (no names)"),
      grid(
        "Your interview with a family member (leave out anything private)",
        ["Details", "Memories", "Stories"],
        [["What you heard", 1]],
        2.6,
      ),
      box("Summary of what you learned (6g)", 6),
      tick("Interviewed a family member about the item"),
      talk("your research process", 3, "6g"),
    ],
  },
  "7": {
    prompt: "How would you have looked for a record before any of these?",
    fields: [
      {
        kind: "grid",
        label: "How each advance has helped genealogy researchers",
        rows: "children",
        cols: [{ name: "How it has helped", w: 1 }],
        lines: 3,
      },
    ],
  },
  "8": {
    prompt: "What surprised you? What would you still like to find out?",
    each: [
      box("Notes for your talk (optional). Leave out anything private", 4),
      tick("Discussed with counselor"),
    ],
  },
  "9.a": careers(undefined, "9a"),
  "9.b": hobby(),
};
export default plan;
