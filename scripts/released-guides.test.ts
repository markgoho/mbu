import { expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { join, resolve } from "node:path";
import released from "../hugo/data/released-guides.json";

const badges = resolve(import.meta.dir, "../hugo/content/merit-badges");

test("every released paid guide is a badge with no free guide, listed once", () => {
  const slugs: string[] = released;
  expect(slugs).toEqual([...new Set(slugs)].sort());
  for (const slug of slugs) {
    expect(
      existsSync(join(badges, slug, "index.md")) ||
        existsSync(join(badges, slug, "_index.md")),
    ).toBe(true);
    expect(existsSync(join(badges, slug, "counselor"))).toBe(false);
  }
});
