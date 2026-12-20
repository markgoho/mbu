import { describe, expect, test } from "bun:test";
import { resolveAlignedRequirementId } from "./requirement-id-alignment.ts";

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
