import { describe, expect, test } from "bun:test";
import type { Requirement } from "./requirement-field-type.ts";
import { hashRequirements, planProblems } from "./worksheet-plan.ts";

const reqs: Requirement[] = [
  {
    req_id: "1",
    path: "1",
    text: "Do the following:",
    subrequirements: [
      { req_id: "a", path: "1.a", text: "Keep a log for one week." },
      { req_id: "b", path: "1.b", text: "Discuss it." },
    ],
  },
];
const accepted = hashRequirements(reqs);
const tick = { kind: "tick", label: "Completed" } as const;

describe("planProblems", () => {
  test("a plan that covers every requirement has none", () => {
    expect(planProblems({ "1": { each: [tick] } }, reqs, accepted)).toEqual([]);
    expect(
      planProblems({ "1": { list: true, fields: [tick] } }, reqs, accepted),
    ).toEqual([]);
  });

  test("reports a requirement with no answer space", () => {
    expect(planProblems({ "1.a": { fields: [tick] } }, reqs, accepted)).toEqual(
      ["1.b: no answer space"],
    );
  });

  test("reports official text that changed, appeared or went away", () => {
    const problems = planProblems({ "1": { each: [tick] } }, reqs, {
      ...accepted,
      "1.a": "old",
      "1.c": "gone",
    });
    expect(problems.map(p => p.split(":")[0])).toEqual(["1.a", "1.c"]);
  });

  test("reports entries and pointers that lead nowhere", () => {
    const problems = planProblems(
      { "1": { each: [{ kind: "see", id: "Log" }] }, "9": { fields: [tick] } },
      reqs,
      accepted,
    );
    expect(problems).toEqual([
      "9: no such requirement",
      'see "Log": no such log',
    ]);
  });
});
