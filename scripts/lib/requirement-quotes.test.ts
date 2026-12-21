import { describe, expect, test } from "bun:test";
import { classifyQuotes, emptyMatchingQuotes } from "./requirement-quotes.ts";

const requirements = [
  {
    req_id: "1",
    path: "1",
    text: "Do the following:",
    subrequirements: [
      {
        req_id: "a",
        path: "1.a",
        text: "Explain to your counselor the most likely hazards.",
      },
    ],
  },
];

describe("classifyQuotes", () => {
  test("a quote whose text equals the data at its path is a match", () => {
    const page = `Intro

{{< drg/requirement number="1a" >}}
Explain to your counselor the most likely hazards.
{{< /drg/requirement >}}
`;
    expect(classifyQuotes(page, requirements)).toEqual([
      { number: "1a", path: "1.a", status: "match" },
    ]);
  });

  test("a quote whose text differs from the data is reported as differs", () => {
    const page = `{{< drg/requirement number="1a" >}}Explain the hazards you may meet.{{< /drg/requirement >}}`;
    expect(classifyQuotes(page, requirements)).toEqual([
      { number: "1a", path: "1.a", status: "differs" },
    ]);
  });

  test("a number whose path is not in the data is no-path", () => {
    const page = `{{< drg/requirement number="9b" >}}Anything.{{< /drg/requirement >}}`;
    expect(classifyQuotes(page, requirements)).toEqual([
      { number: "9b", path: "9.b", status: "no-path" },
    ]);
  });

  test("a number that is not plain digit runs with one letter each is unmapped", () => {
    const page = `{{< drg/requirement number="1aii" >}}x{{< /drg/requirement >}}
{{< drg/requirement number="1a.2" >}}x{{< /drg/requirement >}}`;
    expect(classifyQuotes(page, requirements)).toEqual([
      { number: "1aii", path: "", status: "unmapped" },
      { number: "1a.2", path: "", status: "unmapped" },
    ]);
  });

  test("req_path wins over the number", () => {
    const page = `{{< drg/requirement number="Option A" req_path="1.a" >}}Explain to your counselor the most likely hazards.{{< /drg/requirement >}}`;
    expect(classifyQuotes(page, requirements)).toEqual([
      { number: "Option A", path: "1.a", status: "match" },
    ]);
  });

  test("a copy that lacks only the data's links is a match", () => {
    const linked = [
      {
        req_id: "2",
        path: "2",
        text: "Earn the [Swimming merit badge](/merit-badges/swimming/).",
      },
    ];
    const page = `{{< drg/requirement number="2" >}}Earn the Swimming merit badge.{{< /drg/requirement >}}`;
    expect(classifyQuotes(page, linked)).toEqual([
      { number: "2", path: "2", status: "match" },
    ]);
  });

  test("a self-closed quote reads from the data and does not swallow the next quote", () => {
    const page = `{{< drg/requirement number="1" />}}

{{< drg/requirement number="1a" >}}Explain to your counselor the most likely hazards.{{< /drg/requirement >}}`;
    expect(classifyQuotes(page, requirements)).toEqual([
      { number: "1", path: "1", status: "from-data" },
      { number: "1a", path: "1.a", status: "match" },
    ]);
  });

  test("a self-closed quote with no data at its path is missing", () => {
    const page = `{{< drg/requirement number="9b" />}}
{{< drg/requirement number="1aii" />}}`;
    expect(classifyQuotes(page, requirements)).toEqual([
      { number: "9b", path: "9.b", status: "missing" },
      { number: "1aii", path: "", status: "missing" },
    ]);
  });

  test("a quote with option= is compared with the data like any other", () => {
    const page = `{{< drg/requirement number="1a" option="hazards" >}}Explain to your counselor the most likely hazards.{{< /drg/requirement >}}
{{< drg/requirement number="1a" option="hazards" >}}Explain the hazards.{{< /drg/requirement >}}`;
    expect(classifyQuotes(page, requirements)).toEqual([
      { number: "1a", path: "1.a", status: "match" },
      { number: "1a", path: "1.a", status: "differs" },
    ]);
  });

  test("an option label that is not in the badge's data is option-label", () => {
    const options = [
      {
        req_id: "4",
        path: "4",
        text: "Do ONE of the following:",
        subrequirements: [
          {
            req_id: "a",
            path: "4.a",
            text: "Option A—Tandem Canoeist. Do ALL of the following:",
          },
        ],
      },
    ];
    const page = `{{< drg/requirement number="4" option="Option A—Tandem Canoeist" />}}
{{< drg/requirement number="4" option="Tandem Canoest" />}}
{{< drg/requirement number="4" option="tandem canoeist" >}}Do ONE of the following:{{< /drg/requirement >}}`;
    expect(classifyQuotes(page, options)).toEqual([
      { number: "4", path: "4", status: "from-data" },
      { number: "4", path: "4", status: "option-label" },
      { number: "4", path: "4", status: "option-label" },
    ]);
  });

  test("an inherited-requirement's topic is checked against the data at its path", () => {
    const page = `{{< drg/inherited-requirement number="1a" req_path="1.a" topic="Explain to your counselor the most likely hazards." />}}
{{< drg/inherited-requirement number="1a" topic="Explain the \\"likely\\" hazards." />}}
{{< drg/inherited-requirement number="1a" req_path="1.a" />}}
{{< drg/inherited-requirement number="9b" />}}`;
    expect(classifyQuotes(page, requirements)).toEqual([
      { number: "1a", path: "1.a", status: "match" },
      { number: "1a", path: "1.a", status: "differs" },
      { number: "1a", path: "1.a", status: "from-data" },
      { number: "9b", path: "9.b", status: "missing" },
    ]);
  });

  test("an inherited-requirement topic is compared with its entities decoded", () => {
    const quoted = [
      { req_id: "4", path: "4", text: 'The saying "Be Prepared®"' },
    ];
    const page = `{{< drg/inherited-requirement number="4" topic="The saying &quot;Be Prepared&#174;&quot;" />}}`;
    expect(classifyQuotes(page, quoted)).toEqual([
      { number: "4", path: "4", status: "match" },
    ]);
  });

  test("a copy that contains the data's text is a curated extension", () => {
    const options = [
      { req_id: "6", path: "6", text: "Do ONE of the following:" },
      {
        req_id: "7",
        path: "7",
        text: "A public drinking water treatment plant",
      },
    ];
    const page = `{{< drg/requirement number="6" >}}Do ONE of the following: (a) Attend a court session. (b) Plan a mock trial.{{< /drg/requirement >}}
{{< drg/requirement number="7" >}}Make a trip to a public drinking water treatment plant. Write a report.{{< /drg/requirement >}}`;
    expect(classifyQuotes(page, options)).toEqual([
      { number: "6", path: "6", status: "extends" },
      { number: "7", path: "7", status: "extends" },
    ]);
  });

  test("a copy that differs from the data only in case is differs, not extends", () => {
    const page = `{{< drg/requirement number="1a" >}}Explain To Your Counselor The Most Likely Hazards.{{< /drg/requirement >}}`;
    expect(classifyQuotes(page, requirements)).toEqual([
      { number: "1a", path: "1.a", status: "differs" },
    ]);
  });
});

describe("emptyMatchingQuotes", () => {
  test("self-closes matching quotes and leaves the others as written", () => {
    const page = `Intro

{{< drg/requirement number="1a" >}}
Explain to your counselor the most likely hazards.
{{< /drg/requirement >}}

{{< drg/requirement number="1a" option="hazards" >}}Explain to your counselor the most likely hazards.{{< /drg/requirement >}}

{{< drg/requirement number="1aii" >}}Kept.{{< /drg/requirement >}}
`;
    expect(emptyMatchingQuotes(page, requirements)).toBe(`Intro

{{< drg/requirement number="1a" />}}

{{< drg/requirement number="1a" option="hazards" />}}

{{< drg/requirement number="1aii" >}}Kept.{{< /drg/requirement >}}
`);
  });

  test("drops a matching inherited-requirement topic so it reads from the data", () => {
    const page = `{{< drg/inherited-requirement number="1a" req_path="1.a" topic="Explain to your counselor the most likely hazards." />}}
{{< drg/inherited-requirement number="1a" req_path="1.a" topic="Explain the hazards." />}}`;
    expect(emptyMatchingQuotes(page, requirements))
      .toBe(`{{< drg/inherited-requirement number="1a" req_path="1.a" />}}
{{< drg/inherited-requirement number="1a" req_path="1.a" topic="Explain the hazards." />}}`);
  });

  test("adds req_path and self-closes a quote whose text matches exactly one requirement elsewhere", () => {
    const named = [
      {
        req_id: "2",
        path: "2",
        text: "Do ONE of the following options:",
        subrequirements: [
          {
            req_id: "a",
            path: "2.rifle.a",
            text: "Identify the parts of a rifle.",
          },
          {
            req_id: "a",
            path: "2.air.a",
            text: "Identify the parts of an air rifle.",
          },
        ],
      },
    ];
    const page = `{{< drg/requirement number="2aa" >}}Identify the parts of a rifle.{{< /drg/requirement >}}`;
    expect(emptyMatchingQuotes(page, named)).toBe(
      `{{< drg/requirement number="2aa" req_path="2.rifle.a" />}}`,
    );
  });
});
