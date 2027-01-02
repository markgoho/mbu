import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  log,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const plan: WorksheetPlan = {
  "1.a": {
    prompt:
      "Picture a place you know well. What would be harder to see or do there in the dark?",
    fields: [
      {
        kind: "grid",
        label: "Most likely hazards",
        rows: 5,
        cols: [
          { name: "Hazard", w: 1 },
          { name: "Anticipate and help prevent", w: 1.6 },
          { name: "Mitigate and respond", w: 1.6 },
        ],
        lines: 3.2,
      },
    ],
  },
  "1.b": {
    prompt: "Which of these could come on so slowly that you might not notice?",
    fields: [
      grid(
        "First aid",
        [
          "Heat reactions",
          "Cold reactions",
          "Dehydration",
          "Bites and stings",
          "Damage to your eyes",
        ],
        [["What to do", 1]],
        2,
      ),
    ],
  },
  "1.c": {
    prompt:
      "You may stand or sit still for an hour. How does that change what you wear?",
    fields: [split(["Proper clothing", "Other precautions"], 5)],
  },
  "1.d": {
    prompt:
      "What makes the Sun look dimmer but does not make it safe to look at?",
    fields: [
      grid(
        "Observing safely",
        ["The Sun", "Objects near the Sun", "Solar eclipses"],
        [["How to do it", 1]],
        2.6,
      ),
    ],
  },
  "2": {
    prompt:
      "What can people see from a dark place that they can't see from a city?",
    fields: [
      split(
        [
          "Light pollution is",
          "How light pollution affects astronomy",
          "How air pollution affects astronomy",
        ],
        5,
      ),
    ],
  },
  "3.a": {
    prompt: "What can they show you that your eyes alone can't?",
    fields: [
      box("Why they are important astronomical tools", 3),
      split(
        [
          "If you explain: how binoculars are used",
          "If you explain: how telescopes are used",
        ],
        3,
      ),
      tick("Demonstrated or explained how both are used"),
    ],
  },
  "3.b": {
    prompt: "What does each one use to gather light?",
    fields: [
      {
        kind: "grid",
        label: "Several types, at least one for light beyond the visible",
        rows: 4,
        cols: [
          { name: "Type of telescope", w: 1 },
          { name: "Light it observes", w: 1 },
          { name: "How it is different", w: 2 },
        ],
        lines: 2,
      },
      box("How the types are similar", 3),
      draw(
        [
          "Diagram of one type, if not using a real telescope",
          "Diagram of another type, if not using a real telescope",
        ],
        170,
      ),
    ],
  },
  "3.c": {
    prompt: "What could an instrument record that your eye can't?",
    fields: [
      grid(
        "Three instruments",
        n(3),
        [
          ["Instrument", 1],
          ["Its purpose", 2.4],
        ],
        2,
      ),
    ],
  },
  "3.d": {
    prompt: "What could dust, dew or a bump do to a lens or mirror?",
    fields: [
      grid(
        "Telescopes and binoculars",
        ["Care", "Storage"],
        [
          ["At home", 1],
          ["In the field", 1],
        ],
        3.5,
      ),
    ],
  },
  "4.a": {
    prompt: "Start from a pattern you already know. What is next to it?",
    fields: [
      grid(
        "Constellations you identified",
        n(10),
        [
          ["Constellation", 2],
          ["In the zodiac?", 0.9],
          ["Date (optional)", 0.9],
        ],
        1.4,
      ),
      tick("Identified all 10 outside, at least four of them in the zodiac"),
    ],
  },
  "4.b": {
    prompt:
      "Which is brighter: a star of magnitude 0 or a star of magnitude 2?",
    fields: [
      grid(
        "Stars you identified",
        n(8),
        [
          ["Star", 1.6],
          ["Constellation (optional)", 1.4],
          ["Magnitude", 0.8],
        ],
        1.4,
      ),
      tick("Identified all eight outside, five of magnitude 1 or brighter"),
    ],
  },
  "4.c": {
    prompt:
      "Before you go back outside: what do you think will have moved, and what won't have?",
    fields: [
      draw(
        [
          "Early evening, with the North Star and the horizon",
          "Several hours later, with both again",
        ],
        280,
      ),
      line(
        "Big Dipper or Cassiopeia",
        "Date and time of first sketch",
        "Date and time of second sketch",
      ),
      tick("Made both sketches from direct observation"),
    ],
  },
  "4.d": {
    prompt: "What could dust, damp or a bump do to a lens?",
    fields: [
      grid(
        "Proper care and storage",
        ["At home", "In the field"],
        [
          ["Telescopes", 1],
          ["Binoculars", 1],
        ],
        4,
      ),
    ],
  },
  "5.a": {
    prompt:
      "Where would a planet have to be for us to see part of its unlit side?",
    fields: [
      grid(
        "The five most visible planets",
        n(5),
        [
          ["Planet", 1.4],
          ["Can it appear in phases similar to the Moon's?", 1.6],
        ],
        1.4,
      ),
      box("Why some can and others cannot", 5),
    ],
  },
  "5.b": {
    prompt: "Why might a planet be missing from the evening sky for months?",
    fields: [
      tick("Had permission from parent or guardian to use the internet"),
      {
        kind: "log",
        id: "Planets in the evening sky",
        label: "Planets in the evening sky",
        rows: 12,
        cols: [
          { name: "Month and year", w: 1 },
          { name: "Planet 1 in 5a", w: 1 },
          { name: "Planet 2 in 5a", w: 1 },
          { name: "Planet 3 in 5a", w: 1 },
          { name: "Planet 4 in 5a", w: 1 },
          { name: "Planet 5 in 5a", w: 1 },
        ],
        groups: [
          ["", 1],
          ["Is it observable in the evening sky? When?", 5],
        ],
        lines: 2,
      },
    ],
  },
  "5.c": {
    prompt:
      "What would you see over one night? What would you see over several weeks?",
    fields: [box("How the planets move across the sky", 5)],
  },
  "5.d": {
    prompt: "How did it look different from the stars around it?",
    fields: [
      line("Planet", "Date and time (optional)"),
      box("What you saw", 4),
    ],
  },
  "6.a": {
    prompt: "Which big dark patches can you see first? What is near them?",
    fields: [
      draw(
        ["The face of the Moon, with five seas and five craters labeled"],
        380,
      ),
    ],
  },
  "6.b": {
    prompt: "What could you line the moon up with each time?",
    fields: [
      line("Time", "Place"),
      draw(
        [
          "Sketch 1: phase, position and landmarks (date optional)",
          "Sketch 2: phase, position and landmarks (date optional)",
        ],
        185,
      ),
      draw(
        [
          "Sketch 3: phase, position and landmarks (date optional)",
          "Sketch 4: phase, position and landmarks (date optional)",
        ],
        185,
      ),
      box("The changes you observed, explained", 4),
      tick(
        "Observed on four different days in a single week, at the same time and place",
      ),
      tick("Made at least one sketch from the actual sky"),
    ],
  },
  "6.c": {
    prompt:
      "Picture a ball swinging around on a string. What would it do if you let go?",
    fields: [box("The factors", 4)],
  },
  "6.d": {
    prompt:
      "Hold up a ball in a dark room with one lamp and turn. When is its near side lit?",
    fields: [
      draw(["Lunar eclipse", "Solar eclipse"], 100),
      draw(["New Moon", "First quarter"], 100),
      draw(["Full Moon", "Last quarter"], 100),
      split(["Your explanation: eclipses", "Your explanation: phases"], 4),
    ],
  },
  "7.a": {
    prompt: "What might a radio operator notice when the Sun is very active?",
    fields: [
      split(["Its composition", "Its relationship to other stars"], 4),
      split(
        [
          "Effects of its radiation on Earth's weather",
          "Effects on communications",
        ],
        4,
      ),
    ],
  },
  "7.b": {
    prompt:
      "Sunspots look dark. Does that mean the Sun gives off less energy when it has many?",
    fields: [
      box("Sunspots are", 2),
      box("Effects they may have on solar radiation", 4),
    ],
  },
  "7.c": {
    prompt:
      "Can you see color in any of the stars? What might make two stars different?",
    fields: [
      grid(
        "At least one of each",
        ["Red star", "Blue star", "Yellow star (other than the Sun)"],
        [
          ["Name", 1],
          ["What the color means", 1.8],
        ],
        2.2,
      ),
    ],
  },
  "8": { fields: [tick("Counselor approved your choice")] },
  "8.a": {
    prompt: "What would you most want to show a friend who wasn't there?",
    fields: [
      line("Planetarium or observatory", "Date (optional)"),
      {
        kind: "grid",
        label: "For your report, scrapbook or video (optional)",
        rows: "children",
        cols: [{ name: "Your notes", w: 1.6 }],
        lines: 4,
      },
      tick("Visited the planetarium or observatory"),
      tick("Prepared a written report, scrapbook or video presentation"),
    ],
  },
  "8.b": {
    prompt: "How high will each one be at the time you plan to look?",
    fields: [
      box("Plan for the session", 4),
      box("What you hope to observe (optional)", 3),
      tick("Discussed it with counselor before the session"),
      log(
        "Observation session log",
        12,
        [
          { name: "Celestial object", w: 1.3 },
          { name: "Where you found it: star chart, guidebook or app", w: 1.4 },
          { name: "Date and time (optional)", w: 1 },
          { name: "What you saw", w: 2.6 },
        ],
        2,
      ),
      tick("Observed at least 10 objects beyond those in requirement 4"),
      tick("Used binoculars or a telescope"),
      tick("Reviewed the log or notebook with counselor afterward"),
    ],
  },
  "8.c": {
    prompt: "Which object would make someone say “wow” first?",
    fields: [
      line("Group", "Date and place"),
      box("Plan for the star party", 5),
      grid(
        "What you will show at the star party",
        Array<string>(5).fill(""),
        [
          ["Celestial object", 1],
          ["What you will explain about it", 2.2],
        ],
        1.6,
      ),
      tick("Hosted the star party"),
      tick("Showed and explained objects, using binoculars or a telescope"),
    ],
  },
  "8.d": {
    prompt: "What would help someone who has never looked through a telescope?",
    fields: [
      line("Astronomy club"),
      box("How you helped (optional)", 2),
      tick("Helped the club hold a star party open to the public"),
    ],
  },
  "8.e": {
    prompt: "What in the background could you measure the movement against?",
    fields: [
      line("Object you photographed"),
      grid(
        "Your images",
        Array<string>(6).fill(""),
        [
          ["Label", 2],
          ["Date", 1],
          ["Time", 1],
        ],
        1.4,
      ),
      box("Changes you observed in your images, explained", 4),
      tick("Took the series of images personally"),
      tick("Labeled each image with the date and time"),
      tick("Showed all positions on a star chart or map"),
      tick("Showed the display at school or at a troop meeting"),
    ],
  },
  "8.f": {
    prompt: "What could you see this way that you couldn't see from home?",
    fields: [
      line("Online observing opportunity", "What you observed"),
      box("Your experience", 5),
      tick("Had approval from parent or guardian and counselor"),
      tick("Used it to observe planets, comets, galaxies or the Sun"),
    ],
  },
  "9.a": careers(undefined, "9a"),
  "9.b": hobby(),
};
export default plan;
