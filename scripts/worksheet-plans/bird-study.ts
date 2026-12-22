import {
  box,
  draw,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  talk,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "If the birds in one place slowly disappeared, what would you want to find out about that place?",
    fields: [
      split(
        [
          "The need for bird study",
          "Why birds are useful indicators of the quality of the environment",
        ],
        8,
      ),
      box("How birds are part of the ecosystem", 7),
    ],
  },
  "2.a": {
    prompt: "Start at the tip of the beak and work back. What comes next?",
    fields: [draw(["Perched bird, with 15 parts labeled"], 310)],
  },
  "2.b": {
    prompt: "Which feathers are longest? Which ones cover the base of others?",
    fields: [
      draw(["Extended wing, with six types of wing feathers labeled"], 215),
    ],
  },
  "3": {
    fields: [
      { kind: "pick", items: ["Binoculars", "Spotting scope", "Monocular"] },
      tick("Demonstrated how to properly use and care for the one you picked"),
    ],
  },
  "3.a": {
    prompt:
      "Find the numbers printed on it. What might change if one of them were bigger?",
    fields: [box("What the numbers mean", 3)],
  },
  "3.b": {
    fields: [
      tick("Showed how to adjust the eyepiece"),
      tick("Showed how to focus for proper viewing"),
    ],
  },
  "3.c": {
    fields: [
      tick("Showed how to care for the lenses"),
      tick("Showed how to clean the lenses"),
    ],
  },
  "3.d": {
    prompt: "How easy is each one to carry, aim and hold steady?",
    fields: [
      grid(
        "When each one would be most effective, and where",
        ["Binoculars", "Spotting scope", "Monocular"],
        [
          ["When", 1],
          ["Where", 1],
        ],
        3,
      ),
    ],
  },
  "4": {
    prompt: "Find the key to the range maps. What does each color stand for?",
    fields: [
      {
        kind: "grid",
        label: "One species of each type",
        rows: "children",
        cols: [
          { name: "Species", w: 1 },
          { name: "Range or ranges you pointed out (optional)", w: 1.4 },
        ],
        lines: 1.5,
      },
      tick("Demonstrated how to use a bird field guide"),
      tick("Located and pointed out a range of each species in the book"),
    ],
  },
  "5": {
    list: true,
    prompt:
      "Before you open the field guide: what size, shape and colors did you see, and what was the bird doing?",
    fields: [
      log(
        "Field notebook",
        n(20),
        [
          { name: "Species", w: 1.2 },
          { name: "Date and time", w: 0.8 },
          { name: "Location", w: 1.1 },
          { name: "Habitat", w: 1.1 },
          { name: "Main feeding habitat", w: 1.1 },
          { name: "Two types of food", w: 1.1 },
          { name: "Migrant, or summer, winter or year-round resident", w: 1.1 },
        ],
        2.4,
      ),
      tick("Observed 20 species of wild birds and can identify them"),
    ],
  },
  "6": {
    prompt:
      "Picture a duck and a woodpecker trading places. What would each one find hard?",
    fields: [
      line("First order", "Its habitat"),
      line("Second order", "Its habitat"),
      {
        kind: "grid",
        label: "How each order is adapted to its habitat",
        rows: "children",
        cols: [
          { name: "First order: size, shape and use", w: 1 },
          { name: "Second order: size, shape and use", w: 1 },
        ],
        lines: 2.6,
      },
    ],
  },
  "7": {
    prompt: "When you heard it, was another bird near? Was anything else?",
    fields: [
      split(
        ["The function of a bird's song", "How songs and calls are different"],
        4,
      ),
      log(
        "Songs and calls",
        n(5),
        [
          { name: "Species from your field notebook", w: 1 },
          { name: "Description of the song or call", w: 1.4 },
          { name: "Behavior of the bird making it", w: 1.4 },
          { name: "Why you think it made the sound", w: 1.4 },
        ],
        4,
      ),
      tick("Can identify all five by song or call alone"),
    ],
  },
  "8.a": {
    fields: [
      line("Local club or others you went with", "Place and date (optional)"),
      tick("Went on the field trip"),
    ],
  },
  "8.a.1": {
    fields: [
      grid(
        "Birds your group observed, if you don't use a checklist",
        Array<string>(10).fill(""),
        [
          ["Bird", 1],
          ["Bird", 1],
          ["Bird", 1],
        ],
        1.3,
      ),
    ],
  },
  "8.a.2": {
    prompt: "What does each bird eat, and how much of that was there?",
    fields: [
      grid(
        "What your group saw",
        ["Common", "Present in small numbers"],
        [
          ["Species", 1],
          ["Why", 1.4],
        ],
        3.5,
      ),
    ],
  },
  "8.a.3": {
    prompt: "If you were a bird, why would you stop here?",
    fields: [box("What makes the area good for finding birds", 3)],
  },
  "8.b": {
    fields: [
      line("Name of the count nearest your home", "Its location"),
      tick("Obtained the results of a recent count"),
    ],
  },
  "8.b.1": {
    prompt:
      "If you wanted to compare this year with 50 years ago, what would you need to know?",
    fields: [box("Kinds of information collected", 3)],
  },
  "8.b.2": {
    prompt: "What do these birds find to eat at that time of year?",
    fields: [split(["Most common species", "Why they are abundant"], 4)],
  },
  "8.b.3": {
    prompt:
      "Is a bird that is hard to find always in trouble? What else could explain a low count?",
    fields: [
      split(["Uncommon species", "Why they were present in small numbers"], 4),
      split(
        [
          "If a species is decreasing: why",
          "If a species is decreasing: what, if anything, could be done",
        ],
        4,
      ),
    ],
  },
  "8.c": {
    fields: [
      line(
        "Agency, researcher, observatory or individual",
        "Place and date (optional)",
      ),
      tick("Participated in the approved bird banding program"),
    ],
  },
  "8.c.1": {
    prompt: "What could go wrong for a bird if someone untrained held it?",
    fields: [split(["Who is able to band birds", "Why"], 3)],
  },
  "8.c.2": {
    prompt:
      "Two birds of one species look the same to you. What does a band change?",
    fields: [box("Why birds get banded", 3)],
  },
  "8.c.3": { fields: [box("Kinds of birds that get banded", 2)] },
  "8.c.4": {
    fields: [
      split(["How the birds were captured", "Your role in the program"], 4),
      line("Number of bird species recorded during your visit"),
    ],
  },
  "9": {
    prompt:
      "Which birds already visit? What might be missing for the ones that don't?",
    fields: [
      split(["Birds you hope to attract", "Why"], 4),
      box("The maintenance your item needs", 3),
    ],
  },
  "9.a": {
    fields: [
      tick("Built the bird feeder"),
      tick("Put it in an appropriate place"),
    ],
  },
  "9.b": {
    fields: [
      tick("Built the birdbath"),
      tick("Put it in an appropriate place"),
    ],
  },
  "9.c": {
    fields: [tick("Planted trees and shrubs for food and cover")],
  },
  "9.d": {
    fields: [
      line("Species the nest box is for"),
      tick("Counselor approved the plans"),
      tick("Built the nest box"),
    ],
  },
  "9.e": {
    prompt: "Where would a small bird go if a hawk flew over?",
    fields: [
      box("The elements of a backyard bird habitat for the area you chose", 4),
      split(
        ["Plantings for food", "Plantings for cover", "Plantings for nesting"],
        5,
      ),
      box("List of birds you hope to attract, if not listed above", 2),
      draw(["Plan for your backyard bird habitat (9e)"], 230),
    ],
  },
  "10.a": {
    prompt: "Which of the three can't be undone?",
    fields: [split(["Extinct", "Endangered", "Threatened"], 4)],
  },
  "10.b": {
    prompt: "When did its numbers start to fall? What else was changing then?",
    fields: [
      line("Bird species", "Endangered or threatened?"),
      box("What caused the decline", 4),
      split(
        [
          "What can be done to reverse the trend (optional)",
          "What can help remove it from the list (optional)",
        ],
        4,
      ),
      tick("Discussed both with counselor"),
    ],
  },
  "10.c": {
    prompt:
      "Follow one migrating bird from its winter home to its summer home. What does it need at each stop?",
    fields: [
      box("How we can address birds in decline before they get to a list", 4),
      split(
        [
          "How we can protect habitat",
          "Threats that migratory birds face",
          "How to protect birds' food supply",
        ],
        7,
      ),
    ],
  },
  "11": {
    prompt:
      "How could you find out when a bird first came to North America, and who brought it?",
    fields: [
      line("Non-native bird, introduced since 1800"),
      box("How non-native birds may become damaging to the ecosystem", 5),
    ],
  },
  "12": {
    prompt: "How can you tell that a bird wants you to stay back?",
    fields: [
      talk("why they matter to bird study"),
      split(
        [
          "How you followed the Leave No Trace Seven Principles",
          "How you followed the Outdoor Code",
        ],
        5,
      ),
    ],
  },
  "13.a": threeCareers(3, "13a"),
  "13.b": hobby("Personal hobby", "Additional training"),
};
export default plan;
