import {
  box,
  grid,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const resources = (kind: string): PlanField =>
  grid(
    `Three types of ${kind} genealogical resources`,
    n(3),
    [
      ["Type of resource", 1],
      ["Where you can find it", 1],
      ["How it can help you chart your family tree", 1.5],
    ],
    3.8,
  );

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Say each word aloud. Where have you heard it, or part of it, before?",
    fields: [
      grid(
        "What each word means",
        ["Genealogy", "Ancestor", "Descendant"],
        [["Your explanation", 1]],
        1.8,
      ),
    ],
  },
  "1.b": {
    prompt: "Why might someone compare a family to a tree?",
    fields: [
      split(["A family tree is", "Information that would be kept there"], 5),
    ],
  },
  "1.c": {
    prompt: "Look at a blank form. Who has a place on it?",
    fields: [
      split(
        ["A family group record is", "Information that would be kept there"],
        5,
      ),
    ],
  },
  "2.a": {
    prompt:
      "Which moments would you put in a film about this person's life? Which came first?",
    fields: [
      {
        kind: "grid",
        label:
          "Timeline for yourself or a relative (keep private: for a living person, the year is enough)",
        rows: 10,
        cols: [
          { name: "Year", w: 0.6, short: true },
          { name: "What happened", w: 3 },
        ],
        lines: 1.5,
      },
      box(
        "Short biography based on the timeline (2a): leave out anything the person would want kept private",
        14,
      ),
    ],
  },
  "2.b": {
    prompt:
      "What happened this week that you would like to remember in 20 years?",
    fields: [
      log(
        "Six-week journal (2b)",
        ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6"],
        [
          { name: "Date", w: 0.7, short: true },
          {
            name: "What you wrote (optional if you keep a separate journal; leave out anything private)",
            w: 6,
          },
        ],
        4,
      ),
      tick("Kept a journal for six weeks and wrote in it at least once a week"),
    ],
  },
  "3": {
    prompt:
      "What do you wonder about this person's life when they were your age?",
    fields: [
      tick(
        "Chose a relative or family acquaintance to interview, with parent or guardian's help",
      ),
      {
        kind: "grid",
        label:
          "Record of the interview (3). Keep names, birth dates and maiden names of living people in your own notes, not here",
        rows: 6,
        cols: [
          { name: "What you asked", w: 1 },
          { name: "What you learned", w: 1.8 },
        ],
        lines: 3,
      },
      tick("Interviewed the person"),
    ],
  },
  "4.a": {
    prompt:
      "What papers or objects does a life leave behind? Who might have kept them?",
    fields: [resources("physical")],
  },
  "4.b": {
    prompt: "What could you search from a computer that once took a long trip?",
    fields: [resources("digital")],
  },
  "4.c": {
    prompt:
      "Which event do you want to be sure about? Who would have written it down at the time?",
    fields: [
      line("Type of document (no names or dates)", "Type of event it supports"),
      tick(
        "Obtained at least one document that supports an event that is or can be recorded on your pedigree chart or family group record",
      ),
    ],
  },
  "4.d": {
    prompt:
      "What would make you trust this record? What would make you doubt it?",
    fields: [
      split(
        [
          "How you found the document",
          "How you would evaluate the information in it",
        ],
        6,
      ),
    ],
  },
  "4.e": {
    prompt: "Who needed each record when it was made?",
    fields: [
      grid(
        "A likely place to find each record",
        [
          "Marriage record",
          "Census record",
          "Birth record",
          "Burial information",
        ],
        [["Likely place", 1]],
        1.7,
      ),
    ],
  },
  "5": {
    list: true,
    prompt:
      "Which of these would you most like to ask a question? How could your parent or guardian help you get in touch?",
    fields: [
      line("Individual or institution you contacted (5)"),
      box(
        "What you found out about its genealogical services, records or activities",
        6,
      ),
      tick(
        "Contacted the individual or institution and asked what services, records or activities it provides",
      ),
      tick("Reported the results"),
    ],
  },
  "6": {
    prompt:
      "Who would you like to put on your tree? Your parent or guardian and counselor can help you decide how to show your family.",
    fields: [
      grid(
        'Plan for your tree (optional). Keep private: first names or initials are enough, and it is fine to write "unknown"',
        ["You", "One generation back", "Two generations back"],
        [["Who goes here", 1]],
        2.6,
      ),
      tick(
        "Began your family tree, listing yourself and at least two additional generations",
      ),
    ],
  },
  "7": {
    prompt:
      "Which people belong on each form? Your parent or guardian and counselor can help you decide how to show your family.",
    fields: [
      split(
        [
          "First form: what you still need to find out (optional)",
          "Second form: what you still need to find out (optional)",
        ],
        3,
      ),
      tick(
        "Completed a family group record form that lists you, and any brothers and sisters, as the children",
      ),
      tick(
        "Completed another family group record form that shows your parent or guardian, and any brothers and sisters they have, as the children",
      ),
    ],
  },
  "8.a": {
    prompt:
      "How would you have looked for a record before there were computers?",
    fields: [split(["Effect of computers", "Effect of the internet"], 5)],
  },
  "8.b": {
    prompt:
      "What can a photo tell you that a name and a date can't? What if the only copy of a record is far away?",
    fields: [
      box("How photography, including microfilming, has influenced it", 6),
    ],
  },
  "8.c": {
    prompt: "How do you find one topic in a thick book without reading it all?",
    fields: [
      split(
        ["How record indexing works", "How it has influenced genealogy"],
        6,
      ),
    ],
  },
  "9": {
    prompt: "What surprised you? What would you still like to find out?",
    fields: [
      box(
        "Notes for your talk (optional). Leave out anything your family would want kept private",
        6,
      ),
      tick(
        "Discussed what you learned about your family and your family members",
      ),
    ],
  },
};
export default plan;
