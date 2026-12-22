import {
  box,
  grid,
  line,
  log,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { Column, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const dietLog: Column[] = [
  { name: "Date", w: 0.6, short: true },
  { name: "What you ate", w: 3.4 },
  { name: "What you drank", w: 1.6 },
];

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "Think of someone you'd call fit. What can they do easily?",
    fields: [box("", 3)],
  },
  "1.b": {
    prompt: "Who stays steady when a day goes badly? What do they do?",
    fields: [split(["Mentally fit", "Emotionally fit", "Socially fit"], 5)],
  },
  "1.c": {
    prompt: "What gives someone you admire a sense of purpose?",
    fields: [box("", 3)],
  },
  "1.d": {
    prompt: "When you sleep badly or feel upset, what else gets harder?",
    fields: [box("", 4)],
  },
  "1.e": {
    prompt: "Say the Scout Oath slowly. Where do you hear fitness in it?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Physical", "Mental, emotional and social", "Spiritual"],
        [
          ["Scout Oath", 1],
          ["Scout Law", 1],
        ],
        3,
      ),
      discussed,
    ],
  },
  "2.a": {
    prompt: "What does the doctor ask or check every time you go?",
    fields: [
      box("Why a physical examination each year is important (optional)", 3),
      grid(
        "Why each is covered (optional)",
        [
          "Overall health",
          "Immunizations",
          "Medications",
          "Allergies",
          "Medical history",
        ],
        [["Why it is covered", 1]],
        1.7,
      ),
      discussed,
      line("Date of your last physical examination"),
    ],
  },
  "2.b": {
    prompt: "What could a dentist find before you feel anything?",
    fields: [
      split(
        [
          "Why a routine dental examination is important",
          "Why daily oral care helps you stay well",
        ],
        4,
      ),
      split(["Preventive treatments", "Corrective treatments"], 4),
      line("Date of your last dental examination"),
    ],
  },
  "3.a": {
    prompt: "Look back over the last seven days. When was your heart pounding?",
    fields: [
      box("Physical exercise you regularly do", 3),
      grid(
        "The four components",
        [
          "Cardiorespiratory fitness",
          "Muscular strength and endurance",
          "Flexibility",
          "Body composition",
        ],
        [["Is it in your routine? How?", 1]],
        2,
      ),
      split(
        [
          "Practices that increase your likelihood of disease",
          "Practices that decrease it",
        ],
        4,
      ),
    ],
  },
  "3.b": {
    prompt: "What health warnings have you seen on packages or signs?",
    fields: [
      split(
        [
          "Substances you avoid (optional)",
          "Effect on your risk now (optional)",
          "Effect in the future (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "3.c": {
    prompt: "Which diseases did your grandparents' generation worry about?",
    fields: [
      box("Diseases that vaccinations can prevent or mitigate", 4),
      tick("Told counselor whether you are immunized as advised"),
    ],
  },
  "3.d": {
    prompt:
      "What do you eat before a game or workout? How do you feel halfway through?",
    fields: [
      split(
        [
          "Nutrition and the other components (optional)",
          "Whether your diet is nutritious and balanced (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "3.e": {
    prompt: "Who could help you find out what is healthy for your own body?",
    fields: [talk("a healthy weight, and what you do to maintain it", 4)],
  },
  "3.f": {
    prompt:
      "How is a day after a good night different from one after a bad one?",
    fields: [
      box("Why adequate sleep is important", 4),
      line("Whether you get enough sleep"),
    ],
  },
  "3.g": {
    prompt: "When did you last laugh with your family or friends?",
    fields: [
      split(
        [
          "Time with family and friends (optional)",
          "How you contribute to a good home life (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "4": {
    after: [
      line("How you will assess your nutrition"),
      tick("Determined the assessments with counselor"),
    ],
  },
  "4.a": {
    fields: [
      { kind: "pick", items: ["Mile walk", "Mile run"] },
      line(
        "Test defined with counselor, if a long-term disability prevents both",
      ),
    ],
  },
  "4.b": {
    fields: [
      { kind: "pick", items: ["Sit-ups in 60 seconds", "Plank"] },
      {
        kind: "pick",
        items: ["Push-ups in 60 seconds", "Pull-ups in 60 seconds"],
      },
      line("Replacement exercise, if you need one"),
    ],
  },
  "4.c": { fields: [line("Flexibility measure")] },
  "5.a": {
    fields: [
      log(
        "Fitness assessments",
        [
          "Date",
          "Cardiorespiratory fitness",
          "Strength and endurance: first measure",
          "Strength and endurance: second measure",
          "Flexibility",
          "Second flexibility measure (optional)",
          "Nutrition",
        ],
        [
          { name: "Test", w: 1.6 },
          { name: "Before the program", w: 1 },
          { name: "Week 4", w: 1 },
          { name: "Week 8", w: 1 },
          { name: "Final", w: 1 },
          { name: "Improvement", w: 1.2 },
        ],
        3.4,
      ),
      tick("Completed each assessment before the program"),
    ],
  },
  "5.b": {
    prompt: "Which assessment felt easiest? Which would you rather not repeat?",
    fields: [line("Weakest area", "Strongest area", "Area to improve")],
  },
  "5.c": {
    fields: [
      log(
        "Diet log before the program",
        ["Day 1", "Day 2", "Day 3"],
        dietLog,
        8,
      ),
    ],
  },
  "5.d": {
    prompt: "What shows up every day in your log? What never does?",
    fields: [
      grid(
        "Diet and nutrition goals",
        n(2),
        [
          ["Improvement goal", 1.4],
          ["What in your log led to it (optional)", 1],
        ],
        1.6,
      ),
    ],
  },
  "6": {
    list: true,
    prompt: "Which activities would you still want to do in week 10?",
    fields: [
      grid(
        "Your 12-week program",
        [
          "Warm-up",
          "Aerobic",
          "Strength and endurance",
          "Flexibility",
          "Cool-down",
          "First nutrition goal",
          "Second nutrition goal",
        ],
        [
          ["What you will do", 1.8],
          ["How long and how often (required for aerobic)", 1],
          ["How it will change over 12 weeks (optional)", 1.1],
        ],
        2.8,
      ),
      tick("Outlined the program with counselor"),
    ],
  },
  "7.a": {
    prompt: "What time of day are you most likely to keep going?",
    fields: [
      log(
        "12-week program log",
        n(12).map(week => `Week ${week}`),
        [
          { name: "Dates", w: 0.7 },
          { name: "Warm-up", w: 0.8 },
          { name: "Aerobic: day, activity, minutes", w: 1.7 },
          { name: "Strength and endurance", w: 1.5 },
          { name: "Flexibility", w: 1.1 },
          { name: "Cool-down", w: 0.8 },
          { name: "Nutrition", w: 1.3 },
        ],
        6,
      ),
      tick("Completed 12 weeks"),
    ],
  },
  "7.b": {
    fields: [
      { kind: "see", id: "Fitness assessments" },
      tick("Repeated the assessments in week 4"),
      tick("Repeated the assessments in week 8"),
      tick("Did the final assessment within two weeks after the program"),
      tick("Showed improvement over the pre-assessment"),
    ],
  },
  "7.c": {
    prompt: "Put this log next to your first one. What changed?",
    fields: [
      log(
        "Diet log in weeks 8 and 12",
        [
          "Week 8, day 1",
          "Week 8, day 2",
          "Week 8, day 3",
          "Week 12, day 1",
          "Week 12, day 2",
          "Week 12, day 3",
        ],
        dietLog,
        8,
      ),
      split(
        [
          "Improvement by week 8 (optional)",
          "Improvement by week 12 (optional)",
        ],
        3,
      ),
      tick("Showed improvement toward the diet and nutrition goals"),
    ],
  },
  "7.d": {
    prompt: "What would you tell yourself on the first day of week 1?",
    fields: [
      split(["Results (optional)", "Improvements (optional)"], 4),
      split(["Insights (optional)", "Experiences (optional)"], 4),
      discussed,
    ],
  },
  "8.a": {
    prompt: "Who works behind the scenes at a gym or for a sports team?",
    fields: [
      line("First career", "Second career", "Third career"),
      line("The one you researched"),
      {
        kind: "pick",
        items: ["Interviewed an expert", "Visited a site", "Other resources"],
      },
      grid(
        "What you learned",
        [
          "Training",
          "Education",
          "Expenses",
          "Job outlook",
          "Salary",
          "Advancement",
        ],
        [["Findings", 1]],
        2,
      ),
      talk("your findings and career interest", 3),
    ],
  },
  "8.b": {
    prompt: "Which part of your program would you keep doing for fun?",
    fields: [
      line("Hobby or healthy lifestyle"),
      box("How personal fitness could contribute to it", 3),
      split(["Education", "Costs", "Organizations"], 5),
      talk("your findings and goals", 4),
    ],
  },
};
export default plan;
