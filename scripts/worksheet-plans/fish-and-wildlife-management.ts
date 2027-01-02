import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "What might happen to the fish in a lake if nobody ever checked on them?",
    fields: [
      grid(
        "Fish and wildlife",
        ["Conservation", "Management"],
        [
          ["Meaning", 1],
          ["Purposes", 1],
        ],
        4,
      ),
    ],
  },
  "2": {
    prompt:
      "What has changed in your state's land and water since your grandparents' time?",
    fields: [
      grid(
        "At least three major problems",
        ["1", "2", "3", "4 (optional)"],
        [
          ["Problem", 1],
          ["Notes for your talk (optional)", 1.8],
        ],
        2.2,
      ),
      discussed,
    ],
  },
  "3": {
    prompt: "What could someone do who never hunts, fishes or camps?",
    fields: [box("Ways everyone can help", 7)],
  },
  "4": {
    prompt:
      "Have you seen a sign or a rule at a lake, park or forest about fish or wildlife? What was it for?",
    fields: [
      grid(
        "Five practices used in your state",
        n(5),
        [
          ["Practice", 1],
          ["Description", 2],
        ],
        3,
      ),
    ],
  },
  "5.a": {
    prompt: "How could you tell from a distance that a box is in use?",
    fields: [
      line(
        "First nest box: for which animal",
        "Second nest box: for which animal",
      ),
      tick("Constructed at least two nest boxes"),
      tick("Erected them"),
      tick("Checked them regularly for one nesting season"),
      log("Nest box records", 14, [
        { name: "Date", w: 0.6, short: true },
        { name: "First nest box: what you saw", w: 2 },
        { name: "Second nest box: what you saw", w: 2 },
      ]),
    ],
  },
  "5.b": {
    prompt: "Do the same kinds of birds come early and late in the day?",
    fields: [
      tick("Constructed the bird feeders"),
      tick("Erected them"),
      tick("Checked them regularly and kept records daily for two weeks"),
      log(
        "Bird feeder records",
        n(14).map(day => `Day ${day}`),
        [
          { name: "Date", w: 0.6, short: true },
          { name: "Kinds of birds visiting the feeders", w: 3 },
          { name: "Other notes (optional)", w: 1.4 },
        ],
      ),
    ],
  },
  "5.c": {
    prompt: "What do the fish or wildlife there have too little of now?",
    fields: [
      line("Fishery or backyard wildlife habitat project"),
      split(["Your plan", "The results"], 7),
      tick("Implemented the project"),
      tick("Shared the results with counselor"),
    ],
  },
  "5.d": {
    prompt:
      "What would an animal notice first: your shape, your sound or your smell?",
    fields: [
      draw(["Your design for the wildlife blind"], 170),
      line("What the blind is near"),
      tick("Constructed the blind"),
      grid(
        "10 wild animals from the blind",
        n(10),
        [
          ["Animal", 1.6],
          ["Photograph or sketch?", 1],
        ],
        1.3,
      ),
      tick("Took good photographs or made sketches of all 10 from the blind"),
    ],
  },
  "6.a": {
    prompt: "Look up, look down, then listen. What did you miss at first?",
    fields: [
      log(
        "Wildlife you observed",
        n(25),
        [
          { name: "Species", w: 1.6 },
          { name: "When you saw it", w: 1 },
          { name: "Where you saw it", w: 1.8 },
        ],
        1.8,
      ),
      tick("Observed and recorded 25 species"),
    ],
  },
  "6.b": {
    prompt:
      "Your state's wildlife agency keeps these lists. Which names surprise you?",
    fields: [
      grid(
        "Classified species in your state (add a sheet if you need more room)",
        Array<string>(14).fill(""),
        [
          ["Species", 1.2],
          ["Classified as", 1],
          ["Species", 1.2],
          ["Classified as", 1],
        ],
        1.4,
      ),
      grid(
        "6b, at least three of these species: notes for your talk (optional)",
        n(3),
        [
          ["Species", 1],
          ["Management practices in place or being developed", 2.2],
        ],
        2.4,
      ),
      tick("Discussed practices for at least three species with counselor"),
    ],
  },
  "6.c": {
    prompt:
      "Which of the five groups do you know least about? Could you start there?",
    fields: [
      grid(
        "The animal in each article (optional record)",
        ["Mammals", "Birds", "Reptiles", "Amphibians", "Fish"],
        [
          ["1", 1],
          ["2", 1],
          ["3", 1],
          ["4", 1],
          ["5", 1],
        ],
        2,
      ),
      tick("Divided the scrapbook into the five parts with markers"),
      tick("Entered at least five articles in each part"),
      tick("Put each animal on a separate sheet, in alphabetical order"),
      tick("Included pictures whenever possible"),
      tick("If you used the internet: had permission from parent or guardian"),
    ],
  },
  "7.a": {
    prompt:
      "How can you find the age of a tree? What on a fish might work in a similar way?",
    fields: [
      {
        kind: "pick",
        items: [
          "Five species, from scale samples",
          "Various age classes of one species in a lake",
        ],
      },
      grid(
        "Your results",
        Array<string>(5).fill(""),
        [
          ["Species", 1.2],
          ["Age or age class", 1],
          ["How you could tell (optional)", 1.6],
        ],
        1.6,
      ),
      tick("Reported the results"),
    ],
  },
  "7.b": {
    prompt:
      "One angler caught four fish in eight hours. Another caught two in one hour. Which one had better fishing?",
    fields: [
      line("Small lake", "Date or dates (optional)"),
      tick("Conducted the creel census"),
      log("Creel census", 14, [
        { name: "Angler (one row each, no names)", w: 1.4 },
        { name: "Time spent fishing", w: 1 },
        { name: "Number of fish caught", w: 1 },
        { name: "Other notes (optional)", w: 1.6 },
      ]),
      line(
        "Total catch",
        "Total effort (all anglers' hours added)",
        "Estimated catch per unit effort",
      ),
      tick("Reported the results to counselor"),
    ],
  },
  "7.c": {
    prompt: "Which parts of a meal might last longest in a stomach?",
    fields: [
      grid(
        "Three fish",
        n(3),
        [
          ["Fish", 1],
          ["What you found in its stomach", 2.2],
        ],
        2,
      ),
      tick("Examined the stomach contents of all three"),
    ],
  },
  "7.d": {
    prompt: "Who eats whom in there? What would run out first if you left?",
    fields: [
      tick("Checked local laws on releasing the organisms"),
      tick("Made the freshwater aquarium"),
      grid(
        "What lives in it: at least four of each",
        n(4),
        [
          ["Species of native plant", 1],
          ["Species of animal life", 1],
        ],
        1.4,
      ),
      tick("Observed it for 60 days"),
      split(
        [
          "Life cycles (optional)",
          "Food chains (optional)",
          "Management needs (optional)",
        ],
        4,
      ),
      tick("Discussed all three with counselor after 60 days"),
      tick(
        "Followed counselor's direction to dispose of the organisms humanely and safely",
      ),
    ],
  },
  "8.a": careers(undefined, "8a"),
  "8.b": hobby(),
};
export default plan;
