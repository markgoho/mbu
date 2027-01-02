import {
  box,
  careers,
  grid,
  hobby,
  line,
  n,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Where do you think people first played chess? How might the game have traveled to other countries?",
    fields: [talk("the history of chess", 5)],
  },
  "1.b": {
    prompt: "What did this player do that few others had done?",
    fields: [
      line("Famous chess player"),
      box("Accomplishments that made this player famous", 5),
      discussed,
    ],
  },
  "2.a": {
    prompt:
      "Before you move a piece, what do you try to work out about the next few moves?",
    fields: [talk("planning and strategy in chess", 4)],
  },
  "2.b": {
    prompt: "When else do you have to think before you act?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        [
          "Critical thinking",
          "Concentration",
          "Decision-making",
          "Another benefit",
        ],
        [
          ["How playing chess develops it", 1],
          ["How it can help you in other areas of your life", 1],
        ],
        2.2,
      ),
      discussed,
    ],
  },
  "2.c": {
    prompt:
      "How would you like the other player to act before, during and after a game?",
    fields: [talk("sportsmanship and chess etiquette", 4)],
  },
  "3": {
    after: [
      tick(
        "Taught 3a, 3b, 3c and 3d, using Scouting EDGE, to someone who did not know how to play chess",
      ),
    ],
  },
  "3.a": {
    fields: [tick("Showed counselor that you know the name of each piece")],
  },
  "3.b": {
    prompt:
      "Which corner square helps you check that the board is turned right?",
    fields: [tick("Showed counselor how to set up a chessboard")],
  },
  "3.c": {
    prompt: "Which piece captures in a different way from how it moves?",
    fields: [
      tick("Showed counselor how each piece moves and captures"),
      tick("Showed castling, and its four rules"),
      tick("Showed en passant captures"),
      tick("Showed pawn promotion"),
      tick("Showed check, and the ways to get out of it"),
      tick("Showed checkmate"),
    ],
  },
  "3.d": {
    prompt: "What could leave both players with no way to win?",
    fields: [
      grid(
        "Five ways a game can end in a draw (notes, optional)",
        n(5),
        [["What happens", 1]],
        1.5,
      ),
      tick("Showed counselor that you know all five"),
    ],
  },
  "4.a": {
    prompt:
      "Put your finger on any square. Which letter and which number name it?",
    fields: [
      {
        kind: "grid",
        label: "Score sheet for your demonstration (optional)",
        rows: n(10),
        rowHead: "Move",
        cols: [
          { name: "White", w: 1 },
          { name: "Black", w: 1 },
        ],
        lines: 1.3,
      },
      tick("Demonstrated scorekeeping in algebraic notation"),
    ],
  },
  "4.b": {
    prompt:
      "How many pieces are left in each part of the game? What is each player trying to do?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Opening", "Middle game", "Endgame"],
        [["What makes it different", 1]],
        2,
      ),
      discussed,
    ],
  },
  "4.c": {
    prompt: "Which of your pieces can't do much from where they start?",
    fields: [
      grid(
        "Four opening principles",
        n(4),
        [
          ["Principle", 1],
          ["Your explanation", 1.6],
        ],
        2,
      ),
      tick("Demonstrated the first five moves of the Ruy Lopez"),
      tick("Demonstrated the first five moves of the French Defense"),
      tick("Demonstrated the first five moves of the Queen's Gambit Declined"),
      tick("Demonstrated the first five moves of the Sicilian Defense"),
    ],
  },
  "4.d": {
    prompt: "In each one, which move lets the attack or trap work?",
    fields: [
      tick("Demonstrated Scholar's Mate on a chessboard"),
      tick("Demonstrated Fool's Mate"),
      tick("Demonstrated Légal Mate"),
      tick("Demonstrated the Fried Liver Attack"),
      tick("Demonstrated the Noah's Ark Trap"),
    ],
  },
  "5.a": {
    prompt:
      "Think of a game you played. When did you start to feel ahead or behind?",
    fields: [
      grid(
        "Four elements of chess strategy",
        n(4),
        [
          ["Element", 1],
          ["Your explanation", 2.2],
        ],
        2.4,
      ),
    ],
  },
  "5.b": {
    prompt: "What changes on the board when each one works?",
    fields: [
      grid(
        "Five chess tactics",
        n(5),
        [
          ["Tactic", 1],
          ["Your explanation", 2.2],
        ],
        2.4,
      ),
    ],
  },
  "5.c": {
    prompt:
      "Where on the board does the Black king have the fewest squares to go to?",
  },
  "5.c.1": {
    fields: [
      tick("Forced checkmate with the king and two rooks, White moving first"),
    ],
  },
  "5.c.2": {
    fields: [
      tick("Forced checkmate with the king and queen, White moving first"),
    ],
  },
  "5.c.3": {
    fields: [
      tick("Forced checkmate with the king and one rook, White moving first"),
    ],
  },
  "5.d": {
    prompt:
      "When the two kings face each other, who would rather not have to move?",
  },
  "5.d.1": {
    fields: [
      tick("With White to move: showed how White can force the promotion"),
    ],
  },
  "5.d.2": {
    fields: [tick("With Black to move: showed how Black can force a draw")],
  },
  "5.e": {
    prompt:
      "Which checks can you give? Which squares can the king still reach?",
    fields: [
      tick("Set up and solved five direct-mate problems from counselor"),
    ],
  },
  "6": {
    prompt:
      "If 20 players came for one day, could everyone play everyone else? What could you do instead?",
    fields: [
      grid(
        "How chess tournaments are run",
        [
          "Swiss system format",
          "Round robin format",
          "Pairings for each round",
          "Time controls",
          "Touch move",
          "Scoring",
          "Chess ratings",
        ],
        [["Your explanation", 1]],
        2.4,
      ),
    ],
  },
  "7.a": {
    prompt: "At what move did each game start to change?",
    fields: [
      {
        kind: "log",
        id: "Score sheets (7a; add a sheet for longer games)",
        label: "Score sheets (7a; add a sheet for longer games)",
        rows: n(45),
        rowHead: "Move",
        cols: Array.from({ length: 3 }, () => [
          { name: "White", w: 1 },
          { name: "Black", w: 1 },
        ]).flat(),
        groups: [
          ["Game 1", 2],
          ["Game 2", 2],
          ["Game 3", 2],
        ],
        lines: 1.6,
      },
      {
        kind: "grid",
        label: "What you might have done differently (7a, optional)",
        rows: ["Game 1", "Game 2", "Game 3"],
        cols: [
          { name: "You played White or Black", w: 0.7 },
          { name: "Notes for your talk", w: 2.2 },
        ],
        lines: 1.6,
      },
      tick(
        "Played at least three games with other Scouts and/or your counselor",
      ),
      tick("Replayed the games from your score sheets"),
      tick("Discussed how you might have played each game differently"),
    ],
  },
  "7.b": {
    prompt: "At what move did each game start to change?",
    fields: [
      box(
        "What you might have done differently in each game (7b, optional)",
        4,
      ),
      tick("Played in a scholastic (youth) chess tournament"),
      tick(
        "Replayed your games with counselor from your tournament score sheets",
      ),
      tick("Discussed how you might have played each game differently"),
    ],
  },
  "7.c": {
    prompt:
      "How many boards will you need, and how much time? Who plays whom in the first round?",
    fields: [
      box("Plan for your tournament (7c, optional)", 5),
      tick(
        "Organized and ran a chess tournament with at least four players, plus you",
      ),
      tick("Had each competitor play at least two games"),
    ],
  },
  "8.a": careers(undefined, "8a"),
  "8.b": hobby(),
};
export default plan;
