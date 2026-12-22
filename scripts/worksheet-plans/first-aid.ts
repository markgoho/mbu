import type {
  PlanEntry,
  PlanField,
  WorksheetPlan,
} from "../lib/worksheet-plan.ts";

// "Describe the symptoms and signs of, show first aid for, and explain
// prevention of these …": the same three parts and one skill for each topic.
const signsAidPrevention = (lines = 4): PlanField[] => [
  {
    kind: "split",
    labels: ["Symptoms and signs", "First aid notes (optional)", "Prevention"],
    lines,
  },
  { kind: "tick", label: "Showed first aid" },
];
const topics: PlanEntry = { each: signsAidPrevention() };
// A topic that names several conditions needs more room.
const severalConditions: PlanEntry = { fields: signsAidPrevention(6) };

const plan: WorksheetPlan = {
  "1.a": {
    fields: [
      { kind: "box", label: "Steps, with the scene safety check", lines: 6 },
    ],
  },
  "1.b": {
    fields: [
      {
        kind: "split",
        labels: ["From home", "From a wilderness camping trip"],
        lines: 4,
      },
    ],
  },
  "1.c": { fields: [{ kind: "tick", label: "Demonstrated" }] },
  "1.d": { fields: [{ kind: "tick", label: "Demonstrated" }] },
  "1.e": { fields: [{ kind: "tick", label: "Demonstrated" }] },
  "1.f": { fields: [{ kind: "talk" }] },
  "1.g": {
    fields: [
      {
        kind: "split",
        labels: ["Triage means", "Situations you may encounter"],
        lines: 4,
      },
    ],
  },
  "2.a": {
    fields: [
      { kind: "tick", label: "Obtained a copy" },
      { kind: "talk", lines: 3 },
    ],
  },
  "2.b.1": {
    fields: [
      {
        kind: "grid",
        label: "Your kit (optional record)",
        rows: 10,
        cols: [
          { name: "Item", w: 1 },
          { name: "What it is for", w: 1.6 },
        ],
        lines: 1.4,
      },
      { kind: "tick", label: "Assembled the kit" },
      { kind: "tick", label: "Demonstrated each item to counselor" },
    ],
  },
  "2.b.2": {
    fields: [
      {
        kind: "talk",
        label: "Notes for your talk: what you found",
        lines: 3,
        done: "Inspected and discussed with counselor",
      },
    ],
  },
  "3": topics,
  "3.b": severalConditions,
  "3.g": severalConditions,
  "3.l": severalConditions,
  "4": topics,
  "4.d": {
    fields: [
      {
        kind: "split",
        labels: ["When a tourniquet is appropriate", "When it is not"],
        lines: 4,
      },
      { kind: "split", labels: ["Benefits", "Dangers"], lines: 3 },
      {
        kind: "tick",
        label: "Demonstrated the application without tightening it",
      },
    ],
  },
  "5": topics,
  "6": topics,
  "6.d": severalConditions,
  "6.f": severalConditions,
  "6.g": severalConditions,
  "7.a": { fields: [{ kind: "box", lines: 3 }] },
  "7.b": {
    fields: [
      {
        kind: "split",
        labels: ["Symptoms and signs", "First aid"],
        lines: 4,
      },
    ],
  },
  "7.c": { fields: [{ kind: "box", lines: 3 }] },
  "7.d": { fields: [{ kind: "tick", label: "Demonstrated" }] },
  "7.e": { fields: [{ kind: "box", lines: 4 }] },
  "7.f": { fields: [{ kind: "tick", label: "Demonstrated or simulated" }] },
  "7.g": {
    fields: [
      { kind: "box", label: "AED locations in your community", lines: 4 },
      {
        kind: "talk",
        label: "Notes for your talk: why they are located there",
      },
    ],
  },
  "8.a": {
    fields: [
      {
        kind: "grid",
        label: "Seven injuries",
        rows: [
          "Strain",
          "Muscle tear",
          "Tendon rupture",
          "Sprain",
          "Dislocation",
          "Simple fracture",
          "Compound fracture",
        ],
        cols: [
          { name: "How it is like, and different from, the others", w: 1 },
        ],
        lines: 2.5,
      },
    ],
  },
  "8.b": {
    fields: [
      {
        kind: "grid",
        label: "Muscle and tendon injuries",
        rows: ["Muscle strain", "Muscle tear", "Tendon rupture"],
        cols: [
          { name: "Symptoms and signs", w: 1 },
          { name: "First aid", w: 1 },
        ],
        lines: 3,
      },
    ],
  },
  "8.c": {
    fields: [
      {
        kind: "grid",
        label: "Joint and bone injuries",
        rows: ["Sprain", "Fracture", "Dislocation"],
        cols: [
          { name: "Symptoms and signs", w: 1 },
          { name: "Potential complications", w: 1 },
        ],
        lines: 3,
      },
    ],
  },
  "8.d": { each: [{ kind: "tick", label: "Demonstrated" }] },
  "8.e": { each: [{ kind: "tick", label: "Demonstrated" }] },
  "9.a": {
    fields: [
      {
        kind: "grid",
        label: "Head, neck and back injuries",
        rows: ["Head", "Neck", "Back"],
        cols: [
          { name: "Symptoms and signs", w: 1 },
          { name: "Possible complications", w: 1 },
          { name: "Prevention", w: 1 },
        ],
        lines: 4,
      },
      { kind: "box", label: "Relationships between them", lines: 2 },
    ],
  },
  "9.b": {
    fields: [
      {
        kind: "split",
        labels: ["Symptoms and signs", "First aid"],
        lines: 4,
      },
    ],
  },
  "9.c": { fields: [{ kind: "tick", label: "Demonstrated" }] },
  "9.d": { fields: [{ kind: "tick", label: "Demonstrated" }] },
  "10.a": {
    fields: [
      { kind: "split", labels: ["Should be moved", "Should not"], lines: 4 },
    ],
  },
  "10.b": {
    fields: [
      { kind: "box", label: "How you would decide", lines: 3 },
      { kind: "tick", label: "Demonstrated the methods" },
    ],
  },
  "10.c": {
    fields: [
      { kind: "tick", label: "By yourself" },
      { kind: "tick", label: "With a partner" },
    ],
  },
  "10.d": {
    fields: [
      { kind: "tick", label: "By yourself" },
      { kind: "tick", label: "With a partner" },
    ],
  },
  "10.e": { fields: [{ kind: "tick", label: "Completed" }] },
  "11": topics,
  "12.a": {
    fields: [
      {
        kind: "grid",
        label: "At least three stressful situations",
        rows: 3,
        cols: [
          { name: "Situation", w: 1 },
          { name: "Reactions", w: 1.8 },
        ],
        lines: 3,
      },
    ],
  },
  "12.b": {
    fields: [{ kind: "split", labels: ["To prepare", "To manage"], lines: 4 }],
  },
  "12.c": { fields: [{ kind: "box", lines: 4 }] },
  "12.d": { fields: [{ kind: "box", lines: 4 }] },
  "13": topics,
  "14": {
    fields: [
      { kind: "line", labels: ["Skill or topic"] },
      {
        kind: "grid",
        label: "Teaching plan",
        rows: ["Explain", "Demonstrate", "Guide", "Enable"],
        cols: [{ name: "What you will do", w: 1 }],
        lines: 3,
      },
      { kind: "tick", label: "Discussed the plan with counselor" },
      { kind: "tick", label: "Taught it to family or Scouts" },
    ],
  },
  "15": {
    list: true,
    fields: [
      {
        kind: "line",
        labels: [
          "Option c: three careers",
          "Option c: the one you picked",
          "Option d: hobby or lifestyle",
        ],
      },
      {
        kind: "talk",
        label: "Notes for your talk: what you learned",
        lines: 13,
      },
    ],
  },
};
export default plan;
