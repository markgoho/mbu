import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Pick one stamp. What could a person who has never been to that country learn from it?",
    fields: [
      grid(
        "What stamps can help you understand (optional)",
        ["People", "Places", "Institutions", "History", "Geography"],
        [["Notes for your talk", 1]],
        1.6,
      ),
      tick("Discussed with counselor"),
    ],
  },
  "1.b": {
    prompt:
      "How did a letter cross the country before there were trains, trucks or planes?",
    fields: [
      box("History, growth and development of the U.S. postal system", 5),
      box("How it is different from postal systems in other countries", 5),
    ],
  },
  "2": {
    prompt: "If you had a big box of mixed stamps, how could you sort them?",
    fields: [
      box("Topical stamp collecting is", 3),
      grid(
        "Three other types of stamp collections",
        n(3),
        [
          ["Type", 1],
          ["Description", 2.2],
        ],
        2,
      ),
    ],
  },
  "3": {
    prompt: "What clue on the stamp or envelope tells you which kind it is?",
  },
  "3.a": {
    fields: [
      tick("Showed a perforated stamp"),
      tick("Showed an imperforate stamp"),
    ],
  },
  "3.b": {
    fields: [tick("Showed a mint stamp"), tick("Showed a used stamp")],
  },
  "3.c": {
    fields: [
      tick("Showed a sheet stamp"),
      tick("Showed a booklet stamp"),
      tick("Showed a coil stamp"),
    ],
  },
  "3.d": {
    fields: [
      tick(
        "Showed numbers on a plate block, booklet or coil, or marginal markings",
      ),
    ],
  },
  "3.e": {
    fields: [tick("Showed an overprint"), tick("Showed a surcharge")],
  },
  "3.f": { fields: [tick("Showed metered mail")] },
  "3.g": {
    fields: [
      tick("Showed a definitive stamp"),
      tick("Showed a commemorative stamp"),
      tick("Showed a semipostal stamp"),
      tick("Showed an airmail stamp"),
    ],
  },
  "3.h": {
    fields: [tick("Showed a cancellation"), tick("Showed a postmark")],
  },
  "3.i": { fields: [tick("Showed a first day cover")] },
  "3.j": {
    fields: [
      tick("Showed an aerogramme"),
      tick("Showed a stamped envelope"),
      tick("Showed a postal card"),
    ],
  },
  "4.a": {
    prompt:
      "If two people sell the same stamp, why might they ask different prices?",
    fields: [
      tick(
        "Demonstrated the use of one standard catalog for several different stamp issues",
      ),
      box("Why catalog value can vary from the purchase price", 4),
    ],
  },
  "4.b": {
    prompt:
      "If two stamps have the same design, what could make one look better than the other, front and back?",
    fields: [
      box('What "condition" means for a stamp', 3),
      {
        kind: "grid",
        label: "Factors that affect a stamp's value (optional)",
        rows: 6,
        cols: [
          { name: "Factor", w: 1 },
          { name: "Example you showed", w: 1.6 },
        ],
        lines: 1.5,
      },
      tick("Showed examples that illustrate the different factors"),
    ],
  },
  "5": {
    list: true,
    prompt:
      "How will you check that a stamp is safe to put in water? What does the label on watermark fluid say, and which adult will be with you?",
    fields: [tick("Demonstrated the use of each tool ticked above")],
  },
  "6.a": {
    fields: [
      tick("Showed a stamp album"),
      tick("Showed how to mount stamps, with or without hinges"),
      tick("Showed at least one page that displays several stamps"),
    ],
  },
  "6.b": {
    prompt: "What could harm paper, ink or gum over many years?",
    fields: [
      grid(
        "Three ways to help preserve them (optional)",
        n(3),
        [["Notes for your talk", 1]],
        1.8,
      ),
      tick(
        "Discussed at least three ways to preserve stamps, covers and albums",
      ),
    ],
  },
  "7.a": {
    prompt:
      "What person, place or event would you like the whole country to see?",
    fields: [draw(["Your stamp, cancellation or cachet (7a)"], 200)],
  },
  "7.b": {
    prompt: "What would you like to ask before you leave?",
    fields: [
      line("Post office, stamp club or stamp show"),
      split(["What you saw (7b)", "What you learned (7b)"], 6),
      tick(
        "Visited a post office, stamp club or stamp show with an experienced collector",
      ),
    ],
  },
  "7.c": {
    prompt: "What did you like about the article? What was missing?",
    fields: [
      line("Title of the article", "Where you read it"),
      tick("If it was on a website: had parent or guardian's permission"),
      box("Your review (7c)", 11),
    ],
  },
  "7.d": {
    prompt: "What is the most surprising part of the story?",
    fields: [
      line("Stamp-related personality or stamp"),
      box("Your report (7d)", 11),
    ],
  },
  "7.e": {
    prompt: "What has to be decided before anything is printed?",
    fields: [
      box("Steps to produce a stamp, in order (7e)", 6),
      grid(
        "Details of how stamps are made (7e)",
        [
          "Methods of printing",
          "Types of paper",
          "Perforation styles",
          "How they are gummed",
        ],
        [["Your description", 1]],
        2.4,
      ),
    ],
  },
  "7.f": {
    prompt: "What story could your stamps tell if you put them in order?",
    fields: [
      split(
        [
          "Page 1 plan (7f, optional)",
          "Page 2 plan (optional)",
          "Page 3 plan (optional)",
        ],
        7,
      ),
      tick("Prepared a two- to three-page display involving stamps"),
      tick(
        "Used ingenuity, as well as clippings, drawings or other items, to tell a story about the stamps",
      ),
      tick("Showed how they relate to history, geography or a favorite topic"),
    ],
  },
  "8": {
    fields: [
      tick(
        "Mounted and showed your collection in a purchased or homemade album",
      ),
    ],
  },
  "8.a": {
    fields: [
      tick("Had 250 or more different stamps from at least 15 countries"),
    ],
  },
  "8.b": {
    fields: [
      tick("Had a stamp from each of 50 different countries"),
      tick("Mounted them on maps that show the location of each country"),
    ],
  },
  "8.c": {
    fields: [
      tick(
        "Had 100 or more different stamps from one country, or from a group of closely related countries",
      ),
    ],
  },
  "8.d": {
    fields: [
      line("Your topic"),
      tick("Had 75 or more different stamps on that single topic"),
    ],
  },
  "8.e": {
    prompt:
      "Who can you ask before you keep an envelope that came to your home?",
    fields: [
      {
        kind: "grid",
        label: "Postal items you found (8e, optional; no names or addresses)",
        rows: 7,
        cols: [
          { name: "Date", w: 0.6, short: true },
          { name: "Postal item", w: 1.5 },
          { name: "Type from requirement 3", w: 1.3 },
        ],
        lines: 1.5,
      },
      tick("Monitored your mail over a period of 30 days"),
      tick("Included at least five different types listed in requirement 3"),
    ],
  },
  "9.a": careers(undefined, "9a"),
  "9.b": hobby(),
};
export default plan;
