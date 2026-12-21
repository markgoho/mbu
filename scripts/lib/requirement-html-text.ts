/**
 * Requirement HTML from the scouting.org API as plain text (#392).
 * Inline markup (<i>e1</i>, <strong>U</strong>-shaped) is dropped without
 * a space, so no space lands before the punctuation that follows; every
 * other tag (<br>, <p>, <li>) becomes a space. A bold label ending in a
 * colon keeps a space after it.
 */

const INLINE_TAG =
  /<\/?(?:a|abbr|b|em|i|mark|small|span|strong|sup|u)\b[^>]*>/gi;

// "<b>Note:</b>When": the source relies on the bold to separate the
// label from the sentence.
const LABEL_END = /:\s*<\/(?:b|strong|em|i|u)>(?=\S)/gi;

const NAMED_ENTITIES: Record<string, string> = {
  nbsp: " ",
  amp: "&",
  quot: '"',
  lt: "<",
  gt: ">",
  mdash: "—",
  ndash: "–",
  apos: "'",
  lsquo: "‘",
  rsquo: "’",
  ldquo: "“",
  rdquo: "”",
  hellip: "…",
  reg: "®",
  copy: "©",
  trade: "™",
  deg: "°",
  frasl: "⁄",
  frac12: "½",
  frac14: "¼",
  frac34: "¾",
  times: "×",
  eacute: "é",
  egrave: "è",
  aacute: "á",
  iacute: "í",
  oacute: "ó",
  uacute: "ú",
  ntilde: "ñ",
  uuml: "ü",
};

export function decodeEntities(text: string): string {
  return text.replaceAll(
    // A numeric entity's semicolon is optional ("&#226ch"), as in HTML.
    /&(?:(#x[0-9a-f]+|#[0-9]+);?|([a-z][a-z0-9]*);)/gi,
    (
      entity: string,
      numeric: string | undefined,
      named: string | undefined,
    ) => {
      const name = numeric ?? named ?? "";
      if (name.startsWith("#x") || name.startsWith("#X")) {
        return String.fromCodePoint(Number.parseInt(name.slice(2), 16));
      }
      if (name.startsWith("#")) {
        return String.fromCodePoint(Number.parseInt(name.slice(1), 10));
      }
      return NAMED_ENTITIES[name] ?? entity;
    },
  );
}

export function htmlToText(html: string): string {
  return decodeEntities(
    html
      .replaceAll(LABEL_END, ": ")
      .replaceAll(INLINE_TAG, "")
      .replaceAll(/<[^>]+>/g, " "),
  )
    .replaceAll(/\s+/g, " ")
    .trim();
}
