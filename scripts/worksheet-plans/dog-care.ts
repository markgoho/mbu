import {
  box,
  draw,
  grid,
  hobby,
  line,
  log,
  split,
  talk,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "What could a wild animal and a person each gain by staying close?",
    fields: [talk("where dogs came from, and how they became tame", 3)],
  },
  "1.b": {
    prompt:
      "Which groups were bred for a job? Which were bred for something else?",
    fields: [
      grid(
        "The seven major groups",
        Array<string>(7).fill(""),
        [
          ["Group", 1],
          ["Common characteristics", 2.4],
        ],
        2,
      ),
    ],
  },
  "1.c": {
    prompt: "Which dogs have you met or seen in pictures? What stood out?",
    fields: [
      {
        kind: "pick",
        items: [
          "Seven breeds, one from each major group",
          "Short history of one breed",
        ],
      },
      box("Your seven breeds and their characteristics, or your history", 13),
    ],
  },
  "2": {
    prompt: "Start at the nose and work back to the tail. What do you pass?",
    fields: [
      draw(["Sketch, if you don't use a dog or another sketch"], 90),
      grid(
        "Names of the parts (optional record)",
        Array<string>(5).fill(""),
        [
          ["Body part", 1],
          ["Body part", 1],
        ],
        1.4,
      ),
      tick("Pointed out at least 10 body parts and gave each correct name"),
    ],
  },
  "3.a": {
    prompt: "What would be hard for the dog, or for you, without each one?",
    fields: [
      split(
        ["House-training", "Obedience training", "Socialization training"],
        6,
      ),
    ],
  },
  "3.b": {
    prompt: "What does a dog need from its owner? What do the neighbors need?",
    fields: [box("Responsible pet ownership means", 5)],
  },
  "3.c": {
    prompt: "Picture a dog in one family's home on a busy day. What matters?",
    fields: [split(["Temperament", "Other issues"], 6)],
  },
  "4": {
    prompt: "What time of day could you fill in your log so you don't forget?",
    fields: [
      log(
        "Daily dog care log",
        62,
        [
          { name: "Date", w: 0.7, short: true },
          { name: "Feeding times", w: 1.1 },
          { name: "Type of food", w: 1.2 },
          { name: "Amount fed", w: 0.9 },
          { name: "Exercise periods", w: 1.5 },
          { name: "Training", w: 1.7 },
        ],
        1.5,
      ),
      log(
        "Weekly dog care log",
        9,
        [
          { name: "Week starting", w: 0.8, short: true },
          { name: "Body weight", w: 0.8, short: true },
          { name: "Grooming", w: 1.3 },
          { name: "Bathing", w: 1.1 },
          { name: "Veterinary care, if necessary", w: 1.5 },
          { name: "What you paid for (optional)", w: 1.4 },
          { name: "Cost", w: 0.7, short: true },
        ],
        2.6,
      ),
      box("Your dog's housing or shelter", 4),
      tick("Kept and cared for your dog for two months"),
    ],
  },
  "5": {
    prompt: "How does a dog find out that it did the right thing?",
    fields: [
      box("The correct way to obedience train a dog", 6),
      box("Equipment you would need", 3),
      {
        kind: "pick",
        items: [
          "Come",
          "Sit",
          "Down",
          "Heel",
          "Stay",
          "Fetch",
          "Get it",
          "Drop it",
        ],
      },
      tick("Showed any three of these commands with your dog"),
    ],
  },
  "6.a": {
    prompt: "What would you ask a veterinarian about a new puppy?",
    fields: [
      {
        kind: "grid",
        label: "Vaccination schedule in your area (optional)",
        rows: 8,
        cols: [
          { name: "Age of the dog", w: 1 },
          { name: "Vaccinations", w: 2.4 },
        ],
        lines: 1.5,
      },
      discussed,
    ],
  },
  "6.b": {
    prompt: "How does each one get onto or into a dog?",
    fields: [
      grid(
        "Control methods in your area (optional)",
        ["Fleas", "Ticks", "Heartworms", "Intestinal parasites (worms)"],
        [
          ["For a puppy", 1],
          ["For an adult dog", 1],
        ],
        2.8,
      ),
      discussed,
    ],
  },
  "6.c": {
    prompt: "How could a sore mouth change a dog's day?",
    fields: [split(["Why dental care matters", "Why brushing matters"], 5)],
  },
  "6.d": {
    prompt: "What might you notice while you brush a dog?",
    fields: [
      split(["Coat: benefits (optional)", "Nails: benefits (optional)"], 5),
      discussed,
    ],
  },
  "6.e": {
    prompt: "How is a dog's day different in your hottest and coldest months?",
    fields: [talk("seasonal conditions where you live", 5)],
  },
  "6.f": {
    prompt: "What would you want to ask a veterinarian before you decide?",
    fields: [
      split(["Considerations (optional)", "Advantages (optional)"], 5),
      discussed,
    ],
  },
  "7.a": {
    prompt: "How might a hurt dog feel when someone reaches for it?",
    fields: [box("Precautions", 5)],
  },
  "7.b": { fields: [tick("Showed how to put on an emergency muzzle")] },
  "7.c": {
    prompt: "What would you want to do first, and what comes after that?",
    fields: [split(["How to treat wounds", "First aid for a dog bite"], 7)],
  },
  "7.d": {
    fields: [
      tick("Showed how to put on a simple dressing"),
      tick("Showed how to bandage the foot, body or head of your dog"),
    ],
  },
  "7.e": {
    prompt: "What could hurt you, or the dog, before help comes?",
    fields: [box("What to do", 6)],
  },
  "7.f": {
    prompt: "Look back at 7a to 7e. What would you have needed?",
    fields: [
      grid(
        "First-aid kit",
        Array<string>(8).fill(""),
        [
          ["Item", 1],
          ["Item", 1],
        ],
        1.4,
      ),
    ],
  },
  "7.g": {
    prompt: "What can a veterinarian find out that you can't at home?",
    fields: [box("The dangers", 4)],
  },
  "7.h": {
    prompt: "Which of these have you heard of? Start with that one.",
    fields: [
      log(
        "Four dog diseases: notes for your talk (optional)",
        ["Rabies", "Parvovirus", "Distemper", "Heartworms"],
        [
          { name: "Cause", w: 1 },
          { name: "How it spreads", w: 1.2 },
          { name: "Signs and symptoms", w: 1.4 },
          { name: "How to prevent it", w: 1.2 },
        ],
        5.5,
      ),
      discussed,
    ],
  },
  "8": {
    prompt: "What did you see, hear or smell first? What surprised you?",
    fields: [
      line("Veterinary hospital or animal shelter you visited"),
      box("Your report", 11),
      tick("Visited the hospital or shelter"),
      tick("Gave the report to counselor"),
    ],
  },
  "9": {
    prompt: "Where does your community post its rules? Who could you ask?",
    fields: [
      {
        kind: "grid",
        label: "Laws and ordinances involving dogs in your community",
        rows: 5,
        cols: [
          { name: "Law or ordinance", w: 1 },
          { name: "What it says", w: 2 },
        ],
        lines: 2.2,
      },
      discussed,
    ],
  },
  "10.a": threeCareers(),
  "10.b": hobby(
    "Personal hobby and/or healthy lifestyle",
    "Additional training required",
  ),
};
export default plan;
