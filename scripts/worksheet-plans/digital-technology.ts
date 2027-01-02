import {
  box,
  careers,
  grid,
  hobby,
  line,
  n,
  split,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");
const shared = tick("Shared what you found with counselor");
const approvedOnline = (what: string) =>
  tick(
    `If you put it on the internet: first shared the ${what} with parent or guardian and with counselor, and got approval from both`,
  );

const plan: WorksheetPlan = {
  "1": {
    fields: [tick("Viewed the video, with parent or guardian's permission")],
  },
  "2.a": {
    prompt:
      "How did people listen to music, take a photo or find an answer before you were born?",
    fields: [
      box("A brief history of the changes in digital technology", 5),
      split(
        [
          "Digital technology in your lifetime (optional)",
          "In an adult's lifetime (optional)",
        ],
        4,
      ),
      tick("Discussed how the two lifetimes compare"),
    ],
  },
  "2.b": {
    prompt: "What is annoying about the devices you use now?",
    fields: [box("Computers or devices you imagine", 3)],
  },
  "3.a": {
    prompt:
      "A computer stores only numbers. How could you turn a letter into a number? A color?",
    fields: [
      grid(
        "How each one is digitized for storage",
        ["Text", "Sound", "Pictures"],
        [["Your explanation", 1]],
        2.6,
      ),
    ],
  },
  "3.b": {
    prompt: "After you open the file again, is it exactly the same as before?",
    fields: [
      grid(
        "Two kinds of data compression",
        ["Lossy", "Lossless"],
        [
          ["How it is different from the other", 1.3],
          ["Example of where it might be used", 1],
        ],
        2.8,
      ),
    ],
  },
  "3.c": {
    prompt: "What could the device do if it had no program at all?",
    fields: [
      grid(
        "Two digital devices",
        n(2),
        [
          ["Device", 0.8],
          ["Description", 1.2],
          ["How its programming makes it more useful", 1.5],
        ],
        3,
      ),
    ],
  },
  "3.d": {
    prompt: "Which jobs could you do on all three? Which on only one?",
    fields: [
      grid(
        "Notes for your talk (optional)",
        ["Computers", "Mobile devices", "Gaming consoles"],
        [
          ["Like the others", 1],
          ["Different from the others", 1],
        ],
        1.8,
      ),
      discussed,
    ],
  },
  "3.e": {
    prompt:
      "When a document goes to a printer in the next room, how far does it travel? What about an email to another country?",
    fields: [
      box("A computer network is", 2),
      split(["Local area network (LAN)", "Wide area network (WAN)"], 4),
    ],
  },
  "4.a": {
    prompt:
      "Think of a cook with a recipe and a counter to work on. What in a computer is like each one?",
    fields: [
      box('A program, or software application or "app", is', 2),
      split(
        [
          "How the CPU is used to execute it",
          "How memory is used to execute it",
        ],
        4,
      ),
    ],
  },
  "4.b": {
    prompt: "Which one would you miss first if it stopped working?",
    fields: [
      grid(
        "Four programs or mobile apps",
        n(4),
        [
          ["Program or app", 1],
          ["How it helps", 2],
        ],
        1.6,
      ),
    ],
  },
  "4.c": {
    prompt: "What would you lose if a device stopped working today?",
    fields: [
      box("Malware is", 2),
      split(
        [
          "How to protect your digital devices",
          "How to protect the information stored on them",
        ],
        4,
      ),
    ],
  },
  "4.d": {
    prompt: "Where have you seen a machine read one of these?",
    fields: [
      grid(
        "Three kinds of tags and codes",
        ["Barcode", "QR code", "RFID tag"],
        [
          ["What it is", 1],
          ["Data it contains", 1],
          ["Two or more examples of where it is used", 1.2],
        ],
        3,
      ),
    ],
  },
  "5.a": {
    prompt:
      "Think of sending a photo, watching a video and opening a web page. Does the data move the same way?",
    fields: [
      grid(
        "Ways data can be transferred",
        ["1", "2", "3 (optional)"],
        [
          ["Way", 1],
          ["Description", 2.2],
        ],
        2.2,
      ),
    ],
  },
  "5.b": {
    prompt:
      "Which words would you type first? What would you add if the results were not about Scouts?",
    fields: [
      line("Court of honor or campfire program"),
      grid(
        "Ideas from at least three different websites",
        n(3),
        [
          ["Website", 1],
          ["Ideas", 2],
        ],
        2.4,
      ),
      box("How you used a search engine to find them", 3),
      tick("Got parent or guardian's permission to search"),
      tick("Presented the ideas to counselor"),
    ],
  },
  "5.c": {
    prompt: "What can you learn by looking closely at the address bar?",
    fields: [
      split(
        [
          "How to tell whether the site's security certificate can be trusted",
          "What it means to use this kind of connection",
        ],
        5,
      ),
      tick(
        "Used a web browser to connect to an HTTPS website, with parent or guardian's permission",
      ),
    ],
  },
  "6": {
    after: [
      tick("Copied the files for all three projects to a backup device"),
      tick("Shared all three finished projects with counselor"),
    ],
  },
  "6.a": {
    fields: [
      tick(
        "Used a spreadsheet or database program to make a food budget for a patrol weekend campout, or a troop roster with each Scout's name, rank, patrol and telephone number",
      ),
      tick(
        "If you made the roster: showed that you can sort it by rank, by patrol, and alphabetically by name",
      ),
    ],
  },
  "6.b": {
    fields: [
      tick(
        "Used a word processor to write a draft letter inviting the parents or guardians to a troop event",
      ),
    ],
  },
  "6.c": {
    fields: [
      tick(
        "Used a graphics program to design and draw a campsite plan for your troop, or to create a flyer for an upcoming troop event",
      ),
      tick("If you made the flyer: included text and some type of visual"),
    ],
  },
  "6.d": {
    fields: [
      line("Topic approved by counselor (6d)"),
      tick(
        "Used presentation software to develop a report with at least five slides, each with text and some type of visual",
      ),
      tick("Shared and discussed the report with counselor"),
    ],
  },
  "6.e": {
    fields: [
      tick("Used a digital device to take a picture of a troop activity"),
      tick(
        "Sent or transferred it to a device where it can be shared with counselor",
      ),
    ],
  },
  "6.f": {
    fields: [
      tick("Made a digital recording of your voice"),
      tick("Transferred the file to a different device"),
      tick("Had counselor play back the recording"),
    ],
  },
  "6.g": {
    fields: [
      tick(
        "Created a blog as an online journal of your Scouting activities, including group discussions and meetings, campouts and other events",
      ),
      tick(
        "Included at least five entries and two photographs or illustrations",
      ),
      tick("Shared the blog with counselor"),
      approvedOnline("blog"),
    ],
  },
  "6.h": {
    fields: [
      tick(
        "Created a webpage for your troop, patrol, school or place of worship",
      ),
      tick(
        "Included at least three articles, two photographs or illustrations, and one link to a website of interest to your audience",
      ),
      approvedOnline("webpage"),
      tick("Shared the webpage and discussed it with counselor"),
    ],
  },
  "7.a": {
    prompt:
      "A company makes a new game console. What about it might a rival want to copy?",
    fields: [
      grid(
        "Four protections",
        ["Copyright", "Patents", "Trademarks", "Trade secrets"],
        [
          ["What it is", 1],
          ["Why it exists", 1],
        ],
        2.6,
      ),
    ],
  },
  "7.b": {
    prompt:
      "Who decides whether a program may be copied? Where do they say so?",
    fields: [box("When it is permissible", 3)],
  },
  "7.c": {
    prompt:
      "What does one side say was copied or used? How does the other side answer?",
    fields: [
      line("Article or internet report"),
      box("Notes about the legal case (optional)", 4),
      tick(
        "If you used a report on the internet: got parent or guardian's permission",
      ),
      discussed,
    ],
  },
  "8.a": {
    prompt: "Where does a device go after it is thrown in the trash?",
    fields: [
      box("Why proper disposal is important (8a)", 3),
      line(
        "Hazardous chemical 1",
        "Hazardous chemical 2",
        "Hazardous chemical 3",
      ),
    ],
  },
  "8.b": {
    prompt: "What would you want to know before you handed over an old device?",
    fields: [box("Why it is important to use a certified recycler (8b)", 4)],
  },
  "8.c": {
    prompt: "Could a part of an old device be used again? Which part?",
    fields: [
      line("Organization you found (8c)"),
      box("What happens to the waste", 4),
      shared,
    ],
  },
  "8.d": {
    prompt: "What is the first thing done to a device when it arrives?",
    fields: [
      line("Recycling center you visited (8d)"),
      box("What happens to the waste", 3),
      tick("Visited the recycling center"),
      tick("Shared what you learned with counselor"),
    ],
  },
  "8.e": {
    prompt:
      "Which kinds of battery does the center take? Are they all handled the same way?",
    fields: [
      line("Battery recycling center (8e)"),
      split(
        [
          "What it does to recycle batteries",
          "Proper methods for recycling batteries",
        ],
        4,
      ),
      tick("Shared what you learned with counselor"),
    ],
  },
  "9.a": careers(undefined, "9a"),
  "9.b": hobby(),
};
export default plan;
