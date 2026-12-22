import { describe, expect, test } from "bun:test";
import type { Requirement } from "./requirement-field-type.ts";
import {
  hashRequirements,
  optionVariants,
  pickLabel,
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

test("planLabel names an option in words", () => {
  expect(planLabel("6.sheep-or-goat.d.1")).toBe("6 (Sheep or goat) d1");
  expect(planLabel("2.a")).toBe("2a");
});

test("optionVariants gives the whole badge once per option", () => {
  const option = (id: string, text: string): Requirement => ({
    req_id: id,
    path: `2.${id}`,
    text,
    is_option: true,
  });
  const badge: Requirement[] = [
    ...reqs,
    {
      req_id: "2",
      path: "2",
      text: "Complete ONE of the following options:",
      subrequirements: [
        option("beef-cattle", "Option A—Beef Cattle. Do ALL of the following:"),
        option("hog", "Option E—Hog. Do ALL of the following:"),
      ],
    },
  ];
  const variants = optionVariants({ "2": { optionPages: true } }, badge);
  expect(variants.map(v => [v.id, v.label, v.requirement])).toEqual([
    ["beef-cattle", "Beef Cattle", "2"],
    ["hog", "Hog", "2"],
  ]);
  expect(variants[1]!.requirements[0]).toBe(reqs[0]!);
  expect(
    variants[1]!.requirements[1]!.subrequirements!.map(r => r.path),
  ).toEqual(["2.hog"]);
  expect(optionVariants({}, badge)).toEqual([]);
});

test("pickLabel keeps a minimum that the text sets", () => {
  const label = (text: string, count: number): string =>
    pickLabel({
      req_id: "3",
      path: "3",
      text,
      subrequirement_mode: { type: "select", count },
      subrequirements: ["a", "b", "c", "d", "e", "f"].map(id => ({
        req_id: id,
        path: `3.${id}`,
        text: "Part",
      })),
    });
  expect(label("Use at least five of the following steps:", 5)).toBe(
    "Choose at least 5",
  );
  expect(label("Discuss three or more areas:", 3)).toBe("Choose at least 3");
  expect(label("Do ONE of these for at least four hours:", 1)).toBe("Choose 1");
  expect(label("Do one of the following for each book you have read:", 1)).toBe(
    "Choose 1 for each book",
  );
});
