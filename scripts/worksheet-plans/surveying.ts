import {
  box,
  careers,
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
    prompt:
      "Where might a surveyor have to walk that most people would go around?",
    fields: [
      grid(
        "First aid notes (optional)",
        [
          "Cuts",
          "Scratches",
          "Snake bite",
          "Insect stings",
          "Tick bites",
          "Heat-related reactions",
          "Cold-related reactions",
          "Dehydration",
        ],
        [["What to do", 1]],
        1.7,
      ),
      tick(
        "Showed that you know first aid for injuries that could occur while surveying, including all of these",
      ),
      box(
        "Why a surveyor should recognize potentially hazardous plants and animals",
        4,
      ),
    ],
  },
  "2.a": {
    prompt:
      "Before you measure, look over the whole lot. From which corner can you see the most?",
    fields: [
      line(
        "Corner where you set the instrument",
        "Reference corner you sighted",
        "Which way is north? (optional, for your map)",
      ),
      grid(
        "Radial measurements: corners",
        [
          "Reference corner (its distance helps with your map)",
          "Remaining corner 1",
          "Remaining corner 2",
          "Remaining corner 3",
        ],
        [
          ["Name or number of corner", 1.2],
          ["Angle turned", 1],
          ["Distance (with unit)", 1],
        ],
        1.6,
      ),
      grid(
        "Radial measurements: five topographic features",
        n(5),
        [
          ["Feature", 1.6],
          ["Angle turned", 1],
          ["Distance (with unit)", 1],
        ],
        1.6,
      ),
      tick(
        "Set the instrument over a corner and used radial measurement methods, as directed by counselor",
      ),
    ],
  },
  "2.b": {
    prompt:
      "What might make two measurements of the same distance come out different?",
    fields: [
      grid(
        "Three of the same points, by GPS",
        ["A", "B", "C"],
        [
          ["Point from 2a", 1],
          ["GPS measurement", 1.6],
        ],
        2,
      ),
      grid(
        "Distances between the points",
        n(3),
        [
          ["Points compared", 1],
          ["From your 2a survey", 1],
          ["From GPS", 1],
          ["How they compare", 1.3],
        ],
        2,
      ),
      box("Your math or sketch (optional)", 8),
    ],
  },
  "3": {
    prompt:
      "What is the longest distance you measured? What scale would make it fit on your paper?",
    fields: [
      draw(["Map of your survey, if you don't use another sheet"], 380),
      tick(
        "Plotted the points from your field notes with a protractor and scale",
      ),
      tick("Drew the map to scale, with a diagram of the lot"),
      tick("Included a north arrow, scale bar, title and date"),
      tick("Submitted a neatly drawn copy"),
    ],
  },
  "4": {
    prompt:
      "With the level in one place, if the rod reading gets bigger, has the ground gone up or down?",
    fields: [
      grid(
        "Level and rod measurements",
        [
          "Benchmark: assumed 100 feet",
          "Other corner 1",
          "Other corner 2",
          "Other corner 3",
          "Other corner 4",
        ],
        [
          ["Corner name from 2a", 1],
          ["Rod readings", 1],
          ["Your math (optional)", 1.4],
          ["Elevation", 1],
        ],
        2,
      ),
      tick("Collected the measurements using a level and rod"),
    ],
  },
  "5": {
    prompt: "How does the deed say exactly which piece of land it means?",
    fields: [
      tick("Counselor approved the piece of property"),
      tick("Got a copy of the deed from the local courthouse or title agency"),
      {
        kind: "grid",
        label:
          "Notes for your talk (optional; leave out names, addresses and prices)",
        rows: 6,
        cols: [
          { name: "Part of the deed", w: 1 },
          { name: "Why it is important", w: 1.8 },
        ],
        lines: 1.8,
      },
      tick("Discussed the parts of the deed and their importance"),
    ],
  },
  "6": {
    prompt:
      "Think of a steep hill, a thick forest and a busy road. Where would each technology do well, and where not?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Drones", "Laser scanning", "Another technology"],
        [
          ["Strengths", 1],
          ["Weaknesses", 1],
        ],
        3.5,
      ),
      tick("Discussed the strengths and weaknesses of each"),
    ],
  },
  "7": {
    prompt:
      "How could a surveyor find an exact position before there was GPS? What would take the most time?",
    fields: [
      box("GPS is", 4),
      split(
        [
          "Importance of GPS (optional)",
          "How it is changing surveying (optional)",
        ],
        6,
      ),
      tick("Discussed both with counselor"),
    ],
  },
  "8": careers(),
};
export default plan;
