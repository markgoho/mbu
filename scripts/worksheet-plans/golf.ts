import {
  box,
  careers,
  grid,
  hobby,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

const showed = tick("Showed");

/** The same requirement in both options; the labels say which one it is. */

const lifestyle = (sport: string): PlanEntry => ({
  prompt: "How do you feel after a few hours outdoors with friends?",
  fields: [split([`${sport}: mentally`, `${sport}: physically`], 4)],
});

const exercisePlan = (sport: string): PlanEntry => ({
  prompt: "Which parts of you move when you make a long shot?",
  fields: [
    box(`How a ${sport.toLowerCase()} exercise plan can help you`, 4),
    line("First exercise (optional)", "Second exercise (optional)"),
    tick("Showed two exercises that would help improve your game"),
  ],
});

const plan: WorksheetPlan = {
  "1": {
    prompt: "Picture a busy course. What is moving, and who might not see it?",
    fields: [
      talk("safety on the golf course", 3),
      grid(
        "First aid notes to practice from (optional)",
        [
          "Lightning",
          "Heat reactions",
          "Sunburn",
          "Dehydration",
          "Blisters",
          "Animal or bug bites",
          "Poison ivy exposure",
          "Sprains",
          "Strains",
        ],
        [["First aid", 1]],
        1.6,
      ),
      tick("Showed that you know first aid for each"),
    ],
  },
  "2": { optionPages: true },
  // Option A: Traditional Golf
  "2.a.1": { fields: [tick("Studied the USGA Rules of Golf now in use")] },
  "2.a.1.a": {
    prompt: "What would you want the group behind you to do, or not do?",
    fields: [
      grid(
        "Three categories of golf etiquette",
        n(3),
        [
          ["Category", 1],
          ["What it asks of a golfer", 2],
        ],
        2.2,
      ),
    ],
  },
  "2.a.1.b": {
    fields: [
      tick("Demonstrated that you understand the definitions of golf terms"),
    ],
  },
  "2.a.1.c": {
    fields: [tick("Showed that you understand the Rules of Amateur Status")],
  },
  "2.a.2": {
    prompt: "How could a beginner and an expert have a close match?",
    fields: [box("The World Handicap System", 5)],
  },
  "2.a.3.a": {
    prompt: "What could people have used for a ball and a club long ago?",
    fields: [box("Early history of golf", 5)],
  },
  "2.a.3.b": {
    prompt: "Where would the first American golfers have found room to play?",
    fields: [box("Golf's early years in the United States", 5)],
  },
  "2.a.3.c": {
    prompt: "What would you ask this golfer if you met?",
    fields: [line("Top golfer you chose"), box("Accomplishments", 4)],
  },
  "2.a.4.a": lifestyle("Golf"),
  "2.a.4.b": exercisePlan("Golf"),
  "2.a.5": { each: [showed] },
  "2.a.5.a": {
    fields: [
      tick("Showed the proper grip"),
      tick("Showed the proper stance"),
      tick("Showed the proper posture"),
      tick("Showed the key fundamentals of a good swing"),
    ],
  },
  "2.a.5.f": {
    fields: [
      tick("Showed the approach shot"),
      tick("Showed the chip-and-run shot"),
      tick("Showed the pitch shot"),
    ],
  },
  "2.a.6": {
    fields: [
      tick("Played two or more nine-hole rounds, or one 18-hole round"),
      tick(
        "Played with a golfer about your age, and with counselor or an approved adult",
      ),
    ],
  },
  "2.a.6.a": { fields: [tick("Followed the Rules of Golf")] },
  "2.a.6.b": { fields: [tick("Practiced good golf etiquette")] },
  "2.a.6.c": {
    fields: [
      tick(
        "Showed respect to fellow golfers and any committee, sponsor and gallery",
      ),
    ],
  },
  "2.b.1.a": {
    prompt: "Before a throw, who could get hurt, and who could be distracted?",
    fields: [
      {
        kind: "grid",
        label: "Courtesy rules (Rule 812)",
        rows: 6,
        cols: [{ name: "What the rule says", w: 1 }],
        lines: 1.8,
      },
    ],
  },
  "2.b.1.b": {
    prompt: "Besides counting throws, what might a scorekeeper have to do?",
    fields: [
      {
        kind: "grid",
        label: "Scoring rules (Rule 808)",
        rows: 7,
        cols: [{ name: "What the rule says", w: 1 }],
        lines: 1.8,
      },
    ],
  },
  "2.b.2": {
    prompt: "What would you want the group ahead of you to do?",
    fields: [box("Your understanding of the PDGA Disc Golfer's Code", 6)],
  },
  "2.b.3.a": {
    fields: [
      tick("Told about both (your answer in Option B, number 2, fits here)"),
    ],
  },
  "2.b.3.b": {
    prompt:
      "What would a throwing game need so people everywhere could play it?",
    fields: [talk("Ed Headrick's contributions to disc golf", 3)],
  },
  "2.b.3.c": {
    prompt:
      "Compare a toy flying disc with a golf disc, or pictures of them. What is different?",
    fields: [box("How disc design evolved", 4)],
  },
  "2.b.3.d": {
    prompt: "What would you ask this disc golfer if you met?",
    fields: [line("Top disc golfer you chose"), box("Accomplishments", 4)],
  },
  "2.b.4.a": lifestyle("Disc golf"),
  "2.b.4.b": exercisePlan("Disc golf"),
  "2.b.5": { each: [showed] },
  "2.b.5.j": {
    fields: [
      tick("Showed the putting motion"),
      tick("Showed the follow through"),
    ],
  },
  "2.b.6": {
    fields: [
      tick("Played at least 18 holes of disc golf"),
      tick(
        "Played with a disc golfer about your age, and with counselor or an approved adult",
      ),
    ],
  },
  "2.b.6.a": { fields: [tick("Followed the PDGA rules")] },
  "2.b.6.b": { fields: [tick("Practiced good disc golf etiquette")] },
  "2.b.6.c": {
    fields: [
      tick("Showed respect to fellow disc golfers and others in the park"),
      tick("Showed respect to any wildlife, trees and plants there"),
    ],
  },
  "3.a": careers(undefined, "3a"),
  "3.b": hobby(),
};
export default plan;
