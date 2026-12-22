import {
  box,
  draw,
  grid,
  line,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Think of a business that started not long ago. What is different because someone started it?",
    fields: [
      box("Entrepreneurship, in your own words", 3),
      box("How entrepreneurs impact the U.S. economy", 6),
    ],
  },
  "2": {
    prompt:
      "Which of these have you used at school or in Scouting? What could go wrong in a business without them?",
    fields: [
      grid(
        "Skills for an entrepreneur",
        [
          "Communication",
          "Planning",
          "Organization",
          "Problem solving",
          "Decision making",
          "Basic math",
          "Adaptability",
          "Technical and social skills",
          "Teamwork",
          "Leadership",
        ],
        [["Why good skills in this area are important", 1]],
        2,
      ),
    ],
  },
  "3": {
    prompt:
      "How could a parent, guardian or counselor help you find someone who started a business?",
    fields: [
      line("Type of business"),
      grid(
        "What you learned (leave out anything the person wants kept private)",
        [
          "Educational background",
          "Early work experiences",
          "Where the idea came from",
          "What was involved in starting the business",
          "How the capital was raised (no amounts)",
          "Examples of successes",
          "Examples of challenges",
          "How the business is doing now, if applicable",
        ],
        [["Answer", 1]],
        2.4,
      ),
      tick("Interviewed a person who has started a business"),
      tick("Discussed what you learned with counselor"),
    ],
  },
  "4": {
    prompt:
      "What job do people keep putting off? What is hard to find where you live?",
    fields: [
      split(["As many ideas as you can think of", "More of your ideas"], 8),
      line("Best opportunity 1", "Best opportunity 2", "Best opportunity 3"),
      line("The one you chose"),
      split(["Why you selected it", "Why you feel it can be successful"], 6),
    ],
  },
  "5.a.1": {
    prompt: "How would you describe it to someone who has never seen it?",
    fields: [box("Product or service", 5)],
  },
  "5.a.2": {
    prompt: "How would you know after three months that it was going well?",
    fields: [box("Goals for your business", 4)],
  },
  "5.a.3": {
    prompt:
      "How long does it take to make one, or to do the job once? How much time do you have?",
    fields: [box("How you can make or do enough to meet your goals", 5)],
  },
  "5.a.4": {
    prompt:
      "If something went wrong, who could be hurt? What could be damaged?",
    fields: [
      {
        kind: "grid",
        label: "Potential liability risks",
        rows: 4,
        cols: [
          { name: "Risk", w: 1 },
          { name: "Description", w: 2.2 },
        ],
        lines: 1.8,
      },
    ],
  },
  "5.a.5": {
    prompt:
      "Which government office where you live would know? Who can help you look it up?",
    fields: [box("Type of license you might need, if any", 3)],
  },
  "5.b.1": {
    prompt: "Who has the problem that your product or service solves?",
    fields: [box("Types of people who would buy it (no names)", 4)],
  },
  "5.b.2": {
    prompt: "If your business did not exist, what would your customers do?",
    fields: [
      {
        kind: "grid",
        label: "Your business's competitors",
        rows: 4,
        cols: [
          { name: "Competitor", w: 1 },
          { name: "Strengths", w: 1.3 },
          { name: "Weaknesses", w: 1.3 },
        ],
        lines: 2.4,
      },
    ],
  },
  "5.b.3": {
    prompt: "Why would a customer pick yours over the others in your table?",
    fields: [box("What makes it unique", 4)],
  },
  "5.c.1": {
    prompt:
      "What must you have before your first sale? Which of those things could you borrow?",
    fields: [
      {
        kind: "grid",
        label: "What you will need to pay for before you start (optional)",
        rows: 6,
        cols: [
          { name: "Item", w: 2.4 },
          { name: "Cost", w: 1, short: true },
        ],
        lines: 1.5,
      },
      line("Total you will need to start (5c1)"),
      box("How you will obtain the money (leave out family finances)", 3),
    ],
  },
  "5.c.2": {
    prompt:
      "What do you use up each time? What other costs must your sales cover? What do others charge?",
    fields: [
      box("How you worked out the cost and the price (optional)", 5),
      line("Cost of offering it (each)", "Price you will charge (each)"),
      line("Profit on each: price minus cost (optional)"),
    ],
  },
  "5.c.3": {
    prompt:
      "Which bills come first? After that, what would help you reach your goals?",
    fields: [box("What will happen with the money from sales", 4)],
  },
  "5.d.1": {
    prompt: "What have you already done that is like this work?",
    fields: [
      {
        kind: "grid",
        label: "What you will do yourself",
        rows: 5,
        cols: [
          { name: "Part of the business", w: 1 },
          { name: "Your qualifications", w: 1.6 },
        ],
        lines: 2,
      },
    ],
  },
  "5.d.2": {
    prompt:
      "Which parts would take more time, or different skills, than you have?",
    fields: [
      {
        kind: "pick",
        items: ["You will need additional help", "You will not need it"],
      },
      {
        kind: "grid",
        label: "If you will need help (no names)",
        rows: 4,
        cols: [
          { name: "Role", w: 1 },
          { name: "Responsibilities", w: 1.4 },
          { name: "Qualifications needed", w: 1.4 },
        ],
        lines: 2.4,
      },
    ],
  },
  "5.e.1": {
    prompt: "Where do your customers already look or listen for news?",
    fields: [box("Methods you will use to promote your business", 4)],
  },
  "5.e.2": {
    prompt:
      "Which adult would approve and help run anything you put online? What should stay private?",
    fields: [
      split(
        ["How you will use the internet", "How you will use social media"],
        5,
      ),
    ],
  },
  "5.e.3": {
    prompt: "From across the room, what should people notice first?",
    fields: [
      draw(
        [
          "Flyer or poster, or your plan for one (leave out your home address and personal phone number)",
        ],
        250,
      ),
      tick("Designed a promotional flyer or poster"),
    ],
  },
  "6": {
    prompt: "What would a great first month look like? What would a bad one?",
    fields: [
      split(["Successes you might have", "Problems you might have"], 6),
      box("How you would overcome any failures", 5),
      {
        kind: "grid",
        label: "Ethical questions: notes for your talk (optional)",
        rows: 3,
        cols: [
          { name: "Question you might face", w: 1 },
          { name: "How you would deal with it", w: 1.4 },
        ],
        lines: 2.6,
      },
      tick(
        "Discussed ethical questions, and how you would deal with them, with counselor",
      ),
    ],
  },
};
export default plan;
