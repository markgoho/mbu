import {
  box,
  draw,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Look at a robot, or a picture of one. What moves, gets hot or stores energy?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 2.6,
      },
      split(["Safety gear", "Clothing"], 3),
    ],
  },
  "1.b": {
    prompt:
      "Which of these could happen while you build? Which while the robot runs?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Cuts",
          "Eye injuries",
          "Chemical burns",
          "Heat burns",
          "Other injuries",
        ],
        [
          ["Prevention", 1],
          ["First aid", 1],
        ],
        2.4,
      ),
      discussed,
    ],
  },
  "2": { after: [tick("Discussed all three with counselor")] },
  "2.a": {
    prompt: "Which jobs would you rather not ask a person to do?",
    fields: [
      split(
        [
          "Things robots can do (optional)",
          "How robots are best used today (optional)",
        ],
        5,
      ),
    ],
  },
  "2.b": {
    prompt: "Who or what decides the next move?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Remote-control vehicles", "Telerobots", "Autonomous robots"],
        [
          ["How they are like the others", 1],
          ["How they are different", 1],
        ],
        3,
      ),
    ],
  },
  "2.c": {
    prompt: "How do different animals get around?",
    fields: [
      grid(
        "Other than wheels or tracks",
        n(3),
        [
          ["Method", 1],
          ["When it would be appropriate", 2],
        ],
        2.2,
      ),
    ],
  },
  "3": {
    prompt:
      "Look at a robot in a picture or video. Which of these fields can you spot?",
    fields: [
      line("Robot system, if you use a single one"),
      grid(
        "Three fields: notes for your talk (optional)",
        n(3),
        [
          ["Field", 1],
          ["Its importance to robotics development", 2.4],
        ],
        3,
      ),
      line("Pictures or video you found"),
      discussed,
    ],
  },
  "4.a": {
    prompt: "What would the robot have to notice before it knew what to do?",
    fields: [
      box("Notebook page: the task, if you don't use a separate notebook", 4),
      split(
        [
          "Sensor feedback in the task, if not in a separate notebook",
          "Programming in the task, if not in a separate notebook",
        ],
        4,
      ),
      tick("Counselor approved the task"),
      tick("Documented it in your robot engineering notebook"),
    ],
  },
  "4.b": {
    prompt:
      "Count the separate ways each part can move. Which ones does your task need?",
    fields: [
      grid(
        "In your design (optional)",
        ["Sensors", "Programming", "Degrees of freedom (at least 2)"],
        [["Your notes", 1]],
        1.7,
      ),
      draw(
        [
          "Notebook page: drawings of the design, if you don't use a separate notebook",
        ],
        265,
      ),
      box(
        "Notebook page: written description, if you don't use a separate notebook",
        7,
      ),
      tick("Documented the design with drawings and a written description"),
    ],
  },
  "4.c": {
    prompt: "What did you change once you had the parts in your hands?",
    fields: [
      box("Build notes (optional)", 4),
      tick("Built it to your own original design, for the task you chose"),
    ],
  },
  "4.d": {
    fields: [
      box("Programming options for your robot (optional)", 4),
      discussed,
    ],
  },
  "4.d.1": {
    prompt: "Which few lines matter most to the task?",
    fields: [
      box("Notebook page: sample of your source code, or attach it", 11),
      tick("Programmed the robot to perform the task"),
      tick("Put a sample of the source code in your notebook"),
    ],
  },
  "4.d.2": {
    prompt:
      "At which points does the robot have to wait, or choose what to do next?",
    fields: [
      draw(
        [
          "Notebook page: flowchart, with what happens on sensor inputs, or attach it",
        ],
        330,
      ),
      tick("Put the flowchart in your notebook"),
    ],
  },
  "4.e": {
    prompt: "Did it do the same thing every time? If not, what was different?",
    fields: [
      log(
        "Robot test results, if not in a separate notebook",
        10,
        [
          { name: "Date (optional)", w: 0.7, short: true },
          { name: "What you tested", w: 1.6 },
          { name: "Result", w: 2 },
          { name: "What you changed (optional)", w: 1.6 },
        ],
        2.4,
      ),
      box("How you could improve your robot, if not in a separate notebook", 5),
      draw(
        ["Pictures or sketches of your finished robot, or attach them"],
        240,
      ),
      tick("Tested the robot"),
      tick("Recorded the results in your notebook"),
      tick("Included suggestions for improving it"),
      tick("Included pictures or sketches of the finished robot"),
    ],
  },
  "5.a": { fields: [tick("Demonstrated the robot you built")] },
  "5.b": {
    prompt: "If you started again tomorrow, what would you do first?",
    fields: [
      split(
        [
          "How well it accomplished the task (optional)",
          "Improvements for your next design (optional)",
          "What you learned about the design process (optional)",
        ],
        6,
      ),
      tick("Shared your notebook with counselor"),
      tick("Talked about all three"),
    ],
  },
  "6.a": {
    prompt:
      "What were people on the teams doing when their robot wasn't running?",
    fields: [
      line("Competition", "Date (optional)"),
      split(
        ["What you saw and learned", "How teams are organized and managed"],
        8,
      ),
      tick("Attended the competition"),
      tick("Reported to counselor"),
    ],
  },
  "6.b": {
    prompt: "Which one could you join this year?",
    fields: [
      grid(
        "Three youth robotics competitions",
        [
          "Name",
          "Type of competition",
          "Time commitment",
          "Age of participants",
          "How many teams",
        ],
        [
          ["First", 1],
          ["Second", 1],
          ["Third", 1],
        ],
        2.6,
      ),
    ],
  },
  "7.a": threeCareers(),
  "7.b": hobby("Personal hobby", "Additional training"),
};
export default plan;
