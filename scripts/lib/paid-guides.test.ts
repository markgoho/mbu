import { YAML } from "bun";
import { describe, expect, test } from "bun:test";
import {
  lockedPage,
  pageOf,
  paidGuideLinks,
  parseReleased,
  useOwnStylesheet,
} from "./paid-guides.ts";

describe("parseReleased", () => {
  test("reads one slug a line, sorted, without comments or repeats", () => {
    expect(
      parseReleased("# ok\nchess\n\nart  # Mark, Dec 24\nchess\n"),
    ).toEqual(["art", "chess"]);
    expect(parseReleased("")).toEqual([]);
  });

  test("refuses a line that isn't a slug", () => {
    expect(() => parseReleased("../camping")).toThrow("Not a badge slug");
    expect(() => parseReleased("Chess")).toThrow("Not a badge slug");
  });
});

describe("lockedPage", () => {
  const page = `---
title: "A title"
req_number: "1"
description: "SECRET description"
glance: "SECRET glance"
new_field: "SECRET field"
weight: 1
---

SECRET body
`;

  test("keeps the title and drops everything else the guide says", () => {
    const locked = lockedPage(page, "chess", "req1", YAML.parse);
    expect(locked).toContain("A title");
    expect(locked).toContain("paid guides");
    expect(locked).not.toContain("SECRET");
  });

  test("has the button that sells the pass for this page", () => {
    const locked = lockedPage(page, "chess", "req1", YAML.parse);
    expect(locked).toContain('action="/api/guides/checkout"');
    expect(locked).toContain('name="badge" value="chess"');
    expect(locked).toContain('name="page" value="req1"');
  });

  test("sells this guide or every guide, at the prices the API charges", () => {
    const locked = lockedPage(page, "chess", "req1", YAML.parse);
    expect(locked).toContain('name="offer" value="guide">This guide: $2<');
    expect(locked).toContain('name="offer" value="all">All guides: $49<');
  });

  test("asks about updates with a box that starts empty", () => {
    const box = lockedPage(page, "chess", "req1", YAML.parse).match(
      /<input type="checkbox"[^>]*>/,
    )?.[0];
    expect(box).toBe('<input type="checkbox" name="updates" value="yes">');
  });

  test("lets a pass holder ask for a link by email", () => {
    const form = lockedPage(page, "chess", "req1", YAML.parse).split(
      'action="/api/guides/access"',
    )[1];
    expect(form).toContain('name="badge" value="chess"');
    expect(form).toContain('name="page" value="req1"');
    expect(form).toContain('type="email" name="email"');
  });

  test("refuses a page with no front matter", () => {
    expect(() => lockedPage("SECRET", "chess", "req1", YAML.parse)).toThrow(
      "no front matter",
    );
  });
});

test("pageOf names the page of a guide file", () => {
  expect(
    ["_index.md", "req1/index.md", "req1/_index.md", "req2.md"].map(pageOf),
  ).toEqual(["", "req1", "req1", "req2"]);
});

test("useOwnStylesheet rewrites quoted and minified addresses", () => {
  const { html, stylesheets } = useOwnStylesheet(
    `<link href=/css/a.min.0f.css as=style><link href="/css/a.min.0f.css"><a href=/css-tricks/>`,
  );
  expect(html).toBe(
    `<link href=/api/guides/assets/a.min.0f.css as=style><link href="/api/guides/assets/a.min.0f.css"><a href=/css-tricks/>`,
  );
  expect(stylesheets).toEqual(["a.min.0f.css"]);
});

test("paidGuideLinks finds guide links, and not a badge's other pages", () => {
  expect(
    paidGuideLinks(
      `<a href=/merit-badges/art/counselor/req1/><a href="/merit-badges/chess/counselor/#x"><a href=https://merit-badge.university/merit-badges/art/counselor/><a href=/merit-badges/golf/guide/>`,
    ),
  ).toEqual(["art", "chess"]);
});
