import {
  box,
  careers,
  grid,
  hobby,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Think about the tools first, then about the dyes, cements and finishes. How could each one hurt you?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate or lessen", w: 1.6 },
        ],
        lines: 2.8,
      },
    ],
  },
  "1.b": {
    prompt: "For which of these would you want the product's label with you?",
    fields: [
      grid(
        "First aid (optional)",
        [
          "Minor cuts and scratches",
          "Puncture wounds",
          "Ingested poisoning",
          "Reactions from exposure to chemicals",
          "Any other (optional)",
        ],
        [["What to do", 1]],
        2.4,
      ),
      tick("Showed that you know first aid for these injuries and illnesses"),
    ],
  },
  "2": {
    list: true,
    prompt:
      "Compare two leather things, or pictures of them. Which would bend more easily? Which would last longer outdoors?",
    fields: [
      box("Where leather comes from (2a)", 3),
      box("Kinds of hides (2b)", 3),
      grid(
        "Types of leather (2c and 2d)",
        n(5),
        [
          ["Type of leather", 1],
          ["Best uses", 2],
        ],
        1.9,
      ),
    ],
  },
  "3": {
    list: true,
    prompt:
      "What could you make that you would use? Which of these steps would it need?",
    fields: [
      line("What you made (optional)"),
      tick(
        "Made one or more articles of leather, using at least five of these steps",
      ),
    ],
  },
  "4": {
    prompt: "How long does it need to be when it is finished?",
    fields: [
      line("What you made (optional)"),
      tick(
        "Braided or plaited an article out of leather, vinyl lace or paracord",
      ),
    ],
  },
  "5.a": {
    prompt:
      "What would happen to a fresh hide if nobody treated it? What has to change?",
    fields: [
      box("What you learned about the commercial tanning process", 9),
      tick("Reported about it to counselor"),
    ],
  },
  "5.b": {
    prompt:
      "Go through the job from raw skin to finished leather. What could cut you, splash you or make you sick? What do any product labels warn about?",
    fields: [
      split(["Safety precautions you will take", "Tanning method you used"], 7),
      tick("Tanned the skin of a small animal"),
    ],
  },
  "5.c": {
    prompt:
      "Think of something sold in both leather and synthetic. Which would you pick for a rainy day?",
    fields: [
      line("Article of leather (optional)"),
      tick(
        "Reconditioned an article of leather, or showed that you can take proper care of it",
      ),
      talk("advantages or disadvantages of leather vs. synthetic materials", 5),
    ],
  },
  "5.d": {
    prompt: "What did you see, hear or smell first when you went in?",
    fields: [
      line("Business you visited", "Date (optional)"),
      box("Notes for your report on the visit", 8),
      tick("Visited a leather-related business"),
      tick("Reported on the visit to counselor"),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
