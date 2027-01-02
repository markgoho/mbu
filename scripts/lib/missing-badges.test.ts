import { expect, test } from "bun:test";
import { missingBadges } from "./missing-badges.ts";

test("reports only the official badges we lack", () => {
  expect(
    missingBadges(
      [
        "Artificial Intelligence (AI)",
        "Signs, Signals and Codes",
        "Military Service and Veterans",
      ],
      ["Artificial Intelligence", "Signs, Signals, and Codes"],
    ),
  ).toEqual(["Military Service and Veterans"]);
});
