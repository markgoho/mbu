import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Before you sing or play a note, look over the score. Which signs and words do you not know yet?",
    fields: [
      line("Song or hymn your counselor chose (optional)"),
      {
        kind: "grid",
        label: "Signs and terms in the score (optional)",
        rows: 8,
        cols: [
          { name: "Sign or term", w: 1 },
          { name: "What it means", w: 2 },
        ],
        lines: 1.5,
      },
      tick(
        "Sang or played the song or hymn your counselor chose, with good technique, phrasing, tone, rhythm, and dynamics",
      ),
      tick("Read all the signs and terms of the score"),
    ],
  },
  "2": {
    prompt:
      "Think of the instruments you have seen played. What did each player do to start the sound?",
    fields: [
      grid(
        "Five general groups of musical instruments",
        n(5),
        [
          ["Group", 1],
          ["An instrument in it (optional)", 1],
        ],
        1.5,
      ),
      draw(["How tones are generated and how instruments produce sound"], 330),
      tick("Created the illustration, here or on your own paper"),
    ],
  },
  "3.a": {
    prompt:
      "Close your eyes for one piece. Which instrument or voice do you notice first?",
    fields: [
      tick(
        "Attended a live performance, or listened to three hours of recordings from two of the listed styles",
      ),
      line("Musical style or styles you heard"),
      {
        kind: "grid",
        label: "Pieces you heard (3a; use your own paper for more)",
        rows: 10,
        cols: [
          { name: "Title", w: 1 },
          { name: "Composer or songwriter", w: 1 },
          { name: "Performers", w: 1 },
        ],
        lines: 1.6,
      },
      split(["Sound of the music (3a)", "Instruments used (3a)"], 5),
      split(
        [
          "If it was live: the setting (3a)",
          "If it was live: the audience's reaction (3a)",
        ],
        4,
      ),
      talk("your thoughts about the music", 3, "3a"),
    ],
  },
  "3.b": {
    prompt:
      "How did your relative get to hear a new song at your age? How do you?",
    fields: [
      line("Adult family member (how you are related is enough)"),
      split(
        [
          "Most popular music when your relative was your age",
          "Your relative's favorite music now",
        ],
        3,
      ),
      grid(
        "Three of your relative's favorite tunes (3b)",
        n(3),
        [
          ["Tune", 1.1],
          ["How it sounds to you", 1.4],
          ["Had you heard it before?", 0.9],
        ],
        2,
      ),
      grid(
        "Three of your favorite songs (3b)",
        n(3),
        [
          ["Song", 1],
          ["Why you like it", 1.8],
        ],
        2,
      ),
      box("What your relative thinks of your favorite music (3b, optional)", 3),
      tick("Interviewed an adult member of your family about music"),
      tick("Listened to the three tunes with your relative"),
      tick(
        "Played your three songs for your relative and explained why you like them",
      ),
      tick("Asked what your relative thinks of your favorite music"),
    ],
  },
  "3.c": {
    fields: [
      line("Your group, or where you performed (optional)"),
      line("Dates (optional)"),
      tick(
        "Served six months in an organized musical group, or performed as a soloist in public six times",
      ),
    ],
  },
  "3.d": {
    prompt:
      "Pick a song you like now. Whose music might its writer or performer have grown up with?",
    fields: [
      grid(
        "Five people important in the history of American music (3d)",
        n(5),
        [
          ["Person", 1],
          ["Role in music (optional)", 0.9],
          ["Why this person continues to be influential", 2],
        ],
        2.4,
      ),
      tick(
        "Included at least one composer, one performer, one innovator, and one person born more than 100 years ago",
      ),
      tick("Explained to counselor"),
    ],
  },
  "4.a": {
    prompt:
      "How did you learn the last song you know by heart? What would help a group learn one?",
    fields: [
      line("Song 1 (optional)", "Song 2 (optional)", "Song 3 (optional)"),
      tick("Taught the three songs to a group of people"),
      tick("Led them in singing the songs, using proper hand motions"),
    ],
  },
  "4.b": {
    prompt:
      "Find a few notes or a rhythm you like. What could you change the second time it comes?",
    fields: [
      draw(["Your score (4b), here or on your own music paper"], 330),
      tick("Composed the piece and wrote its score, 12 measures or more"),
      tick("Played it on an instrument"),
    ],
  },
  "4.c": {
    prompt:
      "What will make the sound? Which steps need a tool, and who can help you use it safely?",
    fields: [
      line("Traditional instrument (optional)"),
      tick("Made the traditional instrument"),
      tick("Learned to play it"),
    ],
  },
  "5": {
    prompt:
      "If you wrote a song, what would you want people to do before they copied or used it?",
    fields: [
      box("Intellectual property (IP) is", 3),
      split(
        [
          "How to properly obtain recorded music",
          "How to properly share recorded music",
        ],
        5,
      ),
    ],
  },
  "6.a": careers(undefined, "6a"),
  "6.b": hobby("Hobby"),
};
export default plan;
