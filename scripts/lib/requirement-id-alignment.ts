/**
 * Decides which req_id a freshly synced requirement keeps when it lines up
 * with a committed requirement at the same sibling position.
 *
 * The sync reuses committed ids so paths (and the guide pages, anchors and
 * worksheets keyed on them) stay stable across resyncs. The exception is a
 * legacy `optionN` id: an older HTML scraper minted those for list items it
 * could not read a marker for, sometimes leaving the real marker in the text
 * ("c Discuss with your counselor..."). When the API row now carries an
 * explicit marker ("(c)" -> "c"), that marker wins. Without one (the fresh
 * id is just a positional fallback) the committed `optionN` id stays, since
 * guide pages such as pioneering 9.option3 depend on it.
 */
const LEGACY_OPTION_ID = /^option\d+$/;

export function resolveAlignedRequirementId({
  committedId,
  freshId,
  freshIdHasExplicitMarker,
}: {
  committedId: string;
  freshId: string;
  freshIdHasExplicitMarker: boolean;
}): string {
  if (freshIdHasExplicitMarker && LEGACY_OPTION_ID.test(committedId)) {
    return freshId;
  }

  return committedId;
}

const LETTERS = "abcdefghijklmnopqrstuvwxyz";

function words(text: string): string[] {
  return text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
}

/**
 * Whether a sibling group lists the same requirements as the committed group,
 * so its committed ids still name the same things. Edited wording is fine: at
 * least half of the siblings must still open with the same three words.
 */
export function isSameRequirementGroup({
  committedTexts,
  freshTexts,
}: {
  committedTexts: string[];
  freshTexts: string[];
}): boolean {
  if (committedTexts.length !== freshTexts.length) {
    return false;
  }

  const matches = freshTexts.filter((freshText, index) =>
    hasSameOpening({
      committedText: committedTexts[index] ?? "",
      freshText,
    }),
  );
  return matches.length * 2 >= freshTexts.length;
}

export function hasSameOpening({
  committedText,
  freshText,
}: {
  committedText: string;
  freshText: string;
}): boolean {
  return (
    words(committedText).slice(0, 3).join(" ") ===
    words(freshText).slice(0, 3).join(" ")
  );
}

/**
 * Whether a committed list ("Discuss: (1) handling, (2) storage") says the same
 * as a fresh row that carries the list inline. Only then may the sync keep the
 * committed children; otherwise it would publish superseded requirements.
 */
export function isInlineFormOfCommittedList({
  committedText,
  committedChildTexts,
  freshText,
}: {
  committedText: string;
  committedChildTexts: string[];
  freshText: string;
}): boolean {
  const comparable = (text: string): string =>
    words(text)
      .filter(word => word !== "and" && word !== "or")
      .sort()
      .join(" ");

  return (
    comparable([committedText, ...committedChildTexts].join(" ")) ===
    comparable(freshText)
  );
}

/**
 * Repairs two slips in the official markers of a sibling group: a marker in the
 * wrong style ("1, 2, 3, d, 5"), and rows sorted out of marker order
 * ("1, 3, 2"). Returns the siblings in order with their ids, or undefined when
 * the group has neither.
 */
export function repairSiblingIds(
  ids: string[],
): { index: number; id: string }[] | undefined {
  const numbers = ids.map((_, index) => String(index + 1));
  const letters = ids.map((_, index) => LETTERS[index] ?? "");
  const sequences = [numbers, letters];

  if (
    sequences.some(sequence => sequence.every((id, index) => id === ids[index]))
  ) {
    return undefined;
  }

  for (const sequence of sequences) {
    const order = sequence.map(id => ids.indexOf(id));
    if (!order.includes(-1)) {
      return order.map((index, position) => ({
        index,
        id: sequence[position] ?? "",
      }));
    }
  }

  if (
    ids.every((id, index) => id === numbers[index] || id === letters[index])
  ) {
    const numberCount = ids.filter((id, index) => id === numbers[index]).length;
    const useNumbers =
      numberCount * 2 === ids.length
        ? ids[0] === numbers[0]
        : numberCount * 2 > ids.length;
    return (useNumbers ? numbers : letters).map((id, index) => ({ index, id }));
  }

  return undefined;
}
