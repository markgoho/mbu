import {
  box,
  draw,
  grid,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

/** The Scout's notebook may be these pages or a separate one. */
const notebook = (what: string): string =>
  `Notebook page, or use a separate one: ${what}`;

const playtests = "Playtest record, or use a separate notebook";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Which game do you ask to play again? Which one did you stop playing, and when?",
    fields: [
      log(
        "Chart of your four games",
        [
          "Name of game",
          "Medium",
          "Player format",
          "Objectives",
          "Rules",
          "Resources",
          "Theme (if relevant)",
        ],
        [
          { name: "Game 1", w: 1 },
          { name: "Game 2", w: 1 },
          { name: "Game 3", w: 1 },
          { name: "Game 4", w: 1 },
        ],
        3.2,
      ),
      grid(
        "Notes for your talk (optional)",
        ["Game 1", "Game 2", "Game 3", "Game 4"],
        [
          ["Play experience", 1],
          ["What you enjoy", 1],
          ["What you dislike", 1],
        ],
        2.4,
      ),
      tick("Chose four games you have played, each from a different medium"),
      tick("Made the chart to compare and contrast the games"),
      tick(
        "Discussed the play experience, what you enjoy in each game, and what you dislike",
      ),
    ],
  },
  "1.b": {
    prompt: "Think of the best moment you had in a game. What made it so good?",
    fields: [
      grid(
        "Four types of play value",
        n(4),
        [
          ["Type", 0.9],
          ["Description", 1.6],
          ["Game built around it", 1],
        ],
        2,
      ),
      box("Other reasons people play games (optional)", 3),
      tick("Discussed other reasons people play games"),
    ],
  },
  "2": {
    prompt: "Which terms could you explain best with a game you know well?",
    fields: [
      grid(
        "Five game design terms",
        n(5),
        [
          ["Term", 0.9],
          ["Game", 0.9],
          ["How the term relates to the game", 1.8],
        ],
        2,
      ),
      tick("Discussed all five terms with counselor"),
    ],
  },
  "3": {
    prompt:
      "Look at a game's box, title screen or rule book. What marks or notices are printed there?",
    fields: [
      box("Intellectual property is", 2),
      {
        kind: "grid",
        label: "Types associated with the game design industry",
        rows: 4,
        cols: [
          { name: "Type", w: 1 },
          { name: "Description", w: 2.2 },
        ],
        lines: 1.6,
      },
      split(["How it is protected", "Why protection is necessary"], 4),
      split(["A licensed property is", "An example"], 2),
    ],
  },
  "4.a": {
    prompt: "How would you explain the game to someone who has never seen it?",
    fields: [
      line("Game you picked"),
      split(["Summary of the standard rules", "Standard objectives"], 4),
      tick("Played through the game normally"),
    ],
  },
  "4.b": {
    prompt: "What if there were more of something, less of it, or none at all?",
    fields: [
      {
        kind: "grid",
        label: "Your proposed changes (4b)",
        rows: ["1", "2", "3", "4 (optional)"],
        cols: [
          { name: "Change to a rule or objective", w: 1 },
          { name: "How you predict it will affect gameplay", w: 1.3 },
        ],
        lines: 2,
      },
    ],
  },
  "4.c": {
    prompt:
      "Watch faces as well as moves. When did players laugh, groan or slow down?",
    fields: [
      grid(
        "What you observed (for 4c and 4d)",
        n(3),
        [
          ["The one change", 0.9],
          ["Effect on players' actions", 1.2],
          ["Effect on their emotional experience", 1.2],
        ],
        3.2,
      ),
      tick(
        "Played the game with one rule or objective change, then repeated this with two other changes",
      ),
    ],
  },
  "4.d": {
    prompt: "Which result surprised you most?",
    fields: [
      box("How accurate your predictions were (optional)", 3),
      tick(
        "Explained how the changes affected the actions and experience of the players",
      ),
      tick("Discussed the accuracy of your predictions"),
    ],
  },
  "5": {
    fields: [
      tick("Recorded your work on requirement 5 in a game design notebook"),
    ],
  },
  "5.a": {
    prompt:
      "If you had one minute to tell a friend about your game, what would you say?",
    fields: [
      box(notebook("vision statement"), 5),
      grid(
        notebook("your game"),
        [
          "Medium",
          "Player format",
          "Objectives",
          "Theme",
          "Setting (if suitable)",
          "Story (if suitable)",
          "Characters (if suitable)",
        ],
        [["Your game", 1]],
        2,
      ),
    ],
  },
  "5.b": {
    prompt: "What feeling do you want players to have when the game ends?",
    fields: [box(notebook("why someone would want to play"), 4)],
  },
  "5.c": {
    prompt:
      "What may a player do on a turn, or at any moment? What may they never do?",
    fields: [
      {
        kind: "grid",
        label: notebook("preliminary list of rules"),
        rows: 8,
        cols: [{ name: "Rule", w: 1 }],
        lines: 1.5,
      },
      box(notebook("the resources in your game"), 3),
    ],
  },
  "5.d": {
    prompt: "What will players see, hold or move?",
    fields: [draw([notebook("drawings of the game elements")], 245)],
  },
  "6": {
    fields: [
      tick(
        "Got counselor's approval of your concept before you began creating the prototype",
      ),
    ],
  },
  "6.a": {
    prompt:
      "What is the quickest, roughest version that people could really play?",
    fields: [
      box(notebook("your prototype"), 6),
      tick("Prototyped your game from requirement 5"),
      tick(
        "If applicable: demonstrated to counselor that the rules and equipment address player safety",
      ),
      tick("Recorded your work in your game design notebook"),
    ],
  },
  "6.b": {
    prompt: "Where did players stop, argue or ask what to do?",
    fields: [
      log(
        playtests,
        ["6b", "6c, first time", "6c, second time", "More (optional)"],
        [
          { name: "Play experience compared with 5b (optional)", w: 1.2 },
          {
            name: "Unclear rules, holes, dead ends and exploits you corrected (optional)",
            w: 1.3,
          },
          { name: "Rule, mechanic or objective you changed", w: 1.2 },
          { name: "Why you made the change", w: 1.1 },
          { name: "Did it have the expected effect?", w: 1.1 },
        ],
        5,
      ),
      tick("Tested with as many other people as the player format needs"),
      tick("Compared the play experience to your descriptions from 5b"),
      tick(
        "Corrected any unclear rules, holes in the rules, dead ends and obvious rule exploits",
      ),
      tick(
        "Changed at least one rule, mechanic or objective, and described why",
      ),
      tick(
        "Played the game again and recorded whether the change had the expected effect",
      ),
    ],
  },
  "6.c": {
    fields: [
      { kind: "see", id: playtests },
      tick("Repeated all of 6b at least two more times"),
      tick("Recorded the results in your game design notebook"),
    ],
  },
  "7.a": {
    prompt:
      "You won't be there to answer questions. What would a new player ask first?",
    fields: [
      box("Instruction sheet, or use a separate one: game objectives", 3),
      box("Instruction sheet: how to set up the game", 5),
      box(
        "Instruction sheet: how to play, with all the information needed",
        13,
      ),
      box("Instruction sheet: how to end the game", 3),
    ],
  },
  "7.b": {
    prompt: "What did they do that you did not expect?",
    fields: [
      box(notebook("the players' feedback"), 7),
      tick(
        "Shared the prototype with a group that had not played it or witnessed a playtest",
      ),
      tick("Provided your instruction sheet(s) and any physical components"),
      tick("Watched them play without giving them instruction"),
      tick("Recorded their feedback in your game design notebook"),
    ],
  },
  "7.c": {
    prompt:
      "What would you tell someone who is about to design their first game?",
    fields: [
      split(
        [
          "Player reactions (optional)",
          "What you learned about the game design process (optional)",
        ],
        4,
      ),
      split(
        ["What you like most about your game", "Change or changes you suggest"],
        4,
      ),
      tick("Shared your game design notebook with counselor"),
      tick("Discussed the player reactions and what you learned"),
    ],
  },
  "8.a": {
    prompt: "What would you like to know about how a favorite game was made?",
    fields: [
      tick("Got parent or guardian's permission and counselor's approval (8a)"),
      line("The professional's job (8a, optional)"),
      split(
        [
          "What they told you about their job (optional)",
          "How it fits into the overall development process (optional)",
        ],
        6,
      ),
      tick("Visited with the professional and asked about both"),
    ],
  },
  "8.b": {
    prompt: "What would you want to learn first in a game design class?",
    fields: [
      box("Skills they emphasize in the classroom (8b, optional)", 6),
      tick(
        "Met with a professional in game development education and discussed the skills they emphasize",
      ),
    ],
  },
};
export default plan;
