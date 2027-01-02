import {
  box,
  careers,
  grid,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "What can people do or borrow there besides books?",
    fields: [
      split(
        [
          "How the library is organized (optional)",
          "Resources and/or services it offers (optional)",
        ],
        5,
      ),
      tick("Took a tour of a library"),
      discussed,
    ],
  },
  "1.b": {
    prompt: "If you know only part of a title, what could you still search by?",
    fields: [
      grid(
        "How to search the catalog",
        ["By author", "By title", "By subject"],
        [["What you do", 1]],
        1.7,
      ),
    ],
  },
  "1.c": {
    prompt: "What type of book do you hardly ever pick up?",
    fields: [
      grid(
        "Six books of four different types",
        n(6),
        [
          ["Title", 1.8],
          ["Type of book", 1],
          ["Where the catalog says it is (optional)", 1.3],
        ],
        1.7,
      ),
      tick("In a library: searched the catalog for all six books"),
    ],
  },
  "1.d": {
    prompt: "What do the numbers or letters on a book's spine tell you?",
    fields: [
      tick(
        "Looked on the shelves for all six books, with help from counselor or the librarian",
      ),
    ],
  },
  "1.e": {
    prompt: "What does a library need to know before it lends someone a book?",
    fields: [
      split(
        ["What a library card is", "Why it is needed", "How to get one"],
        5,
      ),
    ],
  },
  "2.a": {
    prompt:
      "Where would you find a list of everything this author has written?",
    fields: [
      line("Book you have enjoyed", "Author"),
      box("Other books the author has written", 4),
    ],
  },
  "2.b": {
    prompt: "Who made the list? How might they have picked the books?",
    fields: [
      line('"Best books" list you looked at', "Book you would like to read"),
    ],
  },
  "3": {
    prompt: "Which of your four books would make the best movie?",
    fields: [
      grid(
        "Your four books: pick 3a, 3b or 3c for each one",
        n(4),
        [
          ["Title", 2],
          ["Type of book", 1.2],
          ["3a, 3b or 3c", 0.7],
        ],
        1.7,
      ),
      tick("Read four different types of books"),
    ],
  },
  "3.a": {
    fields: [
      log(
        "Book reviews",
        4,
        [
          { name: "Book", w: 1 },
          { name: "What you liked and/or didn't like about it", w: 2.4 },
          { name: "Would you recommend it?", w: 1 },
          { name: "If so, who might enjoy reading it?", w: 1.3 },
        ],
        6,
      ),
      tick("Wrote a review of each book you picked for 3a"),
    ],
  },
  "3.b": {
    prompt: "Which scene did you picture in a different way?",
    fields: [
      {
        kind: "grid",
        label: "Notes for your talk (3b, optional)",
        rows: 4,
        cols: [
          { name: "Book and movie", w: 1 },
          { name: "What was the same", w: 1.3 },
          { name: "What was different", w: 1.3 },
          { name: "Which you enjoyed more", w: 1 },
        ],
        lines: 2.2,
      },
      tick("Watched a movie based on each book you picked for 3b"),
      discussed,
    ],
  },
  "3.c": {
    fields: [
      tick(
        "Gave a book talk to your class, troop, patrol or an approved group for each book you picked for 3c",
      ),
    ],
  },
  "4": {
    prompt:
      "What will you need before you start? Which steps should an adult help with?",
    fields: [
      line("Nonfiction book or magazine", "Project"),
      tick(
        "Read a nonfiction book or magazine, not a merit badge pamphlet, that teaches you how to do something",
      ),
      tick("Got permission from counselor and from parent or guardian"),
      tick("Completed a project from the book or magazine"),
      box("Notes on your experience (optional)", 4),
      tick("Shared your experience with counselor"),
    ],
  },
  "5": {
    prompt:
      "What surprised you in each source? What would you still like to know?",
    fields: [
      tick("If you used the internet: got permission from parent or guardian"),
      grid(
        "Your two sources",
        n(2),
        [
          ["Source", 1],
          ["Topic", 1],
          ["What you learned (optional)", 2.4],
        ],
        4,
      ),
      tick("Read about the world around you from two sources"),
      discussed,
    ],
  },
  "6": {
    list: true,
    prompt:
      "Who would be glad of this? What would you need to have ready on the first day?",
    fields: [
      tick("Got permission from counselor and from parent or guardian"),
      tick("Gave at least four hours of service to the activity you chose"),
      tick("For 6e: donated the books to an organization in need"),
      talk("your participation (no names or health details)", 5),
    ],
  },
  "7": careers(),
};
export default plan;
