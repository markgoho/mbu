import {
  box,
  grid,
  line,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

const order = ["First", "Second", "Third"];

const chosen = (group: number): PlanEntry => ({
  fields: [
    line(
      `Group ${group}: first profession`,
      "Second profession",
      "Third profession",
    ),
  ],
});

const roles = (group: number, prompt: string): PlanEntry => ({
  prompt,
  fields: [
    grid(
      `Group ${group}: roles in the delivery of health care`,
      order,
      [["Role", 1]],
      3,
    ),
  ],
});

const requirements = (group: number, prompt: string): PlanEntry => ({
  prompt,
  fields: [
    {
      kind: "grid",
      label: `Group ${group}: requirements for these professionals`,
      rows: 3,
      cols: [
        { name: "Profession", w: 0.7 },
        { name: "Education", w: 1 },
        { name: "Licensing (if there is none, say so)", w: 1 },
      ],
      lines: 2.8,
    },
  ],
});

const plan: WorksheetPlan = {
  "1": chosen(1),
  "1.a": roles(1, "What problem would bring a patient to each one?"),
  "1.b": requirements(
    1,
    "What comes after high school? What comes after that?",
  ),
  "2": chosen(2),
  "2.a": roles(
    2,
    "Who does each one work beside? What would not get done without them?",
  ),
  "2.b": requirements(
    2,
    "Which of your three could start work soonest? Which would take the longest?",
  ),
  "3": chosen(3),
  "3.a": roles(
    3,
    "What would be harder for patients if nobody did each of these jobs?",
  ),
  "3.b": requirements(
    3,
    "Who decides that a person is ready to do this job? Is it the same in every state?",
  ),
  "4": chosen(4),
  "4.a": roles(
    4,
    "Which of your three meet patients? Which help patients they may never meet?",
  ),
  "4.b": requirements(
    4,
    "Does the law ask for a license, or do employers ask for a certificate?",
  ),
  "5": {
    prompt:
      "Which adult can help you arrange the visit and go with you? Which of these questions do you most want to ask?",
    fields: [
      line("Career you selected"),
      tick("Visited that professional at their workplace"),
      {
        kind: "grid",
        label:
          "Notes for your talk (optional; no names, nothing about patients)",
        rows: "children",
        rowHead: "Question",
        cols: [{ name: "What you learned", w: 1.7 }],
        lines: 2.3,
      },
      tick("Discussed all six with counselor"),
    ],
  },
  "6": {
    prompt: "Which line would be hardest to keep on a bad day?",
    fields: [talk("what the Physician's Oath means to you", 6)],
  },
  "7": {
    prompt:
      "What might a patient leave out if they thought the news would spread?",
    fields: [
      box("The role of confidentiality between patient and provider", 5),
      box("HIPAA is", 5),
    ],
  },
  "8": {
    prompt: "Who could be helped by this? What did doctors do before?",
    fields: [
      line("Recent medical advancement or discovery"),
      line("Where you saw the news (optional)"),
      talk("how it can affect patient care", 5),
    ],
  },
  "9": {
    prompt: "What job could you do there that would let the staff do theirs?",
    fields: [
      tick(
        "Got approval from parent or guardian, and from counselor, before you served",
      ),
      line("Event or facility"),
      tick("Served as a volunteer there"),
      split(
        [
          "What you did (no names or health details)",
          "What you learned (no names or health details)",
        ],
        8,
      ),
      tick("Reported to counselor"),
    ],
  },
};
export default plan;
