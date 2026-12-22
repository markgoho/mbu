import {
  box,
  grid,
  line,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const shared = tick("Shared what you learned with counselor");

const examples = (label: string, count: number, lines = 1.5): PlanField =>
  grid(label, n(count), [["How it is used", 1]], lines);

const timeline = (label: string): PlanField => ({
  kind: "grid",
  label,
  rows: 5,
  cols: [
    { name: "Date", w: 0.6, short: true },
    { name: "Milestone", w: 2.6 },
  ],
  lines: 1.8,
});

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "Which of these have you heard before? Start with those, then look up the rest.",
    fields: [
      grid(
        "What each term means",
        [
          "Artificial intelligence (AI)",
          "Artificial intelligence agents",
          "Automation",
          "Basic programming",
          "Bots",
          "Data",
          "Databases",
          "Digital workers",
          "General AI",
          "Machine learning (ML)",
          "Narrow AI",
          "Superintelligent AI",
          "Tasks",
          "Triggers",
          "Workflows",
          "Variables",
        ],
        [["Your definition", 1]],
        1.8,
      ),
      tick("Shared the meaning of each with counselor"),
    ],
  },
  "2": { after: [shared] },
  "2.a": {
    prompt:
      "Where does something guess what you want, or recognize a face, a voice or a word?",
    fields: [examples("Ten examples of AI in everyday life", 10)],
  },
  "2.b": {
    prompt:
      "Pick a job you know about. What does a person there have to sort, spot or predict?",
    fields: [examples("Five examples of AI in the workplace", 5)],
  },
  "2.c": {
    prompt:
      "What does your school allow? Which part of learning is still yours to do?",
    fields: [
      grid(
        "Five examples of AI at school or in support of your education",
        n(5),
        [["How it can be used", 1]],
        1.5,
      ),
    ],
  },
  "2.d": {
    fields: [
      tick('Met with counselor and played 10 rounds of "AI or Not?"'),
      tick("Discussed your answers"),
    ],
  },
  "2.e": {
    prompt:
      "How old do you think the idea of a thinking machine is? Check your guess.",
    fields: [timeline("AI timeline: five key milestones, in order")],
  },
  "3": { after: [shared] },
  "3.a": {
    prompt: "What starts, stops or repeats without anyone touching it?",
    fields: [examples("Ten examples of automation in everyday life", 10)],
  },
  "3.b": {
    prompt: "Which jobs have a step that is the same every single time?",
    fields: [examples("Five examples of automation in the workplace", 5)],
  },
  "3.c": {
    prompt: "What do you or your teachers do again and again?",
    fields: [
      grid(
        "Five examples of automation at school or in support of your education",
        n(5),
        [["How it can be used", 1]],
        1.5,
      ),
    ],
  },
  "3.d": {
    prompt:
      "Imagine doing the same small job 500 times by hand. What would start to go wrong?",
    fields: [
      grid(
        "How automation does each one",
        [
          "Performs repetitive tasks without human intervention",
          "Reduces human error",
          "Optimizes resources",
        ],
        [["Your explanation", 1]],
        2.6,
      ),
    ],
  },
  "3.e": {
    prompt: "What did people automate before there were computers?",
    fields: [
      timeline("Automation timeline: five significant milestones, in order"),
    ],
  },
  "4": { after: [shared] },
  "4.a": {
    prompt:
      "If an AI made an unfair choice about someone, how would they find out? Who should fix it?",
    fields: [
      grid(
        "What your research found",
        ["Bias", "Privacy", "AI decision-making", "Another concern (optional)"],
        [
          ["Ethical concerns", 1],
          ["Responsible use", 1],
        ],
        2.8,
      ),
    ],
  },
  "4.b": {
    fields: [
      tick('Met with counselor and played five rounds of "What Would You Do?"'),
      tick("Discussed all five rounds"),
    ],
  },
  "4.c": {
    prompt:
      "What would you never want an AI to do for you? What should other people know when you have used one?",
    fields: [box("Your own ethical guidelines for the use of AI", 7)],
  },
  "4.d": {
    prompt: "In a text chat, how could you tell a person from a machine?",
    fields: [box("The Turing test is", 3)],
  },
  "5": { after: [shared] },
  "5.a": {
    prompt:
      "How would you feel if people believed you said something you never said?",
    fields: [split(["A deepfake is", "How it can affect an individual"], 5)],
  },
  "5.b": {
    prompt: "Who could help? What might make things worse?",
    fields: [
      box(
        "Actions to take if you or someone you know is impacted (no names or private details)",
        5,
      ),
    ],
  },
  "6": { after: [shared] },
  "6.a": {
    prompt:
      "If an AI had only ever seen pictures of black cats, what might it think of a white one?",
    fields: [
      split(
        [
          "The learning process for AI (optional)",
          "Its limitations (optional)",
        ],
        5,
      ),
      tick("Discussed both with counselor"),
    ],
  },
  "6.b": {
    prompt:
      "When you ask a person for help, what do you tell them so that they get it right?",
    fields: [
      grid(
        "Five methods of communicating effectively with AI",
        n(5),
        [["Method", 1]],
        1.6,
      ),
    ],
  },
  "6.c": {
    prompt:
      "What might you get back from a request that is only two words long?",
    fields: [box("Why prompt engineering is important", 4)],
  },
  "6.d": {
    prompt:
      "Could someone who knows nothing about your class follow your instructions?",
    fields: [
      grid(
        "Three examples (leave out names and other personal details)",
        n(3),
        [
          ["School-related task", 0.8],
          ["Your clear instructions", 2.2],
        ],
        3.2,
      ),
      tick("Demonstrated all three examples"),
    ],
  },
  "7.a": {
    prompt: "What is slow, boring or hard for you or your community?",
    fields: [
      tick("Got counselor's approval for the project (7a)"),
      line("Your AI project (7a)"),
      grid(
        "Project plan (7a)",
        ["Objectives", "Data requirements", "Potential ethical considerations"],
        [["Your plan", 1]],
        2.6,
      ),
      split(
        [
          "Steps you followed (7a, optional)",
          "Your experience during the process (optional)",
        ],
        5,
      ),
      tick(
        "Implemented the project with appropriate AI tools, languages or platforms",
      ),
      tick("Shared the project with counselor"),
      tick("Discussed the steps you followed and your experience"),
    ],
  },
  "7.b": {
    prompt: "What do the Scouts you will teach already know about AI?",
    fields: [
      tick("Got counselor's approval for the lesson (7b)"),
      grid(
        "Lesson plan (7b)",
        [
          "AI-generated explanation of AI, right for their age",
          "Examples in everyday life",
          "Examples in the workplace",
          "Interactive demonstration (see the choices above)",
        ],
        [["Your plan", 1]],
        2.4,
      ),
      split(
        [
          "How you developed the lesson (optional)",
          "How teaching it went (optional)",
        ],
        5,
      ),
      tick(
        "Taught the lesson, with everything it should include, to your patrol or a group of Scouts",
      ),
      tick("Shared how you developed it and how teaching it went"),
    ],
  },
  "8.a": threeCareers(3, "8a"),
  "8.b": {
    prompt:
      "How could a parent, guardian or counselor help you find someone to interview?",
    fields: [
      line("Job of the professional you interviewed (8b, optional)"),
      grid(
        "What you learned (8b)",
        [
          "Day-to-day work",
          "Challenges they face",
          "Their vision for the future of AI or automation",
          "Training",
          "Education",
          "Certification requirements",
          "Experience",
          "Expenses",
        ],
        [["Answer", 1]],
        2.2,
      ),
      tick("Interviewed the professional"),
      shared,
    ],
  },
};
export default plan;
