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

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Before you start, guess which takes up more of your day: talking or listening.",
    fields: [
      log("One-day communication log", 14, [
        { name: "Start time (optional)", w: 0.8, short: true },
        { name: "Time spent", w: 0.8, short: true },
        { name: "Way of communicating", w: 1.8 },
        { name: "Description of the activity", w: 3.4 },
      ]),
      talk(
        "what your log reveals about the importance of communication in your life",
      ),
      box("Ways to improve your communication skills", 3),
    ],
  },
  "1.b": {
    prompt:
      "When did you last listen without doing anything else at the same time?",
    fields: [
      log("Three-day listening journal", 14, [
        { name: "Day (1, 2 or 3)", w: 0.9, short: true },
        { name: "Whom or what you listened to", w: 1.8 },
        { name: "Your listening experience", w: 3.8 },
      ]),
      {
        kind: "grid",
        label: "One example of when you listened to:",
        rows: "children",
        cols: [{ name: "Example", w: 1 }],
        lines: 2,
      },
      discussed,
    ],
  },
  "1.c": {
    prompt:
      "Whose story would you still remember next week? What did that person do?",
    fields: [
      tick("Met with a small group and had them share personal stories"),
      grid(
        "Notes on each person in the group",
        Array(5).fill(""),
        [
          ["Name", 0.8],
          ["How they participated", 1.4],
          ["How effectively they communicated their story", 1.6],
        ],
        2,
      ),
      box("Differences you observed in effective communication", 4),
      tick("Reported to counselor"),
    ],
  },
  "1.d": {
    prompt: "Have you ever sent a message that was taken the wrong way?",
    fields: [
      grid(
        "Ways to communicate",
        Array(10).fill(""),
        [
          ["Way", 1],
          ["When it might not be appropriate or effective (optional)", 2.4],
        ],
        2,
      ),
      discussed,
    ],
  },
  "2.a": {
    prompt: "What would surprise someone who knows you only from school?",
    fields: [
      line("Creative way you chose"),
      box("What you want to show about yourself (optional)", 3),
      tick("Created the aid"),
      tick("Made the presentation to counselor"),
    ],
  },
  "2.b": {
    prompt:
      "What do you already tell your friends to try? How do you win them over?",
    fields: [
      line("Concept, product or service"),
      box("Its good points", 3),
      box("Sales plan", 7),
      tick("Gave the sales talk to counselor"),
      talk("how persuasive you were", 3),
    ],
  },
  "3": {
    prompt:
      "What could you talk about for five minutes without running out of things to say?",
    fields: [
      line("Topic (optional)", "Group"),
      tick("Gave the speech at a meeting of the group"),
      box("Speech, if you don't use another sheet", 28),
      box("Speech, continued", 36),
    ],
  },
  "4": {
    prompt: "What have you never asked this person?",
    fields: [
      line("Person you interviewed"),
      box("What you learned about the person (optional)", 6),
      box("Introduction of the person as a guest speaker", 8),
      box("Reasons the audience would want to hear this person speak", 4),
      box(
        "What you would say when you call to invite the person (optional)",
        4,
      ),
      tick("Interviewed the person and listened actively"),
      tick("Delivered the introduction to counselor"),
      tick("Showed how you would call to invite the person"),
    ],
  },
  "5": {
    prompt: "Could each speaker read your report and say you were fair?",
    fields: [
      line("Public meeting", "Issue"),
      tick("Counselor approved the meeting"),
      tick("Attended and practiced active listening"),
      grid(
        "Notes on each point of view",
        Array(5).fill(""),
        [
          ["Speaker or group (optional)", 1],
          ["Point of view", 2.6],
        ],
        2.4,
      ),
      box("Objective report, with all points of view", 12),
      tick("Shared the report with counselor"),
    ],
  },
  "6": {
    prompt:
      "What do you do so easily now that you've forgotten it was once hard?",
    fields: [
      line("Skill or information", "Person you taught or informed"),
      tick("Counselor approved"),
      box("Plan", 8),
      box("Teaching aids", 3),

      tick("Prepared the teaching aids"),
      tick("Carried out the plan"),
      box("Whether the person learned what you intended", 3),
      tick("Determined this with counselor"),
    ],
  },
  "7.a": {
    prompt: "What have you read lately that you wanted to answer?",
    fields: [
      line("Magazine or newspaper", "Subject"),
      box("Draft of what you wrote, if you don't use another sheet", 18),
      tick("Sent to the editor"),
    ],
  },
  "7.b": {
    prompt: "Who would visit your page, and what would they come to find?",
    fields: [
      line("Special interest"),
      grid(
        "Articles or entries: at least three",
        n(3),
        [["Title or topic", 1]],
        3,
      ),
      line("Photograph or illustration", "Link to another webpage or blog"),
      tick("Created the webpage or blog with all of these"),
      tick(
        "If you post it: shared it with parent or guardian and got permission first",
      ),
      tick("If you post it: shared it with counselor and got permission first"),
    ],
  },
  "7.c": {
    prompt:
      "Where will people be when they pick it up, and what must they see first?",
    fields: [
      line(
        "What you produced",
        "Group it is for",
        "Article",
        "Photograph or illustration",
      ),
      tick("Produced it with desktop publishing"),
    ],
  },
  "8": {
    prompt: "Think of one you enjoyed. What kept people's attention?",
    fields: [
      {
        kind: "pick",
        items: [
          "Court of honor",
          "Campfire program",
          "Interfaith worship service",
        ],
      },
      {
        kind: "grid",
        label: "Plan",
        rows: 10,
        cols: [
          { name: "Part of the program", w: 2.4 },
          { name: "Who (optional)", w: 1.2 },
          { name: "Minutes (optional)", w: 0.8, short: true },
        ],
        lines: 1.4,
      },
      tick("Patrol leaders' council approved the plan"),
      box("Script, if you don't use another sheet", 13),
      box("Script, continued", 28),
      tick("Wrote the script"),
      tick("Prepared the program"),
      tick("Served as master of ceremonies"),
    ],
  },
  "9": {
    prompt:
      "Whose job is it to write, say or show the things you read and watch?",
    fields: [
      grid(
        "Three career opportunities in communication",
        n(3),
        [["Career", 1]],
        1.4,
      ),
      line("Career you picked"),
      split(
        ["Education required", "Training required", "Experience required"],
        5,
      ),
      box("Why this profession might interest you", 3),
      discussed,
    ],
  },
};
export default plan;
