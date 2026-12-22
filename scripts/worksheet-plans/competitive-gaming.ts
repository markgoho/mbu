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

const discussed = tick("Discussed with counselor");
const shared = tick("Shared what you learned with counselor");
const twoWeeks = "Two-week log (3b-3d; for counselor and family)";
const seeTwoWeeks: PlanField = { kind: "see", id: twoWeeks };

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "What did people play games on in each decade? What could they do that they couldn't do before?",
    fields: [
      {
        kind: "grid",
        label: "Timeline of video gaming",
        rowHead: "Decade",
        rows: [
          "1950s (from 1958)",
          "1960s",
          "1970s",
          "1980s",
          "1990s",
          "2000s",
          "2010s",
          "2020s",
        ],
        cols: [
          { name: "Year", w: 0.5, short: true },
          { name: "Significant event", w: 2.4 },
        ],
        lines: 2.2,
      },
    ],
  },
  "1.b": {
    prompt:
      "Think of two games that feel very different. What do you do most of the time in each?",
    fields: [
      grid(
        "Five major video game genres",
        n(5),
        [
          ["Genre", 1],
          ["Definition", 2],
          ["Example", 1],
        ],
        2,
      ),
    ],
  },
  "1.c": {
    prompt:
      "How is a school basketball game different from shooting hoops with a friend?",
    fields: [
      box("The difference between video gaming and esports", 4),
      grid(
        "Organized competition in esports (use the rows you need)",
        ["Teams", "Tournaments", "Rules", "Coaching", "Spectatorship"],
        [["How esports uses it", 1]],
        1.5,
      ),
      line("Game played both casually and in esports", "Second game"),
    ],
  },
  "1.d": {
    prompt: "What had to exist before thousands of people could watch a match?",
    fields: [
      grid(
        "Five major moments in esports since 1990",
        n(5),
        [
          ["Moment and year", 1],
          ["What it was, and how it shaped competitive gaming", 2.2],
        ],
        2.6,
      ),
      tick(
        "Included key tournaments, technological advances and organizations",
      ),
      discussed,
    ],
  },
  "2": {
    fields: [
      tick(
        'Viewed the "Digital Safety" video, with parent or guardian\'s permission',
      ),
    ],
  },
  "2.a": {
    prompt:
      "How can you tell when a joke has stopped being fun for the other person?",
    fields: [
      box('"Toxicity in gaming" means', 3),
      box("A real or hypothetical example (no names or usernames)", 4),
      box("How the Scout Oath and Law could help to prevent or resolve it", 5),
    ],
  },
  "2.b": {
    prompt:
      "What helps you stay calm? Who can you go to if something online bothers you?",
    fields: [
      grid(
        "Five strategies for negative online experiences",
        n(5),
        [
          ["Strategy", 1.2],
          ["Point of the Scout Oath or Law", 0.9],
          ["How the strategy reflects it", 1.4],
        ],
        2.2,
      ),
    ],
  },
  "2.c": {
    prompt:
      "What do you and your parent or guardian look at when you choose a game?",
    fields: [
      {
        kind: "grid",
        label: "The ESRB rating system",
        rows: 7,
        cols: [
          { name: "Rating", w: 1 },
          { name: "What it means", w: 2.4 },
        ],
        lines: 1.1,
      },
      {
        kind: "grid",
        label: "Video games you own (2c)",
        rows: 8,
        cols: [
          { name: "Game", w: 1.6 },
          { name: "ESRB rating, if it has one", w: 1 },
          { name: "How it compares to your age group", w: 1.4 },
        ],
        lines: 1.5,
      },
      box("Whether you agree with the ESRB descriptions, and why", 4),
    ],
  },
  "2.d": {
    prompt: "What did another player do that made a game more fun for you?",
    fields: [
      grid(
        "Five ways to create a positive environment",
        n(5),
        [["For yourself and others", 1]],
        1.6,
      ),
      tick("Demonstrated one of these with your troop, patrol or family"),
    ],
  },
  "3.a": {
    prompt: "Who wrote each article? How do they know what they say is true?",
    fields: [
      grid(
        "Four credible articles (optional)",
        ["Positive 1", "Positive 2", "Negative 1", "Negative 2"],
        [
          ["Title and source", 1],
          ["Main points", 1.5],
        ],
        2.4,
      ),
      {
        kind: "grid",
        label: "Chart: where the articles agree or disagree (3a)",
        rows: 5,
        cols: [
          { name: "Topic", w: 0.8 },
          { name: "Where they agree", w: 1.2 },
          { name: "Where they disagree", w: 1.2 },
        ],
        lines: 2.4,
      },
      tick(
        "Read two credible articles on positive aspects and two on negative aspects",
      ),
    ],
  },
  "3.b": {
    prompt: "Before you start, guess: how much do you play on a normal day?",
    fields: [
      log(
        twoWeeks,
        n(14).map(day => `Day ${day}`),
        [
          { name: "Date", w: 0.7, short: true },
          { name: "Gaming time", w: 0.9, short: true },
          { name: "Physical activity", w: 2 },
          { name: "Time active (moderate to vigorous)", w: 1.4, short: true },
          { name: "Hours of sleep", w: 0.9, short: true },
        ],
      ),
      box(
        "Summary of your gaming results (3b; share only with counselor and family)",
        5,
      ),
    ],
  },
  "3.c": {
    prompt: "Which activities made you breathe harder?",
    fields: [
      seeTwoWeeks,
      box(
        "How your activity compares to the CDC recommendation (3c; share only with counselor and family)",
        5,
      ),
    ],
  },
  "3.d": {
    prompt: "When did you feel most rested? How long had you slept?",
    fields: [
      seeTwoWeeks,
      box(
        "How your sleep compares to the CDC recommendation (3d; share only with counselor and family)",
        5,
      ),
    ],
  },
  "3.e": {
    prompt:
      "What has to fit in each day already? Who needs to agree on the gaming time?",
    fields: [
      {
        kind: "grid",
        label: "One-week balanced schedule (3e)",
        rows: 7,
        cols: [
          { name: "Day", w: 0.7 },
          { name: "Healthy sleep", w: 1 },
          { name: "Physical activity", w: 1.2 },
          { name: "Agreed-upon gaming time", w: 1 },
          { name: "Other plans (optional)", w: 1.1 },
        ],
        lines: 2,
      },
      tick("Followed this schedule for one week"),
      box(
        "Summary of your results (3e; share only with counselor and family)",
        4,
      ),
    ],
  },
  "4.a": {
    prompt:
      "What can you do online that you can't do alone? What could go wrong?",
    fields: [split(["Benefits of gaming online", "Risks of gaming online"], 7)],
  },
  "4.b": {
    prompt:
      "What would you tell a younger player before their first online game?",
    fields: [
      grid(
        "Ten ways to stay safe",
        n(10),
        [["When playing video games online", 1]],
        1.6,
      ),
    ],
  },
  "4.c": {
    prompt: "What will a new player need to know first?",
    fields: [
      line("Game you played"),
      tick("Played with your parent or guardian for at least 30 minutes"),
      tick("Demonstrated how to use privacy and safety settings"),
      tick("Explained what you enjoy about the game"),
      tick("Let them play for part of the session"),
    ],
  },
  "4.d": {
    prompt:
      "Who do you already know in person that your parent or guardian is happy for you to play with?",
    fields: [
      line("Game you played (no usernames)"),
      tick(
        "Played an online or local multiplayer game with another Scout, friend or community member, in a cooperative or team-based setting",
      ),
      tick(
        "Demonstrated positive communication, teamwork and sportsmanship during play",
      ),
      split(
        [
          "How cooperation and communication influenced your team's performance",
          "How they influenced your enjoyment of the game",
        ],
        5,
      ),
      tick("Reviewed the experience with counselor"),
    ],
  },
  "5.a": {
    prompt: "What would you have to choose, buy or set up for each one?",
    fields: [
      box("The difference between console gaming and PC gaming", 4),
      grid(
        "Advantages and disadvantages (5a)",
        ["Console gaming", "PC gaming"],
        [
          ["Advantages", 1],
          ["Disadvantages", 1],
        ],
        5,
      ),
    ],
  },
  "5.b": {
    prompt:
      "Which game is right for your age and OK with your parent or guardian? What do your hands do differently on each platform?",
    fields: [
      line("Game", "First platform", "Second platform"),
      grid(
        "The same game on two platforms (5b)",
        ["Gameplay", "Performance"],
        [
          ["Similarities", 1],
          ["Differences", 1],
        ],
        3.5,
      ),
      tick("Played the same game on at least two different platforms"),
    ],
  },
  "5.c": {
    prompt:
      "This is a design, so nothing has to be bought. What would you want this PC to do best?",
    fields: [
      tick("Visited a PC builder website"),
      grid(
        "Parts list for your ideal gaming PC (5c)",
        [
          "CPU",
          "Motherboard",
          "RAM",
          "Hard drive",
          "Power supply",
          "Graphics card",
          "Fans",
          "Case",
        ],
        [
          ["Part you selected", 1.3],
          ["Why you chose it (optional)", 1.3],
        ],
        1.8,
      ),
      discussed,
    ],
  },
  "6.a": {
    prompt: "What is one thing you wish you had known when you started?",
    fields: [
      box("Plan for your lesson (6a, optional)", 6),
      tick(
        "Taught your troop, patrol, or a group of younger Scouts or family members about online gaming safety or digital citizenship",
      ),
    ],
  },
  "6.b": {
    prompt:
      "Which event is right for your age and OK with your parent or guardian? You can just watch; there is no need to join the chat.",
    fields: [
      line("Live-streamed esports event"),
      grid(
        "Your notes (6b)",
        [
          "How the broadcast team presents the event",
          "How players communicate",
          "How the audience interacts digitally",
        ],
        [["What you noticed", 1]],
        2.2,
      ),
      box(
        "What you learned about structure and presentation (6b, optional)",
        3,
      ),
      tick("Attended or viewed the event online"),
      shared,
    ],
  },
  "6.c": {
    prompt: "How would it feel to play with a crowd watching?",
    fields: [
      line("Tournament, convention or community event"),
      split(
        [
          "Atmosphere of live esports events (6c, optional)",
          "How it changed your understanding of playing in front of an audience (6c, optional)",
        ],
        4,
      ),
      tick(
        "Attended the event with another Scout, troop member or family member",
      ),
      tick("It included a competitive gaming activity or demonstration"),
      shared,
    ],
  },
  "7.a": {
    prompt: "What would matter to you at a college besides the games?",
    fields: [
      grid(
        "Two colleges with varsity esports programs",
        [
          "College",
          "Gaming scholarships: availability and amount",
          "Gaming or IT-related degrees",
          "Games the team plays",
          "League or association",
        ],
        [
          ["College 1", 1],
          ["College 2", 1],
        ],
        2,
      ),
    ],
  },
  "7.b": {
    prompt:
      "When you watch a match or play a game, whose work can you see or hear?",
    fields: [
      grid(
        "Three gaming-adjacent careers (7b)",
        [
          "Career",
          "Main responsibilities",
          "Education or training",
          "How it helps gaming or esports succeed",
        ],
        [
          ["Career 1", 1],
          ["Career 2", 1],
          ["Career 3", 1],
        ],
        3.1,
      ),
    ],
  },
  "7.c": {
    prompt:
      "Which job titles make you curious? You are only reading, so there is no need to sign up or apply.",
    fields: [
      line("Game publisher"),
      grid(
        "Three jobs that interest you (7c)",
        ["Job", "Required education", "Skills", "Experience"],
        [
          ["Job 1", 1],
          ["Job 2", 1],
          ["Job 3", 1],
        ],
        3.6,
      ),
    ],
  },
};
export default plan;
