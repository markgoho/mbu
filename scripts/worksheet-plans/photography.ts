import { box, grid, line, split, tick } from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const shared = tick("Shared your work with counselor");
const effect = "How it can affect the quality of a picture";

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "When your eye is on the camera, what are you not looking at?",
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
      grid(
        "Environmental situations",
        ["Weather", "Sun", "Water"],
        [["How you would prepare", 1]],
        2,
      ),
    ],
  },
  "1.b": {
    fields: [
      tick("Got permission from parent or guardian"),
      tick('Viewed the Personal Safety Awareness "Digital Safety" video'),
    ],
  },
  "2.a": {
    prompt:
      "Look at a photo taken at night. How is it different from one taken at noon?",
    fields: [
      grid(
        "Light",
        ["Natural light", "Low light", "Artificial light"],
        [[effect, 1]],
        2.2,
      ),
    ],
  },
  "2.b": {
    prompt:
      "When you change one of these, what changes in the picture besides its brightness?",
    fields: [
      grid(
        "Exposure",
        ["Aperture (f-stops)", "Shutter speed", "ISO"],
        [[effect, 1]],
        2.2,
      ),
    ],
  },
  "2.c": {
    prompt:
      "Look at a picture of one person or one flower. Is the background sharp or soft?",
    fields: [box("How depth of field can affect a picture", 4)],
  },
  "2.d": {
    prompt:
      "Look at a picture you like. Where does your eye go first? What sent it there?",
    fields: [
      grid(
        "Composition",
        ["Rule of thirds", "Leading lines", "Framing", "Depth"],
        [[effect, 1]],
        2.2,
      ),
    ],
  },
  "2.e": {
    prompt:
      "Look at the room through a paper tube, then without it. What is different?",
    fields: [box("How angle of view can affect a picture", 4)],
  },
  "2.f": {
    prompt:
      "How could a picture of a moving bicycle look frozen? How could it look fast?",
    fields: [
      split(["What stop action can do", "What blurred motion can do"], 5),
    ],
  },
  "2.g": {
    prompt:
      "Think of somebody jumping. What would you lose if the picture came one second later?",
    fields: [box("How the decisive moment can affect a picture", 4)],
  },
  "3": {
    prompt:
      "What does a phone camera have in common with a big camera that has a separate lens?",
    fields: [
      {
        kind: "grid",
        label: "Basic parts of a camera",
        rows: 6,
        cols: [
          { name: "Part", w: 1 },
          { name: "What it does", w: 2.2 },
        ],
        lines: 1.6,
      },
      split(
        [
          "How a camera operates",
          "How an exposure is made when you take a picture",
        ],
        7,
      ),
    ],
  },
  "4": {
    list: true,
    prompt: "What subject will stay put long enough for you to try it twice?",
    fields: [
      line(
        "Subject for your first choice (optional)",
        "Subject for your second choice (optional)",
      ),
      tick("Did two of these, photographing one subject both ways for each"),
      shared,
    ],
  },
  "5": {
    list: true,
    prompt:
      "Which of these could you photograph with people, animals or places you already know? Who should you ask first?",
    fields: [tick("Photographed three of these"), shared],
  },
  "6": {
    prompt:
      "Look at one of your photos. What would you fix without taking it again?",
    fields: [
      box("How software allows you to enhance a photograph", 5),
      tick("Selected a photo you have taken"),
    ],
    after: [tick("Shared what you did to the photo with counselor")],
  },
  "6.a": { fields: [tick("Cropped it")] },
  "6.b": {
    fields: [tick("Adjusted the exposure or made a color correction")],
  },
  "6.c": {
    fields: [
      line("What you did (optional)"),
      tick("Showed another way to improve the picture for impact"),
    ],
  },
  "7": {
    fields: [line("Event or topic of your visual story")],
  },
  "7.a": {
    prompt:
      "How will a viewer know where the story starts? How will they know it is over?",
    fields: [
      {
        kind: "grid",
        label: "Images you need for your photo story (7a)",
        rows: 12,
        cols: [
          { name: "Image to photograph", w: 1.6 },
          { name: "What it adds to the story (optional)", w: 1.4 },
        ],
        lines: 1.6,
      },
    ],
  },
  "7.b": {
    fields: [
      box("Your counselor's input (optional)", 3),
      tick("Shared your plan with counselor"),
      tick("Got counselor's input and approval before you proceeded"),
    ],
  },
  "7.c": {
    prompt:
      "If you took one image away, would the story still make sense? What if you swapped two?",
    fields: [
      tick(
        "Selected eight to 12 images, none of them created for requirements 4, 5 and 6",
      ),
      tick(
        "Arranged them in order and mounted the prints on a poster board, or created an electronic presentation",
      ),
      tick("Shared your visual story with counselor"),
    ],
  },
  "8": {
    prompt:
      "Look at the photos around you: in ads, news and books. Who gets paid to take them?",
    fields: [
      line("Career 1", "Career 2", "Career 3"),
      line("The one you picked"),
      box("How to prepare for it", 4),
      split(
        [
          "Education required (optional)",
          "Training required (optional)",
          "Why it might interest you (optional)",
        ],
        6,
      ),
      tick(
        "Discussed the education and training required, and why it might interest you",
      ),
    ],
  },
};
export default plan;
