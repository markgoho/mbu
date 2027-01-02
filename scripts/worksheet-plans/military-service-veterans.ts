import {
  box,
  careers,
  grid,
  hobby,
  line,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";

import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Which Scouting skills would also have been useful to a soldier in Baden-Powell's time?",
    fields: [
      box("What you learned about his military service", 5),
      talk(
        "what he learned about people, values, and culture, and how it influenced the founding of Scouting",
        6,
      ),
    ],
  },
  "1.b": {
    prompt: "What did each side want before the fighting began?",
    fields: [
      line("Conflict you selected"),
      talk("what caused it", 4),
      talk("how leadership, planning, or values affected its outcome", 4),
      talk("how it was resolved", 3),
      talk("lessons that can be learned from it", 4),
    ],
  },
  "2.a": {
    prompt: "What can two sides try before anyone fights?",
    fields: [talk("why military conflict should be a last resort", 5)],
  },
  "2.b.1": {
    prompt: "Who do you think Eisenhower most wanted to hear this speech?",
    fields: [
      tick('Read or listened to the "Atoms for Peace" speech'),
      split(["Objectives of the IAEA", "Its role"], 6),
    ],
  },
  "2.b.2": {
    prompt:
      "Why might countries bring a dispute to a group of other countries?",
    fields: [
      split(
        ["Its role in promoting peace", "Its role in resolving disputes"],
        6,
      ),
    ],
  },
  "2.b.3": {
    prompt: "Who still feels the effects of a war years after it ends?",
    fields: [
      split(["Human costs of war", "Costs to society"], 6),
      box("Lessons from major conflicts", 5),
    ],
  },
  "3.a": {
    prompt: "What does this branch do that no other branch does?",
    fields: [
      line("Branch you chose"),
      box("Its history", 5),
      split(["Its mission", "Its organization"], 6),
    ],
  },
  "3.b.1": {
    prompt: "What would you like someone to ask you about your own life?",
    fields: [
      box("What you learned about the Veterans History Project", 3),
      box("Questions for your interview (optional)", 8),
      tick("Conducted and recorded the interview, using the guidelines"),
      tick("Shared the recording with counselor"),
      tick("Shared the recording with the Veteran"),
      tick(
        "If the Veteran gave permission: shared it with the Library of Congress",
      ),
    ],
  },
  "3.b.2": {
    prompt: "What did the five Veterans have in common?",
    fields: [
      {
        kind: "grid",
        label: "Five conflicts, one Veteran from each",
        rows: ["1", "2", "3", "4", "5"],
        cols: [
          { name: "Conflict", w: 1 },
          { name: "Veteran", w: 1 },
          { name: "Their personal history", w: 2.6 },
        ],
        lines: 4,
      },
    ],
  },
  "4.a": {
    prompt: "Why would a country want to honor someone this way?",
    fields: [
      grid(
        "The two awards",
        ["Medal of Honor", "Purple Heart"],
        [
          ["History", 1],
          ["Significance", 1],
        ],
        5,
      ),
    ],
  },
  "4.b": {
    fields: [
      split(
        [
          "Qualifications for the Medal of Honor",
          "Qualifications for the Purple Heart",
        ],
        5,
      ),
    ],
  },
  "4.c": {
    prompt: "What choice did this person face, and what could have gone wrong?",
    fields: [
      line("Recipient you researched"),
      box("Their story", 7),
      box("Why their actions were recognized", 4),
    ],
  },
  "5.a": {
    prompt:
      "What can you tell about a person from a uniform before they speak?",
    fields: [split(["Purpose of uniforms and insignia", "Their history"], 6)],
  },
  "5.b": {
    fields: [
      grid(
        "Uniforms of each branch",
        [
          "Army",
          "Navy",
          "Marine Corps",
          "Air Force",
          "Space Force",
          "Coast Guard",
        ],
        [["Different uniforms, and how to recognize them", 1]],
        3,
      ),
    ],
  },
  "5.c": {
    prompt: "What changes on the insignia as the rank goes up?",
    fields: [
      line("Branch you chose"),
      {
        kind: "log",
        id: "Rank insignia",
        label: "Rank insignia",
        rows: 30,
        cols: [
          { name: "Rank", w: 1.4 },
          { name: "Enlisted or officer", w: 1 },
          { name: "Description of the insignia", w: 3 },
        ],
        lines: 1.6,
      },
    ],
  },
  "5.d": {
    prompt: "How do the patches on a Scout uniform help a troop work together?",
    fields: [split(["Respect", "Order", "Responsibility"], 6)],
  },
  "6.a": {
    prompt: "Which question would you most like to hear the answer to?",
    fields: [
      line("Person you talked with"),
      split(
        ["What their uniform means to them", "What the flag means to them"],
        6,
      ),
      box("What proper respect for the flag means to them", 4),
      tick("Shared what you learned with counselor"),
    ],
  },
  "6.b": {
    prompt: "When did you feel proud to wear your uniform?",
    fields: [talk("what your uniform and troop flag mean to you", 5)],
  },
  "7.a": {
    fields: [
      line("Event", "Date"),
      tick("Participated in an event that honors Veterans"),
    ],
  },
  "7.b": {
    prompt: "Which moment of the event do you remember best?",
    fields: [talk("the role you played and what you learned", 5)],
  },
  "7.c": {
    prompt: "What did someone take care to preserve there?",
    fields: [
      line("Place you visited"),
      tick("Visited"),
      talk("what you learned about service, sacrifice, and remembrance", 6),
    ],
  },
  "8.a": {
    prompt: "Why would a country want a college of its own for officers?",
    fields: [
      grid(
        "Two academies",
        ["1", "2"],
        [
          ["Academy", 1],
          ["Purpose", 1.6],
          ["History", 1.6],
        ],
        5,
      ),
      tick("Discussed with counselor"),
    ],
  },
  "8.b": {
    fields: [line("Academy"), box("General requirements for admission", 6)],
  },
  "8.c": {
    prompt: "What might a cadet practice every day that other students don't?",
    fields: [
      split(
        [
          "Prepares for military leadership",
          "Prepares for service to the nation",
        ],
        5,
      ),
    ],
  },
  "8.d": {
    prompt: "Which point of the Scout Law would fit an academy's honor code?",
    fields: [
      talk("how the values of Scouting align with those of the academies", 5),
    ],
  },
  "9.a": {
    prompt: "Which story from your work on this badge has stayed with you?",
    fields: [talk("how learning about service can inspire youth to serve", 5)],
  },
  "9.b": {
    prompt: "When did you last do something because it was right, not easy?",
    fields: [box("First way", 2), box("Second way", 2)],
  },
  "9.c": {
    prompt: "Who in your area might already be doing this?",
    fields: [
      {
        kind: "grid",
        label: "Service projects in your area",
        rows: 4,
        cols: [
          { name: "Project", w: 1.4 },
          { name: "How it honors Veterans or supports those serving", w: 2.4 },
        ],
        lines: 2.4,
      },
      tick("Shared what you learned with counselor"),
    ],
  },
  "10.a": careers(),
  "10.b": hobby(),
};
export default plan;
