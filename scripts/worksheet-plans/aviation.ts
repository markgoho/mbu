import {
  box,
  grid,
  line,
  n,
  split,
  threeCareers,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Is a hot-air balloon an aircraft? Is a kite? How would you decide?",
    fields: [
      box("Aircraft means", 2),
      grid(
        "Three kinds of aircraft today",
        n(3),
        [
          ["Kind", 0.8],
          ["Description", 1.4],
          ["Typical uses", 1.4],
        ],
        3,
      ),
    ],
  },
  "1.b": {
    prompt:
      "What could people do in the air after each of these times that they couldn't before?",
    fields: [
      box("Brief overview of the evolution of flight", 6),
      grid(
        "Three notable times in history (optional)",
        n(3),
        [
          ["Time in history", 1],
          ["Why it was important to aviation", 2],
        ],
        2.2,
      ),
      tick("Discussed three notable times with counselor"),
    ],
  },
  "1.c": {
    prompt:
      "Which one could land on a roof? Which would you take across an ocean? Why?",
    fields: [
      box("The difference", 3),
      split(["Benefits of fixed wing", "Benefits of rotary wing"], 5),
    ],
  },
  "1.d": {
    prompt:
      "Follow the air through each engine. Where does it go in, what happens to it, and where does it come out?",
    fields: [
      grid(
        "How each engine operates",
        ["Piston", "Turbine", "Jet"],
        [["Operation", 1]],
        3.2,
      ),
    ],
  },
  "1.e": {
    prompt:
      "Hold the model level. What could pull or push it up, down, forward and back?",
    fields: [
      grid(
        "The four forces",
        n(4),
        [
          ["Force", 1],
          ["Description", 2.4],
        ],
        1.8,
      ),
      tick("Used a model aircraft to describe them"),
    ],
  },
  "1.f": {
    prompt:
      "As a wing moves, does the air push equally hard on its top and its bottom?",
    fields: [
      box(
        "How an airfoil generates lift, and where Bernoulli's principle fits in",
        5,
      ),
    ],
  },
  "1.g": {
    prompt: "Which parts of it move to make it turn, climb or descend?",
    fields: [
      line("Aircraft of your choice"),
      {
        kind: "grid",
        label: "Aerodynamic control surfaces",
        rows: 5,
        cols: [
          { name: "Control surface", w: 0.9 },
          { name: "Description", w: 1.2 },
          { name: "How it operates to control attitude and direction", w: 1.5 },
        ],
        lines: 2,
      },
    ],
  },
  "1.h": {
    prompt:
      "Inside a cloud, a pilot can't see the ground. Which of these would help, and how?",
    fields: [
      grid(
        "Instruments in a typical single-engine aircraft",
        [
          "Attitude indicator",
          "Heading indicator",
          "Altimeter",
          "Airspeed indicator",
          "Turn and bank indicator",
          "Vertical speed indicator",
          "Compass",
          "Navigation",
          "Communication",
          "Engine performance indicators",
        ],
        [["Purpose and function", 1]],
        2.2,
      ),
    ],
  },
  "2.a": {
    prompt: "How could you score both the flight and the landing fairly?",
    fields: [
      tick("Built a model FPG-9 (2a)"),
      tick("Got others in your troop or patrol to make their own"),
      {
        kind: "grid",
        label: "Competition results (2a, optional record)",
        rows: 6,
        cols: [
          { name: "Pilot (first name or initials)", w: 1.2 },
          { name: "Precision of flight", w: 1 },
          { name: "Precision of landing", w: 1 },
        ],
        lines: 1.4,
      },
      tick(
        "Organized a competition to test the precision of flight and landing",
      ),
    ],
  },
  "2.b": {
    prompt: "If it turns, climbs or dives, what one thing could you change?",
    fields: [
      tick("Built a rubber-band driven balsa wood airplane (2b)"),
      tick("Flew it 25 feet in a straight line, with a smooth landing"),
    ],
  },
  "2.c": {
    prompt:
      "Where are you allowed to fly it? What will you check before takeoff?",
    fields: [
      tick(
        "Built or obtained a fuel-driven or battery-powered electric model aircraft or drone (2c)",
      ),
      tick("Obtained the TRUST certification"),
      tick("Flew the aircraft, with a successful takeoff and landing"),
    ],
  },
  "3.a": {
    prompt: "Which way will you point the airplane first? When will you turn?",
    fields: [
      {
        kind: "grid",
        label: "The course you set (3a, optional record)",
        rows: 4,
        cols: [
          { name: "From", w: 1 },
          { name: "To", w: 1 },
          { name: "Heading", w: 0.8, short: true },
        ],
        lines: 1.4,
      },
      tick("Set a course in a flight simulator software package"),
      tick(
        "Flew the headings you established, with a successful takeoff and landing",
      ),
    ],
  },
  "3.b": {
    prompt:
      "Why use a written checklist, even for a pilot who knows it by heart?",
    fields: [
      line("Aircraft (3b, optional)"),
      box("What was checked (3b, optional)", 4),
      tick(
        "Performed a preflight inspection of an aircraft, under supervision",
      ),
    ],
  },
  "3.c": {
    prompt:
      "Who decides when an aircraft must be inspected? What do they go by?",
    fields: [
      tick("Observed and/or participated in an aircraft maintenance activity"),
      line("Aircraft of your choice (3c)"),
      split(["Maintenance schedule (3c)", "Maintenance requirements (3c)"], 6),
    ],
  },
  "3.d": {
    prompt:
      "Find an airport on the chart. What do the symbols and numbers around it tell you?",
    fields: [
      tick("Obtained an aeronautical chart (3d)"),
      box("What you learned about how to read it (3d)", 5),
      line("Course measured (3d): from", "To"),
      grid(
        "From true course to navigational heading (3d)",
        [
          "True course",
          "Wind drift",
          "Magnetic variation",
          "Compass deviation",
          "Navigational heading",
        ],
        [
          ["Degrees (+ or −)", 0.8],
          ["How you worked it out (optional)", 2],
        ],
        1.8,
      ),
    ],
  },
  "3.e": {
    prompt:
      "What did you feel, see and hear at takeoff? What looked different from the air?",
    fields: [
      tick("Had permission from parent or guardian (3e)"),
      tick("Took a discovery flight in an aircraft"),
      line("Date (3e)", "Place", "Type of aircraft", "Duration of flight"),
      box("Your impressions of the flight (3e)", 4),
    ],
  },
  "4.a": {
    prompt:
      "Look at the big numbers painted on a runway. Why might the two ends have different numbers?",
    fields: [
      line("Airport (4a)"),
      tick("Visited the airport"),
      box("How the facilities are used (4a)", 4),
      split(
        [
          "How runways are numbered (4a)",
          'How runways are determined to be "active" (4a)',
        ],
        5,
      ),
    ],
  },
  "4.b": {
    prompt: "Which part of a flight does this facility take care of, if any?",
    fields: [
      line("Federal Aviation Administration facility (4b)"),
      tick("Visited a Federal Aviation Administration facility"),
      box("The operation of the facility (4b)", 5),
      box("Your impressions of it (4b)", 3),
    ],
  },
  "4.c": {
    prompt: "What work goes on there that you did not expect?",
    fields: [
      line("Military aviation facility (4c)"),
      tick("Visited a military aviation facility"),
      box("How it supports defense and/or civilian activities (4c)", 4),
      box("The operation of the facility (4c)", 4),
      box("Your impressions of it (4c)", 3),
    ],
  },
  "4.d": {
    prompt:
      "Which aircraft would you go back to see again? What makes it stand out?",
    fields: [
      line("Aviation museum or air show (4d)"),
      tick("Visited the museum or attended the show"),
      box("Your impressions (4d)", 3.5),
      box("What you learned from the experience (4d)", 3.5),
    ],
  },
  "5.a": {
    prompt:
      "What may each of these pilots fly, and who may they carry, if anyone?",
    fields: [
      grid(
        "Pilot certificates",
        [
          "Student pilot",
          "Recreational pilot",
          "Remote pilot",
          "Private pilot",
        ],
        [["Your explanation", 1]],
        2.4,
      ),
    ],
  },
  "5.b": {
    prompt:
      "What kind of weather could keep a pilot without this rating on the ground?",
    fields: [box("Benefits of the instrument rating", 3)],
  },
  "5.c": {
    prompt: "What new jobs does each one open up for a pilot?",
    fields: [
      grid(
        "More certificates",
        [
          "Commercial pilot",
          "Airline transport pilot",
          "Certified flight instructor (CFI)",
        ],
        [["Your explanation", 1]],
        3,
      ),
    ],
  },
  "5.d": {
    prompt: "Which of their activities would you most like to try?",
    fields: [
      line("Aviation Exploring Post and/or Civil Air Patrol facility"),
      split(["Their activities", "Membership requirements"], 5),
    ],
  },
  "5.e": threeCareers(3, "5e"),
};
export default plan;
