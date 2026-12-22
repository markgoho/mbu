import {
  box,
  draw,
  grid,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt: "How is inventing something different from finding it?",
    fields: [box("Inventing, in your own words", 3)],
  },
  "1.a": {
    prompt:
      "Pick one invention. What new jobs or businesses exist because of it?",
    fields: [
      box(
        "The role of inventors and inventions in the economic development of the United States",
        6,
      ),
    ],
  },
  "1.b": {
    prompt: "What would be harder, slower or more dangerous without it?",
    fields: [
      grid(
        "Three inventions",
        n(3),
        [
          ["Invention", 1],
          ["How it has helped humankind", 2.2],
        ],
        2.2,
      ),
    ],
  },
  "2.a": {
    prompt:
      "How could a parent, guardian or counselor help you find an inventor? What would you ask about the first try?",
    fields: [
      tick(
        "Got parent or guardian's permission and counselor's approval before the interview",
      ),
      line("Useful item or process the person invented (2a)"),
      tick("Interviewed an adult who invented it"),
      box(
        "What you learned (leave out anything the inventor wants kept private)",
        6,
      ),
      tick("Reported what you learned to counselor"),
    ],
  },
  "2.b": {
    prompt: "What problem was each inventor trying to solve? What went wrong?",
    fields: [
      line("Inventor 1 (2b)", "Inventor 2", "Inventor 3"),
      tick("Read about all three inventors"),
      line("The one you find most interesting"),
      box("What you learned about this inventor", 6),
    ],
  },
  "3.a": {
    prompt:
      "Pick up something with a brand name on it. What about it could another company copy?",
    fields: [
      box("Intellectual property means", 3),
      box("Government agencies that oversee its protection", 3),
      {
        kind: "grid",
        label: "Types of intellectual property that can be protected",
        rows: 5,
        cols: [
          { name: "Type", w: 1 },
          { name: "How it is protected", w: 2 },
        ],
        lines: 2,
      },
      box("Why protection is necessary", 4),
    ],
  },
  "3.b": {
    prompt:
      "Look at a real patent with an adult's help. What does each part tell the reader?",
    fields: [
      {
        kind: "grid",
        label: "Components of a patent",
        rows: 6,
        cols: [
          { name: "Component", w: 1 },
          { name: "Your explanation", w: 2 },
        ],
        lines: 1.8,
      },
      {
        kind: "grid",
        label: "Types of patents available",
        rows: 4,
        cols: [
          { name: "Type", w: 1 },
          { name: "Your explanation", w: 2 },
        ],
        lines: 1.8,
      },
    ],
  },
  "3.c": {
    prompt:
      'Look for "Pat." or "Patent" on labels, tags and molded parts. Is there a number, or a web address that lists one?',
    fields: [
      tick(
        "Examined your Scouting gear and found a patent number on a camping item you have used",
      ),
      line("Camping item", "Patent number"),
      tick("Got parent or guardian's permission to use the internet"),
      box("What you found out about the patent (3c)", 4),
      grid(
        "The finished item compared with the patent",
        ["Claims", "Drawings"],
        [
          ["What is the same", 1],
          ["What is different", 1],
        ],
        3,
      ),
      tick("Reported what you learned to counselor"),
    ],
  },
  "3.d": {
    prompt:
      "A company sells a tent with a part that someone else patented. What might the patent owner say?",
    fields: [box("Patent infringement means", 4)],
  },
  "4": {
    prompt:
      "When would it help people if anyone could use an invention? When might an inventor not want that?",
    fields: [
      box(
        "Types of inventions that are appropriate to share with others (optional)",
        4,
      ),
      box("Why they are appropriate to share", 4),
      tick("Discussed the types and the reasons with counselor"),
      line("One unpatented invention (4)"),
      box("Its impact on society", 4),
    ],
  },
  "5": {
    prompt: "When was it awkward to carry, set up, use, clean or pack away?",
    fields: [
      line("Commercial product you used on a troop overnight"),
      box("Your recommendations for improving it", 5),
      draw(["Sketch that shows your recommendations"], 260),
      tick("Discussed your recommendations with counselor"),
    ],
  },
  "6": {
    prompt:
      "What takes too long, gets lost or breaks again and again? Who would be glad if it didn't?",
    fields: [
      line("Item you would like to invent", "Who it would help (no names)"),
      box("The problem it would solve", 3),
      tick(
        "Kept a notebook to record your progress through requirements 6a, 6b and 6c",
      ),
    ],
  },
  "6.a": {
    prompt:
      "Which people you already know might use it? What do they do about the problem now?",
    fields: [
      tick("Talked to potential users of your invention"),
      box("Their needs (no names)", 4),
      box("Your statement: the invention, and how it would help", 8),
      draw(["Detailed sketch of the invention, for your statement (6a)"], 290),
    ],
  },
  "6.b": {
    prompt:
      "Which parts of the model stand for something that must be stronger, or must move, in the prototype?",
    fields: [
      tick(
        "Created a model using clay, cardboard or another readily available material",
      ),
      {
        kind: "grid",
        label: "Materials necessary to build a working prototype",
        rows: 8,
        cols: [
          { name: "Material", w: 1 },
          { name: "What it is for (optional)", w: 1.4 },
        ],
        lines: 1.6,
      },
    ],
  },
  "6.c": {
    prompt: "What could you ask that gets more than a yes or a no?",
    fields: [
      tick("Shared the idea and the model with counselor"),
      tick("Shared the idea and the model with potential users"),
      tick("Recorded their feedback in your notebook"),
      box("The feedback that helped you most (optional, no names)", 4),
    ],
  },
  "7": {
    prompt:
      "Which tools will you need, and which adult can help you use them safely? How will you know that it works?",
    fields: [
      tick(
        "Before you began building: got counselor's approval, based on the design and building plans you shared",
      ),
      tick("Built a working prototype of the item from requirement 6"),
      tick("Tested and evaluated it"),
      grid(
        "Your evaluation",
        [
          "Cost",
          "Usefulness",
          "Marketability",
          "Appearance",
          "Function",
          "Anything else (optional)",
        ],
        [["What you found", 1]],
        2.2,
      ),
      box(
        "How your original vision and expectations are similar or dissimilar to the prototype (7)",
        6,
      ),
      tick("Had counselor evaluate and critique your prototype"),
      box("Counselor's critique (optional)", 4),
    ],
  },
  "8.a": {
    prompt: "What did the team have to change to make it work?",
    fields: [
      line("Club or team (8a)", "Useful item it builds"),
      tick("Participated with the club or team"),
      box("Your experience (optional)", 5),
      tick("Shared your experience with counselor"),
    ],
  },
  "8.b": {
    prompt: "What would you tell a friend about first?",
    fields: [
      line("Museum or exhibit (8b)", "Inventor or invention"),
      tick("Visited the museum or exhibit"),
      box("Plan for your presentation (optional)", 4),
      tick(
        "Created a presentation of your visit to share with a group such as your troop or patrol",
      ),
    ],
  },
  "9": {
    prompt:
      "When did you last solve a problem in your own way? What helped you do it?",
    fields: [
      split(
        [
          "Skills (optional)",
          "Education (optional)",
          "Training (optional)",
          "Experience (optional)",
        ],
        4,
      ),
      tick(
        "Discussed the diverse skills, education, training and experience it takes to be an inventor",
      ),
      box(
        "How you can prepare to be creative and inventive at home, in school and in your community (optional)",
        3,
      ),
      tick(
        "Discussed how to prepare yourself to be creative and inventive in all three places",
      ),
      grid(
        "Three career fields: notes for your talk (optional)",
        n(3),
        [
          ["Career field", 1],
          ["How it might use an inventor's skills", 2],
        ],
        1.6,
      ),
      tick("Discussed three career fields with counselor"),
    ],
  },
};
export default plan;
