import {
  box,
  grid,
  line,
  log,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanEntry, WorksheetPlan } from "../lib/worksheet-plan.ts";

/** A "discuss the following" requirement: its topics, with room for notes. */
const topics = (
  prompt: string,
  done: string,
  lines = 2.4,
  note = "optional",
): PlanEntry => ({
  prompt,
  fields: [
    {
      kind: "grid",
      label: `Notes for your talk (${note})`,
      rows: "children",
      rowHead: "Topic",
      cols: [{ name: "Notes", w: 1.5 }],
      lines,
    },
    tick(done),
  ],
});

const crimes = "Three crimes in the news (no names)";

const plan: WorksheetPlan = {
  "1": topics(
    "Picture a town with no laws at all. What would change first?",
    "Discussed all five topics with counselor",
    1.8,
  ),
  "2": {
    prompt: "Which of these act before a crime happens, and which act after?",
    fields: [
      {
        kind: "grid",
        label: "What you found",
        rows: "children",
        rowHead: "Group",
        cols: [{ name: "How they contribute to crime prevention", w: 2 }],
        lines: 1.6,
      },
      tick("Shared your findings with counselor"),
    ],
  },
  "3.a": {
    prompt:
      "Which crimes make the headlines most? Do you think they also happen most?",
    fields: [
      tick("Got parent or guardian's permission and counselor's approval"),
      log(
        crimes,
        n(3),
        [
          { name: "Type of crime", w: 0.8 },
          { name: "How common it is in your state or the United States", w: 1 },
          { name: "Law enforcement agencies involved", w: 1 },
          { name: "Courts involved", w: 1 },
          { name: "Why you think it was committed", w: 1.2 },
          { name: "What could prevent similar crimes", w: 1.2 },
        ],
        7,
      ),
      tick("Researched news coverage of three crimes of different types"),
    ],
  },
  "3.b": {
    prompt: "What would make a crime like this harder to commit?",
    fields: [
      { kind: "see", id: crimes },
      tick("Reviewed your research with counselor"),
    ],
  },
  "4.a": topics(
    "Think of a park where you feel safe. What about the place, and its people, helps?",
    "Discussed both topics with counselor",
    2.8,
  ),
  "4.b": {
    prompt:
      "With your adult, start where a visitor would arrive. What do you notice first?",
    fields: [
      line("Kind of place you surveyed (no address)"),
      tick(
        "Conducted the survey with adult supervision, following youth protection guidelines",
      ),
      tick(
        "Used a security checklist from the pamphlet, or one approved by counselor (keep it private)",
      ),
    ],
  },
  "4.c": {
    prompt:
      "What is one thing you would like everyone to do differently after your lesson?",
    fields: [
      line("What your lesson is about"),
      grid(
        "Your teaching plan (general advice only: keep any home's weak spots private)",
        ["Explain", "Demonstrate", "Guide", "Enable"],
        [["What you will say and do", 1]],
        2.4,
      ),
      tick("Used information from your survey"),
      tick("Reviewed the teaching plan with counselor"),
      tick("Then presented the lesson to your family or to Scouts"),
    ],
  },
  "5": { after: [tick("Reviewed both topics with counselor")] },
  "5.a": {
    prompt: "When things go missing from a store, who ends up paying for them?",
    fields: [
      grid(
        "The impact on a store",
        ["Finances", "Customer service", "Reputation"],
        [
          ["Impact of shoplifting and employee theft", 1],
          ["Impact of loss prevention", 1],
        ],
        2.8,
      ),
    ],
  },
  "5.b": {
    prompt:
      "Picture the inside of a store. What is there for everyone to notice, and what is easy to miss?",
    fields: [box("Techniques used to prevent shoplifting", 5)],
  },
  "6": topics(
    "In an emergency call, what does the person who answers need to know first?",
    "Discussed all four topics with counselor",
    3,
    "optional; no names or private stories",
  ),
  "7": topics(
    "What makes it easier to say no when a whole group says yes?",
    "Discussed all four topics with counselor",
    2.6,
    "optional; no names or private stories",
  ),
  "8": topics(
    "What do ads for alcohol or nicotine products leave out?",
    "Discussed all four topics with counselor",
    3,
    "optional; no names or private stories",
  ),
  "9": topics(
    "What makes a fake message look real? What gives it away?",
    "Discussed all six topics with counselor",
    1.9,
    "optional; no passwords or account details",
  ),
  "10": {
    prompt:
      "What would you like to know about this job that you can't look up?",
    fields: [
      tick("Got parent or guardian's permission and counselor's approval"),
      line("Job of the person you interviewed"),
      box("Their work in crime prevention", 5),
      split(["How they chose this career", "Their duties"], 7),
      tick("Interviewed a law enforcement officer or a civil servant"),
      tick("Discussed what you learned with counselor"),
    ],
  },
  "11": threeCareers(),
};
export default plan;
