import {
  box,
  draw,
  grid,
  line,
  log,
  n,
  split,
  talk,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const SPORTS = ["First sport", "Second sport"];

const seasonChart = (sport: string): PlanField =>
  log(
    `${sport}: training and practice chart`,
    n(14).map(i => (i === "14" ? "Extra week" : `Week ${i}`)),
    [
      { name: "Dates", w: 0.7 },
      { name: "Training", w: 1.7 },
      { name: "Practice", w: 1.7 },
      { name: "Development: what got better or changed", w: 1.7 },
    ],
    3.2,
  );

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a game from warm-up to going home. When could someone get hurt?",
    fields: [
      {
        kind: "grid",
        label: "Most likely risks",
        rows: 5,
        cols: [
          { name: "Risk", w: 1 },
          { name: "Anticipate and prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 2.8,
      },
    ],
  },
  "1.b": {
    prompt: "For which of these would you get medical help first?",
    fields: [
      grid(
        "Notes to practice from (optional)",
        [
          "Sprains",
          "Strains",
          "Muscle cramps",
          "Contusions",
          "Abrasions",
          "Blisters",
          "Dehydration",
          "Heat reactions",
          "Fractures",
          "Injured teeth",
          "Head injuries",
          "Neck injuries",
          "Back injuries",
          "Concussions",
        ],
        [["First aid or treatment", 1]],
        1.6,
      ),
      tick("Showed that you know the first aid or treatment for all of these"),
    ],
  },
  "2.a": {
    prompt:
      "What could a doctor find before a season that you wouldn't notice?",
    fields: [box("", 3)],
  },
  "2.b": {
    prompt: "Which habit of yours would you still want when you are 60?",
    fields: [
      box("Why good health habits matter for life", 4),
      grid(
        "Harmful substances",
        ["Tobacco products", "Alcohol", "Other harmful substances"],
        [
          ["Effect on health", 1],
          ["Effect on sports performance", 1],
        ],
        2.6,
      ),
    ],
  },
  "2.c": {
    prompt: "What does your body do with the food you eat before a game?",
    fields: [box("", 3)],
  },
  "3.a": {
    prompt: "How do your muscles feel in the first minute? In the last?",
    fields: [
      split(["Warming up (optional)", "Cooling down (optional)"], 4),
      discussed,
    ],
  },
  "3.b": {
    prompt: "Which muscles does a sport you like use most?",
    fields: [talk("why weight training is important", 3)],
  },
  "3.c": {
    prompt:
      "Compare a high school team with a major league team. What is different for the players?",
    fields: [
      split(
        [
          "What an amateur athlete is (optional)",
          "How amateurs and professionals differ (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },
  "3.d": {
    prompt: "Who do you like having on your team? What do they do?",
    fields: [
      split(
        [
          "Attributes of a good sport (optional)",
          "Why sportsmanship is important (optional)",
        ],
        4,
      ),
      split(
        [
          "Traits of a good team leader (optional)",
          "Traits of a good player (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },
  "4": {
    prompt:
      "Which two could you play for a whole season? When does each season start?",
    fields: [
      line(...SPORTS),
      box(
        "How you will complete 5(a) through 5(h) for each sport (optional)",
        3,
      ),
      tick("Discussed the plan for both sports with counselor"),
      tick(
        "If a sport is not on the list: counselor approved it before you started",
      ),
    ],
  },
  "5.a": {
    prompt: "What would you like to be able to do by the last game?",
    fields: [
      {
        kind: "grid",
        label: "Your training program",
        rows: 6,
        cols: [
          { name: "Exercise or drill", w: 1.3 },
          { name: "How much and how often", w: 1.1 },
          { name: "Which sport it helps (optional)", w: 1 },
        ],
        lines: 1.8,
      },
      tick("Established the program with guidance from counselor"),
      tick("Followed it for the whole season or for three months"),
    ],
  },
  "5.b": {
    prompt: "What could you write down in one minute after each practice?",
    fields: [
      ...SPORTS.map(seasonChart),
      tick(
        "Documented your training, practice and development on these charts or your own system",
      ),
    ],
  },
  "5.c": {
    fields: SPORTS.map(sport =>
      tick(
        `${sport}: demonstrated technique that is effective and avoids injury`,
      ),
    ),
  },
  "5.d": {
    prompt: "Picture a player from head to toe. What is each thing for?",
    fields: [
      grid(
        "Equipment for each sport",
        SPORTS,
        [
          ["Equipment", 1.1],
          ["Protective equipment", 1],
          ["Specialized clothing", 1],
        ],
        6,
      ),
    ],
  },
  "5.e": {
    prompt: "What do good players do that no rule makes them do?",
    fields: [
      grid(
        "Rules and etiquette",
        SPORTS,
        [
          ["Rules", 1.5],
          ["Proper etiquette", 1],
        ],
        8,
      ),
    ],
  },
  "5.f": {
    prompt: "Where does play start? Which lines matter most?",
    fields: [
      draw(
        SPORTS.map(sport => `${sport}: playing area`),
        200,
      ),
      ...SPORTS.map(sport => tick(`${sport}: explained the diagram`)),
    ],
  },
  "5.g": {
    fields: [
      ...SPORTS.map((sport): PlanField => ({
        kind: "grid",
        label: `${sport}: officiated, scored contests (optional record)`,
        rows: n(4),
        cols: [
          { name: "Date", w: 0.6, short: true },
          { name: "Game, meet or contest", w: 1.8 },
          { name: "Score or result", w: 1 },
        ],
        lines: 1.4,
      })),
      ...SPORTS.map(sport =>
        tick(
          `${sport}: took part for one season or three months, with regular practice sessions`,
        ),
      ),
      ...SPORTS.map(sport =>
        tick(
          `${sport}: competed in at least four structured, officiated, scored contests against other competitive individuals or organized teams`,
        ),
      ),
    ],
  },
  "5.h": {
    prompt: "Compare your first week with your last. What surprises you?",
    fields: [
      tick(
        "Shared your completed chart with counselor at the end of the season",
      ),
      split(
        [
          "How the sports affected you mentally (optional)",
          "How they affected you physically (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },
  "6.a": threeCareers(),
  "6.b": {
    prompt: "Which part of a sport would you still enjoy without a team?",
    fields: [
      line("Hobby or healthy lifestyle"),
      box("How you might use your skills and knowledge", 3),
      split(["Additional training", "Expenses", "Organizations"], 5),
      talk("what you learned, and your short-term and long-term goals"),
    ],
  },
};
export default plan;
