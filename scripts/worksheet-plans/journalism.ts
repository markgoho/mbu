import {
  box,
  careers,
  grid,
  hobby,
  line,
  log,
  split,
  talk,
  tick,
} from "../lib/worksheet-plan-fields.ts";
import type { WorksheetPlan } from "../lib/worksheet-plan.ts";

const permission = tick(
  "Got permission from parent or guardian, and counselor's approval",
);

const plan: WorksheetPlan = {
  "1": {
    prompt:
      "If someone could stop a story before anyone read it, what might people never find out?",
    fields: [
      split(
        [
          "What freedom of the press is",
          "How the First Amendment guarantees that you can voice your opinion",
          "How to distinguish between fact and opinion",
        ],
        7,
      ),
      grid(
        "What each term means",
        [
          "Libel",
          "Slander",
          "Defamation",
          "Fair comment and criticism",
          "Public figure",
          "Privacy",
          "Malice",
        ],
        [["Your explanation", 1]],
        1.6,
      ),
      talk("how these matters relate to ethics in journalism"),
    ],
  },
  "2.a": {
    prompt:
      "Which parts will you do online? You don't need your own account: a parent or guardian could open the social media feed with you.",
    fields: [
      tick(
        "Asked parent or guardian's permission for anything you do online in this option",
      ),
    ],
  },
  "2.a.1": {
    prompt:
      "What is the first thing each story tells you? Who gets quoted, and who doesn't?",
    fields: [
      line("Date (Option A)", "Event"),
      log(
        "One event, four sources",
        [
          "Local news source or newspaper",
          "National news source or newspaper",
          "News magazine (online or printed)",
          "Social media news feed",
        ],
        [
          { name: "Name of the source", w: 1 },
          { name: "How long the story is", w: 0.8 },
          {
            name: "How fair and accurate it is in presenting different points of view",
            w: 2,
          },
          { name: "How the source handled the story", w: 2 },
        ],
        6,
      ),
      tick("Read all four sources on the same day"),
      tick(
        "Clipped, read and compared a story about the same event from each source",
      ),
      tick("Told counselor what you found"),
    ],
  },
  "2.a.2": {
    prompt:
      "Who pays for the news you read? How might that matter to the people who write it?",
    fields: [
      line("Newspaper, magazine or news site"),
      tick(
        "Visited its office, or made a virtual visit that counselor approved in advance",
      ),
      tick(
        "Asked for a tour of the various divisions (editorial, business and printing)",
      ),
      split(
        [
          "Management's relations with reporters, editors and photographers (optional)",
          'What makes a "good" newspaper, magazine or news site (optional)',
        ],
        6,
      ),
      tick(
        "Talked to an executive from the business side about both of these topics",
      ),
    ],
  },
  "2.b.1": {
    prompt:
      "Besides the person reading the news, what do you see or hear in each story?",
    fields: [
      line("Date (Option B)"),
      tick(
        "Got permission from parent or guardian to view the online news source",
      ),
      tick(
        "All on the same day: watched a local and a national network newscast, listened to a radio newscast, and viewed a national broadcast news source online",
      ),
      log("News items and features", 28, [
        { name: "Local, national, radio or online", w: 1.1 },
        { name: "News item or feature", w: 2.4 },
        { name: "Elements used", w: 2 },
        { name: "Time (min:sec)", w: 0.8, short: true },
        { name: "Online space", w: 1 },
      ]),
      box("How the story lists compare", 4),
      talk("whether the stories are fair and accurate", 4, "Option B"),
      box(
        "Why different outlets treated the stories differently and/or presented a different point of view",
        5,
      ),
    ],
  },
  "2.b.2": {
    prompt:
      "What has to happen at the station before a story can go on the air?",
    fields: [
      line("Radio or television station"),
      tick("Visited the station"),
      tick(
        "Asked for a tour of the various departments, concentrating on those related to news broadcasts",
      ),
      split(
        [
          "Station operations, and how management and the news staff work together (optional)",
          'What makes a "good" station (optional)',
        ],
        6,
      ),
      tick(
        "Talked to the station manager or another station executive about these topics",
      ),
      tick("If it was possible: went with a reporter to cover a news event"),
    ],
  },
  "3": {
    prompt:
      "Which story would still be worth reading next month? Which has to run today?",
    fields: [
      split(["A hard news story (optional)", "A feature story (optional)"], 5),
      tick("Discussed the differences between them"),
      grid(
        "The five W's and H",
        ["W", "W", "W", "W", "W", "H"],
        [
          ["Word", 0.7],
          ["What it tells the reader", 2.4],
        ],
        1.6,
      ),
    ],
  },
  "3.a": {
    prompt: "What about this event made you want to tell someone?",
    fields: [
      line("Event (3a)"),
      { kind: "pick", items: ["Hard news article", "Feature article"] },
      { kind: "pick", items: ["Print", "Online", "Audio", "Video"] },
      box("Article (3a), if you don't use another sheet", 16),
      tick("Shared the article with counselor"),
    ],
  },
  "3.b": {
    prompt:
      "What has this person done that you would like to understand better? Plan the interview with a parent or guardian.",
    fields: [
      permission,
      line("Person's role in your community (no name)"),
      tick("Interviewed the person"),
      box(
        "Written report, or notes for an oral one (3b). Leave out contact details and anything private",
        9,
      ),
      tick("Presented a written or oral report to counselor"),
    ],
  },
  "3.c": {
    prompt:
      "What did this journalist do that others had not done, or would not do?",
    fields: [
      permission,
      line("Journalist", "Autobiography"),
      tick("Read the autobiography"),
      box(
        "Article (3c) on what you learned and the person's contributions, if you don't use another sheet",
        16,
      ),
    ],
  },
  "3.d": {
    prompt:
      "What would someone who wasn't there want to know? Before you use a Scout's name or photo, ask the Scout and a parent or guardian.",
    fields: [
      line("Scouting event (3d)"),
      { kind: "pick", items: ["Feature", "Hard news"] },
      {
        kind: "pick",
        items: ["Inverted pyramid style", "Chronological style"],
      },
      tick("Attended the event"),
      box("200-word article (3d), if you don't use another sheet", 22),
      tick("Reviewed the article with counselor"),
      tick(
        "Then submitted it to your community newspaper, or to your council or district newsletter",
      ),
    ],
  },
  "4": {
    prompt:
      "What did you see, hear or smell there that a schedule of the event would not tell anyone?",
    fields: [line("Public event"), tick("Attended the event")],
  },
  "4.a": {
    fields: [
      box(
        "Article in the inverted pyramid style (4a), if you don't use another sheet",
        13,
      ),
      box(
        "Article in the chronological style (4a), if you don't use another sheet",
        13,
      ),
    ],
  },
  "4.b": {
    prompt: "Read a sentence aloud. Does it sound like someone talking?",
    fields: [
      { kind: "pick", items: ["Radio", "Television", "Podcasting"] },
      box("News story (4b), if you don't use another sheet", 9),
      box("Feature story (4b), if you don't use another sheet", 9),
      box("Critical review (4b), if you don't use another sheet", 9),
    ],
  },
  "4.c": {
    prompt:
      "Which photo would you show first? Would the people in it be happy for others to see it?",
    fields: [
      tick("Took a series of photographs that help tell the story"),
      tick("Included news photos and feature photos in your presentation"),
      box("Brief synopsis of the event (4c)", 5),
      {
        kind: "grid",
        label: "Captions for your photos (4c)",
        rows: 8,
        cols: [
          { name: "News or feature photo", w: 0.8 },
          { name: "Caption", w: 3 },
        ],
        lines: 2,
      },
    ],
  },
  "5.a": careers(undefined, "5a"),
  "5.b": hobby(),
};
export default plan;
