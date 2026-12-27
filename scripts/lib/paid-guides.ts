/** The text rules of scripts/build-paid-guides.ts, apart from its files. */

import prices from "../../api/internal/guidepass/prices.json";

/** Where the Go API serves a paid page's stylesheet. */
export const ASSET_PATH = "/api/guides/assets/";

/** The slugs in released.txt: one a line, `#` starts a comment. */
export function parseReleased(text: string): string[] {
  const slugs = text
    .split("\n")
    .map(line => line.replace(/#.*/, "").trim())
    .filter(Boolean);
  for (const slug of slugs) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug))
      throw new Error(`Not a badge slug: "${slug}"`);
  }
  return [...new Set(slugs)].sort();
}

/** The front matter a locked page keeps: what the menu and the head need. */
const LOCKED_KEYS = [
  "title",
  "linkTitle",
  "nav_title",
  "group_title",
  "crumb",
  "req_number",
  "weight",
  "layout",
  "counselor",
  "badge",
  "audience",
  "cascade",
];

const LOCKED_DESCRIPTION = "This page is part of the paid counselor guides.";

/** "$2", or "$2.50" for a price that isn't whole dollars. */
const dollars = (cents: number) =>
  `$${(cents / 100).toFixed(cents % 100 ? 2 : 0)}`;

/**
 * What sells the pass, and what lets a holder in on a new browser: the API
 * opens Stripe's payment page, or mails a link (ADR 0009).
 */
const lockedBody = (
  badge: string,
  page: string,
) => `## This page is in the paid guides

The overview of every counselor guide is free. The page for each requirement comes with a pass: what to expect, questions to ask, and what to do in the situations that come up.

Buy this guide, or every paid guide. Either way it's one payment for 12 months, plus any sales tax, and it doesn't renew.

<form class="pass-offers" method="post" action="/api/guides/checkout">
<input type="hidden" name="badge" value="${badge}">
<input type="hidden" name="page" value="${page}">
<div class="pass-offers__buttons">
<button class="button" type="submit" name="offer" value="guide">This guide: ${dollars(prices.guide)}</button>
<button class="button button-secondary" type="submit" name="offer" value="all">All guides: ${dollars(prices.all)}</button>
</div>
<label><input type="checkbox" name="updates" value="yes"><span>Send me updates about Merit Badge University (<a href="/privacy/">privacy policy</a>)</span></label>
</form>

### Already have a pass?

Enter the email address you paid with, and we'll send a link that opens the guides in this browser.

<form class="pass-access" method="post" action="/api/guides/access">
<input type="hidden" name="badge" value="${badge}">
<input type="hidden" name="page" value="${page}">
<label for="pass-email">Email address</label>
<input id="pass-email" type="email" name="email" autocomplete="email" maxlength="254" required>
<button class="button" type="submit">Email me a link</button>
</form>`;

/** The page a guide file becomes: "req1/index.md" is "req1". */
export function pageOf(file: string): string {
  return file.replace(/(^|\/)_?index\.md$/, "").replace(/\.md$/, "");
}

/**
 * A guide page with its text taken out: the listed front matter, and a
 * notice with the two forms of the pass for a body. A key that isn't listed
 * is dropped, so a new field in a guide stays paid until someone adds it
 * here.
 */
export function lockedPage(
  source: string,
  badge: string,
  page: string,
  parseYaml: (text: string) => unknown,
): string {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---(\r?\n|$)/);
  if (!match) throw new Error("The page has no front matter");
  const data = parseYaml(match[1]) as Record<string, unknown>;
  const kept: Record<string, unknown> = {
    description: LOCKED_DESCRIPTION,
    locked: true,
  };
  for (const key of LOCKED_KEYS) if (key in data) kept[key] = data[key];
  // JSON is YAML, so Hugo reads it between the same marks.
  return `---\n${JSON.stringify(kept, null, 2)}\n---\n\n${lockedBody(badge, page)}\n`;
}

/**
 * Point a page at its own copy of the stylesheet. The main site's name
 * carries a hash and goes away when a deploy changes the design, and the
 * guides are built at another time.
 */
export function useOwnStylesheet(html: string): {
  html: string;
  stylesheets: string[];
} {
  const names = new Set<string>();
  const rewritten = html.replace(
    /(["'=])\/css\/([a-z0-9.-]+\.css)/g,
    (_, before, name) => {
      names.add(name);
      return `${before}${ASSET_PATH}${name}`;
    },
  );
  return { html: rewritten, stylesheets: [...names] };
}

/** The badges whose counselor guide a page links to. */
export function paidGuideLinks(html: string): string[] {
  const links = html.matchAll(
    /href=["']?(?:https:\/\/merit-badge\.university)?\/merit-badges\/([a-z0-9-]+)\/counselor\b/g,
  );
  return [...new Set([...links].map(m => m[1]))];
}
