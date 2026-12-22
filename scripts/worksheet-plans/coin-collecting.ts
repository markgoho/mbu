import {
  box,
  grid,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const coins = "Your U.S. coins (requirement 4)";
const world = "World coins or paper money (7a or 7b)";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Look closely at a coin. How could a flat piece of metal get a raised picture on both sides?",
    fields: [
      box("How coins are made", 7),
      {
        kind: "grid",
        label: "Active U.S. Mint facilities",
        rows: 6,
        cols: [
          { name: "City and state", w: 1 },
          { name: "What it does (optional)", w: 1.6 },
        ],
        lines: 1.4,
      },
    ],
  },
  "2": {
    prompt: "Which of these words can you point to on a coin in your hand?",
    fields: [
      grid(
        "What each term means",
        ["Obverse", "Reverse", "Reeding", "Clad", "Type set", "Date set"],
        [["Your explanation", 1]],
        1.7,
      ),
    ],
  },
  "3": {
    prompt:
      "What could happen to a coin that sits loose in a drawer for ten years?",
    fields: [
      grid(
        "Three ways to store a collection (leave out where yours is kept)",
        n(3),
        [
          ["Storage method", 1],
          ["Benefits", 1.1],
          ["Drawbacks", 1.1],
          ["Cost", 0.7],
        ],
        4,
      ),
    ],
  },
  "4": {
    prompt:
      "If you had designed a coin, where on it could you hide your initials?",
    fields: [
      log(
        coins,
        [
          "4a. One cent, 1959-2008",
          "4a. One cent, 2010-present",
          "4b. Five cents, 1959-2003",
          "4b. Five cents, 2006-present",
          "4c. Ten cents, 1965-present",
          "4d. Quarter, 1965-1998",
          "4d. State or territory quarter 1",
          "4d. State or territory quarter 2",
          "4d. America the Beautiful quarter 1",
          "4d. America the Beautiful quarter 2",
          "4d. American Women quarter 1",
          "4d. American Women quarter 2",
          "4e. Half dollar, 1965-present",
          "4f. Susan B. Anthony dollar",
          "4f. Sacagawea dollar",
          "4f. U.S. Presidents dollar",
        ],
        [
          { name: "Design features", w: 1.7 },
          { name: "Designer name(s)", w: 1.2 },
          { name: "Designer initials (if any)", w: 0.9 },
          { name: "Where to find them", w: 1.4 },
        ],
        2.8,
      ),
    ],
    after: [
      tick(
        "Explained the design features, designer name, designer initials and where to find them for each item",
      ),
    ],
  },
  "4.a": {
    prompt: "What was being remembered in 2009?",
    fields: [
      tick("Collected a one-cent coin dated 1959-2008"),
      tick("Collected a one-cent coin dated 2010 or later"),
      split(
        [
          "How the 2009 one-cent coins were different",
          "Why they were different",
        ],
        3,
      ),
    ],
  },
  "4.b": {
    prompt: "What was the country remembering in 2004 and 2005?",
    fields: [
      tick("Collected a five-cent coin dated 1959-2003"),
      tick("Collected a five-cent coin dated 2006 or later"),
      split(
        [
          "How the 2004-2005 five-cent coins were different",
          "Why they were different",
        ],
        3,
      ),
    ],
  },
  "4.c": { fields: [tick("Collected a ten-cent coin dated 1965 or later")] },
  "4.d": {
    fields: [
      tick("Collected a quarter dated 1965-1998"),
      tick("Collected two State or territories quarters, 1999-2009"),
      tick("Collected two America the Beautiful designs, 2010-2021"),
      tick("Collected two American Women designs, 2022-2024"),
      grid(
        "Purpose of each program (4d)",
        [
          "50 State Quarters and territories",
          "America the Beautiful",
          "American Women",
        ],
        [["Why it was created", 1]],
        1.6,
      ),
    ],
  },
  "4.e": { fields: [tick("Collected a half dollar dated 1965 or later")] },
  "4.f": {
    fields: [
      tick("Collected a Susan B. Anthony dollar (1979-1981 or 1999)"),
      tick("Collected a Sacagawea dollar (2000-2008)"),
      tick("Collected a U.S. Presidents dollar (2007-2016 or 2020)"),
    ],
  },
  "5": {
    prompt:
      "Does each design look back to 1776, show something from the 1970s, or both?",
    fields: [
      grid(
        "Special Bicentennial reverse designs",
        ["Quarter", "Half dollar", "Dollar"],
        [["Description", 1]],
        1.7,
      ),
      tick("Discussed with counselor"),
    ],
  },
  "6": {
    prompt: "Which of these people were presidents? Which were not?",
    fields: [
      grid(
        "People on current notes",
        ["$1", "$2", "$5", "$10", "$20", "$50", "$100"],
        [["Person", 1]],
        1.2,
      ),
      box("Where United States currency is printed", 2),
      tick("Identified the people for counselor"),
    ],
  },
  "7.a": {
    prompt: "What clues on a coin tell you which country made it?",
    fields: [
      log(
        world,
        n(20),
        [
          { name: "Country", w: 1 },
          { name: "Denomination", w: 0.9 },
          { name: "Major design elements", w: 2.2 },
        ],
        2.2,
      ),
      tick(
        "Collected 20 different world coins from at least seven different countries",
      ),
      tick("Identified each one for counselor"),
    ],
  },
  "7.b": {
    prompt: "What clues on a note tell you which country made it?",
    fields: [
      { kind: "see", id: world },
      tick(
        "Collected 20 different pieces of world paper money from at least seven different countries",
      ),
      tick("Identified each one for counselor"),
    ],
  },
  "7.c": {
    prompt: "Who made it, and what would someone have done with it?",
    fields: [
      {
        kind: "grid",
        label: "Tokens and/or medals (7c)",
        rows: n(20),
        cols: [
          { name: "Token or medal", w: 1 },
          { name: "Issuer", w: 1 },
          { name: "Use", w: 1.2 },
        ],
        lines: 1.6,
      },
      tick("Collected 20 different tokens and/or medals"),
      tick("Identified each one for counselor"),
    ],
  },
  "7.d": {
    list: true,
    prompt:
      "If you go in person, which adult will go with you? What do you hope to see?",
    fields: [
      tick(
        "For a virtual exhibit: had parent or guardian's permission and counselor's approval",
      ),
      box("What you experienced (7d)", 4),
      tick("Reported to counselor what you experienced"),
    ],
  },
};
export default plan;
