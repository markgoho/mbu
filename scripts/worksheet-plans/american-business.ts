import {
  box,
  grid,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "In a game, what are you free to do? What would spoil the game for the other players?",
    fields: [
      grid(
        "Four features of the free enterprise system",
        n(4),
        [
          ["Feature", 1],
          ["Your explanation", 2],
        ],
        2,
      ),
      box("The difference between freedom and license", 4),
      split(
        [
          "How the Scout Oath applies to business and free enterprise",
          "How the Scout Law applies to business and free enterprise",
        ],
        5,
      ),
    ],
  },
  "1.b": {
    prompt:
      "How was a shirt made before there were machines to help? What changed after that?",
    fields: [
      box("The Industrial Revolution was", 5),
      box(
        "Major developments that marked the start of the modern industrial era in the United States",
        6,
      ),
      grid(
        "Three people who had a great influence on U.S. business or industry",
        n(3),
        [
          ["Person", 1],
          ["What this person did", 2.2],
        ],
        2.6,
      ),
      tick("Discussed all three people"),
    ],
  },
  "1.c": {
    prompt:
      "Requirement 5 names five areas. Which would a pizza shop owner think about today?",
    fields: [
      grid(
        "Five primary areas of business",
        n(5),
        [
          ["Area", 1],
          ["Description", 2.2],
        ],
        2,
      ),
    ],
  },
  "1.d": {
    prompt:
      "What might workers want to settle as a group? What might an employer need from its workers?",
    fields: [
      box("History of labor unions in the United States", 7),
      box("Why it is important for unions and employers to work together", 4),
      line("Major labor union today", "Another major labor union today"),
    ],
  },
  "1.e": {
    prompt:
      "Pick one thing you used today. Who was paid for work on it before it got to you?",
    fields: [
      split(
        [
          "Local economy (optional)",
          "National economy (optional)",
          "Global economy (optional)",
        ],
        6,
      ),
      tick(
        "Discussed how business impacts the local, national and global economy",
      ),
    ],
  },
  "2.a": {
    prompt:
      "Which of these cover a stretch of time? Which is like a photo of a single day?",
    fields: [
      grid(
        "Three financial statements",
        ["Income statement", "Balance sheet", "Statement of cash flows"],
        [
          ["Your explanation", 1.2],
          ["How it can help leaders decide (optional)", 1],
        ],
        3.4,
      ),
      tick(
        "Discussed how each statement can help business leaders make better decisions",
      ),
    ],
  },
  "2.b": {
    prompt:
      "What might a business do if borrowing money cost more? What if it cost less?",
    fields: [
      grid(
        "How changes affect the flow of money into or out of business and industry",
        ["Interest rates", "Taxes", "Government spending"],
        [["Effect of a change", 1]],
        3,
      ),
    ],
  },
  "2.c": {
    prompt:
      "Who owns each kind of business? Who could put money into it, and what would they expect back?",
    fields: [
      box(
        "How a sole proprietorship, partnership or limited liability company gets its capital",
        4,
      ),
      grid(
        "Four ways a corporation obtains capital",
        n(4),
        [
          ["Way", 1],
          ["Your explanation", 2],
        ],
        2,
      ),
      tick("Discussed the four ways a corporation obtains capital"),
    ],
  },
  "2.d": {
    prompt:
      "What could go wrong at a store, a factory or an office? Who would have to pay for it?",
    fields: [
      grid(
        "Five kinds of insurance useful to business",
        n(5),
        [
          ["Kind of insurance", 1],
          ["Its purpose", 2],
        ],
        2,
      ),
    ],
  },
  "3.a": {
    prompt:
      "A stand spends $20 on supplies and takes in $20. What can it do next week? What if it takes in $30?",
    fields: [box("The place of profit in business", 5)],
  },
  "3.b": {
    prompt:
      'Look for a package that says "green" or "eco-friendly." What would you ask the company about it?',
    fields: [split(["Green marketing", "Sustainable business practices"], 6)],
  },
  "3.c": {
    prompt:
      "A company finds a flaw that no customer has noticed. What choices does it have?",
    fields: [box("How ethics plays a role in business decision making", 6)],
  },
  "3.d": {
    prompt:
      "You want to buy shoes. What is different for you, and for the seller, in a store and online?",
    fields: [
      split(
        [
          "Operating a brick-and-mortar business (optional)",
          "Operating an online business (optional)",
        ],
        6,
      ),
      tick("Discussed the differences between the two"),
    ],
  },
  "4": {
    list: true,
    prompt:
      "What about a job might workers and employers both need clear rules for?",
    fields: [
      box("The role of the U.S. Department of Labor", 5),
      grid(
        "The two topics you picked (4): notes for your talk (optional)",
        n(2),
        [
          ["Topic", 1],
          ["Notes", 2.6],
        ],
        4,
      ),
      tick("Discussed two of the topics with counselor"),
    ],
  },
  "5": {
    prompt:
      "Which business are you curious about? Where does its money come from, and where does it go?",
    fields: [
      line("Business you chose"),
      grid(
        "How it applies to each primary area (leave out private finances)",
        ["Accounting", "Finance", "Economics", "Marketing", "Management"],
        [["What you learned", 1]],
        3,
      ),
      tick("Shared what you learned with counselor"),
    ],
  },
  "6.a": {
    prompt:
      "Which area of business sounds most like something you would enjoy? Who gets paid to do that?",
    fields: [
      line("Primary area of business you chose (6a)"),
      line("Career 1", "Career 2", "Career 3"),
      line("The one you selected"),
      split(["Education", "Training", "Experience"], 5),
      box("Why it interests you", 3),
      tick("Discussed with counselor"),
    ],
  },
  "6.b": {
    prompt:
      "How could a parent, guardian or counselor help you find a business leader to interview?",
    fields: [
      line("Leader's position and company (6b)"),
      split(["What you learned about the company", "Their career path"], 7),
      box("The role ethics plays in making business decisions (optional)", 4),
      tick("Interviewed the business leader"),
      tick("Discussed the role ethics plays in making business decisions"),
      tick("Shared what you learned with counselor"),
    ],
  },
};
export default plan;
