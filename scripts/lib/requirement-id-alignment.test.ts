import { describe, expect, test } from "bun:test";
import {
  isInlineFormOfCommittedList,
  isSameRequirementGroup,
  repairSiblingIds,
  resolveAlignedRequirementId,
} from "./requirement-id-alignment.ts";

describe("resolveAlignedRequirementId", () => {
  test("an explicit API marker replaces a legacy optionN id", () => {
    expect(
      resolveAlignedRequirementId({
        committedId: "option3",
        freshId: "c",
        freshIdHasExplicitMarker: true,
      }),
    ).toBe("c");
  });

  test("a positional fallback id keeps the committed optionN id", () => {
    expect(
      resolveAlignedRequirementId({
        committedId: "option3",
        freshId: "3",
        freshIdHasExplicitMarker: false,
      }),
    ).toBe("option3");
  });

  test("ordinary committed ids stay stable even against an explicit marker", () => {
    expect(
      resolveAlignedRequirementId({
        committedId: "i",
        freshId: "1",
        freshIdHasExplicitMarker: true,
      }),
    ).toBe("i");
    expect(
      resolveAlignedRequirementId({
        committedId: "A",
        freshId: "a",
        freshIdHasExplicitMarker: true,
      }),
    ).toBe("A");
  });
});

describe("isInlineFormOfCommittedList", () => {
  test("the same words in one sentence keep the committed list", () => {
    expect(
      isInlineFormOfCommittedList({
        committedText: "Explain how to preserve your collection, including:",
        committedChildTexts: ["Handling", "Cleaning", "Storage."],
        freshText:
          "Explain how to preserve your collection, including handling, cleaning, and storage.",
      }),
    ).toBe(true);
  });

  test("a rewritten requirement drops the committed list", () => {
    expect(
      isInlineFormOfCommittedList({
        committedText: "Do ONE of the following:",
        committedChildTexts: ["Identify three careers.", "Visit a business."],
        freshText: "Explore careers related to this merit badge.",
      }),
    ).toBe(false);
  });
});

describe("isSameRequirementGroup", () => {
  test("edited wording is the same group; replaced requirements are not", () => {
    const committedTexts = ["Option A—Sprinting. Do ALL", "Option B—Swimming."];
    expect(
      isSameRequirementGroup({
        committedTexts,
        freshTexts: ["Option A—Sprinting. Take ALL", "Option B—Swimming. Do"],
      }),
    ).toBe(true);
    expect(
      isSameRequirementGroup({
        committedTexts,
        freshTexts: ["Explore careers related", "Explore how you could"],
      }),
    ).toBe(false);
  });
});

describe("repairSiblingIds", () => {
  test("a marker in the wrong style takes the style of its siblings", () => {
    expect(repairSiblingIds(["1", "2", "3", "d"])?.map(({ id }) => id)).toEqual(
      ["1", "2", "3", "4"],
    );
    expect(repairSiblingIds(["1", "b"])?.map(({ id }) => id)).toEqual([
      "1",
      "2",
    ]);
  });

  test("rows out of marker order are put in order", () => {
    expect(repairSiblingIds(["1", "3", "2"])).toEqual([
      { index: 0, id: "1" },
      { index: 2, id: "2" },
      { index: 1, id: "3" },
    ]);
  });

  test("ordered groups and named options are left alone", () => {
    expect(repairSiblingIds(["a", "b"])).toBeUndefined();
    expect(repairSiblingIds(["dairy", "horse"])).toBeUndefined();
  });
});
