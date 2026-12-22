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
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { Column, WorksheetPlan } from "../lib/worksheet-plan.ts";

const discussed = tick("Discussed with counselor");

const listening = (period: Column): Column[] => [
  period,
  { name: "Date", w: 0.7, short: true },
  { name: "Time", w: 0.7, short: true },
  { name: "Frequency", w: 0.9, short: true },
  { name: "Station", w: 1.4 },
  { name: "Location", w: 1.4 },
  { name: "Signal strength", w: 0.9, short: true },
  { name: "What you heard (optional)", w: 1.8 },
];

const plan: WorksheetPlan = {
  "1.a": {
    prompt: "If something goes wrong, where do you want the electricity to go?",
    fields: [
      grid(
        "Grounding",
        [
          "DC circuits",
          "AC circuits",
          "Power outlets",
          "Antennas",
          "Lightning",
        ],
        [["Safety precautions", 1]],
        2,
      ),
    ],
  },
  "1.b": {
    prompt: "What must you make sure of before you touch the person?",
    fields: [
      split(["Preventing electrical burns", "Treating electrical burns"], 5),
    ],
  },
  "1.c": {
    prompt: "Where does your phone charge at night, and what is it lying on?",
    fields: [box("Preventing lithium-ion battery fires", 4)],
  },
  "2.a": {
    prompt:
      "Each step from 300 kHz to 3 MHz to 30 MHz is ten times bigger. How will you space them?",
  },
  "2.a.1": {
    fields: [draw(["Electromagnetic spectrum, 300 kHz to 3,000 MHz"], 210)],
  },
  "2.a.2": { fields: [tick("Labeled")] },
  "2.a.3": {
    fields: [
      grid(
        "Radio services on your chart (optional record)",
        n(8),
        [
          ["Radio service", 1.4],
          ["Frequency", 1],
        ],
        1.3,
      ),
      tick("Located at least eight, with four amateur bands"),
    ],
  },
  "2.b": {
    prompt: "Who can talk, who can only listen, and who is paying for it?",
    each: [{ kind: "talk", lines: 3 }],
  },
  "3.a": {
    prompt:
      "How could a signal reach the next town? How could it reach another continent?",
    fields: [draw(["How different wavelengths travel"], 210)],
  },
  "3.b": {
    prompt: "Listen to one of them if you can. What do they send all day?",
    fields: [box("How WWV and WWVH can help you", 4)],
  },
  "3.c": { fields: [split(["A distant (DX) station", "A local station"], 3)] },
  "4.a": {
    prompt:
      "If you had only a flashlight, how many ways could you send a message?",
    fields: [
      grid(
        "How each one carries information: notes for your talk (optional)",
        ["CW (Morse code)", "AM", "FM", "SSB", "Frequency hopping"],
        [["How it works", 1]],
        2,
      ),
      discussed,
    ],
  },
  "4.b": { fields: [{ kind: "talk", lines: 4 }] },
  "4.c": { fields: [{ kind: "talk", lines: 4 }] },
  "4.d": {
    prompt: "Run a speed test on Wi-Fi, then on a cable if you can.",
    fields: [{ kind: "talk", lines: 4 }],
  },
  "5.a": {
    prompt:
      "Which one would you want to understand a radio, and which to repair it?",
    fields: [split(["A block diagram", "A schematic diagram"], 4)],
  },
  "5.b": {
    prompt:
      "Follow your voice from the microphone out, then a reply coming back in.",
    fields: [
      draw(["Block diagram of a radio station"], 200),
      grid(
        "What each part of the station does: notes for your talk (optional)",
        [
          "Microphone",
          "Speaker",
          "Transceiver",
          "Transmitter",
          "Receiver",
          "Amplifier",
          "Feedline",
          "Antenna",
        ],
        [["Function", 1]],
        1.5,
      ),
      discussed,
    ],
  },
  "5.c": {
    prompt: "Walk through your home. What works without a wire?",
    fields: [
      grid(
        "Devices and services that use radio (as many as you can list)",
        n(8),
        [
          ["Device or service", 1.6],
          ["Analog or digital (optional)", 1],
        ],
        1.4,
      ),
    ],
  },
  "5.d": {
    prompt: "How would you hear about a storm while you were asleep?",
    fields: [box("How NOAA Weather Radio can alert you", 4)],
  },
  "5.e": {
    fields: [split(["How RFID works", "Uses in everyday life"], 5)],
  },
  "6.a": {
    prompt: "Radio waves don't stop at a border. Who sorts that out?",
    fields: [
      split(
        ["What the FCC does (optional)", "How the ITU differs (optional)"],
        4,
      ),
      discussed,
    ],
  },
  "6.b": {
    prompt:
      "What are the call signs of the stations you hear? What do they have in common?",
    fields: [
      split(
        ["In broadcast radio (optional)", "In amateur radio (optional)"],
        4,
      ),
      discussed,
    ],
  },
  "6.c": {
    prompt: "Say B, D, E, P and T over a bad phone line. What happens?",
    fields: [{ kind: "talk", lines: 3 }],
  },
  "7.a": {
    prompt: "What happens to your call when you ride across town?",
    fields: [
      box("How cellular systems differ from broadcast and hobby radio", 5),
    ],
  },
  "7.b": {
    fields: [split(["What Airplane Mode is", "Why it is important"], 4)],
  },
  "7.c": {
    prompt: "Who told your phone what time it is?",
    fields: [split(["Correct time", "Locations", "Elevations"], 5)],
  },
  "7.d": {
    prompt:
      "Think of a campout. When would your phone help, and when would it let you down?",
    fields: [
      split(["Benefits in emergencies", "Limitations in emergencies"], 5),
    ],
  },
  "7.e": { fields: [box("How wireless charging works", 4)] },
  "8": {
    optionPages: { "8.e": "FRS and GMRS Walkie Talkies" },
  },
  "9.a": careers("Advancement"),
  "9.b": {
    ...hobby("Hobby or volunteer service", "Training and licensing needed"),
  },

  // Option A: Amateur Radio
  "8.a.1": {
    prompt:
      "What could someone do with a radio that they can't do with a phone?",
    fields: [
      split(
        ["Why the FCC has an amateur radio service", "Activities on the air"],
        5,
      ),
    ],
  },
  "8.a.2": {
    fields: [
      grid(
        "License classes",
        ["Technician", "General", "Extra Class"],
        [
          ["License requirements", 1],
          ["Privileges", 1],
        ],
        3,
      ),
      line("Who administers the exams"),
    ],
  },
  "8.a.3": {
    prompt: "Listen to a contact first. Which words did you not know?",
    fields: [
      grid(
        "Q signals or amateur radio terms",
        n(5),
        [
          ["Signal or term", 0.8],
          ["What it means", 2],
        ],
        1.6,
      ),
    ],
  },
  "8.a.4": {
    prompt: "If they could hear only one sentence, what would it have to say?",
    fields: [box("How you would make an emergency call", 5)],
  },
  "8.a.5": {
    prompt: "Which one would you take on a hike? Which one stays home?",
    fields: [
      grid(
        "Transceivers",
        ["Handheld", "Mobile", "Base station"],
        [
          ["How it is different", 1],
          ["Uses", 1],
        ],
        2.4,
      ),
      box("The use of amateur radio repeaters", 3),
    ],
  },
  "8.a.6": {
    prompt: "Practice your opening and your sign-off out loud first.",
    fields: [
      log("Contact log", 5, [
        { name: "Date", w: 0.8, short: true },
        { name: "Start (UTC)", w: 0.7, short: true },
        { name: "End (UTC)", w: 0.7, short: true },
        { name: "Station (call sign)", w: 1.2, short: true },
        { name: "Frequency", w: 0.9, short: true },
        { name: "Mode", w: 0.7, short: true },
        { name: "Report sent", w: 0.7, short: true },
        { name: "Report received", w: 0.8, short: true },
        { name: "Notes (optional)", w: 1.6 },
      ]),
      tick("Carried on a 10-minute real or simulated contact"),
      tick("Used call signs, Q signals and abbreviations"),
      tick("Or, if licensed: showed five QSL cards"),
    ],
  },

  // Option B: Radio Broadcasting
  "8.b.1": {
    fields: [
      split(
        [
          "Power levels (optional)",
          "Frequencies (optional)",
          "Low-power stations (optional)",
        ],
        5,
      ),
      discussed,
    ],
  },
  "8.b.2": {
    prompt: "Time a real half hour of radio. How long does each part last?",
    fields: [
      grid(
        "KBSA program schedule: exactly one-half hour",
        n(14),
        [
          ["Start", 0.6],
          ["Length", 0.6],
          ["What is on (music, news, commercial, station ID)", 2.6],
        ],
        1.4,
      ),
      tick("Recorded the program"),
    ],
  },
  "8.b.3": {
    prompt: "Listen to the commercials. Who are they trying to reach?",
    fields: [
      log("Broadcast station log", n(15), [
        { name: "Date", w: 0.7, short: true },
        { name: "Time", w: 0.7, short: true },
        { name: "Frequency", w: 0.8, short: true },
        { name: "Call sign", w: 0.8, short: true },
        { name: "What you heard (optional)", w: 1.6 },
        { name: "Program format (five stations)", w: 1.3 },
        { name: "Target audience (five stations)", w: 1.3 },
      ]),
    ],
  },
  "8.b.4": {
    fields: [
      grid(
        "Broadcasting terms",
        n(8),
        [
          ["Term", 0.8],
          ["What it means", 2],
        ],
        1.6,
      ),
    ],
  },
  "8.b.5": {
    prompt: "How did you last hear a song or a show? Did it come over the air?",
    fields: [
      split(
        [
          "Internet streaming (optional)",
          "Satellite radio (optional)",
          "Podcasts (optional)",
        ],
        4,
      ),
      discussed,
    ],
  },

  // Option C: Shortwave and Medium-Wave Listening
  "8.c.1": {
    prompt: "Guess first: will you hear more by day or by night?",
    fields: [
      log(
        "Shortwave log",
        28,
        listening({ name: "Hour (1 to 4), day or night", w: 1, short: true }),
      ),
      tick("Listened for four one-hour periods"),
      tick("Listened for at least one hour in daylight"),
      tick("Listened for at least one hour at night"),
      tick("Located the stations on a map or globe"),
    ],
  },
  "8.c.2": {
    fields: [
      log(
        "Medium-wave log",
        28,
        listening({ name: "Day or night", w: 0.7, short: true }),
      ),
      tick("Listened for one hour in daylight, one at night"),
      tick("Located the stations on a map or globe"),
    ],
  },
  "8.c.3": {
    prompt:
      "Find a station you logged by day and by night. Was it as strong both times?",
    fields: [
      split(
        [
          "Loudest frequencies, daytime sessions",
          "Loudest frequencies, nighttime sessions",
        ],
        4,
      ),
      box("Why signal strength differed from one period to the next", 5),
    ],
  },
  "8.c.4": {
    prompt: "What changes high above you when the sun goes down?",
    fields: [box("Why some distant stations are heard only at night", 5)],
  },
  "8.c.5": {
    fields: [
      line("Broadcasts you played (optional)"),
      tick("Demonstrated, with international broadcasts"),
    ],
  },

  // Option D: Amateur Radio Direction Finding
  "8.d.1": {
    prompt: "Who might need to find a radio signal, other than for fun?",
    fields: [
      box("Amateur radio direction finding is", 3),
      split(["Why it is important as an activity", "And in competition"], 4),
    ],
  },
  "8.d.2": {
    fields: [split(["Frequencies used", "Equipment used"], 5)],
  },
  "8.d.3": {
    prompt: "Turn an antenna slowly while you listen. What do you notice?",
    fields: [
      line("Frequency it is built for (optional)"),
      tick("Built the antenna"),
    ],
  },
  "8.d.4": {
    fields: [tick("Took part, using your antenna")],
  },
  "8.d.5": {
    prompt: "What does one bearing tell you? What does a second one add?",
    fields: [
      draw(["Map of how you located the fox (optional)"], 170),
      tick("Showed it on a map"),
    ],
  },

  // Option E: FRS and GMRS walkie talkies
  "8.e.1": {
    prompt:
      "Read the package or manual of a walkie talkie. Which service is it for?",
    fields: [
      grid(
        "What they are, and how they differ",
        [
          "FRS",
          "GMRS",
          "Other commercial two-way radios",
          "Citizens Band (CB)",
          "Amateur radio (ham)",
        ],
        [["What it is, and how it is different", 1]],
        2.4,
      ),
    ],
  },
  "8.e.2": { each: [split(["FRS", "GMRS"], 2.5)] },
  "8.e.2.e": {
    prompt:
      "With FRS radios, walk away from a friend and keep talking. Where does it fade?",
    fields: [split(["Effective range", "What limits it"], 3)],
  },
  "8.e.2.f": { fields: [{ kind: "box", lines: 3 }] },
  "8.e.2.g": { fields: [{ kind: "box", lines: 3 }] },
  "8.e.3": {
    prompt: "What did you have to say twice?",
    fields: [
      line("Hike, event or game (optional)"),
      tick("Used the radios"),
      talk("what you learned", 4),
    ],
  },
};
export default plan;
