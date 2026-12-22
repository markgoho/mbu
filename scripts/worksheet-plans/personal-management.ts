import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": { fields: [{ kind: "line", labels: ["The item"] }] },
  "1.b": { fields: [{ kind: "box", label: "Savings plan", lines: 7 }] },
  "1.b.1": { fields: [{ kind: "tick", label: "Discussed with counselor" }] },
  "1.b.2": { fields: [{ kind: "tick", label: "Discussed with family" }] },
  "1.b.3": { fields: [{ kind: "talk", lines: 2 }] },
  "1.c.1": {
    fields: [
      { kind: "box", label: "Quality, and where you checked it", lines: 4 },
    ],
  },
  "1.c.2": {
    fields: [
      {
        kind: "grid",
        label: "Prices from at least two sources",
        rows: 3,
        cols: [
          { name: "Where", w: 2 },
          { name: "Price", w: 0.8, short: true },
          { name: "Sale, discount or used?", w: 2 },
        ],
        lines: 2,
      },
      { kind: "box", label: "Alternatives, and whether to wait", lines: 3 },
    ],
  },
  "2.a": { fields: [{ kind: "see", id: "13-week budget and record" }] },
  "2.b": { each: [{ kind: "box", lines: 3 }] },
  "2.c": {
    fields: [
      {
        kind: "log",
        id: "13-week budget and record",
        label: "13-week budget and record",
        rowHead: "Week",
        rows: [...Array.from({ length: 13 }, (_, i) => String(i + 1)), "Total"],
        groups: [
          ["", 1],
          ["Income", 2],
          ["Expenses", 2],
          ["Savings", 2],
          ["", 1],
        ],
        cols: [
          { name: "Starting date", w: 1, short: true },
          { name: "Budget", w: 0.9, short: true },
          { name: "Actual", w: 0.9, short: true },
          { name: "Budget", w: 0.9, short: true },
          { name: "Actual", w: 0.9, short: true },
          { name: "Budget", w: 0.9, short: true },
          { name: "Actual", w: 0.9, short: true },
          { name: "Notes (optional)", w: 2.8 },
        ],
        lines: 1.4,
      },
      { kind: "tick", label: "Presented the records to counselor" },
    ],
  },
  "2.d": {
    fields: [
      {
        kind: "split",
        labels: ["When the budget worked", "When it did not"],
        lines: 5,
      },
      {
        kind: "talk",
        label: "Notes for your talk: what you might do differently",
      },
    ],
  },
  "3": {
    list: true,
    fields: [
      {
        kind: "grid",
        label: "Notes for your talk (optional)",
        rows: 5,
        cols: [
          { name: "Letter", w: 0.5, short: true },
          { name: "What you want to say", w: 5 },
        ],
        lines: 3,
      },
      { kind: "tick", label: "Discussed with counselor" },
    ],
  },
  "4.a": {
    fields: [
      { kind: "split", labels: ["Saving", "Investing"], lines: 3 },
      { kind: "box", label: "Reasons for using one over the other", lines: 3 },
    ],
  },
  "4.b": {
    fields: [
      { kind: "split", labels: ["Return on investment", "Risk"], lines: 3 },
      { kind: "box", label: "How they are related", lines: 2 },
    ],
  },
  "4.c": {
    fields: [
      {
        kind: "split",
        labels: ["Simple interest", "Compound interest"],
        lines: 4,
      },
    ],
  },
  "4.d": { fields: [{ kind: "box", lines: 3 }] },
  "4.e": { fields: [{ kind: "box", lines: 3 }] },
  "5": {
    fields: [
      {
        kind: "grid",
        label: "Investments",
        rows: "children",
        cols: [
          { name: "What it is", w: 1 },
          { name: "How it works", w: 1.3 },
        ],
        lines: 4,
      },
    ],
  },
  "6": {
    fields: [
      {
        kind: "grid",
        label: "Insurance",
        rows: "children",
        cols: [
          { name: "Why people might purchase it", w: 1 },
          { name: "How it works", w: 1.3 },
        ],
        lines: 4,
      },
    ],
  },
  "7.a": {
    fields: [
      {
        kind: "split",
        labels: ["A loan is", "Interest is", "APR measures"],
        lines: 5,
      },
    ],
  },
  "7.b": { fields: [{ kind: "box", lines: 4 }] },
  "7.c": {
    fields: [
      {
        kind: "grid",
        label: "Cards",
        rows: ["Charge card", "Debit card", "Credit card"],
        cols: [
          { name: "How it differs", w: 1 },
          { name: "Costs and pitfalls", w: 1 },
        ],
        lines: 3,
      },
      {
        kind: "box",
        label: "Why making only the minimum payment is unwise",
        lines: 3,
      },
    ],
  },
  "7.d": { fields: [{ kind: "box", lines: 4 }] },
  "7.e": { fields: [{ kind: "box", lines: 4 }] },
  "8.a": {
    fields: [
      {
        kind: "grid",
        label: "To-do list",
        rows: 12,
        cols: [
          { name: "Task or activity", w: 4 },
          { name: "Order of importance", w: 1.2, short: true },
        ],
        lines: 1.2,
      },
    ],
  },
  "8.b": {
    fields: [
      {
        kind: "log",
        id: "Seven-day schedule",
        label: "Seven-day schedule: set activities and to-do tasks",
        rowHead: "Day",
        rows: ["1", "2", "3", "4", "5", "6", "7"],
        cols: [
          { name: "Morning", w: 1 },
          { name: "Afternoon", w: 1 },
          { name: "Evening", w: 1 },
        ],
        lines: 3,
      },
    ],
  },
  "8.c": {
    fields: [
      {
        kind: "log",
        id: "Daily diary",
        label: "Daily diary",
        rowHead: "Day",
        rows: ["1", "2", "3", "4", "5", "6", "7"],
        cols: [
          { name: "Tasks, and when you scheduled them", w: 1.3 },
          { name: "When you completed them", w: 1 },
          { name: "Diary", w: 1.8 },
        ],
        lines: 3,
      },
    ],
  },
  "8.d": {
    fields: [
      {
        kind: "split",
        labels: ["When the schedule worked", "When it did not"],
        lines: 5,
      },
      {
        kind: "talk",
        label: "Notes for your talk: what you might do differently",
      },
    ],
  },
  "9": {
    after: [
      {
        kind: "tick",
        label: "Discussed the completed project plan with counselor",
      },
    ],
  },
  "9.a": {
    fields: [{ kind: "box", label: "The project and its goal", lines: 3 }],
  },
  "9.b": {
    fields: [
      {
        kind: "grid",
        label: "Timeline",
        rows: 8,
        cols: [
          { name: "Step", w: 3.4 },
          { name: "When", w: 1.2, short: true },
        ],
        lines: 1.3,
      },
    ],
  },
  "9.c": {
    fields: [
      {
        kind: "box",
        label: "Description, including the desired outcome",
        lines: 7,
      },
    ],
  },
  "9.d": {
    fields: [
      {
        kind: "grid",
        label: "Resources",
        rows: 5,
        cols: [
          { name: "Resource", w: 1 },
          { name: "How it helps you achieve your goal", w: 1.6 },
        ],
        lines: 2,
      },
    ],
  },
  "9.e": {
    fields: [
      {
        kind: "grid",
        label: "Project budget",
        rows: 8,
        cols: [
          { name: "Item", w: 3.4 },
          { name: "Amount", w: 1.2, short: true },
        ],
        lines: 1.2,
      },
      { kind: "line", labels: ["Total"] },
    ],
  },
  "10.a": {
    fields: [
      { kind: "line", labels: ["Career"] },
      {
        kind: "split",
        labels: ["Qualifications (optional)", "Education (optional)"],
        lines: 3,
      },
      {
        kind: "split",
        labels: ["Skills (optional)", "Experience (optional)"],
        lines: 3,
      },
      { kind: "tick", label: "Discussed with counselor" },
    ],
  },
  "10.b": {
    fields: [
      {
        kind: "grid",
        label: "Associated costs",
        rows: [
          "Tuition",
          "School or training supplies",
          "Room and board",
          "Other",
        ],
        cols: [{ name: "What it might cost", w: 1 }],
        lines: 1.5,
      },
      {
        kind: "split",
        labels: [
          "How you could prepare for these costs",
          "How you might make up a shortfall",
        ],
        lines: 5,
      },
    ],
  },
};
export default plan;
