import { describe, expect, test } from "bun:test";
import type { Requirement } from "./requirement-field-type.ts";
import {
  hashRequirements,
  pickCount,
  planLabel,
  planProblems,
  type PlanField,
} from "./worksheet-plan.ts";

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

  test("reports space that would never print", () => {
    const covered = planProblems(
      { "1": { list: true, fields: [tick] }, "1.a": { fields: [tick] } },
      reqs,
      accepted,
    );
    expect(covered).toEqual(["1.a: never printed; 1 already covers it"]);
    const log: PlanField = {
      kind: "log",
      id: "L",
      label: "L",
      cols: [],
      rows: 1,
    };
    expect(planProblems({ "1": { each: [log] } }, reqs, accepted)).toEqual([
      '1: a log can\'t repeat in "each"',
    ]);
  });

  test("a link added to the text is not a change", () => {
    const text = "See [Camping](/merit-badges/camping/).";
    const one = { req_id: "1", path: "1" };
    expect(hashRequirements([{ ...one, text }])).toEqual(
      hashRequirements([{ ...one, text: "See Camping." }]),
    );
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

describe("pickCount", () => {
  const pick = (text: string): number =>
    pickCount({
      req_id: "1",
      path: "1",
      text,
      subrequirement_mode: { type: "select", count: 1 },
      subrequirements: reqs[0]!.subrequirements,
    } as Requirement);

  test("a choice named in the text leaves every part due", () => {
    expect(pick("Sheep or Goat. Choose one and do ALL of the following:")).toBe(
      0,
    );
  });
  test("ALL of the requirements in ONE alternative is still a choice", () => {
    expect(pick("Do ALL of the requirements in ONE of the following:")).toBe(1);
  });
});

test("planLabel names an option in words", () => {
  expect(planLabel("6.sheep-or-goat.d.1")).toBe("6 (Sheep or goat) d1");
  expect(planLabel("2.a")).toBe("2a");
});
