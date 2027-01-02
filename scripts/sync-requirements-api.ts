import * as cheerio from "cheerio";
import { extractBadgeNotes } from "./lib/badge-notes";
import { decodeEntities, htmlToText } from "./lib/requirement-html-text";
import {
  hasSameOpening,
  isInlineFormOfCommittedList,
  isSameRequirementGroup,
  repairSiblingIds,
  resolveAlignedRequirementId,
} from "./lib/requirement-id-alignment";
import { cleanResources, type Resource } from "./lib/resource-links";
import type { MeritBadge } from "./merit-badges";
import { findBadgeBySlug } from "./merit-badges";

type Requirement = {
  req_id: string;
  path: string;
  text: string;
  is_option?: boolean;
  resources?: Resource[];
  subrequirements?: Requirement[];
  subrequirement_mode?: {
    type: "all" | "select";
    count?: number;
  };
};

type BadgeData = {
  $schema: string;
  title: string;
  slug: string;
  url: string;
  eagle_required: boolean;
  category: string;
  eagle_group?: string;
  discontinued?: boolean;
  discontinued_date?: string;
  pamphlet_url?: string;
  last_updated: string;
  // The official note above requirement 1, one string per paragraph.
  notes?: string[];
  requirements: Requirement[];
};

type ApiCatalogBadge = {
  id: number;
  name: string;
};

type ApiCatalogResponse = {
  meritBadges: ApiCatalogBadge[];
};

type ApiRequirementRow = {
  id: string;
  name: string;
  listNumber: string;
  requirementNumber: string;
  sortOrder: string;
  childrenRequired: string;
  required: string;
  parentRequirementId: string;
};

type ApiRequirementsResponse = {
  requirements: ApiRequirementRow[];
};

type NormalizedApiRequirementRow = {
  id: string;
  text: string;
  resources?: Resource[];
  listNumber?: string;
  requirementNumber?: string;
  sortOrder: number;
  childrenRequired?: number;
  required: boolean;
  parentRequirementId?: string;
};

type SelectMode = {
  type: "all" | "select";
  count?: number;
};

// Requirements whose req_id came from a real marker in the API row (listNumber,
// requirementNumber or a named-option heading), not the positional fallback.
// Kept out of the Requirement type so it never reaches the written JSON.
const requirementsWithExplicitMarker = new WeakSet<Requirement>();

const SCHEMA_URL = "../../static/schemas/merit-badge.schema.json";
const DEFAULT_BADGE_SLUG = process.env["BADGE_NAME"] ?? "camping";
const CATALOG_ENDPOINT = "https://api.scouting.org/advancements/v2/meritBadges";
const REQUIREMENTS_ENDPOINT_PREFIX =
  "https://api.scouting.org/advancements/meritBadges";

const TITLE_OVERRIDES: Record<string, string> = {
  [normalizeTitle({ title: "Artificial Intelligence" })]:
    "Artificial Intelligence (AI)",
};

const SUBREQUIREMENT_MODE_OVERRIDES: Record<
  string,
  Requirement["subrequirement_mode"]
> = {
  "shotgun-shooting:1": { type: "all" },
  // "Choose two different cultures": the choice is the cultures, not the parts.
  "basketry:4": { type: "all" },
  // "Choose one and do ALL": the choice is sheep or goat, not one of the parts.
  "animal-science:6.sheep-or-goat": { type: "all" },
  // The Scout picks professions or a career, then does every part.
  "health-care-professions:1": { type: "all" },
  "health-care-professions:2": { type: "all" },
  "health-care-professions:3": { type: "all" },
  "health-care-professions:4": { type: "all" },
  "health-care-professions:5": { type: "all" },
  "veterinary-medicine:7": { type: "all" },
  // "Do the following": the source marks it as a choice.
  "traffic-safety:5": { type: "all" },
};

const REQUIREMENT_ID_OVERRIDES: Record<string, string> = {
  "shotgun-shooting:2:Option A—Shotgun Shooting (Modern Shotshell Type). Do ALL of the following:":
    "A",
  "shotgun-shooting:2:Option B—Muzzleloading Shotgun Shooting. Do ALL of the following:":
    "B",
};

const REQUIREMENT_PATH_OVERRIDES: Record<string, string> = {
  "shotgun-shooting:2.A": "2.A",
  "shotgun-shooting:2.A.a": "2.A.a",
  "shotgun-shooting:2.A.b": "2.A.b",
  "shotgun-shooting:2.A.c": "2.A.c",
  "shotgun-shooting:2.A.d": "2.A.d",
  "shotgun-shooting:2.A.e": "2.A.e",
  "shotgun-shooting:2.A.f": "2.A.f",
  "shotgun-shooting:2.A.g": "2.A.g",
  "shotgun-shooting:2.A.h": "2.A.h",
  "shotgun-shooting:2.A.i": "2.A.i",
  "shotgun-shooting:2.A.j": "2.A.j",
  "shotgun-shooting:2.B": "2.B",
  "shotgun-shooting:2.B.a": "2.B.a",
  "shotgun-shooting:2.B.b": "2.B.b",
  "shotgun-shooting:2.B.c": "2.B.c",
  "shotgun-shooting:2.B.d": "2.B.d",
  "shotgun-shooting:2.B.e": "2.B.e",
  "shotgun-shooting:2.B.f": "2.B.f",
  "shotgun-shooting:2.B.g": "2.B.g",
  "shotgun-shooting:2.B.h": "2.B.h",
  "shotgun-shooting:2.B.i": "2.B.i",
  "shotgun-shooting:2.B.j": "2.B.j",
  "shotgun-shooting:2.B.k": "2.B.k",
  "shotgun-shooting:2.B.l": "2.B.l",
  "shotgun-shooting:2.B.m": "2.B.m",
};

function normalizeRequirementOverrideKey({ text }: { text: string }): string {
  return normalizeWhitespace({ text }).replaceAll(/\s+/g, " ").trim();
}

function buildRequirementIdOverrideKey({
  badgeSlug,
  parentPath,
  text,
}: {
  badgeSlug: string;
  parentPath: string;
  text: string;
}): string {
  return `${badgeSlug}:${parentPath}:${normalizeRequirementOverrideKey({ text })}`;
}

function buildRequirementPathOverrideKey({
  badgeSlug,
  path,
}: {
  badgeSlug: string;
  path: string;
}): string {
  return `${badgeSlug}:${path}`;
}

function applyRequirementPathOverrides({
  badgeSlug,
  requirements,
}: {
  badgeSlug: string;
  requirements: Requirement[];
}): void {
  for (const requirement of requirements) {
    const override =
      REQUIREMENT_PATH_OVERRIDES[
        buildRequirementPathOverrideKey({
          badgeSlug,
          path: requirement["path"],
        })
      ];
    if (override !== undefined) {
      requirement["path"] = override;
    }

    if (requirement["subrequirements"] !== undefined) {
      applyRequirementPathOverrides({
        badgeSlug,
        requirements: requirement["subrequirements"],
      });
    }
  }
}

function applyShotgunOptionBranchOverrides({
  badgeSlug,
  requirements,
}: {
  badgeSlug: string;
  requirements: Requirement[];
}): void {
  if (badgeSlug !== "shotgun-shooting") {
    return;
  }

  const requirementTwo = requirements.find(
    requirement => requirement["path"] === "2",
  );
  if (requirementTwo?.["subrequirements"] === undefined) {
    return;
  }

  for (const optionRequirement of requirementTwo["subrequirements"]) {
    const overrideId =
      REQUIREMENT_ID_OVERRIDES[
        buildRequirementIdOverrideKey({
          badgeSlug,
          parentPath: requirementTwo["path"],
          text: optionRequirement["text"],
        })
      ];
    if (overrideId === undefined) {
      continue;
    }

    optionRequirement["req_id"] = overrideId;
    optionRequirement["path"] = computePath({
      parentPath: requirementTwo["path"],
      requirementId: overrideId,
    });

    for (const childRequirement of optionRequirement["subrequirements"] ?? []) {
      childRequirement["path"] = computePath({
        parentPath: optionRequirement["path"],
        requirementId: childRequirement["req_id"],
      });
    }
  }
}

function applyRequirementStructureOverrides({
  badgeSlug,
  requirements,
}: {
  badgeSlug: string;
  requirements: Requirement[];
}): void {
  applyShotgunOptionBranchOverrides({ badgeSlug, requirements });
  applyRequirementPathOverrides({ badgeSlug, requirements });
}

function applyRequirementOverrides({
  badgeSlug,
  requirements,
}: {
  badgeSlug: string;
  requirements: Requirement[];
}): void {
  applyRequirementStructureOverrides({ badgeSlug, requirements });
  applySubrequirementModeOverrides({ badgeSlug, requirements });
}

function applySubrequirementModeOverrides({
  badgeSlug,
  requirements,
}: {
  badgeSlug: string;
  requirements: Requirement[];
}): void {
  for (const requirement of requirements) {
    const override =
      SUBREQUIREMENT_MODE_OVERRIDES[`${badgeSlug}:${requirement["path"]}`];
    if (override !== undefined) {
      requirement["subrequirement_mode"] = { ...override };
    }

    if (requirement["subrequirements"] !== undefined) {
      applySubrequirementModeOverrides({
        badgeSlug,
        requirements: requirement["subrequirements"],
      });
    }
  }
}

const WORD_TO_COUNT: Record<string, number> = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
};

function computePath({
  parentPath,
  requirementId,
}: {
  parentPath: string;
  requirementId: string;
}): string {
  return parentPath === "" ? requirementId : `${parentPath}.${requirementId}`;
}

function normalizeTitle({ title }: { title: string }): string {
  return title
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, " ")
    .trim();
}

function normalizeWhitespace({ text }: { text: string }): string {
  return text.replaceAll(/\s+/g, " ").trim();
}

function decodeHtmlEntities({ text }: { text: string }): string {
  return decodeEntities(text);
}

function stripHtml({ html }: { html: string }): string {
  return htmlToText(html);
}

function cloneRequirement({
  requirement,
}: {
  requirement: Requirement;
}): Requirement {
  const clonedRequirement: Requirement = {
    ...requirement,
    ...(requirement["resources"] !== undefined && {
      resources: requirement["resources"].map(resource => ({ ...resource })),
    }),
    ...(requirement["subrequirements"] !== undefined && {
      subrequirements: requirement["subrequirements"].map(subrequirement =>
        cloneRequirement({ requirement: subrequirement }),
      ),
    }),
  };
  if (requirementsWithExplicitMarker.has(requirement)) {
    requirementsWithExplicitMarker.add(clonedRequirement);
  }

  return clonedRequirement;
}

function parseApiBoolean({ value }: { value: boolean | string }): boolean {
  if (typeof value === "boolean") {
    return value;
  }

  const normalizedValue = value.trim().toLowerCase();
  if (normalizedValue === "true") {
    return true;
  }

  if (normalizedValue === "false") {
    return false;
  }

  throw new TypeError(`Expected boolean-like value, got ${value}`);
}

function parseOptionalInteger({
  value,
}: {
  value: string;
}): number | undefined {
  const normalizedValue = value.trim();
  if (normalizedValue === "") {
    return undefined;
  }

  const parsedValue = Number.parseInt(normalizedValue, 10);
  if (Number.isNaN(parsedValue)) {
    throw new TypeError(`Expected integer-like value, got ${value}`);
  }

  return parsedValue;
}

function parseSortOrder({ value }: { value: string }): number {
  const parsedValue = Number.parseFloat(value);
  if (Number.isNaN(parsedValue)) {
    throw new TypeError(`Expected numeric sortOrder, got ${value}`);
  }

  return parsedValue;
}

const PAMPHLET_BASE_URL =
  "https://filestore.scouting.org/filestore/Merit_Badge_ReqandRes/Pamphlets";

// Official notices that link to another badge's pamphlet. A correction applies
// only while the official link is still the wrong one.
const PAMPHLET_CORRECTIONS: Record<string, { wrong: string; right: string }> = {
  journalism: {
    wrong: `${PAMPHLET_BASE_URL}/Law.pdf`,
    right: `${PAMPHLET_BASE_URL}/Journalism.pdf`,
  },
};

function extractPamphletUrl({
  badgeSlug,
  requirementRows,
}: {
  badgeSlug: string;
  requirementRows: ApiRequirementRow[];
}): string | undefined {
  for (const requirementRow of requirementRows) {
    if (!/official merit badge pamphlets/i.test(requirementRow["name"])) {
      continue;
    }

    const pdfMatch = requirementRow["name"].match(/href="([^"]+\.pdf[^"]*)"/i);
    if (pdfMatch?.[1] !== undefined) {
      const correction = PAMPHLET_CORRECTIONS[badgeSlug];
      return correction?.wrong === pdfMatch[1] ? correction.right : pdfMatch[1];
    }
  }

  return undefined;
}

function isArtifactRequirementRow({
  requirementRow,
}: {
  requirementRow: ApiRequirementRow;
}): boolean {
  const sortOrder = requirementRow["sortOrder"].trim();
  const requirementName = requirementRow["name"];
  const listNumber = requirementRow["listNumber"].trim();
  const requirementNumber = requirementRow["requirementNumber"].trim();
  const parentRequirementId = requirementRow["parentRequirementId"].trim();
  const normalizedText = normalizeRequirementText({
    text: requirementName,
  });

  if (sortOrder === "" && /<\/?(?:b|strong)>/i.test(requirementName)) {
    return true;
  }

  if (sortOrder === "0.001") {
    return true;
  }

  if (/official merit badge pamphlets/i.test(requirementName)) {
    return true;
  }

  return (
    parentRequirementId === "" &&
    listNumber === "" &&
    requirementNumber === "" &&
    sortOrder.startsWith("0.") &&
    /^note:/i.test(normalizedText)
  );
}

// The unnumbered top-level rows above requirement 1. Rows that a parent or a
// number ties to one requirement are not badge-level notes.
function extractNotes({
  requirementRows,
}: {
  requirementRows: ApiRequirementRow[];
}): string[] {
  return extractBadgeNotes(
    requirementRows
      .filter(
        requirementRow =>
          isArtifactRequirementRow({ requirementRow }) &&
          requirementRow["parentRequirementId"].trim() === "" &&
          requirementRow["listNumber"].trim() === "" &&
          requirementRow["requirementNumber"].trim() === "",
      )
      .sort(
        (firstRow, secondRow) =>
          Number(firstRow["sortOrder"]) - Number(secondRow["sortOrder"]),
      )
      .map(requirementRow => requirementRow["name"]),
  );
}

function extractResourcesFromRequirementHtml({
  html,
}: {
  html: string;
}): Resource[] {
  const $ = cheerio.load(html);
  const extractedResources: Resource[] = [];

  $("details a[href]").each((_, linkElement) => {
    const href = $(linkElement).attr("href")?.trim();
    const title = normalizeWhitespace({
      text: decodeHtmlEntities({ text: $(linkElement).text() }),
    });

    if (href === undefined || title === "") {
      return;
    }

    if (!/^https?:\/\//i.test(href)) {
      return;
    }

    extractedResources.push({ title, url: href });
  });

  return extractedResources;
}

function normalizeRequirementText({ text }: { text: string }): string {
  const strippedText = stripHtml({ html: text });
  const resourceIndex = strippedText.search(/\s+Resources?:/i);
  if (resourceIndex > 0) {
    return strippedText.slice(0, resourceIndex).trim();
  }

  return strippedText;
}

function normalizeApiRequirementRow({
  requirementRow,
}: {
  requirementRow: ApiRequirementRow;
}): NormalizedApiRequirementRow {
  const normalizedText = normalizeRequirementText({
    text: requirementRow["name"],
  });
  const listNumber = normalizeWhitespace({
    text: requirementRow["listNumber"],
  });
  const requirementNumber = normalizeWhitespace({
    text: requirementRow["requirementNumber"],
  });
  const parentRequirementId = normalizeWhitespace({
    text: requirementRow["parentRequirementId"],
  });
  const resources = extractResourcesFromRequirementHtml({
    html: requirementRow["name"],
  });

  return {
    id: requirementRow["id"],
    text: normalizedText,
    ...(resources.length > 0 && { resources: cleanResources(resources) }),
    ...(listNumber !== "" && { listNumber }),
    ...(requirementNumber !== "" && { requirementNumber }),
    sortOrder: parseSortOrder({ value: requirementRow["sortOrder"] }),
    ...(requirementRow["childrenRequired"].trim() !== "" && {
      childrenRequired: parseOptionalInteger({
        value: requirementRow["childrenRequired"],
      }),
    }),
    required: parseApiBoolean({ value: requirementRow["required"] }),
    ...(parentRequirementId !== "" && { parentRequirementId }),
  };
}

function parseRequirementIdFromListNumber({
  listNumber,
}: {
  listNumber?: string;
}): string | undefined {
  if (listNumber === undefined) {
    return undefined;
  }

  const parenthesizedMatch = listNumber.match(/^\(([a-z0-9]+)\)$/i);
  if (parenthesizedMatch?.[1] !== undefined) {
    return parenthesizedMatch[1].toLowerCase();
  }

  const dottedMatch = listNumber.match(/^([a-z0-9]+)\.$/i);
  if (dottedMatch?.[1] !== undefined) {
    return dottedMatch[1].toLowerCase();
  }

  return undefined;
}

function parseRequirementIdFromRequirementNumber({
  requirementNumber,
}: {
  requirementNumber?: string;
}): string | undefined {
  if (requirementNumber === undefined) {
    return undefined;
  }

  const bracketMatch = requirementNumber.match(/\(([a-z0-9]+)\)$/i);
  if (bracketMatch?.[1] !== undefined) {
    return bracketMatch[1].toLowerCase();
  }

  const squareBracketMatch = requirementNumber.match(/\[([a-z0-9]+)\]$/i);
  if (squareBracketMatch?.[1] !== undefined) {
    return squareBracketMatch[1].toLowerCase();
  }

  const optionMatch = requirementNumber.match(/option\s+([a-z0-9]+)$/i);
  if (optionMatch?.[1] !== undefined) {
    return optionMatch[1].toLowerCase();
  }

  const trailingLetterMatch = requirementNumber.match(/([a-z])$/i);
  if (trailingLetterMatch?.[1] !== undefined) {
    return trailingLetterMatch[1].toLowerCase();
  }

  const trailingNumberMatch = requirementNumber.match(/(\d+)$/);
  if (trailingNumberMatch?.[1] !== undefined) {
    return trailingNumberMatch[1];
  }

  return undefined;
}

function isOptionHeading({ text }: { text: string }): boolean {
  return /\boption\b/i.test(text);
}

function slugifyOptionHeading({ text }: { text: string }): string | undefined {
  if (!isOptionHeading({ text })) {
    return undefined;
  }

  let heading = normalizeWhitespace({ text });
  const prefixOptionMatch = heading.match(
    /^option\s+[a-z0-9]+[—-]\s*(.+?)(?:\.|$)/i,
  );
  if (prefixOptionMatch?.[1] !== undefined) {
    heading = prefixOptionMatch[1];
  } else {
    const suffixOptionMatch = heading.match(/^(.+?)\s+option\b/i);
    if (suffixOptionMatch?.[1] !== undefined) {
      heading = suffixOptionMatch[1];
    }
  }

  const slug = heading
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-|-$/g, "");

  return slug === "" ? undefined : slug;
}

function extractSelectCountFromText({
  text,
}: {
  text: string;
}): number | undefined {
  const selectMatch = text.match(
    /\b(?:do|complete|select|choose)\s+(one|two|three|four|five|six|seven|eight|nine|ten|\d+)\b/i,
  );
  const selectValue = selectMatch?.[1]?.toLowerCase();
  if (selectValue === undefined) {
    return undefined;
  }

  if (/^\d+$/.test(selectValue)) {
    return Number.parseInt(selectValue, 10);
  }

  return WORD_TO_COUNT[selectValue];
}

function inferSubrequirementMode({
  text,
  childrenRequired,
  childCount,
  anyChildRequired,
}: {
  text: string;
  childrenRequired?: number;
  childCount: number;
  anyChildRequired: boolean;
}): SelectMode | undefined {
  if (childCount === 0) {
    return undefined;
  }

  const textSelectionCount = extractSelectCountFromText({ text });
  if (textSelectionCount !== undefined) {
    return { type: "select", count: textSelectionCount };
  }

  // "Do the following" and "Do ALL" are never a choice, whatever count the API
  // gives (Emergency Preparedness 2: 3 of 7; Radio 9 Option F: 6 of 7).
  if (
    /\bdo (?:all|the following)\b/i.test(text) &&
    !/\b(?:ONE|TWO|THREE|FOUR|FIVE|SIX|SEVEN|EIGHT|NINE|TEN)\b/.test(text)
  ) {
    return { type: "all" };
  }

  // The API's childrenRequired is NOT reliably "how many the scout picks":
  // for plenty of do-all groups it comes back one short of the child count
  // (wildland-fire-management 7(a) reports 5 of 6, snow-sports 7(b) 10 of
  // 11, bird-study 10 and automotive-maintenance 3 both 2 of 3) even though
  // every child is flagged required. Trusting it there turns "demonstrate
  // the following six tactics" into a bogus "Choose 5" pill.
  //
  // A genuine choice group never flags any child required -- the scout
  // hasn't chosen yet, so none of them individually are. Requiring that
  // keeps every real "choose N" group (art 4, personal-management 3,
  // wildland-fire-management 9, ...) while rejecting the stale counts.
  if (
    !anyChildRequired &&
    childrenRequired !== undefined &&
    childrenRequired < childCount
  ) {
    return { type: "select", count: childrenRequired };
  }

  return { type: "all" };
}

function deriveRequirementId({
  requirementRow,
  siblingIndex,
}: {
  requirementRow: NormalizedApiRequirementRow;
  siblingIndex: number;
}): {
  requirementId: string;
  isOption: boolean;
  hasExplicitMarker: boolean;
} {
  const listNumberId = parseRequirementIdFromListNumber({
    listNumber: requirementRow["listNumber"],
  });
  const requirementNumberId = parseRequirementIdFromRequirementNumber({
    requirementNumber: requirementRow["requirementNumber"],
  });
  const optionHeading = isOptionHeading({ text: requirementRow["text"] });

  if (listNumberId !== undefined) {
    return {
      requirementId: listNumberId,
      isOption: optionHeading,
      hasExplicitMarker: true,
    };
  }

  if (requirementNumberId !== undefined) {
    return {
      requirementId: requirementNumberId,
      isOption: optionHeading,
      hasExplicitMarker: true,
    };
  }

  const optionLetter = requirementRow["text"].match(
    /^option\s+([a-z])\s*[—-]/i,
  );
  if (optionLetter?.[1] !== undefined) {
    return {
      requirementId: optionLetter[1].toLowerCase(),
      isOption: true,
      hasExplicitMarker: true,
    };
  }

  const slugifiedOptionId = slugifyOptionHeading({
    text: requirementRow["text"],
  });
  if (slugifiedOptionId !== undefined) {
    return {
      requirementId: slugifiedOptionId,
      isOption: true,
      hasExplicitMarker: true,
    };
  }

  return {
    requirementId: String(siblingIndex + 1),
    isOption: false,
    hasExplicitMarker: false,
  };
}

function sortRequirementRows({
  requirementRows,
}: {
  requirementRows: NormalizedApiRequirementRow[];
}): NormalizedApiRequirementRow[] {
  return [...requirementRows].sort(
    (firstRequirementRow, secondRequirementRow) => {
      if (
        firstRequirementRow["sortOrder"] !== secondRequirementRow["sortOrder"]
      ) {
        return (
          firstRequirementRow["sortOrder"] - secondRequirementRow["sortOrder"]
        );
      }

      return firstRequirementRow["id"].localeCompare(
        secondRequirementRow["id"],
      );
    },
  );
}

function buildRequirementsByParentId({
  requirementRows,
}: {
  requirementRows: NormalizedApiRequirementRow[];
}): Map<string, NormalizedApiRequirementRow[]> {
  const requirementRowsByParentId = new Map<
    string,
    NormalizedApiRequirementRow[]
  >();

  for (const requirementRow of requirementRows) {
    if (requirementRow["parentRequirementId"] === undefined) {
      continue;
    }

    const existingRequirementRows =
      requirementRowsByParentId.get(requirementRow["parentRequirementId"]) ??
      [];
    existingRequirementRows.push(requirementRow);
    requirementRowsByParentId.set(
      requirementRow["parentRequirementId"],
      existingRequirementRows,
    );
  }

  for (const [
    parentRequirementId,
    childRequirementRows,
  ] of requirementRowsByParentId) {
    requirementRowsByParentId.set(
      parentRequirementId,
      sortRequirementRows({ requirementRows: childRequirementRows }),
    );
  }

  return requirementRowsByParentId;
}

function buildRequirementsForRows({
  requirementRows,
  parentPath,
  requirementRowsByParentId,
}: {
  requirementRows: NormalizedApiRequirementRow[];
  parentPath: string;
  requirementRowsByParentId: Map<string, NormalizedApiRequirementRow[]>;
}): Requirement[] {
  return requirementRows.map((requirementRow, siblingIndex) => {
    const { requirementId, isOption, hasExplicitMarker } = deriveRequirementId({
      requirementRow,
      siblingIndex,
    });
    const requirementPath = computePath({
      parentPath,
      requirementId,
    });
    const childRequirementRows =
      requirementRowsByParentId.get(requirementRow["id"]) ?? [];
    const childRequirements = buildRequirementsForRows({
      requirementRows: childRequirementRows,
      parentPath: requirementPath,
      requirementRowsByParentId,
    });
    const subrequirementMode = inferSubrequirementMode({
      text: requirementRow["text"],
      childrenRequired: requirementRow["childrenRequired"],
      childCount: childRequirements.length,
      anyChildRequired: childRequirementRows.some(
        childRequirementRow => childRequirementRow["required"],
      ),
    });

    const requirement: Requirement = {
      req_id: requirementId,
      path: requirementPath,
      text: requirementRow["text"],
      ...(isOption && { is_option: true }),
      ...(requirementRow["resources"] !== undefined && {
        resources: requirementRow["resources"],
      }),
      ...(childRequirements.length > 0 && {
        subrequirements: childRequirements,
      }),
      ...(subrequirementMode !== undefined && {
        subrequirement_mode: subrequirementMode,
      }),
    };
    if (hasExplicitMarker) {
      requirementsWithExplicitMarker.add(requirement);
    }

    return requirement;
  });
}

function buildNestedRequirements({
  requirementRows,
}: {
  requirementRows: NormalizedApiRequirementRow[];
}): Requirement[] {
  const requirementRowsByParentId = buildRequirementsByParentId({
    requirementRows,
  });
  const rootRequirementRows = sortRequirementRows({
    requirementRows: requirementRows.filter(
      requirementRow => requirementRow["parentRequirementId"] === undefined,
    ),
  });

  const requirements = buildRequirementsForRows({
    requirementRows: rootRequirementRows,
    parentPath: "",
    requirementRowsByParentId,
  });
  // Top-level requirements are always numbered. Multisport 4 has no number in
  // the official data and mentions an option, so it would get a slug.
  requirements.forEach((requirement, index) => {
    if (!/^\d+$/.test(requirement["req_id"])) {
      requirement["req_id"] = String(index + 1);
    }
  });
  return repairRequirementMarkers({ requirements });
}

function repairRequirementMarkers({
  requirements,
}: {
  requirements: Requirement[];
}): Requirement[] {
  const repairs = repairSiblingIds(
    requirements.map(requirement => requirement["req_id"]),
  );
  const repairedRequirements =
    repairs === undefined
      ? requirements
      : repairs.flatMap(({ index, id }) => {
          const requirement = requirements[index];
          if (requirement === undefined) {
            return [];
          }
          requirement["req_id"] = id;
          return [requirement];
        });

  for (const requirement of repairedRequirements) {
    if (requirement["subrequirements"] !== undefined) {
      requirement["subrequirements"] = repairRequirementMarkers({
        requirements: requirement["subrequirements"],
      });
    }
  }

  return repairedRequirements;
}

function mergeResources({
  existingResources,
  nextResources,
}: {
  existingResources?: Resource[];
  nextResources?: Resource[];
}): Resource[] | undefined {
  if (existingResources === undefined && nextResources === undefined) {
    return undefined;
  }

  return cleanResources([
    ...(existingResources ?? []),
    ...(nextResources ?? []),
  ]);
}

function alignWithExistingRequirements({
  requirements,
  existingRequirements,
}: {
  requirements: Requirement[];
  existingRequirements?: Requirement[];
}): Requirement[] {
  const isSameGroup = isSameRequirementGroup({
    committedTexts: (existingRequirements ?? []).map(({ text }) => text),
    freshTexts: requirements.map(({ text }) => text),
  });

  return requirements.map((requirement, siblingIndex) => {
    const existingRequirement = existingRequirements?.[siblingIndex];
    const alignedRequirement = cloneRequirement({ requirement });

    if (
      existingRequirement?.["subrequirements"] !== undefined &&
      alignedRequirement["subrequirements"] === undefined &&
      isInlineFormOfCommittedList({
        committedText: existingRequirement["text"],
        committedChildTexts: existingRequirement["subrequirements"].map(
          ({ text }) => text,
        ),
        freshText: alignedRequirement["text"],
      })
    ) {
      const preservedRequirement = cloneRequirement({
        requirement: existingRequirement,
      });
      const mergedResources = mergeResources({
        existingResources: preservedRequirement["resources"],
        nextResources: alignedRequirement["resources"],
      });

      if (mergedResources !== undefined) {
        preservedRequirement["resources"] = mergedResources;
      }

      return preservedRequirement;
    }

    if (existingRequirement !== undefined && isSameGroup) {
      alignedRequirement["req_id"] = resolveAlignedRequirementId({
        committedId: existingRequirement["req_id"],
        freshId: requirement["req_id"],
        freshIdHasExplicitMarker:
          requirementsWithExplicitMarker.has(requirement),
      });
      if (
        existingRequirement["is_option"] === true &&
        hasSameOpening({
          committedText: existingRequirement["text"],
          freshText: requirement["text"],
        })
      ) {
        alignedRequirement["is_option"] = true;
      }
    }

    if (alignedRequirement["subrequirements"] !== undefined) {
      alignedRequirement["subrequirements"] = alignWithExistingRequirements({
        requirements: alignedRequirement["subrequirements"],
        existingRequirements: existingRequirement?.["subrequirements"],
      });
    }

    return alignedRequirement;
  });
}

function rebuildPaths({
  requirements,
  parentPath,
}: {
  requirements: Requirement[];
  parentPath: string;
}): Requirement[] {
  return requirements.map(requirement => {
    const rebuiltRequirement: Requirement = {
      ...requirement,
      path: computePath({
        parentPath,
        requirementId: requirement["req_id"],
      }),
    };

    if (requirement["subrequirements"] !== undefined) {
      rebuiltRequirement["subrequirements"] = rebuildPaths({
        requirements: requirement["subrequirements"],
        parentPath: rebuiltRequirement["path"],
      });
    }

    return rebuiltRequirement;
  });
}

// Slips in the official text that change no meaning, as [wrong, right]. An entry
// does nothing once the official text is fixed.
const OFFICIAL_SLIPS: [string, string][] = [
  // Artificial Intelligence 8(a)
  ["methods may inclu—with", "methods may include—with"],
  // Backpacking 12(a)
  ["guardian1s", "guardian's"],
  // Cooking 7(a)
  [
    "permissionan internet —or library search",
    "permission—an internet or library search",
  ],
  // Electricity 9(d)
  ["transmission,and", "transmission, and"],
  // Environmental Science 10, 11
  ["Study.. ", "Study. "],
  ["advancement.Your", "advancement. Your"],
  // First Aid 13(e), 15
  ["Stroke Stroke", "Stroke"],
  ["Hobbies. ONE of the following", "Hobbies. Do ONE of the following"],
  // Hiking 2, 3
  ["Ethics and Safety Do the following", "Ethics and Safety. Do the following"],
  ["plan fo.r conditioning", "plan for conditioning"],
  // Photography, Sustainability
  ["ualilty", "uality"],
  ["ustainablility", "ustainability"],
];

// Official text that was replaced with another requirement's by mistake. The
// committed text stays while the official text is still the wrong one.
const MISPLACED_TEXT: Record<string, RegExp> = {
  // Since 2027, 2(a)(10), .22 rimfire at 50 feet, repeats 2(b)(10), the BB and
  // pellet rifle scores.
  "rifle-shooting:2.a.j": /^Adjust sights .*borrowed air rifle/,
};

function restoreMisplacedText({
  badgeSlug,
  requirements,
  committedRequirements,
}: {
  badgeSlug: string;
  requirements: Requirement[];
  committedRequirements?: Requirement[];
}): void {
  for (const requirement of requirements) {
    const committed = committedRequirements?.find(
      ({ path }) => path === requirement["path"],
    );
    if (
      committed !== undefined &&
      MISPLACED_TEXT[`${badgeSlug}:${requirement["path"]}`]?.test(
        requirement["text"],
      )
    ) {
      requirement["text"] = committed["text"];
    }
    restoreMisplacedText({
      badgeSlug,
      requirements: requirement["subrequirements"] ?? [],
      committedRequirements: committed?.["subrequirements"],
    });
  }
}

function correctTypos({ text }: { text: string }): string {
  // "&mddash;" is a misspelled entity (Crime Prevention 11).
  const decoded = decodeHtmlEntities({
    text: text.replaceAll("&mddash;", "—"),
  })
    .replaceAll(/\bRapel\b/g, "Rappel")
    .replaceAll(/\brapel\b/g, "rappel");
  return OFFICIAL_SLIPS.reduce(
    (corrected, [wrong, right]) => corrected.replaceAll(wrong, right),
    decoded.replaceAll(/(Hobbies|Careers)\.Do /g, "$1. Do "),
  );
}

function correctTyposInRequirements({
  requirements,
}: {
  requirements: Requirement[];
}): void {
  for (const requirement of requirements) {
    // Multisport 4(a)(1)(b) starts with "..Explain" in the official data.
    requirement["text"] = correctTypos({ text: requirement["text"] }).replace(
      /^\.\.(?=[A-Z])/,
      "",
    );
    if (requirement["resources"] !== undefined) {
      requirement["resources"] = requirement["resources"].map(resource => ({
        ...resource,
        title: correctTypos({ text: resource["title"] }),
      }));
    }

    if (requirement["subrequirements"] !== undefined) {
      correctTyposInRequirements({
        requirements: requirement["subrequirements"],
      });
    }
  }
}

function tryResolveApiBadge({
  badge,
  catalogBadges,
}: {
  badge: MeritBadge;
  catalogBadges: ApiCatalogBadge[];
}): ApiCatalogBadge | undefined {
  const badgeTitle = normalizeTitle({ title: badge["title"] });
  const overrideTitle = TITLE_OVERRIDES[badgeTitle];
  const targetTitle = normalizeTitle({
    title: overrideTitle ?? badge["title"],
  });

  return catalogBadges.find(
    catalogBadge =>
      normalizeTitle({ title: catalogBadge["name"] }) === targetTitle,
  );
}

async function fetchJson<T>({ url }: { url: string }): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(
      `Failed to fetch ${url}: ${response.status} ${response.statusText}`,
    );
  }

  return (await response.json()) as T;
}

function getOutputPath({ badge }: { badge: MeritBadge }): string {
  return `hugo/data/merit-badges/${badge["slug"]}.json`;
}

async function readExistingBadgeData({
  outputPath,
}: {
  outputPath: string;
}): Promise<BadgeData | undefined> {
  const existingFile = Bun.file(outputPath);
  if (!(await existingFile.exists())) {
    return undefined;
  }

  return (await existingFile.json()) as BadgeData;
}

function readCommittedBadgeData({
  outputPath,
}: {
  outputPath: string;
}): BadgeData | undefined {
  const gitShowResult = Bun.spawnSync(["git", "show", `HEAD:${outputPath}`]);
  if (gitShowResult.exitCode !== 0) {
    return undefined;
  }

  const committedJson = gitShowResult.stdout.toString();
  if (committedJson.trim() === "") {
    return undefined;
  }

  return JSON.parse(committedJson) as BadgeData;
}

function getAlignmentBaseline({
  committedBadgeData,
  existingBadgeData,
}: {
  committedBadgeData?: BadgeData;
  existingBadgeData?: BadgeData;
}): Requirement[] | undefined {
  if (committedBadgeData?.["requirements"] !== undefined) {
    return committedBadgeData["requirements"];
  }

  return existingBadgeData?.["requirements"];
}

function getLastUpdatedBaseline({
  existingBadgeData,
  committedBadgeData,
}: {
  existingBadgeData?: BadgeData;
  committedBadgeData?: BadgeData;
}): BadgeData | undefined {
  return existingBadgeData ?? committedBadgeData;
}

function resolveLastUpdatedFromBaseline({
  requirements,
  notes,
  baselineBadgeData,
}: {
  requirements: Requirement[];
  notes: string[];
  baselineBadgeData?: BadgeData;
}): string {
  const today = new Date().toISOString().split("T")[0];
  if (today === undefined) {
    throw new Error("Failed to derive current date");
  }

  if (baselineBadgeData === undefined) {
    return today;
  }

  const existingContent = JSON.stringify([
    baselineBadgeData["notes"] ?? [],
    baselineBadgeData["requirements"],
  ]);
  const newContent = JSON.stringify([notes, requirements]);
  if (existingContent === newContent) {
    return baselineBadgeData["last_updated"] ?? today;
  }

  return today;
}

function buildBadgeData({
  badge,
  requirements,
  notes,
  pamphletUrl,
  lastUpdated,
}: {
  badge: MeritBadge;
  requirements: Requirement[];
  notes: string[];
  pamphletUrl?: string;
  lastUpdated: string;
}): BadgeData {
  return {
    $schema: SCHEMA_URL,
    title: badge["title"],
    slug: badge["slug"],
    url: badge["url"],
    eagle_required: badge["eagle_required"],
    category: badge["category"],
    ...(badge["eagle_group"] !== undefined && {
      eagle_group: badge["eagle_group"],
    }),
    ...(badge["discontinued"] === true && {
      discontinued: true,
    }),
    ...(badge["discontinued_date"] !== undefined && {
      discontinued_date: badge["discontinued_date"],
    }),
    ...(pamphletUrl !== undefined && {
      pamphlet_url: pamphletUrl,
    }),
    last_updated: lastUpdated,
    ...(notes.length > 0 && { notes }),
    requirements,
  };
}

async function main(): Promise<void> {
  const badge = findBadgeBySlug(DEFAULT_BADGE_SLUG);
  if (badge === undefined) {
    throw new Error(`Badge not found: ${DEFAULT_BADGE_SLUG}`);
  }

  console.log(`📡 API extraction: ${badge["title"]}`);
  console.log(`📍 URL: ${badge["url"]}`);
  console.log("---");

  const outputPath = getOutputPath({ badge });
  const existingBadgeData = await readExistingBadgeData({ outputPath });
  const committedBadgeData = readCommittedBadgeData({ outputPath });

  console.log("\n📚 Step 1: Fetching badge catalog...\n");
  const catalogResponse = await fetchJson<ApiCatalogResponse>({
    url: CATALOG_ENDPOINT,
  });
  const apiBadge = tryResolveApiBadge({
    badge,
    catalogBadges: catalogResponse["meritBadges"],
  });

  if (apiBadge === undefined) {
    if (badge["discontinued"] === true) {
      console.log(
        "   Badge not present in API — preserving existing discontinued JSON",
      );
      if (existingBadgeData !== undefined) {
        await Bun.write(
          outputPath,
          `${JSON.stringify(existingBadgeData, undefined, 2)}\n`,
        );
      }
      console.log("\n✨ API extraction skipped!");
      return;
    }

    throw new Error(`No API badge match found for ${badge["title"]}`);
  }

  console.log(`   Matched API badge ID: ${apiBadge["id"]}`);

  console.log("\n🧾 Step 2: Fetching API requirements...\n");
  const requirementsResponse = await fetchJson<ApiRequirementsResponse>({
    url: `${REQUIREMENTS_ENDPOINT_PREFIX}/${apiBadge["id"]}/requirements`,
  });
  console.log(
    `   Retrieved ${requirementsResponse["requirements"].length} raw requirement rows`,
  );

  console.log("\n🧹 Step 3: Normalizing requirement rows...\n");
  const normalizedRequirementRows = requirementsResponse["requirements"]
    .filter(requirementRow => !isArtifactRequirementRow({ requirementRow }))
    .map(requirementRow => normalizeApiRequirementRow({ requirementRow }));
  console.log(
    `   Retained ${normalizedRequirementRows.length} structured rows`,
  );

  console.log("\n🌲 Step 4: Rebuilding nested requirements...\n");
  const builtRequirements = buildNestedRequirements({
    requirementRows: normalizedRequirementRows,
  });
  console.log(`   Built ${builtRequirements.length} top-level requirements`);

  console.log("\n🔗 Step 5: Preserving committed paths...\n");
  const alignedRequirements = alignWithExistingRequirements({
    requirements: builtRequirements,
    existingRequirements: getAlignmentBaseline({
      committedBadgeData,
      existingBadgeData,
    }),
  });
  const requirements = rebuildPaths({
    requirements: alignedRequirements,
    parentPath: "",
  });
  correctTyposInRequirements({ requirements });
  restoreMisplacedText({
    badgeSlug: badge["slug"],
    requirements,
    committedRequirements: committedBadgeData?.["requirements"],
  });
  applyRequirementOverrides({
    badgeSlug: badge["slug"],
    requirements,
  });
  console.log("   Reused committed req_id/path structure where compatible");

  console.log("\n📄 Step 6: Extracting pamphlet URL...\n");
  const pamphletUrl = extractPamphletUrl({
    badgeSlug: badge["slug"],
    requirementRows: requirementsResponse["requirements"],
  });
  console.log(`   Pamphlet URL: ${pamphletUrl ?? "Not found"}`);

  const notes = extractNotes({
    requirementRows: requirementsResponse["requirements"],
  });
  console.log(`   Official note paragraphs: ${notes.length}`);

  console.log("\n💾 Step 7: Writing badge JSON...\n");
  const lastUpdated = resolveLastUpdatedFromBaseline({
    requirements,
    notes,
    baselineBadgeData: getLastUpdatedBaseline({
      existingBadgeData,
      committedBadgeData,
    }),
  });
  const badgeData = buildBadgeData({
    badge,
    requirements,
    notes,
    pamphletUrl,
    lastUpdated,
  });

  await Bun.write(outputPath, `${JSON.stringify(badgeData, undefined, 2)}\n`);
  console.log(`   Written to: ${outputPath}`);
  console.log("\n✨ API extraction complete!");
}

await main();
