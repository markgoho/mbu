import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 3,
      },
    ],
  },
  "1.b": {
    fields: [
      { kind: "talk", lines: 3 },
      { kind: "box", label: "How you can prepare for bad weather", lines: 3 },
    ],
  },
  "1.c": {
    fields: [
      {
        kind: "grid",
        label: "Notes to practice from (optional)",
        rows: [
          "Hypothermia",
          "Frostbite",
          "Heat reactions",
          "Dehydration",
          "Altitude sickness",
          "Insect stings",
          "Tick bites",
          "Snakebite",
          "Blisters",
          "Hyperventilation",
        ],
        cols: [
          { name: "First aid", w: 1.3 },
          { name: "How to prevent it", w: 1 },
        ],
        lines: 2,
      },
      { kind: "tick", label: "Showed counselor" },
    ],
  },
  "2": {
    fields: [
      {
        kind: "grid",
        label: "Leave No Trace Seven Principles",
        rows: ["1", "2", "3", "4", "5", "6", "7"],
        cols: [
          { name: "Principle", w: 1 },
          { name: "What it means", w: 1.8 },
        ],
        lines: 2,
      },
      { kind: "box", label: "What the Outdoor Code means", lines: 4 },
      {
        kind: "split",
        labels: ["Personal plan for your next outing", "Group plan"],
        lines: 7,
      },
    ],
  },
  "3": {
    list: true,
    fields: [
      { kind: "box", label: "Trek plan", lines: 10 },
      { kind: "tick", label: "Showed how to get to the camping spot" },
    ],
  },
  "4.a": {
    fields: [
      {
        kind: "grid",
        label: "Duty roster",
        rows: 8,
        cols: [
          { name: "Patrol member", w: 1 },
          { name: "Assignments", w: 2.4 },
        ],
        lines: 1.6,
      },
    ],
  },
  "4.b": {
    fields: [
      {
        kind: "line",
        labels: ["Patrol or Webelos unit you helped (optional)"],
      },
      { kind: "tick", label: "Completed" },
    ],
  },
  "5.a": {
    fields: [
      { kind: "split", labels: ["Warm weather", "Cold weather"], lines: 8 },
      { kind: "box", label: "Layering means", lines: 2 },
    ],
  },
  "5.b": { fields: [{ kind: "talk", lines: 3 }] },
  "5.c": {
    fields: [
      { kind: "split", labels: ["Clothing", "Footwear", "Bedding"], lines: 5 },
    ],
  },
  "5.d": {
    fields: [
      {
        kind: "grid",
        label: "Scout Basic Essentials",
        rows: 10,
        cols: [
          { name: "Item", w: 1 },
          { name: "Why it is needed", w: 1.8 },
        ],
        lines: 1.6,
      },
    ],
  },
  "5.e": {
    fields: [{ kind: "tick", label: "Presented to Scoutmaster" }],
  },
  "6.a": {
    fields: [
      {
        kind: "grid",
        label: "Four types of tents",
        rows: ["1", "2", "3", "4"],
        cols: [
          { name: "Type", w: 0.8 },
          { name: "Features", w: 1.3 },
          { name: "When and where it could be used", w: 1.3 },
        ],
        lines: 3,
      },
      { kind: "box", label: "How to care for tents", lines: 3 },
      { kind: "tick", label: "Pitched a tent with another Scout" },
    ],
  },
  "6.b": {
    fields: [
      {
        kind: "talk",
        label: "Notes for your talk: why camp sanitation is important",
        lines: 3,
      },
      { kind: "box", label: "Why water treatment is essential", lines: 2 },
      {
        kind: "line",
        labels: [
          "First way to treat water (optional)",
          "Second way (optional)",
        ],
      },
      { kind: "tick", label: "Demonstrated two ways to treat water" },
    ],
  },
  "6.c": { fields: [{ kind: "box", lines: 5 }] },
  "6.d": {
    fields: [
      {
        kind: "grid",
        label: "Packs",
        rows: ["Internal frame", "External frame"],
        cols: [
          { name: "How it is different", w: 1.2 },
          { name: "Advantages (optional)", w: 1 },
          { name: "Disadvantages (optional)", w: 1 },
        ],
        lines: 4,
      },
      { kind: "tick", label: "Discussed with counselor" },
    ],
  },
  "6.e": {
    fields: [
      {
        kind: "grid",
        label: "Sleeping bags: notes for your talk (optional)",
        rows: 3,
        cols: [
          { name: "Type", w: 1 },
          { name: "Suitable for these conditions", w: 1.6 },
        ],
        lines: 2,
      },
      { kind: "tick", label: "Discussed with counselor" },
      { kind: "box", label: "Care, and how to keep it dry", lines: 3 },
      { kind: "tick", label: "Made a comfortable ground bed" },
    ],
  },
  "7.a": {
    fields: [
      { kind: "split", labels: ["Personal gear", "Patrol gear"], lines: 12 },
    ],
  },
  "7.b": {
    fields: [
      { kind: "tick", label: "Packed the gear" },
      { kind: "tick", label: "Showed the pack is right" },
    ],
  },
  "8.a": { each: [{ kind: "box", lines: 4 }] },
  "8.b": {
    fields: [
      {
        kind: "grid",
        label: "Notes for your talk (optional)",
        rows: 4,
        cols: [
          { name: "Type of stove", w: 1 },
          { name: "Advantages", w: 1.3 },
          { name: "Disadvantages", w: 1.3 },
        ],
        lines: 2.5,
      },
      { kind: "tick", label: "Discussed with counselor" },
    ],
  },
  "8.c": {
    fields: [
      {
        kind: "log",
        id: "Camp menu",
        label: "Camp menu and recipes",
        rows: [
          "Breakfast 1",
          "Breakfast 2",
          "Lunch 1",
          "Lunch 2",
          "Lunch 3",
          "Supper 1",
          "Supper 2",
        ],
        cols: [
          { name: "Menu", w: 1 },
          { name: "Recipe", w: 2.4 },
        ],
        lines: 6,
      },
      {
        kind: "grid",
        label: "Food list for the patrol",
        rows: 12,
        cols: [
          { name: "Food", w: 2.2 },
          { name: "Amount", w: 1 },
          { name: "Food", w: 2.2 },
          { name: "Amount", w: 1 },
        ],
        lines: 1.3,
      },
      {
        kind: "box",
        label: "How it would differ for a backpacking or float trip",
        lines: 3,
      },
      {
        kind: "talk",
        label: "Notes for your talk: how to protect your food",
        lines: 3,
      },
    ],
  },
  "8.d": {
    fields: [
      {
        kind: "grid",
        label: "Meals you cooked (optional record)",
        rows: ["Breakfast", "Lunch", "Dinner"],
        cols: [
          { name: "Meal", w: 2 },
          { name: "Trail meal on a lightweight stove?", w: 1.2 },
        ],
        lines: 1.5,
      },
      { kind: "tick", label: "Completed" },
    ],
  },
  "9.a": {
    fields: [
      {
        kind: "log",
        id: "Camping nights",
        label: "Camping nights (optional record)",
        rows: 12,
        cols: [
          { name: "Dates", w: 1.1 },
          { name: "Scouting activity or event", w: 2.6 },
          { name: "Slept in (tent, hammock, open sky …)", w: 1.7 },
          { name: "Long-term camp?", w: 0.8 },
          { name: "Nights that count", w: 0.8, short: true },
          { name: "Running total", w: 0.8, short: true },
        ],
        lines: 1.7,
      },
      { kind: "tick", label: "Completed" },
    ],
  },
  "9.b": {
    list: true,
    fields: [
      {
        kind: "grid",
        label: "The two you did (optional record)",
        rows: 2,
        cols: [
          { name: "Number", w: 0.6, short: true },
          { name: "Date", w: 0.8, short: true },
          { name: "Which camping experience, and what you did", w: 3 },
        ],
        lines: 2,
      },
    ],
  },
  "9.c": {
    fields: [
      { kind: "box", label: "The project (optional record)", lines: 3 },
      { kind: "tick", label: "Completed" },
    ],
  },
  "10": { fields: [{ kind: "talk", lines: 8 }] },
};
export default plan;
