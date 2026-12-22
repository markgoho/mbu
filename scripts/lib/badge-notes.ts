/**
 * The official note above requirement 1 ("NOTE: Requirements in this merit
 * badge are to be completed using a manually-powered cycle…") as plain-text
 * paragraphs. The same API rows also carry site boilerplate about the
 * resource guide and the pamphlets, which is not part of the requirements.
 */
import { htmlToText } from "./requirement-html-text.ts";

const BOILERPLATE = [
  /Check out the Digital Resource Guide for .*?merit badge journey!?/gi,
  /The official merit badge pamphlets are now free .*?Scout Shop[.!]?/gi,
  /Additional educational resources are available on our Counselor Information Page\.?/gi,
];

const PARAGRAPH_BREAK = /<\/?(?:br|p|div|li|ul|ol)\b[^>]*>/gi;

/** `rowsHtml`: the API's unnumbered top-level rows, in page order. */
export function extractBadgeNotes(rowsHtml: string[]): string[] {
  return rowsHtml
    .flatMap(html => html.split(PARAGRAPH_BREAK))
    .map(html =>
      BOILERPLATE.reduce(
        (text, pattern) => text.replaceAll(pattern, " "),
        htmlToText(html),
      )
        .replaceAll(/\s+/g, " ")
        .trim()
        .replace(/^NOTE:\s*/i, ""),
    )
    .filter(text => text !== "");
}
