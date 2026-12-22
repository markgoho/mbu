import {
  box,
  grid,
  line,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Before fingerprints, how could anyone prove that a person was who they said they were?",
    fields: [
      box("A short history of fingerprinting", 7),
      split(
        ["Civil identification is used for", "Criminal identification is for"],
        4,
      ),
    ],
  },
  "2.a": {
    prompt:
      "How many stored prints might each system search? What happens when it finds a match?",
    fields: [
      split(
        [
          "AFIS used by law enforcement",
          "Biometric systems that control access",
        ],
        6,
      ),
    ],
  },
  "2.b": {
    prompt:
      "Which one is something you have, which is something you know and which is something you are?",
    fields: [
      grid(
        "Notes for your talk (optional; never write a real password)",
        ["Tokens", "Passwords", "Biometrics"],
        [["How our society uses them", 1]],
        2,
      ),
      tick("Discussed all three with counselor"),
    ],
  },
  "3.a": {
    prompt: "Where does your skin need to grip?",
    fields: [box("Surfaces of the body with friction ridges", 2)],
  },
  "3.b": {
    prompt:
      "What must be true about fingerprints for one taken today to be useful in 30 years?",
    fields: [
      grid(
        "The two basic principles",
        n(2),
        [
          ["Principle", 1],
          ["Brief explanation", 2.4],
        ],
        2.4,
      ),
    ],
  },
  "3.c": {
    prompt:
      "If two prints are both loops, do they have to come from the same person? What else would you compare?",
    fields: [box("What it takes to positively identify a person", 4)],
  },
  "4": {
    prompt:
      "Whose prints will you take, and have they said yes? For anyone under 18, has a parent or guardian agreed? A card has blanks for personal details: which ones can stay empty?",
    fields: [
      line(
        "Who keeps or destroys the prints after counselor has seen them (optional)",
      ),
    ],
  },
  "4.a": {
    fields: [
      tick(
        "Made clear rolled impressions on an 8-by-8-inch fingerprint identification card",
      ),
      tick("Made clear plain impressions on the same card"),
    ],
  },
  "4.b": {
    fields: [
      tick(
        "Recorded a clear set of prints with clear adhesive tape, a pencil and plain paper (not on this worksheet)",
      ),
    ],
  },
  "5": {
    prompt:
      "Look at the middle of each fingertip in good light. What do the ridges do there?",
    fields: [
      {
        kind: "grid",
        label:
          "Notes: the three basic types and their subcategories (optional)",
        rows: 8,
        cols: [
          { name: "Basic type", w: 0.8 },
          { name: "Subcategory", w: 1 },
          { name: "How to recognize it", w: 1.8 },
        ],
        lines: 1.6,
      },
      grid(
        "Patterns on your own hand (words only; don't put prints here)",
        ["Type of pattern"],
        [
          ["Thumb", 1],
          ["Index", 1],
          ["Middle", 1],
          ["Ring", 1],
          ["Little", 1],
        ],
        2.4,
      ),
      tick(
        "Showed counselor you can identify the three basic types and their subcategories",
      ),
    ],
  },
  "6": threeCareers(),
};
export default plan;
