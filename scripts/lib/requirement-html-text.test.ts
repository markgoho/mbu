import { describe, expect, test } from "bun:test";
import { htmlToText } from "./requirement-html-text.ts";

describe("htmlToText", () => {
  test("inline markup leaves no space before the punctuation after it", () => {
    expect(
      htmlToText("White king on <i>e1</i>, a <strong>U</strong>-shaped bend."),
    ).toBe("White king on e1, a U-shaped bend.");
  });

  test("decodes named and numeric entities", () => {
    expect(
      htmlToText(
        'America the Beautiful&reg; Quarter&#174;, L&eacute;gal, 1&#8260;4", 40&deg;, 1&frac12; cups, it&#39;s &amp; &#x2014;',
      ),
    ).toBe(
      "America the Beautiful® Quarter®, Légal, 1⁄4\", 40°, 1½ cups, it's & —",
    );
  });

  test("decodes a numeric entity that lacks its semicolon, as browsers do", () => {
    expect(htmlToText("paper-m&#226ch&#233, or wax")).toBe(
      "paper-mâché, or wax",
    );
  });

  test("a superscript symbol stays on its word", () => {
    expect(htmlToText("the Cache to Eagle<sup>&reg;</sup> program")).toBe(
      "the Cache to Eagle® program",
    );
  });

  test("a bold label that ends in a colon keeps a space after it", () => {
    expect(htmlToText("<b>Note:</b>When using a Genesis bow")).toBe(
      "Note: When using a Genesis bow",
    );
  });
});
