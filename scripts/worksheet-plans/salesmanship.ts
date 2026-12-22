import { box, line, log, split, tick } from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const ownQuestions = (label: string, rows: number): PlanField => ({
  kind: "grid",
  label,
  rows,
  cols: [
    { name: "Your question", w: 1 },
    { name: "Answer", w: 1.4 },
  ],
  lines: 2.4,
});

const findInterview =
  "How could a parent, guardian or counselor help you find someone to interview?";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "When did someone in a store help a customer well? What did that person do?",
    fields: [
      split(
        [
          "A salesperson's responsibilities",
          "How a salesperson serves customers",
        ],
        6,
      ),
      box("How a salesperson helps stimulate the economy", 4),
    ],
  },
  "1.b": {
    prompt: "Who is the customer in each case? What does that customer need?",
    fields: [
      split(["Business-to-business salesperson", "Consumer salesperson"], 5),
      box("Differences between the two", 3),
    ],
  },
  "2.a": {
    prompt: "What could happen if nobody asked customers what they need?",
    fields: [box("Why this is important", 3)],
  },
  "2.b": {
    prompt:
      "What would you think if a salesperson could not answer your question?",
    fields: [box("Why this is important", 3)],
  },
  "2.c": {
    prompt:
      "What would you want to know, beyond what an ad says, before you told a customer about it?",
    fields: [box("Why this is important, for a product and for a service", 4)],
  },
  "2.d": {
    prompt:
      "What might a customer notice only after using the product a while?",
    fields: [box("Why this is important", 3)],
  },
  "3": {
    prompt:
      "Who in this territory could use the product? What else could they buy instead? How will they hear about yours?",
    fields: [
      line("Product assigned", "Sales territory assigned"),
      box("Your sales plan", 27),
      tick(
        "Wrote and presented a sales plan for the product and sales territory assigned by counselor",
      ),
    ],
  },
  "4": {
    prompt:
      "What does your customer need? Which thing about the product would help most with that?",
    fields: [
      line("Product assigned"),
      box("Notes for your presentation (optional)", 9),
      tick("Made a sales presentation of the product assigned by counselor"),
    ],
  },
  "5": {
    prompt:
      "Which adult will be there while you sell or do the job? Do you and your parent or guardian already know any of your customers?",
    fields: [
      log("Cost sheet (no names or addresses)", 14, [
        { name: "Date", w: 0.7, short: true },
        { name: "Product or service sold", w: 1.8 },
        { name: "Quantity", w: 0.7, short: true },
        { name: "Total price", w: 0.8, short: true },
        { name: "Costs, if any", w: 0.9 },
        { name: "Follow-up date, if any", w: 0.9 },
        { name: "Customer comments (optional)", w: 2.2 },
      ]),
      tick("Kept a record (cost sheet) for the option you picked"),
      tick("Used the sales techniques you have learned"),
      tick("Shared your experience with counselor"),
    ],
  },
  "5.a": {
    fields: [
      tick(
        "Helped your unit raise funds by selling merchandise, or tickets to a Scout event",
      ),
    ],
  },
  "5.b": {
    fields: [
      tick("Sold your services to your neighbors"),
      tick(
        "Followed up after completing the service to determine customer satisfaction",
      ),
    ],
  },
  "5.c": { fields: [tick("Earned money through retail selling")] },
  "6.a": {
    prompt: findInterview,
    fields: [
      line("What the salesperson sells (6a)"),
      tick("Interviewed a salesperson"),
    ],
  },
  "6.a.1": { fields: [box("Why the person chose sales (6a)", 3)] },
  "6.a.2": {
    fields: [box("Most important things to remember with customers (6a)", 4)],
  },
  "6.a.3": { fields: [box("How the product is sold (6a)", 3)] },
  "6.a.4": {
    prompt: "What are you curious about that the other questions don't cover?",
    fields: [ownQuestions("Your own questions (6a)", 3)],
  },
  "6.b": {
    prompt: findInterview,
    fields: [
      line("Type of store (6b)"),
      tick("Interviewed a retail store owner"),
    ],
  },
  "6.b.1": {
    fields: [
      line("How often a sales representative approaches the owner (6b)"),
    ],
  },
  "6.b.2": {
    fields: [split(["Good traits to have (6b)", "Habits to avoid (6b)"], 5)],
  },
  "6.b.3": {
    fields: [
      box(
        "What the owner considers before setting up an account with a sales representative (6b)",
        4,
      ),
    ],
  },
  "6.b.4": {
    prompt: "What are you curious about that the other questions don't cover?",
    fields: [ownQuestions("At least two of your own questions (6b)", 3)],
  },
  "7": {
    prompt: "What would you like to sell? Who gets paid to sell that?",
    fields: [
      {
        kind: "grid",
        label: "Career opportunities in sales",
        rows: 3,
        cols: [
          { name: "Career opportunity", w: 1 },
          { name: "What you found", w: 2.2 },
        ],
        lines: 2.2,
      },
      tick("Reported on career opportunities in sales"),
    ],
  },
  "7.a": {
    prompt:
      "When have you explained something clearly, listened well, or finished what you promised to do?",
    fields: [
      box(
        "Your qualifications and experience, with relevant classes and merit badges (leave out your address and phone number)",
        10,
      ),
    ],
  },
  "7.b": {
    prompt: "What in your statement would you like to make stronger?",
    fields: [
      split(
        [
          "Education (optional)",
          "Experience (optional)",
          "Training (optional)",
        ],
        4,
      ),
      tick(
        "Discussed the education, experience or training you should obtain with counselor",
      ),
    ],
  },
};
export default plan;
