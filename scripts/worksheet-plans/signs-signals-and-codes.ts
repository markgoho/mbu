import {
  box,
  careers,
  draw,
  grid,
  hobby,
  line,
  n,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { PlanField, WorksheetPlan } from "../lib/worksheet-plan.ts";

const activity = (which: string): PlanField[] => [
  grid(
    `${which} activity you picked: five signals`,
    n(5),
    [
      ["Signal", 1.3],
      ["What it means", 1.2],
      ["Why it is used", 1.2],
    ],
    2,
  ),
];

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "How would you get a message across a noisy room, a wide valley or a busy road?",
    fields: [
      split(
        [
          "Why they are important, and why people need different methods (optional)",
          "History and development of signs, signals and codes (optional)",
        ],
        7,
      ),
      tick(
        "Discussed why they are important and why people need different methods",
      ),
      tick("Discussed their history and development"),
    ],
  },
  "2": {
    prompt:
      "From high above, what would stand out from everything around it? Draw or use photos only: a real distress signal is for a real emergency.",
    fields: [
      box("Why signaling is important in emergency communications", 4),
      draw(
        [
          "Distress signals, if you don't use photos",
          "More distress signals, if you don't use photos",
        ],
        170,
      ),
      talk(
        "signals to attract airborne search-and-rescue personnel, if lost or in a disaster",
      ),
      tick("Illustrated the signals with photos or drawings"),
    ],
  },
  "3.a": {
    prompt:
      "How many different signals make up a Morse code message? What could you use to send them?",
    fields: [
      split(["What Morse code is", "Various means by which it can be sent"], 5),
      box("Your first name in Morse code (optional)", 2),
      tick("Spelled your first name using Morse code"),
      tick("Sent or received a message of six to 10 words using Morse code"),
    ],
  },
  "3.b": {
    prompt:
      "If you know English, what would you still have to learn before you could use ASL? Besides the hands, what else might carry meaning?",
    fields: [
      split(
        ["What American Sign Language (ASL) is", "How it is used today"],
        5,
      ),
      tick("Spelled your first name using ASL"),
      tick("Sent or received a message of six to 10 words using ASL"),
    ],
  },
  "4.a": {
    prompt:
      "What would you do on a ship if you could see another crew but not hear them?",
    fields: [
      grid(
        "Semaphore",
        ["What it is", "Why it is used", "How it is used", "Where it is used"],
        [["Your explanation", 1]],
        2.3,
      ),
    ],
  },
  "4.b": {
    prompt:
      "Look at a chart of each kind. What changes from one letter to the next?",
    fields: [split(["Semaphore flags", "Nautical flags"], 6)],
  },
  "4.c": {
    fields: [tick("Completed 4a and 4b first")],
  },
  "4.c.1": {
    prompt:
      "When you face someone, is your right side on the same side as theirs? Why might that matter here?",
    fields: [
      tick("Spelled your first name using semaphore"),
      tick("Sent or received a message of six to 10 words using semaphore"),
    ],
  },
  "4.c.2": {
    prompt: "Why might these flags use only a few bold colors?",
    fields: [
      grid(
        "Ten nautical flags",
        n(10),
        [
          ["Flag", 1],
          ["What it means (optional)", 2],
        ],
        1.5,
      ),
      tick("Identified all 10 using illustrations or photographs"),
      talk("why nautical flags are important", 3),
    ],
  },
  "5": {
    prompt:
      "Where might you find braille in a public place? What would it be there to tell someone?",
    fields: [
      split(
        [
          "How braille is read",
          "How it helps people who are blind or have low vision to communicate",
        ],
        6,
      ),
    ],
  },
  "5.a": {
    prompt: "In each cell, which places have a dot and which are empty?",
    fields: [
      tick(
        "By sight or touch: identified the braille letters that spell your name",
      ),
      box("The braille message you decoded", 2),
      tick("By sight or touch: decoded a message at least six words long"),
    ],
  },
  "5.b": {
    prompt:
      "How will your reader know where one word ends and the next one begins?",
    fields: [
      draw(["Your message in braille, if you don't use another sheet"], 130),
      line("What it says (optional)"),
      tick("Created a message at least six words long"),
      tick("Shared it with counselor"),
    ],
  },
  "6.a": {
    prompt:
      "Which signals work even when nobody is looking? Who might miss them?",
    fields: [
      grid(
        "Six sound-only signals in use today",
        n(6),
        [
          ["Signal", 1],
          ["Description", 2],
        ],
        1.6,
      ),
      split(
        [
          "Pros of sound signals versus other types (optional)",
          "Cons of sound signals versus other types (optional)",
        ],
        3,
      ),
      tick("Discussed the pros and cons with counselor"),
    ],
  },
  "6.b": {
    prompt: "Where should you stand so that everyone can see your hands?",
    fields: [
      grid(
        "Six silent Scout signals (optional)",
        n(6),
        [
          ["Signal", 1],
          ["What it tells the group to do", 1.4],
        ],
        1.4,
      ),
      tick("Demonstrated six different silent Scout signals to counselor"),
      tick(
        "Used them to direct the movements and actions of your patrol or troop",
      ),
    ],
  },
  "7": {
    prompt:
      "What could you use as a marker without picking, cutting or damaging anything?",
    fields: [
      grid(
        "Trail signs and markers you used (optional)",
        n(6),
        [
          ["Sign or marker", 1],
          ["What it means", 1.4],
        ],
        1.5,
      ),
      tick(
        "On a Scout outing: laid out a trail of at least one mile for your patrol or troop to follow",
      ),
      tick("Used at least six different trail signs and markers"),
      tick(
        "After the Scouts completed it: replaced or returned the markers to their original locations",
      ),
      tick("Followed the Leave No Trace Seven Principles and the Outdoor Code"),
    ],
  },
  "8": {
    list: true,
    prompt:
      "What makes it hard to just talk during this activity? Practice well away from traffic and working machines.",
    fields: [
      line("First activity", "Second activity", "Third activity"),
      tick("If you picked 8e: selected the activity with counselor"),
      ...activity("First"),
      ...activity("Second"),
      ...activity("Third"),
      tick("Demonstrated five signals for each of the three activities"),
    ],
  },
  "9": {
    prompt:
      "Look at a phone, a clothing label or a door. What tells you something without words?",
    fields: [
      grid(
        "Ten symbols used in everyday life (optional)",
        n(10),
        [
          ["Symbol", 1],
          ["What it means", 1.6],
        ],
        1.5,
      ),
      tick("Shared 10 examples with counselor"),
      draw(["Your own symbol"], 150),
      box("What your symbol means", 2),
      tick("Shared your own symbol with counselor"),
    ],
  },
  "9.a": {
    prompt:
      "What can you tell from a sign's shape and color before you read it?",
    fields: [
      grid(
        "Ten traffic signs",
        n(10),
        [
          ["Sign", 1],
          ["What it means", 1.6],
        ],
        1.4,
      ),
      tick("Showed an example of each sign"),
    ],
  },
  "9.b": {
    prompt: "What would be hard to work out from this map without the legend?",
    fields: [
      box("What a map legend is", 2),
      talk("why a map legend is important", 2),
      grid(
        "Ten map symbols",
        n(10),
        [
          ["Symbol", 1],
          ["What it means", 1.6],
        ],
        1.4,
      ),
      tick("Pointed out all 10 on a topographical map"),
    ],
  },
  "9.c": {
    prompt: "Could the same symbol mean something else to another person?",
    fields: [
      talk("text-message symbols and why they are commonly used", 3),
      grid(
        "Your favorite 10 text symbols or emoticons",
        n(10),
        [
          ["Symbol (draw or describe it)", 1.1],
          ["Meaning or usage", 1.5],
          ["Identified? (optional)", 0.8],
        ],
        1.4,
      ),
      tick(
        "Asked parent, guardian or counselor to identify the meaning or usage of each one",
      ),
    ],
  },
  "10": {
    prompt:
      "If someone found your coded message, what might give it away? Pick a message with nothing private in it.",
    fields: [
      talk("the history of secret code writing (cryptography)", 4),
      box("Code key", 9),
      box("Your message, up to 25 words", 3),
      box("Your message in code", 4),
      tick("Shared the message with a friend or fellow Scout"),
      tick("Shared the message and code key with counselor"),
      tick("Discussed how effective your code is"),
    ],
  },
  "11.a": careers(undefined, "11a"),
  "11.b": hobby(),
};
export default plan;
