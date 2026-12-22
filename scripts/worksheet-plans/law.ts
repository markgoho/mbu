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
  "1": {
    prompt:
      "Who decided that drivers must stop at a red light? What would happen if nobody had?",
    fields: [
      box("Law is", 3),
      split(["Some sources of law", "Functions law serves"], 7),
    ],
  },
  "2.a": {
    prompt: "Who made these laws, and who had to obey them?",
    fields: [
      split(
        [
          "Justinian's Code (optional)",
          "Code of Hammurabi (optional)",
          "Magna Carta (optional)",
        ],
        7,
      ),
      tick("Discussed all three"),
    ],
  },
  "2.b": {
    prompt:
      "Why might people want a group of citizens to decide a case, and not only a judge?",
    fields: [
      box("How the jury system developed (optional)", 6),
      tick("Discussed the development of the jury system"),
    ],
  },
  "2.c": {
    prompt:
      "Which real trials do you know from history class, a book or a movie? Why do people still talk about them?",
    fields: [
      grid(
        "Two famous trials: notes for your talk (optional)",
        n(2),
        [
          ["Trial", 1],
          ["What happened", 2.2],
        ],
        4,
      ),
      tick("Discussed two famous trials in history"),
    ],
  },
  "3": {
    prompt:
      "Someone breaks a neighbor's window on purpose. Who might take that person to court, and what would each one want?",
    fields: [
      split(["Civil law is", "Criminal law is"], 4),
      box("Main differences between civil and criminal law", 5),
      split(["Examples of civil law", "Examples of criminal law"], 5),
    ],
  },
  "4": {
    prompt:
      "Which people you already know might see this in different ways? Why?",
    fields: [
      grid(
        "What five people said about the role of law enforcement officers",
        n(5),
        [
          ["Who (no names)", 1],
          ["Answer", 2.8],
        ],
        2.4,
      ),
      box("Your findings", 3),
      tick("Asked five people, not more than one from your immediate family"),
      tick("Discussed their answers with them"),
      tick("Reported your findings to counselor"),
    ],
  },
  "5": {
    prompt:
      "What could go wrong for a person who buys something? What could go wrong for the person who sells it?",
    fields: [
      {
        kind: "grid",
        label: "Laws: notes for your talk (optional)",
        rows: 5,
        cols: [
          { name: "Law", w: 1 },
          { name: "How it protects the consumer or the seller", w: 1.8 },
        ],
        lines: 1.8,
      },
      tick(
        "Discussed several laws passed to protect the consumer and the seller",
      ),
      {
        kind: "grid",
        label: "Organizations that help consumers and sellers",
        rows: 5,
        cols: [
          { name: "Organization", w: 1 },
          { name: "Help it provides, and to whom", w: 1.8 },
        ],
        lines: 1.8,
      },
    ],
  },
  "6.a": {
    prompt:
      "Who was in the room, and what was each person's job? What surprised you?",
    fields: [
      line("Court", "Civil or criminal?"),
      tick("Attended a session of the court"),
      box("What you saw (6a), in 250 words or more; leave out names", 32),
    ],
  },
  "6.b": {
    prompt: "What case could people argue well from both sides?",
    fields: [
      line("Group", "Case"),
      box("Plan for your mock trial (6b, optional)", 9),
      tick("Planned the mock trial"),
      tick("Conducted it with your troop, school class, or other group"),
      tick("Discussed it with the group after it was over"),
    ],
  },
  "7": {
    prompt: "What does this employer do that might need a lawyer?",
    fields: [
      line("Business, bank, title company or government agency"),
      split(["The lawyer's duties", "The lawyer's responsibilities"], 7),
      tick("Arranged and made a visit with a lawyer who works there"),
      tick("Reported what you learned"),
    ],
  },
  "8": {
    prompt:
      "Which step comes first, and which comes last? Are all the judges in your state chosen the same way?",
    fields: [
      line("Your state"),
      box("Requirements for becoming a lawyer in your state", 6),
      box("How judges are selected in your state", 5),
    ],
  },
  "9": {
    prompt:
      "Think past the courtroom. Who has to know the rules to do their job?",
    fields: [
      grid(
        "15 jobs that deal with law or legal processes",
        n(15),
        [
          ["Job", 1],
          ["How it deals with law (optional)", 1.6],
        ],
        1.5,
      ),
      line("The job you prefer"),
      box("Why", 3),
    ],
  },
  "10": {
    prompt:
      "If you moved to a new town and needed a dentist, how would you find a good one?",
    fields: [
      box("Where people can go if they are unable to pay for a lawyer", 5),
      box("What you can do if you can pay but do not know of a lawyer", 5),
    ],
  },
  "11": {
    list: true,
    prompt: "What problems would people have if no law covered this area?",
    fields: [
      split(
        [
          "First area: its importance in our society (optional)",
          "Second area: its importance in our society (optional)",
        ],
        8,
      ),
      tick("Discussed the importance of two areas with counselor"),
    ],
  },
};
export default plan;
