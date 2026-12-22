import {
  box,
  grid,
  line,
  log,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

/**
 * The swimming, biking and running parts of requirement 4 are the same in every
 * format that has them. `at` is where the part is, `option` its format.
 */
const swimming = (at: string, option: string): WorksheetPlan => ({
  [`${at}.a`]: {
    fields: [
      tick(
        "Earned the Swimming merit badge before doing requirements 5 through 8",
      ),
    ],
  },
  [`${at}.b`]: {
    prompt:
      "Picture the place where you will swim. Who is watching, and what have they checked?",
    fields: [
      {
        kind: "grid",
        label: `Safe Swim Defense (${option})`,
        rows: 8,
        cols: [
          { name: "Component", w: 1 },
          { name: "What it means", w: 1.4 },
          { name: "How you will ensure it is in place", w: 1.4 },
        ],
        lines: 1.7,
      },
    ],
  },
  [`${at}.c`]: {
    prompt:
      "What do you use in a pool to know where you are and how deep it is?",
    fields: [
      split([`Pool swim (${option})`, `Open water swim (${option})`], 4),
      line("Water temperature at which a wet suit is appropriate"),
    ],
  },
});

const biking = (at: string, option: string): WorksheetPlan => ({
  [`${at}.a`]: {
    prompt: "What would a driver behind you want to know?",
    fields: [
      grid(
        `How to ride (${option})`,
        ["Ride predictably", "Be conspicuous", "Think ahead", "Ride ready"],
        [["How you do it", 1]],
        1.7,
      ),
    ],
  },
  [`${at}.b`]: {
    prompt:
      "Start at the front wheel and work back. What could come loose or wear out?",
    fields: [talk("what to check regularly", 4, option)],
  },
  [`${at}.c`]: {
    prompt: "What happens to a loose helmet in a fall?",
    fields: [
      split(
        [
          `Why a properly sized and fitted helmet matters (${option})`,
          "Why the right clothing for the weather matters",
        ],
        3,
      ),
    ],
  },
});

const running = (at: string, option: string): WorksheetPlan => ({
  [`${at}.a`]: {
    prompt: "How do your legs feel in the first minute of a run? In the last?",
    fields: [
      tick("Demonstrated a proper run warmup"),
      tick("Demonstrated a proper run cool-down"),
      grid(
        `Healthy habits (${option})`,
        ["Hydration", "Nutrition", "Injury prevention", "Rest"],
        [["Why it is important to maintain", 1]],
        1.7,
      ),
    ],
  },
  [`${at}.b`]: {
    prompt:
      "Where there is no sidewalk, how will you see cars, and how will they see you?",
    fields: [box(`Basic rules of the road for runners (${option})`, 5)],
  },
  [`${at}.c`]: {
    fields: [
      tick(
        "Demonstrated running drills, including high knees, butt kicks, lunges, inchworms, and soldier kicks",
      ),
    ],
  },
});

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Go through an event from start to finish. Where are you wet, fast, tired or close to others?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 2.2,
      },
    ],
  },
  "1.b": {
    prompt: "Which of these could look small at first and turn out serious?",
    fields: [
      grid(
        "Notes to practice from (optional)",
        [
          "Abrasions",
          "Blisters",
          "Concussions",
          "Contusions",
          "Dehydration",
          "Hypothermia",
          "Overheating",
          "Sprains",
          "Strains",
        ],
        [["First aid", 1]],
        1.6,
      ),
      tick("Showed that you know first aid for all of these"),
    ],
  },
  "2.a": {
    prompt: "What does a doctor ask or check at a checkup?",
    fields: [
      box("Why a physical examination each year is important (optional)", 2.5),
      grid(
        "Why each is covered, for anyone (optional; keep your own details private)",
        [
          "Overall health",
          "Immunizations",
          "Medications",
          "Allergies",
          "Medical history",
        ],
        [["Why it is covered", 1]],
        1.5,
      ),
      discussed,
      tick("Told counselor when you last had a physical examination"),
    ],
  },
  "2.b": {
    prompt: "What helps a person feel ready to practice again the next day?",
    fields: [
      box(
        "Why good health habits are important, especially during training",
        4,
      ),
      grid(
        "How each can negatively affect a person",
        ["Tobacco products", "Alcohol", "Other harmful substances"],
        [
          ["Health", 1],
          ["Performance in athletic activities", 1],
        ],
        2.4,
      ),
    ],
  },
  "2.c": {
    prompt:
      "What does your body use food for before, during and after a practice?",
    fields: [
      split(["A healthy diet is", "Why maintaining one is important"], 5),
    ],
  },
  "3.a": {
    prompt: "Which of the three have you done most? Which is newest to you?",
    fields: [
      grid(
        "Your familiarity and experience (optional)",
        ["Swimming", "Biking", "Running"],
        [["What you have done so far", 1]],
        1.6,
      ),
      box("Order and distance of each segment (optional)", 3),
      discussed,
    ],
  },
  "3.b": {
    prompt:
      "Which one feels easiest to keep going? Which one tires you soonest?",
    fields: [
      split(["Your strongest", "The one you could improve upon the most"], 3),
    ],
  },
  "3.c": {
    prompt: "What could you not start without? What keeps you safe?",
    fields: [
      grid(
        "The three common events",
        ["Swimming", "Biking", "Running"],
        [["Required equipment", 1]],
        2.3,
      ),
    ],
  },
  "3.d": {
    prompt: "Where could you practice each part safely?",
    fields: [
      {
        kind: "pick",
        items: ["Triathlon", "Duathlon", "Aquathlon", "Aquabike"],
      },
      tick("Selected one format after discussion with counselor"),
    ],
  },
  "4": { optionPages: true },
  ...swimming("4.a.1", "Option A"),
  ...biking("4.a.2", "Option A"),
  ...running("4.a.3", "Option A"),
  ...biking("4.b.1", "Option B"),
  ...running("4.b.2", "Option B"),
  ...swimming("4.c.1", "Option C"),
  ...running("4.c.2", "Option C"),
  ...swimming("4.d.1", "Option D"),
  ...biking("4.d.2", "Option D"),
  "5.a": {
    prompt: "Which days do you have time? Where will rest days go?",
    fields: [
      grid(
        "Your four-week training plan (5a)",
        ["Week 1", "Week 2", "Week 3", "Week 4"],
        [
          ["Sessions: day, sport and minutes", 1.5],
          ["Technique or endurance to work on", 1],
        ],
        4,
      ),
      tick(
        "Established the plan with guidance from counselor, combining the sports in your format",
      ),
      tick(
        "Planned at least 25 minutes for each session, with a proper warmup before and stretching afterward",
      ),
    ],
  },
  "5.b": {
    prompt: "What could you write down each time that would show a change?",
    fields: [
      log("Four-week training chart", 28, [
        { name: "Date", w: 0.7, short: true },
        { name: "Sport or sports", w: 1.3 },
        { name: "Minutes", w: 0.6, short: true },
        { name: "Warmup before", w: 0.8, short: true },
        { name: "Stretching after", w: 0.8, short: true },
        { name: "Time, distance or technique you worked on", w: 2.8 },
      ]),
      tick("Used this chart or another tracking method for the four weeks"),
    ],
  },
  "5.c": {
    prompt:
      "What would you like to do in four weeks that is hard for you today?",
    fields: [
      { kind: "pick", items: ["Time", "Technique", "Distance"] },
      box("Your personal goal for improvement", 2.5),
    ],
  },
  "5.d": {
    prompt: "Compare your first week with your last. What surprises you?",
    fields: [
      talk("your progress", 3, "5d"),
      split(
        [
          "How it has affected you mentally (leave out anything private)",
          "How it has affected you physically (leave out anything private)",
        ],
        4,
      ),
    ],
  },
  "6": {
    prompt:
      "When you change from one sport to the next, what comes off first, and what goes on first?",
    fields: [
      box("Methods of setting up your transition area", 4),
      talk("how to transition smoothly and safely", 4, "6"),
    ],
  },
  "7": {
    list: true,
    prompt:
      "Which adult will be there? What will you check about the place, the weather and your gear before you start?",
    fields: [
      tick("Completed requirements 1 through 6 first"),
      tick(
        "Completed every distance for the format you selected in requirement 3d, on the same day and consecutively",
      ),
      tick("Demonstrated a smooth and safe transition between each"),
    ],
  },
  "8": { after: [tick("Discussed the two you did with counselor (8)")] },
  "8.a": {
    prompt: "Which part of this badge would you do again next month?",
    fields: [split(["First way to continue (8a)", "Second way (8a)"], 3)],
  },
  "8.b": {
    prompt:
      "How did this athlete start? What was hard, and what kept them going?",
    fields: [
      line("Olympic, Paralympic, or professional triathlete"),
      split(
        [
          "Background in the sport (8b)",
          "What inspires you most about this person (8b)",
        ],
        5,
      ),
      tick("Shared this information"),
    ],
  },
  "8.c": {
    prompt:
      "Who in your patrol, class or team might like to train? Which adults will help you keep it safe?",
    fields: [
      grid(
        "What to tell your peers (8c, optional)",
        ["Physical activity", "Nutrition", "Disciplines of multisport"],
        [["Why it is important", 1]],
        1.6,
      ),
      tick("Started a training group"),
      tick(
        "Educated your peers on the importance of physical activity, nutrition, and the disciplines of multisport",
      ),
    ],
  },
  "8.d": {
    prompt:
      "Talk with your parent or guardian before you sign up. Which distances fit your training?",
    fields: [
      line("Event (optional)"),
      tick(
        "Signed up for and participated in a sanctioned multisport event in your area",
      ),
    ],
  },
  "8.e": {
    prompt: "What jobs do you see people doing at an event besides racing?",
    fields: [
      line("Event, and what you did (optional)"),
      tick(
        "Volunteered at a local multisport event, running race, biking event, swim meet, or adaptive sporting event",
      ),
    ],
  },
};
export default plan;
