import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    fields: [
      { kind: "box", label: "Meteorology is", lines: 2 },
      { kind: "split", labels: ["Weather is", "Climate is"], lines: 3 },
      {
        kind: "grid",
        label: "Weather and work",
        rows: ["Farmers", "Sailors", "Aviators", "Outdoor construction"],
        cols: [
          { name: "How the weather affects them (optional)", w: 1 },
          { name: "Why forecasts are important to them", w: 1 },
        ],
        lines: 3,
      },
      { kind: "tick", label: "Discussed with counselor" },
    ],
  },
  "2": {
    fields: [
      {
        kind: "grid",
        label: "Five dangerous conditions",
        rows: ["1", "2", "3", "4", "5"],
        cols: [
          { name: "Condition", w: 1 },
          { name: "Safety rules when outdoors", w: 2.6 },
        ],
        lines: 3,
      },
      {
        kind: "split",
        labels: ["A severe weather watch means", "A warning means"],
        lines: 3,
      },
      { kind: "tick", label: "Discussed the safety rules with family" },
    ],
  },
  "3": {
    fields: [
      { kind: "line", labels: ["Forecast source 1", "Forecast source 2"] },
      {
        kind: "grid",
        label: "Emergency weather warnings",
        rows: ["1", "2"],
        cols: [
          { name: "At home", w: 1 },
          { name: "During outdoor Scout functions", w: 1 },
        ],
        lines: 2,
      },
    ],
  },
  "4": {
    fields: [
      {
        kind: "split",
        labels: [
          "High pressure, and the weather it brings",
          "Low pressure, and the weather it brings",
        ],
        lines: 4,
      },
      { kind: "draw", labels: ["Cold front", "Warm front"], height: 230 },
    ],
  },
  "5": {
    fields: [
      {
        kind: "split",
        labels: ["What causes wind", "Why it rains"],
        lines: 4,
      },
      {
        kind: "split",
        labels: ["How lightning is formed", "How hail is formed"],
        lines: 4,
      },
    ],
  },
  "6": {
    fields: [
      {
        kind: "grid",
        label: "Clouds",
        rowHead: "Level",
        rows: ["Low", "Middle", "Upper"],
        cols: [
          { name: "Clouds, and what they look like", w: 1.2 },
          { name: "Weather they go with", w: 1 },
        ],
        lines: 4,
      },
    ],
  },
  "7": {
    fields: [
      {
        kind: "draw",
        labels: ["The water cycle, with its major processes labeled"],
        height: 210,
      },
      { kind: "box", label: "How it works", lines: 4 },
    ],
  },
  "8": {
    fields: [
      {
        kind: "grid",
        label: "Human activities",
        rows: 3,
        cols: [
          { name: "Activity", w: 1 },
          { name: "How it affects the climate and people", w: 2 },
        ],
        lines: 3,
      },
    ],
  },
  "9": {
    fields: [
      {
        kind: "split",
        labels: ["Near the equator", "In between", "Near the poles"],
        lines: 5,
      },
    ],
  },
  "10.a": {
    fields: [
      {
        kind: "pick",
        items: ["Wind vane", "Anemometer", "Rain gauge", "Hygrometer"],
      },
      {
        kind: "log",
        id: "Daily weather log",
        label: "Daily weather log",
        rowHead: "Day",
        rows: ["1", "2", "3", "4", "5", "6", "7"],
        cols: [
          { name: "Date and time", w: 1.1 },
          { name: "Wind direction and speed", w: 1.1 },
          { name: "Temperature", w: 1, short: true },
          { name: "Precipitation", w: 1.1 },
          { name: "Types of clouds", w: 1.4 },
          { name: "Dew or frost", w: 0.9 },
          { name: "Forecast (radio or television)", w: 2.2 },
          { name: "How the weather turned out", w: 2.2 },
        ],
        lines: 3,
      },
    ],
  },
  "10.b": {
    fields: [
      { kind: "line", labels: ["Who you visited or talked with"] },
      {
        kind: "box",
        label: "The most dangerous or damaging weather here",
        lines: 3,
      },
      {
        kind: "box",
        label: "How severe weather and flood warnings reach homes here",
        lines: 3,
      },
    ],
  },
  "11": {
    fields: [
      {
        kind: "split",
        labels: ["Outline: lightning", "Flash floods", "Tornadoes"],
        lines: 7,
      },
      { kind: "tick", label: "Counselor approved the outline" },
      { kind: "tick", label: "Gave the talk" },
    ],
  },
  "12": {
    fields: [
      { kind: "line", labels: ["Career you researched"] },
      {
        kind: "grid",
        label: "What you found",
        rows: [
          "Training and education",
          "Costs",
          "Job prospects",
          "Salary",
          "Job duties",
          "Career advancement",
        ],
        cols: [{ name: "Findings", w: 1 }],
        lines: 2,
      },
      {
        kind: "talk",
        label: "Notes for your talk: what might make it interesting",
        lines: 2,
      },
    ],
  },
};
export default plan;
