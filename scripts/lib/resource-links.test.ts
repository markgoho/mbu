import { describe, expect, test } from "bun:test";
import { cleanResources, normalizeResourceUrl } from "./resource-links.ts";

describe("normalizeResourceUrl", () => {
  test("trims spaces and encoded spaces from both ends", () => {
    expect(normalizeResourceUrl(" https://example.org/a/ ")).toBe(
      "https://example.org/a/",
    );
    expect(normalizeResourceUrl("https://example.org/a/%20 ")).toBe(
      "https://example.org/a/",
    );
    expect(normalizeResourceUrl("https://example.org/a#q_1%C2%A0")).toBe(
      "https://example.org/a#q_1",
    );
  });

  test("encodes inner spaces and leaves encoded ones alone", () => {
    expect(normalizeResourceUrl("https://example.org/a b%20c.pdf")).toBe(
      "https://example.org/a%20b%20c.pdf",
    );
  });

  test("cuts stray characters after a YouTube id", () => {
    expect(normalizeResourceUrl("https://youtu.be/6_jz421duVgd?si=x")).toBe(
      "https://youtu.be/6_jz421duVg?si=x",
    );
    expect(
      normalizeResourceUrl("https://www.youtube.com/watch?v=d-Id1hb4F3I.&t=5"),
    ).toBe("https://www.youtube.com/watch?v=d-Id1hb4F3I&t=5");
  });

  test("leaves other links alone", () => {
    for (const url of [
      "https://www.youtube.com/watch?v=dsM9brngVmc&list=PL1&index=6",
      "https://www.youtube.com/watch?app=desktop&v=dsM9brngVmc",
      "https://www.youtube.com/playlist?list=PL1234567890123",
      "https://www.youtube.com/@ScoutingAmerica",
      "https://example.org/watch?v=123456789012",
    ]) {
      expect(normalizeResourceUrl(url)).toBe(url);
    }
  });
});

describe("cleanResources", () => {
  test("one link stored three ways is kept once", () => {
    expect(
      cleanResources([
        { title: "BMI", url: "https://example.org/bmi%20" },
        { title: "BMI", url: "https://example.org/bmi " },
        { title: "BMI", url: "https://example.org/bmi" },
      ]),
    ).toEqual([{ title: "BMI", url: "https://example.org/bmi" }]);
  });

  test("a repeated video keeps its place and takes the later title and URL", () => {
    expect(
      cleanResources([
        { title: "Old", url: "https://www.youtube.com/watch?v=kc59VSGN-dg" },
        {
          title: "Song",
          url: "https://www.youtube.com/watch?v=6_jz421duVg%20",
        },
        { title: "New", url: "https://youtu.be/kc59VSGN-dg" },
        { title: "Song", url: "https://youtu.be/6_jz421duVgd" },
      ]),
    ).toEqual([
      { title: "New", url: "https://youtu.be/kc59VSGN-dg" },
      { title: "Song", url: "https://youtu.be/6_jz421duVg" },
    ]);
  });

  test("different start times and different fragments stay separate", () => {
    const resources = [
      { title: "A", url: "https://youtu.be/kc59VSGN-dg?t=10" },
      { title: "B", url: "https://youtu.be/kc59VSGN-dg?t=90" },
      { title: "C", url: "https://example.org/a#one" },
      { title: "D", url: "https://example.org/a#two" },
    ];
    expect(cleanResources(resources)).toEqual(resources);
  });
});
