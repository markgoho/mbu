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
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const shared = tick("Shared what you learned with counselor");

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Take one phrase at a time. How would you say it to a younger friend?",
    fields: [
      tick("Read the Declaration of Independence"),
      box("The section in your own words", 13),
      box("Why the Declaration is important to all Americans (optional)", 3),
      tick("Shared your writing with counselor"),
      tick("Discussed the importance of the Declaration to all Americans"),
    ],
  },
  "2.a": {
    prompt:
      "What would be different today if this person had done something else?",
    fields: [
      line("Political leader", "Private citizen"),
      grid(
        "Two individuals from American history",
        ["Accomplishments", "Contributions to America's heritage"],
        [
          ["Political leader", 1],
          ["Private citizen", 1],
        ],
        4,
      ),
      box("How their contributions compare", 4),
    ],
  },
  "2.b": {
    prompt: "What was happening that made people decide to join together?",
    fields: [
      tick("Got counselor's approval of the organization"),
      line("Organization (2b)", "Positive change it has promoted"),
      split(
        [
          "Why it believed this change was necessary",
          "How it helped to accomplish the change",
        ],
        6,
      ),
      box(
        "How it is related to events or situations from America's past (optional)",
        4,
      ),
      discussed,
    ],
  },
  "2.c": {
    prompt:
      "What was an ordinary day like? How will you let each veteran know that it is fine to skip a question?",
    fields: [
      tick("Got counselor's approval for the interviews"),
      grid(
        "Two veterans of the U.S. military (no names)",
        [
          "What their experiences were like",
          "What they believe they accomplished",
        ],
        [
          ["Veteran 1", 1],
          ["Veteran 2", 1],
        ],
        6,
      ),
      tick("Interviewed both veterans"),
    ],
  },
  "2.d": {
    prompt:
      "How would you answer these yourself? Which adult you trust could help you arrange the interviews?",
    fields: [
      tick("Got counselor's approval for the interviews"),
      grid(
        "What the three people told you (optional; no names)",
        [
          "Age group and occupation",
          "What America means to them",
          "What they think is special about this country",
          "Traditions they feel are important to preserve",
        ],
        [
          ["Person 1", 1],
          ["Person 2", 1],
          ["Person 3", 1],
        ],
        3.2,
      ),
      tick(
        "Interviewed three people in your community, of different ages and occupations",
      ),
      tick(
        "Asked what America means to them, what they think is special about this country, and which American traditions they feel are important to preserve",
      ),
    ],
  },
  "3.a": {
    prompt: "What had to happen in the past before this could be in the news?",
    fields: [
      line("Topic in the news"),
      box("What is happening", 5),
      split(
        [
          "How it is related to or affected by events of America's past (3a)",
          "How it is related to or affected by values of America's past (3a)",
        ],
        6,
      ),
    ],
  },
  "3.b": {
    prompt: "What does one source leave out that the other includes?",
    fields: [
      line("Event or issue"),
      grid(
        "Two sources",
        ["First source", "Second source"],
        [
          ["Source", 0.8],
          ["How it describes the event or issue", 2],
        ],
        4,
      ),
      box("How they compare", 4),
      talk(
        "how to verify facts and recognize bias, and how this connects to historical perspectives",
      ),
    ],
  },
  "3.c": {
    prompt: "Where did you last see or hear each one?",
    fields: [
      log(
        "National symbols",
        [
          "The flag",
          "The Pledge of Allegiance",
          "The Great Seal of the United States",
          "The motto",
          "The national anthem",
        ],
        [
          { name: "Its adoption", w: 1 },
          { name: "Changes since its adoption, if any", w: 1 },
          { name: "How it continues to influence Americans today", w: 1 },
        ],
        4.6,
      ),
    ],
  },
  "3.d": {
    prompt:
      "Your family can be the people who raise you. What would you like to ask them about the past?",
    fields: [
      {
        kind: "grid",
        label:
          "American history and your family (keep private: leave out names and anything your family would rather not share)",
        rows: 5,
        cols: [
          { name: "Event or situation in American history", w: 1 },
          { name: "How it affected your family", w: 1.5 },
        ],
        lines: 2.2,
      },
      box(
        "If your family immigrated to America: the reasons why (only what they are happy to share)",
        3,
      ),
      tick("Shared what you found with counselor"),
    ],
  },
  "4.a": {
    prompt:
      "Which place near you looks older than everything around it? What might have happened there?",
    fields: [
      split(
        [
          "The National Register of Historic Places is",
          "How a property becomes eligible for listing",
        ],
        7,
      ),
      draw(
        [
          "Map of your local area (4a), with the points of historical interest marked. Leave out your home.",
        ],
        300,
      ),
      {
        kind: "grid",
        label: "Points of historical interest on your map (4a)",
        rows: 6,
        cols: [
          { name: "Point", w: 1 },
          { name: "Description", w: 2.2 },
        ],
        lines: 1.8,
      },
      box("National Register properties in your area, if any (4a)", 3),
      tick("Shared the map with counselor"),
    ],
  },
  "4.b": {
    prompt:
      "Stand there, or look at old and new photos. What would someone from that time still recognize?",
    fields: [
      line("Event of historical importance"),
      split(["What happened", "How it affected local history"], 6),
      split(
        ["How the area looked then (4b)", "What it looks like now (4b)"],
        5,
      ),
      tick("If it was possible: visited the place"),
    ],
  },
  "4.c": {
    prompt: "What do the names of streets, parks and old buildings tell you?",
    fields: [
      line("Town or neighborhood"),
      grid(
        "How it started (4c)",
        [
          "When",
          "Why",
          "How",
          "Ethnic, national or racial groups that played a part",
        ],
        [["What you found out", 1]],
        2.2,
      ),
      split(["How it has changed over the past 50 years", "Why"], 6),
    ],
  },
  "4.d": {
    prompt: "What did you understand better after you took part?",
    fields: [
      split(
        [
          "The program (4d)",
          "The part you took",
          "The subject (event or person)",
        ],
        7,
      ),
      tick("Took an active part in the program"),
      tick("Reported to counselor"),
    ],
  },
  "4.e": {
    prompt: "Why did people come this way, or gather here?",
    fields: [
      line("Historic trail or walk (4e)"),
      box("What you learned (optional)", 4),
      split(
        [
          "Why this location is important (optional)",
          "Why you think it might qualify for National Register listing",
        ],
        5,
      ),
      tick("Visited the trail or walk"),
      shared,
      tick("Discussed the importance of this location"),
    ],
  },
  "4.f": {
    prompt: "What would be lost if only one copy existed?",
    fields: [
      line("Site or digital archive you visited (4f)"),
      split(
        [
          "How physical preservation protects history (optional)",
          "How digital preservation protects history (optional)",
        ],
        5,
      ),
      tick("Visited the site or digital archive"),
      tick("Discussed with counselor"),
    ],
  },
  "5.a": {
    prompt: "Where could you check whether something in the film is true?",
    fields: [
      tick(
        "Got approval and permission from counselor and parent or guardian for both films",
      ),
      line(
        "First film, and period it is set in (5a)",
        "Second film, and period it is set in",
      ),
      grid(
        "Two movies (5a)",
        [
          "How accurate the historical events are",
          "How accurate the characters are",
        ],
        [
          ["First film", 1],
          ["Second film", 1],
        ],
        5,
      ),
      tick("Watched both films"),
    ],
  },
  "5.b": {
    prompt:
      "What was the hardest choice this person made? What do you think of it?",
    fields: [
      tick("Got counselor's approval of the biography"),
      line("Biography (5b)", "Person it is about"),
      split(["Things you admire", "Things you do not admire"], 5),
      box(
        "Why you think this person has made a positive or a negative contribution to America's heritage",
        4,
      ),
      tick("Read the biography"),
    ],
  },
  "5.c": {
    prompt: "Is the song happy, sad, angry or proud? What was going on then?",
    fields: [
      grid(
        "Five songs (5c)",
        n(5),
        [
          ["Song", 1],
          ["Period", 0.8],
          ["How it reflects the way people felt about the period", 2],
        ],
        2.6,
      ),
      tick(
        "Listened to recordings of popular songs from various periods of American history",
      ),
      tick(
        "Shared five of the songs with counselor, with the lyrics for any that had no recording available",
      ),
    ],
  },
  "5.d": {
    prompt: "Which story would your patrol not have heard before?",
    fields: [
      line("Your project, and the story it tells (5d)"),
      box("How it connects to American traditions or values", 5),
      tick("Created the project"),
      tick("Shared it with your patrol or troop"),
      tick("Shared it with counselor"),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby(),
};
export default plan;
