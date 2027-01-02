import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const plan: WorksheetPlan = {
  "1": { after: [tick("Discussed all three topics with counselor")] },
  "1.a": {
    prompt: "What have you seen or heard that you would call art? Why?",
    fields: [
      split(["What art is (optional)", "Some forms of art (optional)"], 4),
    ],
  },
  "1.b": {
    prompt: "What would a town with no art at all be like?",
    fields: [box("The importance of art (optional)", 4)],
  },
  "1.c": {
    prompt: "Which picture, song, building or story do you remember best?",
    fields: [
      split(
        [
          "What art means to you (optional)",
          "How art can make you feel (optional)",
        ],
        4,
      ),
    ],
  },
  "2": {
    prompt: "Look at one picture you like. Which of these can you find in it?",
    fields: [
      grid(
        "Elements of art: notes for your talk (optional)",
        ["Line", "Value", "Shape", "Form", "Space", "Color", "Texture"],
        [
          ["What it means", 1.3],
          ["Examples you can show", 1],
        ],
        1.7,
      ),
      discussed,
      tick("Showed examples of each of the seven elements"),
    ],
  },
  "3": {
    prompt:
      "Look at a picture or a poster. Where does your eye go first, and where does it go next?",
    fields: [
      grid(
        "Principles of design: notes for your talk (optional)",
        ["Rhythm", "Balance", "Proportion", "Variety", "Emphasis", "Unity"],
        [["What it means", 1]],
        1.7,
      ),
      discussed,
    ],
  },
  "4": {
    list: true,
    prompt: "What would you enjoy drawing or painting four times?",
    fields: [
      line("Subject you chose (optional)"),
      tick("Rendered your subject in four of these ways"),
    ],
  },
  "5.a": {
    prompt:
      "What small thing is harder to do than it should be? What would make it easier?",
    fields: [
      line("Useful item you designed (5a, optional)"),
      draw(["Space for a sketch of your design (5a, optional)"], 150),
      tick("Made a sketch or model of your design"),
      tick("Got counselor's approval for the promotional piece"),
      tick(
        "Created a promotional piece for the item, using a picture or pictures",
      ),
    ],
  },
  "5.b": {
    prompt: "What is different at the end of your story from the beginning?",
    fields: [
      tick("Told a story with a picture or pictures, or with a 3-D rendering"),
    ],
  },
  "5.c": {
    prompt:
      "Who or what is the logo for? What should people think of when they see it?",
    fields: [
      draw(["Sketch of your logo (5c, optional)"], 125),
      box("What your logo means (5c)", 4),
      tick("Designed the logo"),
      tick("Shared it with counselor and explained what it means"),
      tick(
        "Got permission from parent or guardian, and counselor's approval, to put it on something",
      ),
      tick("Put it on Scout equipment, furniture, ceramics or fabric"),
    ],
  },
  "6": {
    prompt:
      "Which piece did you look at the longest? What would you ask the person who made it?",
    fields: [
      tick("Got permission from parent or guardian, and counselor's approval"),
      line("Place you visited", "Date (optional)"),
      box("What you found out about the art displayed or created there", 5),
      tick("Visited the place"),
      tick("Discussed what you learned with counselor"),
    ],
  },
  "7.a": careers(undefined, "7a"),
  "7.b": hobby(),
};
export default plan;
