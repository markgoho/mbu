import { describe, expect, test } from "bun:test";
import {
  compareRequirements,
  diffText,
  toPageRows,
  type RequirementNode,
} from "../../hugo/_vendor/github.com/markgoho/uni-theme/assets/ts/requirement-diff.ts";
import { compareBadges } from "./requirement-editions.ts";

const node = (
  path: string,
  text: string,
  children: RequirementNode[] = [],
): RequirementNode => ({ path, text, children });

describe("diffText", () => {
  test("marks only the words that differ", () => {
    expect(
      diffText(
        "Camp for at least 20 nights in a tent.",
        "Camp for at least 25 nights in a tent.",
      ),
    ).toEqual([
      { op: "=", text: "Camp for at least" },
      { op: "-", text: "20" },
      { op: "+", text: "25" },
      { op: "=", text: "nights in a tent." },
    ]);
  });

  test("ignores links, case and punctuation", () => {
    const parts = diffText(
      "Earn the [Camping](/merit-badges/camping/) badge, then hike.",
      "Earn the camping badge then hike",
    );
    expect(parts.map(part => part.op)).toEqual(["="]);
  });

  test("ignores a number written out and a new hyphen", () => {
    const after = "Hike four miles with a land-managing agency.";
    expect(
      diffText("Hike 4 miles with a land managing agency.", after),
    ).toEqual([{ op: "=", text: after }]);
  });

  test("shows a rewrite as the whole old and the whole new text", () => {
    const parts = diffText(
      "Identify three careers in cooking.",
      "Explore jobs related to this badge.",
    );
    expect(parts.map(part => part.op)).toEqual(["-", "+"]);
  });
});

describe("compareRequirements", () => {
  test("follows a requirement to its new number", () => {
    const before = [
      node("1", "Explain the hazards of working with hot metal."),
      node("2", "Do ONE of the following careers."),
      node("3", "Make two objects out of sheet metal with your counselor."),
    ];
    const after = [
      node("1", "Explain the hazards of working with hot metal."),
      node("2", "Make two objects out of sheet metal with your counselor."),
      node("3", "Do ONE of the following careers."),
    ];
    expect(
      compareRequirements(before, after).map(({ status, path, from }) => [
        status,
        path,
        from,
      ]),
    ).toEqual([
      ["same", "1", "1"],
      ["same", "2", "3"],
      ["same", "3", "2"],
    ]);
  });

  test("pairs the children of a requirement that moved to another level", () => {
    const topics = (path: string): RequirementNode[] => [
      node(`${path}.1`, "The definition of radio"),
    ];
    const text =
      "Discuss the following topics about radio with your counselor:";
    const before = [
      node("1", "Do the following:", [node("1.b", text, topics("1.b"))]),
    ];
    const after = [
      node("1", "Do the following:"),
      node("2", text, topics("2")),
    ];
    const moved = compareRequirements(before, after)[1];
    expect(moved?.from).toBe("1.b");
    expect(moved?.children.map(row => row.status)).toEqual(["same"]);
  });

  test("places a removed requirement after the one it followed", () => {
    const before = [
      node("1", "Show how to tie a square knot."),
      node("2", "Describe superstitions about snakes."),
      node("3", "Build a campfire safely outdoors."),
    ];
    const after = [
      node("1", "Show how to tie a square knot."),
      node("2", "Build a campfire safely outdoors."),
    ];
    expect(
      compareRequirements(before, after).map(({ status, path, from }) => [
        status,
        path,
        from,
      ]),
    ).toEqual([
      ["same", "1", "1"],
      ["removed", undefined, "2"],
      ["same", "2", "3"],
    ]);
  });
});

describe("compareBadges", () => {
  const badge = (text: string) => ({ requirements: [{ path: "1", text }] });

  test("does not count a new title as a change", () => {
    expect(
      compareBadges(
        badge("Camp for at least 20 nights."),
        badge("Camp Experience. Camp for at least 20 nights."),
      ),
    ).toBeUndefined();
  });

  test("counts a changed official note", () => {
    const before = { ...badge("Camp."), notes: ["Shotguns only at camps."] };
    expect(compareBadges(before, badge("Camp."))?.notes).toEqual([
      { op: "-", text: "Shotguns only at camps." },
    ]);
  });
});

test("toPageRows joins unchanged neighbors", () => {
  const rows = compareRequirements(
    [
      node("1", "Do the following:", [
        node("1.a", "Tie a bowline."),
        node("1.b", "Tie a clove hitch."),
        node("1.c", "Hike five miles today."),
      ]),
    ],
    [
      node("1", "Do the following:", [
        node("1.a", "Tie a bowline."),
        node("1.b", "Tie a clove hitch."),
        node("1.c", "Hike ten miles today."),
      ]),
    ],
  );
  const [first] = toPageRows(rows);
  expect(
    first?.children.map(({ path, through, status }) => [
      path,
      through?.path,
      status,
    ]),
  ).toEqual([
    ["1.a", "1.b", "same"],
    ["1.c", undefined, "changed"],
  ]);
});
