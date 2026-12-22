import { describe, expect, test } from "bun:test";
import { extractBadgeNotes } from "./badge-notes.ts";

const GUIDE =
  'Check out the Digital Resource Guide for the Cycling merit badge <a href="https://example.org/">HERE</a> for information and helpful resources to engage your learning and assist you along on your merit badge journey!';
const PAMPHLET =
  'The official merit badge pamphlets are now free and downloadable <a href="https://example.org/a.pdf">HERE</a> or can be purchased at the <a href="https://www.scoutshop.org/">Scout Shop.</a>';
const COUNSELOR =
  'Additional educational resources are available on our <a href="https://example.org/"><b><u>Counselor Information Page.</u></b></a>';

describe("extractBadgeNotes", () => {
  test("keeps the note and drops boilerplate in the same row (Cycling)", () => {
    expect(
      extractBadgeNotes([
        `<b>NOTE: Requirements in this merit badge are to be completed using a manually-powered cycle.  Use of electric or hybrid-electric bikes is not permitted.<br></b><br>${GUIDE}</br> ${PAMPHLET}    `,
      ]),
    ).toEqual([
      "Requirements in this merit badge are to be completed using a manually-powered cycle. Use of electric or hybrid-electric bikes is not permitted.",
    ]);
  });

  test("splits a long note into paragraphs (Cooking)", () => {
    expect(
      extractBadgeNotes([
        "<b>NOTE: <u> Repeating Meals or Menus:</u> The meals count once. <br><br> <u>Outdoor Cooking:</u> Follow local law.</b>",
        `<b>NOTE: </b>${GUIDE}</br> ${PAMPHLET}`,
      ]),
    ).toEqual([
      "Repeating Meals or Menus: The meals count once.",
      "Outdoor Cooking: Follow local law.",
    ]);
  });

  test("keeps a heading with the paragraph below it (Search and Rescue)", () => {
    expect(
      extractBadgeNotes([
        "<b>NOTE: <u>Prohibited Activities</u> <br>Flying is prohibited.</b>",
      ]),
    ).toEqual(["Prohibited Activities: Flying is prohibited."]);
  });

  test("a badge with only boilerplate has no notes", () => {
    expect(
      extractBadgeNotes([
        `<b>NOTE: </b>${GUIDE} ${PAMPHLET} ${COUNSELOR}`,
        `<b><NOTE:></b>${PAMPHLET.replace("Shop.", "Shop!")}`,
      ]),
    ).toEqual([]);
  });

  test("keeps a requirement note that follows boilerplate", () => {
    expect(
      extractBadgeNotes([`<b>NOTE: </b>${PAMPHLET} Obey local fishing laws.`]),
    ).toEqual(["Obey local fishing laws."]);
  });
});
