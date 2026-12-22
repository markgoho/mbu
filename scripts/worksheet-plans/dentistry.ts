import {
  box,
  draw,
  grid,
  log,
  split,
  talk,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1": {
    fields: [tick("Used X-ray films or images, with counselor's guidance")],
  },
  "1.a": {
    prompt:
      "Which parts look brightest, and which look darkest? What might that tell you?",
    fields: [tick("Studied the tooth structure"), tick("Looked for decay")],
  },
  "1.b": {
    prompt: "How much of the tooth is hidden below the gum?",
    fields: [
      draw(
        [
          "Lower molar, with its parts and surfaces labeled, and the bone and gum around it",
        ],
        245,
      ),
    ],
  },
  "1.c": {
    fields: [
      tick(
        "Showed on the drawing where nerves and blood vessels enter and leave the tooth",
      ),
    ],
  },
  "1.d": {
    fields: [
      tick("Showed on the drawing where plaque is most likely to be found"),
    ],
  },
  "2.a": {
    prompt: "What is left on your teeth after a snack? What feeds on it?",
    fields: [
      split(["What causes dental decay", "What causes gum disease"], 3),
      grid(
        "How each one contributes",
        ["Bacterial plaque", "Sugars", "Acid"],
        [["How it contributes to dental decay and gum disease", 1]],
        2.3,
      ),
    ],
  },
  "2.b": {
    prompt: "What could hit a person's mouth, in a game or anywhere else?",
    fields: [
      box("Possible causes of traumatic tooth loss", 3),
      {
        kind: "grid",
        label: "Types of mouth guards",
        rows: 4,
        cols: [
          { name: "Type", w: 1 },
          { name: "Description", w: 2 },
        ],
        lines: 1.5,
      },
      box("Athletic activities where a person should wear one", 3),
    ],
  },
  "2.c": {
    prompt:
      "Which part of the tooth needs the most protection? How fast do you need help?",
    fields: [box("First aid to save a knocked-out tooth, in order", 6)],
  },
  "2.d": {
    prompt: "What does tobacco touch first when a person uses it?",
    fields: [talk("how tobacco products can affect oral health", 5)],
  },
  "3": {
    prompt: "What have you always wondered about teeth or a dentist's job?",
    fields: [
      box("Questions you want to ask (optional)", 3),
      tick(
        "Before the visit, asked whether it could include an examination and a plaque-control demonstration",
      ),
      tick("Visited the dentist"),
      tick("Afterward, asked questions about things you wanted to know"),
      box(
        "What a dentist does during a checkup (leave out your own results)",
        6,
      ),
    ],
  },
  "4.a": {
    prompt: "What fits in the dentist's hand? What stays in the room?",
    fields: [
      {
        kind: "grid",
        label: "4a: at least five of each",
        rows: 6,
        cols: [
          { name: "Instrument", w: 1 },
          { name: "Piece of equipment", w: 1 },
        ],
        lines: 1.4,
      },
    ],
  },
  "4.b": {
    prompt:
      "What could a bubble do to the cast? Ask the dentist how to keep the dust and the wet stone off you.",
    fields: [
      tick("Prepared a dental stone cast with the help of a dentist"),
      tick(
        "Used a dental vibrator, mixing bowl, water measure, plastic measure, model stone and spatula",
      ),
    ],
  },
  "4.c": {
    prompt:
      "Write each item down when you eat it. Sugars can be in food that doesn't taste sweet: what does the label say?",
    fields: [
      log(
        "4c: Everything you ate for three days (keep private)",
        14,
        [
          { name: "Day 1", w: 1 },
          { name: "Day 2", w: 1 },
          { name: "Day 3", w: 1 },
        ],
        1.6,
      ),
      tick(
        "Circled or marked the items that may provide the sugars plaque needs to make acid",
      ),
      box("4c: snacks to avoid for the best oral health", 3),
    ],
  },
  "5.a": {
    prompt: "Where could fluoride come from before it reaches a tooth?",
    fields: [
      split(
        [
          "How fluorides help prevent decay (optional)",
          "Ways they can be provided (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "5.b": {
    prompt: "Say your name slowly, then swallow. What did your mouth do?",
    fields: [talk("how the mouth is related to the rest of the body", 5)],
  },
  "6.a": {
    prompt:
      "Which spots on your model would be easiest to miss? What will the string and the big brush stand for?",
    fields: [
      tick("Made a model tooth out of soap, clay, paper-mâché or wax"),
      tick(
        "Used a string and a large hand brush to show your troop or a school class proper brushing and flossing",
      ),
    ],
  },
  "6.b": {
    prompt: "What one idea should people remember after they walk away?",
    fields: [
      draw(["6b: rough sketch of your poster (optional)"], 170),
      tick("Made a poster on preventing dental disease"),
      tick("Showed the importance of good oral health on it"),
    ],
  },
  "6.c": {
    prompt: "Which claims could you check? How would you check them?",
    fields: [
      {
        kind: "grid",
        label: "6c: toothpaste advertisements, at least five",
        rows: 6,
        cols: [
          { name: "Toothpaste", w: 0.8 },
          { name: "Claims it makes", w: 1.4 },
          { name: "How accurate is the ad?", w: 1.4 },
        ],
        lines: 2.8,
      },
      tick("Collected at least five ads for different toothpastes"),
    ],
  },
  "6.d": {
    prompt: "What would surprise your readers? Could you start with that?",
    fields: [
      box("6d: your feature story (or a draft of it)", 28),
      tick("Included the proper care of teeth and gums"),
      tick("Included how tobacco products can negatively affect oral health"),
    ],
  },
  "6.e": {
    prompt: "Which layer of the tooth does decay reach first? What is next?",
    fields: [
      draw(["6e: your drawings of the progress of dental decay"], 200),
      box("6e: how dental decay progresses", 5),
      {
        kind: "grid",
        label: "6e: ways a dentist can repair dental decay problems",
        rows: 6,
        cols: [
          { name: "Type of filling or treatment", w: 1 },
          { name: "Description", w: 1.8 },
        ],
        lines: 1.8,
      },
    ],
  },
  "7": threeCareers(),
};
export default plan;
