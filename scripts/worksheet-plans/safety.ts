import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

/** One row for each part of the requirement. */
const parts = (
  label: string,
  head: string,
  col: string,
  lines: number,
): PlanField => ({
  kind: "grid",
  label,
  rows: "children",
  rowHead: head,
  cols: [{ name: col, w: head === "Topic" ? 1.3 : 1.5 }],
  lines,
});

const causes = (label: string, rows = 5): PlanField => ({
  kind: "grid",
  label,
  rows,
  cols: [
    { name: "Common cause", w: 1 },
    { name: "How to prevent it", w: 1.5 },
  ],
  lines: 1.6,
});

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "Can you feel safe and not be safe?",
    fields: [split(["What safety is", "What it means to be safe"], 4)],
  },
  "1.b": {
    prompt:
      "There is a hole in a busy path. What different things could someone do about it?",
    fields: [
      box("What hazards are", 2),
      box("How people manage hazards to reduce risks and improve safety", 3),
    ],
  },
  "2.a": {
    prompt:
      "Which places in a home are hot, wet, high or sharp? Who could get hurt there?",
    fields: [causes("Home injuries")],
  },
  "2.b": {
    prompt: "Once a firework is lit, what can nobody control?",
    fields: [talk("the dangers of using fireworks", 3)],
  },
  "2.c": {
    prompt: "What in a home makes heat? What is close to it?",
    fields: [causes("Home fires")],
  },
  "2.d": {
    prompt:
      "With your adult, look at one room from the height of a small child. What can you reach?",
    fields: [
      line("Kind of building you inspected (no address)"),
      tick(
        "Inspected it with an adult, using the pamphlet's Home Safety Checklist or one approved by counselor",
      ),
      tick(
        "Reviewed the checklist and your findings with counselor (keep them private)",
      ),
    ],
  },
  "2.e": {
    prompt: "What if the way you usually leave a room were blocked?",
    fields: [
      draw(
        [
          "Exit routes from each room, and a meeting place outside (keep private; no address)",
        ],
        330,
      ),
      box("Notes on your plan and drill (optional; keep private)", 3),
      tick("Conducted a fire-escape drill"),
      tick("Reviewed the plan and the drill with counselor"),
    ],
  },
  "2.f": {
    prompt: "If you had to leave in ten minutes, what would be easy to forget?",
    fields: [
      line("Weather or natural disasters that occur in your area"),
      box(
        "Family emergency action plan for evacuation (put addresses and phone numbers only on your family's copy)",
        6,
      ),
      box("How a family would use the plan and the kit in an emergency", 5),
      tick(
        "Assembled or inspected an emergency supplies kit, using the pamphlet's checklist or one approved by counselor",
      ),
      tick("Explained to counselor how to use the plan and the kit supplies"),
    ],
  },
  "3.a": {
    prompt:
      "Where do teens spend time, in person and online? What crimes could happen there?",
    fields: [
      {
        kind: "grid",
        label: "Crimes that can affect teens (no names or private stories)",
        rows: 5,
        cols: [
          { name: "Type of crime", w: 1 },
          { name: "Explanation", w: 2 },
        ],
        lines: 1.7,
      },
    ],
  },
  "3.b": {
    prompt:
      "With your adult, start at the main entrance. What there helps keep the place secure?",
    fields: [
      line("Kind of building you inspected (no address)"),
      tick(
        "Inspected it with an adult, using a Home Security Checklist from the pamphlet or one approved by counselor",
      ),
      tick(
        "Reviewed the checklist and your findings with counselor (keep them private)",
      ),
    ],
  },
  "4.a": {
    prompt: "Is the way you came in always the best way out?",
    fields: [
      grid(
        "How to exit safely in an emergency",
        ["Public buildings", "A hotel", "A stadium"],
        [["Your explanation", 1]],
        2.4,
      ),
    ],
  },
  "4.b": {
    prompt: "Which dangers at camp would a tent not protect you from?",
    fields: [split(["How Scouts would take shelter", "Why they would"], 4)],
  },
  "4.c": { fields: [box("How Scouts should respond", 4)] },
  "4.d": {
    prompt:
      "What is the difference between how a person looks and what a person does?",
    fields: [box("What the saying means", 3)],
  },
  "5": {
    prompt:
      "Which of these guidelines can you see at work in a normal Scout meeting?",
    fields: [
      parts(
        "Notes for your talks (optional; no names or private stories)",
        "Topic",
        "Notes",
        4,
      ),
      tick("Discussed the Safeguarding Youth guidelines"),
      tick(
        "Discussed with counselor what would prompt you to Recognize, Resist and Report",
      ),
      tick(
        "Discussed how anyone can report, through the helpline and other means",
      ),
    ],
  },
  "6": {
    prompt: "How could friends look out for each other?",
    fields: [
      parts(
        "Your explanation (no names or private stories)",
        "Situation",
        "How to avoid or prevent it",
        3,
      ),
    ],
  },
  "7": {
    prompt: "What makes a fake message look real? What gives it away?",
    fields: [
      parts(
        "Notes for your talk (optional; no passwords or account details)",
        "Topic",
        "Notes",
        2.4,
      ),
      tick("Discussed all six topics with counselor"),
    ],
  },
  "8": {
    prompt: "For each one, what can you do before you set off?",
    fields: [parts("Traveling safely", "How you travel", "Guidelines", 2.2)],
  },
  "9.a": careers(undefined, "9a"),
  "9.b": hobby("Hobby, lifestyle, or service as a volunteer"),
};
export default plan;
