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
