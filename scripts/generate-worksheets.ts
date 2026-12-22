/**
 * Generate fillable AcroForm PDF worksheets for merit badges.
 *
 * The PDFs are committed under hugo/static; the site build does not run this.
 * Regenerate them after a requirements sync or a change here.
 *
 * Usage:
 *   bun scripts/generate-worksheets.ts
 *   BADGE_SLUGS="camping,first-aid" bun scripts/generate-worksheets.ts
 *   TEST_MODE=1 bun scripts/generate-worksheets.ts
 *   OUT_DIR=/tmp/worksheets BADGE_SLUGS="camping" bun scripts/generate-worksheets.ts
 *   bun scripts/generate-worksheets.ts --accept  # after reviewing scripts/worksheet-plans against changed requirement text
 *   bun scripts/generate-worksheets.ts --check   # write nothing; exit 1 if a committed PDF is out of date
 */

import fontkit from "@pdf-lib/fontkit";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "fs";
import path from "path";
import {
  appendBezierCurve,
  closePath,
  lineTo,
  moveTo,
  PDFBool,
  PDFDict,
  PDFDocument,
  PDFFont,
  PDFForm,
  PDFHexString,
  PDFName,
  PDFPage,
  PDFRef,
  PDFString,
  PDFTextField,
  popGraphicsState,
  pushGraphicsState,
  rgb,
  setLineWidth,
  setStrokingRgbColor,
  StandardFonts,
  stroke,
  type PDFField,
  type RGB,
} from "pdf-lib";
import type {
  PromptSegment,
  Requirement,
  SegmentFieldType,
} from "./lib/requirement-field-type.ts";
import {
  asksToExplainDrawing,
  classifyNode,
  detectInterviewCount,
  parseChoiceList,
  parseCompletionClause,
  parseLabeledPair,
  parseOralActionLabel,
  parsePrompts,
  topicFieldType,
} from "./lib/requirement-field-type.ts";
import type {
  Column,
  PlanEntry,
  PlanField,
  PlanHashes,
  WorksheetPlan,
} from "./lib/worksheet-plan.ts";
import {
  coversChildren,
  hashRequirements,
  optionLabel,
  optionVariants,
  pickCount,
  pickLabel,
  planLabel,
  planProblems,
} from "./lib/worksheet-plan.ts";
import { MERIT_BADGES } from "./merit-badges.ts";

interface BadgeData {
  title: string;
  slug: string;
  /** The official note above requirement 1, as paragraphs. */
  notes?: string[];
  discontinued?: boolean;
  /** YYYY-MM-DD */
  discontinued_date?: string;
  requirements: Requirement[];
}

// --- Page geometry (points; US Letter) ---
const PAGE_W = 612;
const PAGE_H = 792;
const MARGIN_X = 54;
const MARGIN_TOP = 50;
const CONTENT_W = PAGE_W - MARGIN_X * 2;
const FOOTER_Y = 30;
const CONTENT_BOTTOM = 58;

// --- Type ---
const SIZE_BODY = 10.5;
const SIZE_LABEL = 9;
const SIZE_FOOTER = 7.5;
const SIZE_TITLE = 20;
const LEADING = 1.38;

// --- Fields ---
// Line pitch roomy enough for handwriting on a printed copy.
const LINE_H = 22;
const MULTILINE_H = LINE_H * 4;
const DRAW_BOX_H = 160;
const CHECKBOX = 12;
const FIELD_INSET = 1.5;
const FIELD_FONT_SIZE = 10;

// Each nesting level indents by one marker gutter, so a child's marker lines
// up under its parent's text.
const GUTTER = 20;

// Light-theme tokens from uni-theme assets/css/standard.css. Official wording
// prints in ink; olive marks our own labels, as on the site.
const hex = (h: string): RGB =>
  rgb(
    ...(h.match(/[0-9a-f]{2}/gi)!.map(c => parseInt(c, 16) / 255) as [
      number,
      number,
      number,
    ]),
  );
const INK = hex("#1d2420"); // --on-surface
const MUTED = hex("#4d564f"); // --on-surface-muted
const OLIVE = hex("#45653a"); // --accent / --mast
const GOLD = hex("#c9a227"); // --gold
const FIELD_LINE = hex("#a9b0a5"); // between --outline and --on-surface-muted: visible on paper
const RULE = hex("#c9cec5"); // --outline

const SITE = "merit-badge.university";

/**
 * One unbreakable slice of the worksheet. Blocks are built first and laid out
 * after, so a prompt can move to the next page together with its answer field.
 */
interface Block {
  height: number;
  /** Gap above the block; dropped at the top of a page. */
  space: number;
  /** Keep on the same page as the block after it (prompt text, headings). */
  keepWithNext?: boolean;
  /** Hairline above the block, separating top-level requirements. */
  ruleAbove?: boolean;
  /** Drawn again above this block when it starts a page (a table's header). */
  repeat?: Block;
  draw: (page: PDFPage, top: number) => void;
}

/**
 * The checkbox a Scout ticks to mark which option of a "choose N" list they
 * picked. Its name is settled while the option's fields are built, before the
 * page is drawn (see renderRequirement).
 */
interface ChoiceBox {
  name: string;
  tooltip: string;
}

interface Sheet {
  blocks: Block[];
  form: PDFForm;
  font: PDFFont;
  fieldIndex: number;
  /** Landscape tables, printed after the requirements. */
  logs: Log[];
  /** Options with pages of their own, laid out after the shared pages. */
  options: OptionPages[];
}

interface OptionPages {
  req: Requirement;
  blocks: Block[];
  /** Draws the page range in the index, once it is known. */
  showPages: (first: number, last: number) => void;
}

type LogField = Extract<PlanField, { kind: "log" }>;

interface Log {
  field: LogField;
  req: Requirement;
  /** Draws "page N" at each place that points here, once N is known. */
  pointers: ((pageNumber: number) => void)[];
  /** Requirements that use it, as printed ("2a"). */
  usedBy: string[];
}

// Field names carry a running index ("req_1_b_2"), so the order of
// fieldName() calls below is part of the PDF's interface: keep it stable.
function fieldName(prefix: string, sheet: Sheet): string {
  return `${prefix}_${sheet.fieldIndex++}`;
}

/** Wrap text to lines fitting maxWidth. */
function wrapText(
  text: string,
  font: PDFFont,
  size: number,
  maxWidth: number,
): string[] {
  const lines: string[] = [];
  let current = "";
  for (const word of text.split(/\s+/)) {
    const candidate = current ? `${current} ${word}` : word;
    if (current && font.widthOfTextAtSize(candidate, size) > maxWidth) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines.length ? lines : [""];
}

/** Strip markdown links [text](url) -> text, and emphasis markers. */
function stripMarkdown(text: string): string {
  return decodeEntities(
    text
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/\*\*/g, "")
      .replace(/\*/g, ""),
  );
}

// The synced requirement text carries a few HTML entities ("4&frac12;") that
// the site renders as characters; the PDF must too.
const NAMED_ENTITIES: Record<string, string> = {
  amp: "&",
  deg: "°",
  eacute: "é",
  frac12: "½",
  reg: "®",
};

function decodeEntities(text: string): string {
  return text.replace(/&(#\d+|[a-z]\w*);/gi, (match, ref: string) =>
    ref.startsWith("#")
      ? String.fromCodePoint(Number(ref.slice(1)))
      : (NAMED_ENTITIES[ref] ?? match),
  );
}

// Two decimals is far finer than print or screen resolution, and keeps the
// content streams small (pdf-lib would otherwise write full float precision).
const r2 = (n: number): number => Math.round(n * 100) / 100;

/** Rounded rectangle outline drawn into the page content, so it prints in every viewer. */
function drawBox(
  page: PDFPage,
  x: number,
  top: number,
  w: number,
  h: number,
  color: RGB,
  radius = 3,
): void {
  // Quarter-circle corners as Bézier curves (k = 0.55 of the radius).
  const r = radius;
  const k = r * 0.45;
  const [x0, x1, y0, y1] = [x, x + w, top - h, top].map(r2) as [
    number,
    number,
    number,
    number,
  ];
  page.pushOperators(
    pushGraphicsState(),
    setStrokingRgbColor(r2(color.red), r2(color.green), r2(color.blue)),
    setLineWidth(0.75),
    moveTo(x0 + r, y0),
    lineTo(x1 - r, y0),
    appendBezierCurve(x1 - k, y0, x1, y0 + k, x1, y0 + r),
    lineTo(x1, y1 - r),
    appendBezierCurve(x1, y1 - k, x1 - k, y1, x1 - r, y1),
    lineTo(x0 + r, y1),
    appendBezierCurve(x0 + k, y1, x0, y1 - k, x0, y1 - r),
    lineTo(x0, y0 + r),
    appendBezierCurve(x0, y0 + k, x0 + k, y0, x0 + r, y0),
    closePath(),
    stroke(),
    popGraphicsState(),
  );
}

/** Short accessible name for a field, shown as a tooltip and read by screen readers. */
function describe(field: PDFField, text: string): void {
  // A plain literal string is a quarter the size of the UTF-16 hex form.
  const value = /^[\x20-\x7e]*$/.test(text)
    ? PDFString.of(text.replace(/[\\()]/g, "\\$&"))
    : PDFHexString.fromText(text);
  field.acroField.dict.set(PDFName.of("TU"), value);
}

function reqLabel(pathStr: string): string {
  return `Requirement ${pathStr.replace(/\./g, "")}`;
}

// --- Block builders ---

/** A paragraph, with an optional marker ("1.", "a.") hanging in the gutter. */
function addText(
  sheet: Sheet,
  text: string,
  indent: number,
  opts: {
    marker?: string;
    color?: RGB;
    size?: number;
    space?: number;
    ruleAbove?: boolean;
    /** A choice checkbox in the column left of the marker. */
    choice?: ChoiceBox;
    /** A completion checkbox at the right end of the first line. */
    done?: ChoiceBox & { label: string };
  } = {},
): void {
  const size = opts.size ?? SIZE_BODY;
  const { font } = sheet;
  const textX = MARGIN_X + indent + (opts.marker ? GUTTER : 0);
  const { done } = opts;
  const doneW = done
    ? CHECKBOX + 6 + font.widthOfTextAtSize(done.label, SIZE_LABEL) + 14
    : 0;
  // The badge data has no paragraph breaks. These two labels start a new one.
  const lines = stripMarkdown(text)
    .split(/ (?=(?:Safety Note|Alternative Requirement): )/)
    .flatMap(paragraph =>
      wrapText(paragraph, font, size, PAGE_W - MARGIN_X - textX - doneW),
    );
  const lineH = size * LEADING;
  sheet.blocks.push({
    height: lines.length * lineH,
    space: opts.space ?? 9,
    keepWithNext: true,
    ruleAbove: opts.ruleAbove,
    draw(page, top) {
      const baseline = top - size;
      if (opts.choice) {
        const cbTop = baseline + size * 0.35 + CHECKBOX / 2;
        addCheckbox(
          page,
          sheet,
          opts.choice.name,
          opts.choice.tooltip,
          MARGIN_X + indent - CHECKBOX - 5,
          cbTop,
        );
      }
      if (done) {
        const cbX = PAGE_W - MARGIN_X - doneW + 14;
        addCheckbox(
          page,
          sheet,
          done.name,
          done.tooltip,
          cbX,
          baseline + size * 0.35 + CHECKBOX / 2,
        );
        page.drawText(done.label, {
          x: cbX + CHECKBOX + 6,
          y: baseline,
          size: SIZE_LABEL,
          font,
          color: OLIVE,
        });
      }
      if (opts.marker) {
        page.drawText(opts.marker, {
          x: MARGIN_X + indent,
          y: baseline,
          size,
          font: sheet.font,
          color: OLIVE,
        });
      }
      lines.forEach((line, i) => {
        page.drawText(line, {
          x: textX,
          y: baseline - i * lineH,
          size,
          font,
          color: opts.color ?? INK,
        });
      });
    },
  });
}

/** Draw a field box and put a borderless text field just inside it. */
function placeTextField(
  page: PDFPage,
  sheet: Sheet,
  name: string,
  tooltip: string,
  box: { x: number; top: number; w: number; h: number },
  multiline = false,
): void {
  const { x, top, w, h } = box;
  drawBox(page, x, top, w, h, FIELD_LINE);
  const field = sheet.form.createTextField(name);
  describe(field, tooltip);
  if (multiline) field.enableMultiline();
  field.addToPage(page, {
    x: x + FIELD_INSET,
    y: top - h + FIELD_INSET,
    width: w - FIELD_INSET * 2,
    height: h - FIELD_INSET * 2,
    borderWidth: 0,
    borderColor: undefined,
    backgroundColor: undefined,
  });
}

/** A text field block, with an optional label in the left column. */
function addTextField(
  sheet: Sheet,
  name: string,
  tooltip: string,
  indent: number,
  opts: {
    label?: string;
    labelWidth?: number;
    height?: number;
    multiline?: boolean;
    space?: number;
    keepWithNext?: boolean;
  } = {},
): void {
  const h = opts.height ?? (opts.multiline ? MULTILINE_H : LINE_H);
  const labelW = opts.label ? (opts.labelWidth ?? 24) : 0;
  const x = MARGIN_X + indent + labelW;
  const w = CONTENT_W - indent - labelW;
  sheet.blocks.push({
    height: h,
    space: opts.space ?? 5,
    keepWithNext: opts.keepWithNext,
    draw(page, top) {
      if (opts.label) {
        page.drawText(opts.label, {
          x: MARGIN_X + indent,
          y: top - Math.min(h, LINE_H) / 2 - SIZE_LABEL * 0.35,
          size: SIZE_LABEL,
          font: sheet.font,
          color: OLIVE,
        });
      }
      placeTextField(
        page,
        sheet,
        name,
        tooltip,
        { x, top, w, h },
        opts.multiline,
      );
    },
  });
}

/** Our own short label (olive), kept on the same page as what follows it. */
function addLabel(
  sheet: Sheet,
  label: string,
  indent: number,
  space = 7,
): void {
  addText(sheet, label, indent, {
    color: OLIVE,
    size: SIZE_LABEL,
    space,
  });
}

function addCheckbox(
  page: PDFPage,
  sheet: Sheet,
  name: string,
  tooltip: string,
  x: number,
  top: number,
): void {
  drawBox(page, x, top, CHECKBOX, CHECKBOX, MUTED, 2);
  const cb = sheet.form.createCheckBox(name);
  describe(cb, tooltip);
  cb.addToPage(page, {
    x,
    y: top - CHECKBOX,
    width: CHECKBOX,
    height: CHECKBOX,
    borderWidth: 0,
    borderColor: undefined,
    backgroundColor: undefined,
    textColor: INK,
  });
}

/** A row of choice checkboxes, wrapping as needed. */
function addCheckboxGroup(
  sheet: Sheet,
  baseName: string,
  tooltip: string,
  labels: string[],
  indent: number,
): void {
  const startX = MARGIN_X + indent;
  const font = sheet.font;
  const rows: { label: string; x: number; name: string }[][] = [[]];
  let x = startX;
  for (const label of labels) {
    const cellW = CHECKBOX + 6 + font.widthOfTextAtSize(label, SIZE_BODY) + 18;
    if (x !== startX && x + cellW > MARGIN_X + CONTENT_W) {
      rows.push([]);
      x = startX;
    }
    rows.at(-1)!.push({ label, x, name: fieldName(baseName, sheet) });
    x += cellW;
  }
  for (const row of rows) {
    sheet.blocks.push({
      height: CHECKBOX + 2,
      space: 6,
      draw(page, top) {
        for (const cell of row) {
          addCheckbox(
            page,
            sheet,
            cell.name,
            `${tooltip}: ${cell.label}`,
            cell.x,
            top,
          );
          page.drawText(cell.label, {
            x: cell.x + CHECKBOX + 6,
            y: top - CHECKBOX + 2.5,
            size: SIZE_BODY,
            font,
            color: INK,
          });
        }
      },
    });
  }
}

/** A single completion checkbox with our own label beside it. */
function addCompletionCheckbox(
  sheet: Sheet,
  name: string,
  tooltip: string,
  label: string,
  indent: number,
): void {
  const font = sheet.font;
  const textX = MARGIN_X + indent + CHECKBOX + 6;
  const lines = wrapText(label, font, SIZE_LABEL, PAGE_W - MARGIN_X - textX);
  const lineH = SIZE_LABEL * LEADING;
  sheet.blocks.push({
    height: Math.max(CHECKBOX, (lines.length - 1) * lineH + CHECKBOX),
    space: 6,
    draw(page, top) {
      addCheckbox(
        page,
        sheet,
        name,
        `${tooltip}: ${label}`,
        MARGIN_X + indent,
        top,
      );
      lines.forEach((line, i) => {
        page.drawText(line, {
          x: textX,
          y: top - CHECKBOX + 3 - i * lineH,
          size: SIZE_LABEL,
          font,
          color: OLIVE,
        });
      });
    },
  });
}

/** A blank box to draw in. */
function addDrawBox(sheet: Sheet, indent: number): void {
  // Dashed and labeled so it doesn't pass for a box you can type in.
  const label = "Space to draw on a printed copy";
  sheet.blocks.push({
    height: DRAW_BOX_H,
    space: 5,
    draw(page, top) {
      const x = MARGIN_X + indent;
      page.drawRectangle({
        x,
        y: top - DRAW_BOX_H,
        width: CONTENT_W - indent,
        height: DRAW_BOX_H,
        borderColor: FIELD_LINE,
        borderWidth: 0.75,
        borderDashArray: [3, 3],
      });
      page.drawText(label, {
        x: x + 8,
        y: top - 8 - SIZE_LABEL,
        size: SIZE_LABEL,
        font: sheet.font,
        color: OLIVE,
      });
    },
  });
}

// --- Requirement rendering ---

// Countable nouns whose items have a name worth recording (a song title, a
// book title, etc.) → render a name field above each description box.
const NAMEABLE_ITEMS = new Set([
  "song",
  "book",
  "film",
  "movie",
  "recording",
  "poem",
  "story",
  "picture",
  "photograph",
  "article",
  "biography",
]);

function singularize(noun: string): string {
  return noun.replace(/ies$/i, "y").replace(/s$/i, "");
}

// A "discuss" requirement defaults to the counselor, but some explicitly name a
// different party ("discuss with your family/parent/group"), and some lead with
// another oral verb ("Present … to your counselor"). Reflect both in the
// checkbox label so the Scout knows what to do and with whom.
function discussLabel(text: string): string {
  const t = stripMarkdown(text).trim().toLowerCase();
  const party = /\bwith\s+(?:your|a|the)\s+(?:parent|guardian)s?\b/.test(t)
    ? "parent/guardian"
    : /\bwith\s+(?:your|the)\s+famil(?:y|ies)\b/.test(t)
      ? "family"
      : /\bwith\s+(?:your|the)\s+(?:group|patrol|troop|den|crew|class|team|unit)\b/.test(
            t,
          )
        ? "group"
        : "counselor";
  if (t.startsWith("present")) return `Presented to ${party}`;
  if (t.startsWith("show")) return `Showed ${party}`;
  if (t.startsWith("share")) return `Shared with ${party}`;
  return `Discussed with ${party}`;
}

function renderSegmentFields(
  sheet: Sheet,
  fName: string,
  tip: string,
  fieldIndent: number,
  seg: PromptSegment,
  addCompleted: () => void,
): void {
  const { fieldType, count } = seg;
  if (
    fieldType === "demonstrate" ||
    fieldType === "do" ||
    fieldType === "discuss"
  ) {
    // Conversation with the counselor → completion checkbox.
    if (fieldType === "discuss") {
      addCompletionCheckbox(
        sheet,
        fieldName(fName, sheet),
        tip,
        discussLabel(seg.text),
        fieldIndent,
      );
      return;
    }
    // A self-contained oral performance ("Give a talk", "Lead a discussion")
    // gets a single completion checkbox with a concise label.
    const oralLabel = parseOralActionLabel(seg.text);
    if (oralLabel) {
      addCompletionCheckbox(
        sheet,
        fieldName(fName, sheet),
        tip,
        oralLabel,
        fieldIndent,
      );
      return;
    }
    // Activity requirements may carry an inline choice list ("a song, dance,
    // poem, or story") and/or a completion action ("and teach it to friends").
    const choices = parseChoiceList(seg.text);
    if (choices) addCheckboxGroup(sheet, fName, tip, choices, fieldIndent);
    const completion = parseCompletionClause(seg.text);
    if (completion)
      addCompletionCheckbox(
        sheet,
        fieldName(fName, sheet),
        tip,
        completion,
        fieldIndent,
      );
    // A physical-skill requirement ("Demonstrate …", "Shoot a round …") with no
    // other field gets a completion checkbox so it can be tracked.
    if (fieldType === "demonstrate" && !choices && !completion) {
      addCompleted();
    }
    return;
  }

  const itemNoun = seg.noun ? singularize(seg.noun) : null;
  if (
    count !== null &&
    count <= 6 &&
    itemNoun &&
    NAMEABLE_ITEMS.has(itemNoun)
  ) {
    const itemLabel = itemNoun.charAt(0).toUpperCase() + itemNoun.slice(1);
    for (let i = 1; i <= count; i++) {
      // A named entry: a title line, then a description box under it.
      addTextField(
        sheet,
        fieldName(fName, sheet),
        `${tip}: ${itemLabel} ${i}`,
        fieldIndent,
        {
          label: `${itemLabel} ${i}`,
          labelWidth: 56,
          space: i === 1 ? 5 : 10,
          keepWithNext: true,
        },
      );
      addTextField(
        sheet,
        fieldName(fName, sheet),
        `${tip}: ${itemLabel} ${i} notes`,
        fieldIndent,
        {
          multiline: true,
          height: LINE_H * 3,
          space: 4,
        },
      );
    }
  } else if (count !== null && count <= 6) {
    const multiline = fieldType === "write-long";
    for (let i = 1; i <= count; i++) {
      addTextField(
        sheet,
        fieldName(fName, sheet),
        `${tip}: ${i}`,
        fieldIndent,
        {
          label: `${i}.`,
          height: multiline ? 2 * LINE_H : LINE_H,
          multiline,
          space: i === 1 ? 5 : 4,
          // Short numbered lines read as one list; don't split it across pages.
          keepWithNext: !multiline && i < count,
        },
      );
    }
  } else if (count !== null && count > 6) {
    addTextField(sheet, fieldName(fName, sheet), tip, fieldIndent, {
      multiline: true,
      height: Math.min(count, 10) * LINE_H,
    });
  } else if (fieldType === "write-long" || fieldType === "write-short") {
    // "Short" verbs (list, name, identify) only mean short *items*: a counted
    // list gets one line per item above, an open-ended one needs a box.
    addTextField(sheet, fieldName(fName, sheet), tip, fieldIndent, {
      multiline: true,
    });
  } else if (fieldType === "compute") {
    // A single number or amount: one line is enough.
    addTextField(sheet, fieldName(fName, sheet), tip, fieldIndent);
  } else if (fieldType === "draw") {
    addDrawBox(sheet, fieldIndent);
    // "Make a drawing and explain how …" asks for words as well as a picture.
    if (asksToExplainDrawing(seg.text)) {
      addTextField(sheet, fieldName(fName, sheet), tip, fieldIndent, {
        multiline: true,
      });
    }
  }
}

/**
 * "a." before a requirement. "Option A—Beef Cattle…" is its own label and gets
 * none, and nor does an id the data made up, such as "option1". The data also
 * flags some numbered requirements as options: those keep their number.
 */
function markerFor(req: Requirement): string | undefined {
  return /^option\d+$/.test(req.req_id) ||
    (req.is_option && /^option\b/i.test(stripMarkdown(req.text).trim()))
    ? undefined
    : `${req.req_id}.`;
}

/** Render one requirement node recursively. */
function renderRequirement(
  sheet: Sheet,
  req: Requirement,
  depth: number,
  inherited?: SegmentFieldType | "label-only",
  isChoice = false,
): void {
  const indent = depth * GUTTER;
  const fieldIndent = indent + GUTTER;
  const reqPath = req.path.replace(/\./g, "_");
  const fName = `req_${reqPath}`;
  const tip = reqLabel(req.path);
  const plain = stripMarkdown(req.text).trim();

  const marker = markerFor(req);
  // An option of a "choose N" list gets a checkbox beside its marker. It takes
  // the name of the "Completed" checkbox it replaces, or a name of its own.
  const choice: ChoiceBox | undefined = isChoice
    ? { name: `${fName}_choice`, tooltip: `${tip}: picked this option` }
    : undefined;
  const heading = (): void =>
    addText(sheet, req.text, indent, {
      marker,
      choice,
      ruleAbove: depth === 0,
      space: depth === 0 ? 14 : 9,
    });
  // A generic "Completed" checkbox for the whole requirement; on a choice
  // option the choice checkbox already says it.
  let choiceClaimed = false;
  const addCompleted = (): void => {
    const name = fieldName(fName, sheet);
    if (choice && !choiceClaimed) {
      choice.name = name;
      choiceClaimed = true;
    } else {
      addCompletionCheckbox(sheet, name, tip, "Completed", fieldIndent);
    }
  };

  // Intro parent ("Explain the following:") whose children are bare items: render
  // the header, then give each child its own field inheriting the lead verb.
  // An "intro parent" ends with a colon and delegates a single verb to its
  // children — either "Explain the following:" or a trailing imperative like
  // "List the three branches… Explain:". "discuss" is excluded so it stays a
  // single-checkbox discussion container handled below.
  const introVerb = req.subrequirements?.length
    ? plain.match(
        /(?:^|[.;]\s+)(explain|describe|tell|list|name|identify|define)\b[^.:]*:\s*$/i,
      )?.[1]
    : undefined;
  if (introVerb) {
    const childType: SegmentFieldType = /^(?:list|name|identify)$/i.test(
      introVerb,
    )
      ? "write-short"
      : "write-long";
    heading();
    renderChildren(sheet, req, depth, childType);
    return;
  }

  // A "Discuss … :" parent with sub-topics is a single conversation: render the
  // header, one shared "Discussed" checkbox, and the topics as plain text. (Some
  // such parents aren't caught by the container classifier when they lack the
  // word "following".)
  if (
    req.subrequirements?.length &&
    /^discuss\b/i.test(plain) &&
    /:\s*$/.test(plain)
  ) {
    heading();
    addCompletionCheckbox(
      sheet,
      fieldName(fName, sheet),
      tip,
      discussLabel(req.text),
      fieldIndent,
    );
    renderChildren(sheet, req, depth, "label-only");
    return;
  }

  if (classifyNode(req) === "container") {
    heading();
    // A list of options lets each fully field-less option carry a completion
    // checkbox so the Scout can mark which ones they did. Skipped for discussion
    // containers, which instead get one shared "Discussed" checkbox.
    const isDiscussContainer = /^discuss\b/i.test(plain);
    renderChildren(
      sheet,
      req,
      depth,
      isDiscussContainer
        ? "label-only"
        : (topicFieldType(req.text) ?? "demonstrate"),
    );

    // "Discuss the following with your counselor:" → one completion checkbox
    // covering the discussion of all the listed topics.
    if (isDiscussContainer) {
      addCompletionCheckbox(
        sheet,
        fieldName(fName, sheet),
        tip,
        discussLabel(req.text),
        fieldIndent,
      );
    }
    return;
  }

  // Leaf: parse into prompt segments; each gets its own text + field(s).
  let segments = parsePrompts(req.text);
  const children = (): void =>
    renderChildren(sheet, req, depth, topicFieldType(req.text) ?? undefined);

  // The first segment carries the marker; later ones continue in the text column.
  const drawSegment = (seg: PromptSegment, i: number): void => {
    if (i === 0) {
      addText(sheet, seg.text, indent, {
        marker,
        choice,
        ruleAbove: depth === 0,
        space: depth === 0 ? 14 : 9,
      });
    } else {
      addText(sheet, seg.text, indent + (marker ? GUTTER : 0), { space: 7 });
    }
  };
  const drawSegmentText = (): void => segments.forEach(drawSegment);

  // A topic listed under a "Discuss … with your counselor:" container is just a
  // talking point — render it as text; the parent carries the single checkbox.
  if (inherited === "label-only") {
    drawSegmentText();
    children();
    return;
  }

  // A child of an "Explain/Describe the following:" intro parent inherits its
  // verb. Override bare phrases ("do") and spurious "discuss" matches (e.g. a
  // topic that merely contains the word "discuss"), but keep a child's own
  // explicit draw/compute/write field if it has one.
  if (inherited && inherited !== "demonstrate") {
    segments = segments.map(s =>
      s.fieldType === "do" || s.fieldType === "discuss"
        ? { ...s, fieldType: inherited }
        : s,
    );
  }

  // A fully field-less option inside a "choose/do one of the following" list →
  // one completion checkbox so the Scout can mark it done. When the option is
  // itself a "do ALL the following" task list, push the tracking down so each
  // listed task gets its own checkbox instead of one on the wrapper.
  if (
    inherited === "demonstrate" &&
    segments.every(s => s.fieldType === "do")
  ) {
    drawSegmentText();
    const isTaskList =
      !!req.subrequirements?.length &&
      /\b(?:do|complete|perform)\b[^.]*\bfollowing\b/i.test(
        stripMarkdown(req.text),
      );
    if (isTaskList) {
      renderChildren(sheet, req, depth, "demonstrate");
    } else {
      addCompleted();
      // An option's checkbox sits under its name, so keep both with the option's first part.
      if (!choice && req.subrequirements?.length) {
        sheet.blocks.at(-1)!.keepWithNext = true;
      }
      children();
    }
    return;
  }

  // Counted interviews → completion checkboxes, no written fields.
  const interviewCount = detectInterviewCount(req.text);
  if (interviewCount) {
    drawSegmentText();
    for (let k = 1; k <= interviewCount; k++) {
      addCompletionCheckbox(
        sheet,
        fieldName(fName, sheet),
        tip,
        `Interview ${k} complete`,
        fieldIndent,
      );
    }
    children();
    return;
  }

  // "one a political leader … and the other a private citizen" → two labeled
  // boxes covering the whole requirement (the rest is instruction text).
  const labeledPair = parseLabeledPair(req.text);
  if (labeledPair) {
    drawSegmentText();
    for (const label of labeledPair) {
      addLabel(sheet, label, fieldIndent);
      addTextField(
        sheet,
        fieldName(fName, sheet),
        `${tip}: ${label}`,
        fieldIndent,
        { multiline: true, space: 3 },
      );
    }
    children();
    return;
  }

  // Open-ended research narrative → one box (+ counselor checkbox).
  if (
    /^(?:research|investigate|study|trace|explore)\b/i.test(
      segments[0]?.text ?? "",
    )
  ) {
    drawSegmentText();
    const discussSeg = segments.find(s => s.fieldType === "discuss");
    addTextField(sheet, fieldName(fName, sheet), tip, fieldIndent, {
      multiline: true,
      keepWithNext: !!discussSeg,
    });
    if (discussSeg) {
      addCompletionCheckbox(
        sheet,
        fieldName(fName, sheet),
        tip,
        discussLabel(discussSeg.text),
        fieldIndent,
      );
    }
    children();
    return;
  }

  // A standalone activity requirement with no written, visual, or oral
  // deliverable ("carry your pack to complete a hike", "participate in three
  // treks") → a single completion checkbox so it can be tracked.
  if (
    !req.subrequirements?.length &&
    segments.every(s => s.fieldType === "do")
  ) {
    drawSegmentText();
    addCompleted();
    return;
  }

  segments.forEach((seg, i) => {
    drawSegment(seg, i);
    renderSegmentFields(sheet, fName, tip, fieldIndent, seg, addCompleted);
  });
  children();
}

/**
 * Render a requirement's sub-requirements. Under a "choose N" parent
 * ("Do ONE of the following") each one becomes a pickable option, with our
 * label saying how many to pick. The count comes from the synced
 * subrequirement_mode, which mirrors the official wording.
 */
function renderChildren(
  sheet: Sheet,
  req: Requirement,
  depth: number,
  inherited?: SegmentFieldType | "label-only",
): void {
  const children = req.subrequirements ?? [];
  const pick = pickCount(req);
  if (pick) addLabel(sheet, pickLabel(req), (depth + 1) * GUTTER, 6);
  for (const child of children) {
    renderRequirement(sheet, child, depth + 1, inherited, pick > 0);
  }
}

// --- Planned worksheets (scripts/worksheet-plans) ---

// A handwriting line inside a table or box: quarter-inch ruling.
const PLAN_LINE = 18;
const CELL_LABEL = 8;
const CELL_PAD = 4;
const HEAD_FILL = hex("#eef1ea"); // --surface-container
const LANDSCAPE_MARGIN = 40;
// A longer tick label would squeeze the requirement text beside it.
const INLINE_TICK_MAX = 26;
// About half a page.
const KEEP_WHOLE_MAX = 340;

interface GridSpec {
  tip: string;
  name: string;
  rowHead: string;
  /** Text printed at the start of each row; empty for unnamed rows. */
  rowNames: string[];
  cols: Column[];
  groups?: [string, number][];
  rowH: number;
  width: number;
}

/** A table as blocks: the header, then one per row, so it can cross a page. */
function buildGrid(sheet: Sheet, spec: GridSpec, x: number): Block[] {
  const { font } = sheet;
  const { cols, width, rowNames } = spec;
  const longest = Math.max(
    ...[spec.rowHead, ...rowNames].map(n =>
      font.widthOfTextAtSize(n, SIZE_LABEL),
    ),
  );
  const nameW = rowNames.some(Boolean)
    ? Math.min(longest + CELL_PAD * 2 + 2, width * 0.24)
    : 0;
  const share = (width - nameW) / cols.reduce((sum, c) => sum + c.w, 0);
  const widths = cols.map(c => c.w * share);
  const cellText = (text: string, w: number, size: number): string[] =>
    text ? wrapText(text, font, size, w - CELL_PAD * 2) : [];

  const heads = cols.map((c, i) => cellText(c.name, widths[i]!, CELL_LABEL));
  const headLine = CELL_LABEL * 1.25;
  const headH = Math.max(1, ...heads.map(h => h.length)) * headLine + 7;
  const groupH = spec.groups ? headLine + 5 : 0;
  const names = rowNames.map(n => cellText(n, nameW, SIZE_LABEL));
  const nameLine = SIZE_LABEL * 1.25;
  const rowHs = names.map(n => Math.max(spec.rowH, n.length * nameLine + 8));

  const groupOf = (spec.groups ?? []).flatMap(([label, span]) =>
    Array.from({ length: span }, () => (label ? `${label}, ` : "")),
  );
  // Settled here, before drawing, so field order follows reading order.
  const cellNames = rowNames.map(() =>
    cols.map(() => fieldName(spec.name, sheet)),
  );

  const stroke = (
    page: PDFPage,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
  ): void =>
    page.drawLine({
      start: { x: r2(x1), y: r2(y1) },
      end: { x: r2(x2), y: r2(y2) },
      thickness: 0.75,
      color: FIELD_LINE,
    });
  /** Column rules and the outline of one header or row. */
  const rules = (page: PDFPage, top: number, bottom: number): void => {
    let vx = x + nameW;
    if (nameW) stroke(page, vx, top, vx, bottom);
    for (const w of widths.slice(0, -1)) {
      vx += w;
      stroke(page, vx, top, vx, bottom);
    }
    stroke(page, x, top, x, bottom);
    stroke(page, x + width, top, x + width, bottom);
    stroke(page, x, bottom, x + width, bottom);
  };

  const header: Block = {
    height: groupH + headH,
    space: 3,
    keepWithNext: true,
    draw(page, top) {
      page.drawRectangle({
        x,
        y: top - groupH - headH,
        width,
        height: groupH + headH,
        color: HEAD_FILL,
      });
      const text = (t: string, tx: number, y: number, c: RGB): void =>
        page.drawText(t, { x: tx, y, size: CELL_LABEL, font, color: c });
      let gx = x + nameW;
      let col = 0;
      for (const [label, span] of spec.groups ?? []) {
        if (label) text(label, gx + CELL_PAD, top - 11, INK);
        for (let i = 0; i < span; i++) gx += widths[col++]!;
        if (gx < x + width - 1) stroke(page, gx, top, gx, top - groupH);
      }
      const headTop = top - groupH;
      if (nameW && spec.rowHead) {
        text(spec.rowHead, x + CELL_PAD, headTop - 11, MUTED);
      }
      let cx = x + nameW;
      heads.forEach((h, i) => {
        h.forEach((l, j) =>
          text(l, cx + CELL_PAD, headTop - 11 - j * headLine, MUTED),
        );
        cx += widths[i]!;
      });
      stroke(page, x, top, x + width, top);
      stroke(page, x, top, x, headTop);
      stroke(page, x + width, top, x + width, headTop);
      rules(page, headTop, headTop - headH);
    },
  };

  const rows = rowNames.map((rowName, ri): Block => {
    const h = rowHs[ri]!;
    return {
      height: h,
      space: 0,
      repeat: header,
      draw(page, top) {
        names[ri]!.forEach((l, j) =>
          page.drawText(l, {
            x: x + CELL_PAD,
            y: top - 12 - j * nameLine,
            size: SIZE_LABEL,
            font,
            color: INK,
          }),
        );
        let fx = x + nameW;
        cols.forEach((c, ci) => {
          const field = sheet.form.createTextField(cellNames[ri]![ci]!);
          describe(
            field,
            `${spec.tip}, ${rowName || `row ${ri + 1}`}: ${groupOf[ci] ?? ""}${c.name}`,
          );
          if (!c.short) field.enableMultiline();
          field.addToPage(page, {
            x: fx + FIELD_INSET,
            y: top - h + FIELD_INSET,
            width: widths[ci]! - FIELD_INSET * 2,
            height: h - FIELD_INSET * 2,
            borderWidth: 0,
            borderColor: undefined,
            backgroundColor: undefined,
          });
          fx += widths[ci]!;
        });
        rules(page, top, top - h);
      },
    };
  });
  // At least two rows on each side of a page break.
  if (rows.length > 1) {
    // A small table stays on one page.
    if (rows.length <= 5) {
      for (const row of rows.slice(0, -1)) row.keepWithNext = true;
    }
    rows[0]!.keepWithNext = true;
    rows.at(-2)!.keepWithNext = true;
  }
  return [header, ...rows];
}

function gridSpec(
  field: Extract<PlanField, { kind: "grid" | "log" }>,
  req: Requirement,
  width: number,
): GridSpec {
  const rowNames =
    field.rows === "children"
      ? (req.subrequirements ?? []).map(c =>
          [markerFor(c), stripMarkdown(c.text)].filter(Boolean).join(" "),
        )
      : typeof field.rows === "number"
        ? Array.from({ length: field.rows }, () => "")
        : field.rows;
  return {
    tip: `Requirement ${planLabel(req.path)}, ${field.label}`,
    name: `req_${req.path.replace(/\./g, "_")}`,
    rowHead: field.rowHead ?? "",
    rowNames,
    cols: field.cols,
    groups: field.groups,
    rowH: (field.lines ?? 2) * PLAN_LINE,
    width,
  };
}

/** Boxes side by side, each with its label above. */
function addBoxRow(
  sheet: Sheet,
  name: string,
  tip: string,
  indent: number,
  labels: string[],
  height: number,
  drawing = false,
): void {
  const gap = 8;
  const x = MARGIN_X + indent;
  const w = (CONTENT_W - indent - gap * (labels.length - 1)) / labels.length;
  const wrapped = labels.map(l =>
    l ? wrapText(l, sheet.font, SIZE_LABEL, w) : [],
  );
  const lineH = SIZE_LABEL * 1.3;
  const labelH = Math.max(...wrapped.map(l => l.length)) * lineH;
  const names = labels.map(() => (drawing ? "" : fieldName(name, sheet)));
  sheet.blocks.push({
    height: labelH + 3 + height,
    space: 7,
    draw(page, top) {
      labels.forEach((label, i) => {
        const bx = x + i * (w + gap);
        // Labels sit on the box, so a one-line label beside a two-line one
        // stays next to its own box.
        const first = top - labelH + (wrapped[i]!.length - 1) * lineH + 2;
        wrapped[i]!.forEach((l, j) =>
          page.drawText(l, {
            x: bx,
            y: first - j * lineH,
            size: SIZE_LABEL,
            font: sheet.font,
            color: OLIVE,
          }),
        );
        const box = { x: bx, top: top - labelH - 3, w, h: height };
        if (drawing) {
          page.drawRectangle({
            x: bx,
            y: box.top - height,
            width: w,
            height,
            borderColor: FIELD_LINE,
            borderWidth: 0.75,
            borderDashArray: [3, 3],
          });
        } else {
          placeTextField(
            page,
            sheet,
            names[i]!,
            label ? `${tip}: ${label}` : tip,
            box,
            true,
          );
        }
      });
    },
  });
}

/** "Daily weather log: there is a table for this on page 7, at the end." */
function addPointer(
  sheet: Sheet,
  req: Requirement,
  log: Log,
  indent: number,
): void {
  log.usedBy.push(planLabel(req.path));
  const optional =
    log.field.label.includes("(optional") && !log.field.id.includes("(optional")
      ? " (optional)"
      : "";
  const text = (page: number): string =>
    `${log.field.id}${optional}: there is a table for this on page ${page}${sheet.options.length ? "" : ", at the end"}.`;
  // The line does not wrap.
  if (sheet.font.widthOfTextAtSize(text(99), SIZE_BODY) > CONTENT_W - indent) {
    throw new Error(`"${log.field.id}" is too long for its pointer line`);
  }
  sheet.blocks.push({
    height: SIZE_BODY * LEADING,
    space: 6,
    draw(page, top) {
      log.pointers.push(n =>
        page.drawText(text(n), {
          x: MARGIN_X + indent,
          y: top - SIZE_BODY,
          size: SIZE_BODY,
          font: sheet.font,
          color: OLIVE,
        }),
      );
    },
  });
}

function renderPlanField(
  sheet: Sheet,
  req: Requirement,
  field: PlanField,
  indent: number,
): void {
  const name = `req_${req.path.replace(/\./g, "_")}`;
  const tip = `Requirement ${planLabel(req.path)}`;
  const tick = (label: string): void =>
    addCompletionCheckbox(sheet, fieldName(name, sheet), tip, label, indent);
  switch (field.kind) {
    case "tick":
      return tick(field.label);
    case "pick":
      return addCheckboxGroup(sheet, name, tip, field.items, indent);
    case "line": {
      const labelWidth =
        Math.max(
          ...field.labels.map(l => sheet.font.widthOfTextAtSize(l, SIZE_LABEL)),
        ) + 8;
      for (const label of field.labels) {
        addTextField(
          sheet,
          fieldName(name, sheet),
          `${tip}: ${label}`,
          indent,
          {
            label,
            labelWidth,
            keepWithNext: true,
          },
        );
      }
      return;
    }
    case "box":
      return addBoxRow(
        sheet,
        name,
        tip,
        indent,
        [field.label ?? ""],
        field.lines * PLAN_LINE,
      );
    case "split":
      return addBoxRow(
        sheet,
        name,
        tip,
        indent,
        field.labels,
        field.lines * PLAN_LINE,
      );
    case "draw":
      return addBoxRow(
        sheet,
        name,
        tip,
        indent,
        field.labels.map(l => `${l} (draw on a printed copy)`),
        field.height,
        true,
      );
    case "talk":
      addBoxRow(
        sheet,
        name,
        tip,
        indent,
        [`${field.label ?? "Notes for your talk"} (optional)`],
        (field.lines ?? 2) * PLAN_LINE,
      );
      sheet.blocks.at(-1)!.keepWithNext = true;
      return tick(field.done ?? "Discussed with counselor");
    case "grid": {
      addLabel(sheet, field.label, indent);
      const rows = buildGrid(
        sheet,
        gridSpec(field, req, CONTENT_W - indent),
        MARGIN_X + indent,
      );
      // On a new page the table says what it is again, above its header.
      const titleH = SIZE_LABEL + 5;
      for (const row of rows) {
        const header = row.repeat;
        if (!header) continue;
        row.repeat = {
          height: titleH + header.height,
          space: 0,
          draw(page, top) {
            page.drawText(`${field.label}, continued`, {
              x: MARGIN_X + indent,
              y: top - SIZE_LABEL,
              size: SIZE_LABEL,
              font: sheet.font,
              color: OLIVE,
            });
            header.draw(page, top - titleH);
          },
        };
      }
      sheet.blocks.push(...rows);
      return;
    }
    case "log":
    case "see": {
      const log = sheet.logs.find(l => l.field.id === field.id);
      if (!log) throw new Error(`${tip}: no log "${field.id}"`);
      return addPointer(sheet, req, log, indent);
    }
  }
}

function collectLogs(
  sheet: Sheet,
  reqs: Requirement[],
  plan: WorksheetPlan,
): void {
  for (const req of reqs) {
    const entry = plan[req.path];
    for (const field of [...(entry?.fields ?? []), ...(entry?.after ?? [])]) {
      if (field.kind === "log")
        sheet.logs.push({ field, req, pointers: [], usedBy: [] });
    }
    collectLogs(sheet, req.subrequirements ?? [], plan);
  }
}

/** A requirement with the answer space its plan gives it. */
function renderPlanned(
  sheet: Sheet,
  req: Requirement,
  plan: WorksheetPlan,
  depth: number,
  inherited: PlanField[] = [],
  isChoice = false,
): void {
  const entry = plan[req.path];
  const firstBlock = sheet.blocks.length;
  const indent = depth * GUTTER;
  const kids = req.subrequirements ?? [];
  const pick = entry?.list === "plain" ? 0 : pickCount(req);
  const choiceFor = (r: Requirement): ChoiceBox => ({
    name: `req_${r.path.replace(/\./g, "_")}_choice`,
    tooltip: `Requirement ${planLabel(r.path)}: picked this option`,
  });

  // One tick and nothing else to do after it sits on the requirement's line.
  const own = entry?.fields ?? inherited;
  const ticks = own.filter(f => f.kind === "tick");
  const inline =
    ticks.length === 1 &&
    ticks[0]!.label.length <= INLINE_TICK_MAX &&
    own.every(f => f.kind === "tick" || f.kind === "split")
      ? ticks[0]
      : undefined;
  const fields = own.filter(f => f !== inline);

  addText(sheet, req.text, indent, {
    marker: markerFor(req),
    choice: isChoice ? choiceFor(req) : undefined,
    done: inline && {
      name: `req_${req.path.replace(/\./g, "_")}_done`,
      tooltip: `Requirement ${planLabel(req.path)}: ${inline.label}`,
      label: inline.label,
    },
    ruleAbove: depth === 0,
    space: depth === 0 ? 14 : 9,
  });
  if (inline && !fields.length) sheet.blocks.at(-1)!.keepWithNext = false;
  const addPick = () =>
    pick && addLabel(sheet, pickLabel(req), indent + GUTTER, 6);
  if (entry?.list) {
    addPick();
    for (const kid of kids) {
      addText(sheet, kid.text, indent + GUTTER, {
        marker: markerFor(kid),
        choice: pick ? choiceFor(kid) : undefined,
        space: 4,
      });
    }
  }

  if (entry?.prompt) {
    addText(
      sheet,
      `To get started (optional): ${entry.prompt}`,
      indent + GUTTER,
      {
        color: MUTED,
        size: SIZE_LABEL + 0.5,
        space: 5,
      },
    );
  }
  fields.forEach((field, i) => {
    renderPlanField(sheet, req, field, indent + GUTTER);
    // A tick stays with the space it signs off.
    if (fields[i + 1]?.kind === "tick") {
      sheet.blocks.at(-1)!.keepWithNext = true;
    }
  });
  // Below the requirement's own fields, so none of them looks like a choice.
  if (!entry?.list) {
    if (pick && fields.length) sheet.blocks.at(-1)!.keepWithNext = true;
    addPick();
  }
  // A short requirement stays on one page with all of its space.
  if (!kids.length) {
    const own = sheet.blocks.slice(firstBlock);
    if (own.reduce((h, b) => h + b.space + b.height, 0) < KEEP_WHOLE_MAX) {
      for (const block of own.slice(0, -1)) block.keepWithNext = true;
    }
    // Its last line has no hold on the requirement after it.
    if (fields.length || inline) sheet.blocks.at(-1)!.keepWithNext = false;
  }
  // A choice made here ("Sheep or Goat") stays with the work that depends on it.
  if (kids.length && fields.at(-1)?.kind === "pick") {
    sheet.blocks.at(-1)!.keepWithNext = true;
  }
  if (entry?.optionPages && kids.length > 1) {
    addOptionIndex(sheet, entry, kids, plan, depth, choiceFor);
  } else if (!coversChildren(entry)) {
    kids.forEach((kid, i) => {
      renderPlanned(sheet, kid, plan, depth + 1, entry?.each, pick > 0);
      // The last line of a tick list doesn't start a page by itself.
      if (i === kids.length - 2 && entry?.each?.every(f => f.kind === "tick")) {
        sheet.blocks.at(-1)!.keepWithNext = true;
      }
    });
  }
  for (const field of entry?.after ?? []) {
    renderPlanField(sheet, req, field, indent + GUTTER);
  }
}

/** The page 1 name field again: an option's pages may be printed alone. */
function addOptionHeader(sheet: Sheet, label: string): void {
  sheet.blocks.push({
    height: LINE_H,
    space: 4,
    keepWithNext: true,
    draw(page, top) {
      const x = PAGE_W - MARGIN_X - 200;
      const text = {
        y: top - 13,
        size: SIZE_LABEL,
        font: sheet.font,
        color: OLIVE,
      };
      page.drawText(label, { x: MARGIN_X, ...text });
      page.drawText("Scout name", { x: x - 56, ...text });
      drawBox(page, x, top, 200, LINE_H, FIELD_LINE);
      sheet.form.getTextField("scout_name").addToPage(page, {
        x: x + FIELD_INSET,
        y: top - LINE_H + FIELD_INSET,
        width: 200 - FIELD_INSET * 2,
        height: LINE_H - FIELD_INSET * 2,
        borderWidth: 0,
        borderColor: undefined,
        backgroundColor: undefined,
      });
    },
  });
}

/**
 * One line per option, with a tick box and the pages it is on. The options'
 * own blocks are set aside for those pages.
 */
function addOptionIndex(
  sheet: Sheet,
  entry: PlanEntry,
  kids: Requirement[],
  plan: WorksheetPlan,
  depth: number,
  choiceFor: (r: Requirement) => ChoiceBox,
): void {
  const x = MARGIN_X + (depth + 1) * GUTTER;
  addLabel(
    sheet,
    "Print or fill in only the pages for your option",
    x - MARGIN_X,
  );
  const titles = kids.map(kid => {
    const letter = kid.text.match(/^Option [A-Z]/)?.[0];
    const label = optionLabel(entry, kid);
    return letter ? `${letter}—${label}` : label;
  });
  const longest = Math.max(
    ...titles.map(t => sheet.font.widthOfTextAtSize(t, SIZE_BODY)),
  );
  const pagesX = x + CHECKBOX + 8 + Math.max(200, longest + 20);
  for (const [i, kid] of kids.entries()) {
    const option: OptionPages = { req: kid, blocks: [], showPages: () => {} };
    const { name, tooltip } = choiceFor(kid);
    sheet.blocks.push({
      height: 17,
      space: 2,
      keepWithNext: kid !== kids.at(-1),
      draw(page, top) {
        const text = (t: string, tx: number, color: RGB): void =>
          page.drawText(t, {
            x: tx,
            y: top - 12,
            size: SIZE_BODY,
            font: sheet.font,
            color,
          });
        addCheckbox(page, sheet, name, tooltip, x, top - 2);
        text(titles[i]!, x + CHECKBOX + 8, INK);
        option.showPages = (first, last) =>
          text(
            first === last ? `Page ${first}` : `Pages ${first} to ${last}`,
            pagesX,
            OLIVE,
          );
      },
    });
    const shared = sheet.blocks;
    sheet.blocks = option.blocks;
    addOptionHeader(sheet, `Requirement ${kid.path.split(".")[0]}`);
    renderPlanned(sheet, kid, plan, 0);
    sheet.blocks = shared;
    sheet.options.push(option);
  }
}

/** The landscape tables, after the portrait pages they belong to. */
function addLogPages(
  doc: PDFDocument,
  sheet: Sheet,
  title: string,
  logs: Log[],
): void {
  const { font } = sheet;
  // A log with tall rows takes as many pages as it needs.
  const headMax = 50;
  const usable = PAGE_W - LANDSCAPE_MARGIN - 38 - (FOOTER_Y + 16) - headMax;
  const pages = logs.flatMap(log => {
    const spec = gridSpec(log.field, log.req, PAGE_H - LANDSCAPE_MARGIN * 2);
    const total = spec.rowNames.length;
    const perPage = Math.min(total, Math.floor(usable / spec.rowH));
    return Array.from({ length: Math.ceil(total / perPage) }, (_, i) => ({
      log,
      first: i === 0,
      spec: {
        ...spec,
        rowNames: spec.rowNames.slice(i * perPage, (i + 1) * perPage),
        // Rows share the height left, so the space is as big as it can be.
        rowH: usable / perPage,
      },
    }));
  });
  for (const { log, first, spec } of pages) {
    const page = doc.addPage([PAGE_H, PAGE_W]);
    const width = PAGE_H - LANDSCAPE_MARGIN * 2;
    const x = LANDSCAPE_MARGIN;
    const top = PAGE_W - LANDSCAPE_MARGIN;
    page.drawText(first ? log.field.label : `${log.field.label}, continued`, {
      x,
      y: top - 14,
      size: 14,
      font,
      color: INK,
    });
    page.drawText(
      `${title}, requirement${log.usedBy.length > 1 ? "s" : ""} ${log.usedBy.join(" and ")}`,
      {
        x,
        y: top - 28,
        size: SIZE_LABEL,
        font,
        color: OLIVE,
      },
    );
    // The same field as on page 1: a loose log page still says whose it is.
    const nameW = 200;
    page.drawText("Scout name", {
      x: x + width - nameW - 56,
      y: top - 18,
      size: SIZE_LABEL,
      font,
      color: OLIVE,
    });
    drawBox(page, x + width - nameW, top - 4, nameW, LINE_H, FIELD_LINE);
    sheet.form.getTextField("scout_name").addToPage(page, {
      x: x + width - nameW + FIELD_INSET,
      y: top - 4 - LINE_H + FIELD_INSET,
      width: nameW - FIELD_INSET * 2,
      height: LINE_H - FIELD_INSET * 2,
      borderWidth: 0,
      borderColor: undefined,
      backgroundColor: undefined,
    });

    let y = top - 38;
    for (const block of buildGrid(sheet, spec, x)) {
      block.draw(page, y);
      y -= block.height;
    }
    if (y < FOOTER_Y + 12) {
      throw new Error(`${title}: "${log.field.id}" is too tall for its page`);
    }
    if (!first) continue;
    for (const point of log.pointers) point(doc.getPageCount());
  }
}

// --- Page furniture ---

function addHeader(sheet: Sheet, data: BadgeData, option?: string): void {
  const { font } = sheet;
  const requirementsUrl = `${SITE}/merit-badges/${data.slug}/requirements/`;
  // Wordmark over one gold line: the site's masthead, without the ink-heavy fill.
  sheet.blocks.push({
    height: 22,
    space: 0,
    draw(page, top) {
      page.drawText("Merit Badge University", {
        x: MARGIN_X,
        y: top - 11,
        size: 11,
        font,
        color: OLIVE,
      });
      const w = font.widthOfTextAtSize(SITE, SIZE_LABEL);
      page.drawText(SITE, {
        x: PAGE_W - MARGIN_X - w,
        y: top - 10.5,
        size: SIZE_LABEL,
        font,
        color: MUTED,
      });
      page.drawLine({
        start: { x: MARGIN_X, y: top - 19 },
        end: { x: PAGE_W - MARGIN_X, y: top - 19 },
        thickness: 1.5,
        color: GOLD,
      });
    },
  });
  addText(sheet, `${data.title} Merit Badge Worksheet`, 0, {
    size: SIZE_TITLE,
    space: 12,
  });
  if (option) {
    addText(sheet, `${option} option`, 0, { color: OLIVE, size: 14, space: 4 });
  }
  addText(
    sheet,
    "Type in the boxes on a computer, or print this and write by hand. " +
      `The requirements are Scouting America's official wording. Check you have the latest at ${requirementsUrl}`,
    0,
    { color: MUTED, size: SIZE_LABEL + 0.5, space: 6 },
  );

  // Who and when: one row, labels above. Widths follow how much each answer needs.
  const gap = 10;
  const cells: [label: string, name: string, share: number][] = [
    ["Scout name", "scout_name", 0.32],
    ["Troop or unit", "scout_unit", 0.18],
    ["Counselor", "counselor_name", 0.32],
    ["Date", "scout_date", 0.18],
  ];
  const fieldsW = CONTENT_W - gap * (cells.length - 1);
  sheet.blocks.push({
    height: SIZE_LABEL + 4 + LINE_H,
    space: 12,
    draw(page, top) {
      let x = MARGIN_X;
      for (const [label, name, share] of cells) {
        const w = fieldsW * share;
        page.drawText(label, {
          x,
          y: top - SIZE_LABEL,
          size: SIZE_LABEL,
          font,
          color: OLIVE,
        });
        placeTextField(page, sheet, name, label, {
          x,
          top: top - SIZE_LABEL - 4,
          w,
          h: LINE_H,
        });
        x += w + gap;
      }
    },
  });
}

/** A shaded box above requirement 1, for what applies to the whole badge. */
function addNotice(sheet: Sheet, title: string, notes: string[]): void {
  const { font } = sheet;
  const pad = 10;
  const size = SIZE_LABEL + 0.5;
  const lineH = size * LEADING;
  const paragraphGap = 4;
  const paragraphs = notes.map(note =>
    wrapText(note, font, size, CONTENT_W - pad * 2),
  );
  const lineCount = paragraphs.flat().length + 1;
  const height =
    pad * 2 + lineCount * lineH + paragraphs.length * paragraphGap - 2;
  sheet.blocks.push({
    height,
    space: 10,
    draw(page, top) {
      page.drawRectangle({
        x: MARGIN_X,
        y: top - height,
        width: CONTENT_W,
        height,
        color: HEAD_FILL,
      });
      const x = MARGIN_X + pad;
      let y = top - pad - size;
      page.drawText(title, {
        x,
        y,
        size,
        font,
        color: OLIVE,
      });
      for (const lines of paragraphs) {
        y -= paragraphGap;
        for (const line of lines) {
          y -= lineH;
          page.drawText(line, { x, y, size, font, color: INK });
        }
      }
    },
  });
}

/**
 * Points to the shorter worksheets on page 1, before a Scout types answers
 * here that they would have to type again there.
 */
function addOptionCallout(sheet: Sheet, slug: string, req: string): void {
  const { font } = sheet;
  const url = `${SITE}/merit-badges/${slug}/`;
  const height = 42;
  sheet.blocks.push({
    height,
    space: 10,
    draw(page, top) {
      page.drawRectangle({
        x: MARGIN_X,
        y: top - height,
        width: CONTENT_W,
        height,
        color: HEAD_FILL,
      });
      const x = MARGIN_X + 10;
      page.drawText(`Already picked your option for requirement ${req}?`, {
        x,
        y: top - 17,
        size: SIZE_BODY,
        font,
        color: INK,
      });
      const lead = "Get the shorter worksheet with only that option: ";
      const y = top - 32;
      page.drawText(lead, { x, y, size: SIZE_BODY, font, color: INK });
      const linkX = x + font.widthOfTextAtSize(lead, SIZE_BODY);
      page.drawText(url, { x: linkX, y, size: SIZE_BODY, font, color: OLIVE });
      const { context } = page.doc;
      page.node.addAnnot(
        context.register(
          context.obj({
            Type: "Annot",
            Subtype: "Link",
            Rect: [
              linkX,
              y - 3,
              linkX + font.widthOfTextAtSize(url, SIZE_BODY),
              y + SIZE_BODY,
            ],
            Border: [0, 0, 0],
            A: {
              Type: "Action",
              S: "URI",
              URI: PDFString.of(`https://${url}#worksheet-options`),
            },
          }),
        ),
      );
    },
  });
}

/** Place blocks onto pages, moving a block (and anything it keeps with) to a new page when it won't fit. */
function layOut(doc: PDFDocument, blocks: Block[]): void {
  const usable = PAGE_H - MARGIN_TOP - CONTENT_BOTTOM;
  let page = doc.addPage([PAGE_W, PAGE_H]);
  let y = PAGE_H - MARGIN_TOP;
  let atTop = true;

  blocks.forEach((block, i) => {
    // Height of this block plus the run of blocks it must stay with.
    let need = block.height;
    for (let j = i; blocks[j]?.keepWithNext && blocks[j + 1]; j++) {
      need += blocks[j + 1]!.space + blocks[j + 1]!.height;
    }
    if (need > usable) need = block.height;

    if (!atTop && y - block.space - need < CONTENT_BOTTOM) {
      page = doc.addPage([PAGE_W, PAGE_H]);
      y = PAGE_H - MARGIN_TOP;
      atTop = true;
      if (block.repeat) {
        block.repeat.draw(page, y);
        y -= block.repeat.height;
        atTop = false;
      }
    }
    if (!atTop) {
      y -= block.space;
      if (block.ruleAbove) {
        page.drawLine({
          start: { x: MARGIN_X, y: y + block.space / 2 },
          end: { x: PAGE_W - MARGIN_X, y: y + block.space / 2 },
          thickness: 0.5,
          color: RULE,
        });
      }
    }
    block.draw(page, y);
    y -= block.height;
    atTop = false;
  });
}

/** Badge name, the independence line and "Page X of Y" at the foot of every page. */
function addFooters(doc: PDFDocument, font: PDFFont, title: string): void {
  const pages = doc.getPages();
  const left = `${title} · ${SITE} is an independent site, not part of Scouting America.`;
  pages.forEach((page, i) => {
    const opts = {
      y: FOOTER_Y,
      size: SIZE_FOOTER,
      font,
      color: MUTED,
    };
    const margin =
      page.getWidth() > page.getHeight() ? LANDSCAPE_MARGIN : MARGIN_X;
    page.drawText(left, { ...opts, x: margin });
    const num = `Page ${i + 1} of ${pages.length}`;
    const x =
      page.getWidth() - margin - font.widthOfTextAtSize(num, SIZE_FOOTER);
    if (margin + font.widthOfTextAtSize(left, SIZE_FOOTER) + 8 > x) {
      throw new Error(`"${title}" is too long for the footer`);
    }
    page.drawText(num, { ...opts, x });
  });
}

/**
 * Typed answers use Helvetica, which every viewer has, under the conventional
 * AcroForm names, and NeedAppearances so the viewer draws what the Scout types
 * (multiline fields auto-size their font to fit). Empty text fields need no
 * stored appearance because their box is part of the page; all checkboxes
 * share one "checked" and one "unchecked" appearance. Together this keeps each
 * PDF about half the size of pdf-lib's per-widget appearances.
 */
function finishFieldAppearances(form: PDFForm): void {
  const { doc } = form;
  const { context } = doc;
  form.acroForm.dict.set(
    PDFName.of("DR"),
    context.obj({
      Font: {
        Helv: doc.embedStandardFont(StandardFonts.Helvetica).ref,
        ZaDb: doc.embedStandardFont(StandardFonts.ZapfDingbats).ref,
      },
    }),
  );
  form.acroForm.dict.set(PDFName.of("NeedAppearances"), PDFBool.True);

  const bbox = { BBox: [0, 0, CHECKBOX, CHECKBOX] };
  const ink = [INK.red, INK.green, INK.blue].map(r2) as [
    number,
    number,
    number,
  ];
  const checked = context.register(
    context.formXObject(
      [
        pushGraphicsState(),
        setStrokingRgbColor(...ink),
        setLineWidth(1.5),
        moveTo(3, 6.2),
        lineTo(5.2, 3.8),
        lineTo(9.2, 8.6),
        stroke(),
        popGraphicsState(),
      ],
      bbox,
    ),
  );
  const unchecked = context.register(context.formXObject([], bbox));
  const checkboxAppearance = context.obj({
    N: { Yes: checked, Off: unchecked },
  });

  for (const field of form.getFields()) {
    const isText = field instanceof PDFTextField;
    const da = isText
      ? `/Helv ${field.isMultiline() ? 0 : FIELD_FONT_SIZE} Tf 0 g`
      : "/ZaDb 0 Tf 0 g";
    field.acroField.setDefaultAppearance(da);
    for (const widget of field.acroField.getWidgets()) {
      widget.dict.set(PDFName.of("DA"), PDFString.of(da));
      deleteAppearanceStreams(widget.dict);
      if (isText) widget.dict.delete(PDFName.of("AP"));
      else widget.dict.set(PDFName.of("AP"), checkboxAppearance);
    }
  }
}

/** Remove a widget's own appearance streams from the file, not just the reference to them. */
function deleteAppearanceStreams(widget: PDFDict): void {
  const ap = widget.lookupMaybe(PDFName.of("AP"), PDFDict);
  if (!ap) return;
  const refs = ap.values().flatMap(v => {
    const states = widget.context.lookup(v);
    return states instanceof PDFDict ? states.values() : [v];
  });
  for (const ref of refs) {
    if (ref instanceof PDFRef) widget.context.delete(ref);
  }
}

const PLAN_DIR = path.join(import.meta.dir, "worksheet-plans");
const HASH_FILE = path.join(PLAN_DIR, "reviewed-text.json");

async function loadPlan(slug: string): Promise<WorksheetPlan | undefined> {
  const file = path.join(PLAN_DIR, `${slug}.ts`);
  if (!existsSync(file)) return undefined;
  return ((await import(file)) as { default: WorksheetPlan }).default;
}

const FONT_DIR = path.join(import.meta.dir, "fonts");

async function generateWorksheet(
  data: BadgeData,
  plan?: WorksheetPlan,
  option?: string,
): Promise<Uint8Array> {
  // No creation date or producer stamp: the same input must give the same bytes,
  // so --check can compare the committed PDFs with a fresh build.
  const doc = await PDFDocument.create({ updateMetadata: false });
  doc.registerFontkit(fontkit);
  // One weight only: each embedded weight adds several KB to every PDF, and
  // size, color and the olive markers carry the hierarchy well enough.
  const font = await doc.embedFont(
    readFileSync(path.join(FONT_DIR, "Figtree-Regular.ttf")),
    { subset: true },
  );
  const title = `${data.title} Merit Badge Worksheet${option ? `: ${option}` : ""}`;
  doc.setTitle(title, { showInWindowTitleBar: true });
  doc.setLanguage("en-US");
  doc.setAuthor("Merit Badge University");
  doc.setSubject(
    `Fillable worksheet for the ${data.title} merit badge requirements`,
  );
  doc.setCreator(SITE);

  const sheet: Sheet = {
    blocks: [],
    form: doc.getForm(),
    font,
    fieldIndex: 0,
    logs: [],
    options: [],
  };
  addHeader(sheet, data, option);
  if (data.discontinued && data.discontinued_date) {
    const date = new Date(data.discontinued_date).toLocaleDateString("en-US", {
      dateStyle: "long",
      timeZone: "UTC",
    });
    // The same words as hugo/layouts/partials/discontinued-notice.html.
    addNotice(sheet, "This merit badge has been discontinued", [
      `Effective ${date}. Scouts who began working on this badge before the discontinuation date have until December 31, 2026 to complete it.`,
    ]);
  }
  if (data.notes?.length) {
    addNotice(sheet, "Official note for this badge", data.notes);
  }
  const split = option ? undefined : optionVariants(plan, data.requirements)[0];
  if (split) addOptionCallout(sheet, data.slug, split.requirement);
  if (plan) collectLogs(sheet, data.requirements, plan);
  for (const req of data.requirements) {
    if (plan) renderPlanned(sheet, req, plan, 0);
    else renderRequirement(sheet, req, 0);
  }
  layOut(doc, sheet.blocks);
  const badge = `${data.title} Merit Badge`;
  const inOption = (log: Log, option: OptionPages): boolean =>
    log.req.path.startsWith(`${option.req.path}.`);
  addLogPages(
    doc,
    sheet,
    badge,
    sheet.logs.filter(log => !sheet.options.some(o => inOption(log, o))),
  );
  for (const option of sheet.options) {
    const first = doc.getPageCount() + 1;
    layOut(doc, option.blocks);
    addLogPages(
      doc,
      sheet,
      badge,
      sheet.logs.filter(log => inOption(log, option)),
    );
    option.showPages(first, doc.getPageCount());
  }
  // An option's name takes the place of "Merit Badge Worksheet", to fit the line.
  addFooters(doc, font, option ? `${data.title}: ${option}` : title);
  finishFieldAppearances(sheet.form);
  return doc.save({ updateFieldAppearances: false });
}

async function main(): Promise<void> {
  const badgeSlugsEnv = process.env.BADGE_SLUGS;
  const testMode = process.env.TEST_MODE === "1";
  const check = process.argv.includes("--check");

  let slugs: string[];
  if (badgeSlugsEnv) {
    slugs = badgeSlugsEnv.split(",").map(s => s.trim());
  } else if (testMode) {
    slugs = ["archery", "camping", "first-aid"];
  } else {
    slugs = MERIT_BADGES.map(b => b.slug);
  }

  // Worksheets are nested per badge so each is served alongside its landing page
  // at /merit-badges/{slug}/{slug}-merit-badge-worksheet.pdf.
  const siteDir = path.join(import.meta.dir, "../hugo/static/merit-badges");
  const baseDir = process.env.OUT_DIR ?? siteDir;

  const generated: string[] = [];
  // Badges with a worksheet per option, for the site's download links.
  const options: Record<
    string,
    { requirement: string; worksheets: { label: string; file: string }[] }
  > = {};
  const stale: string[] = [];
  const accept = process.argv.includes("--accept");
  const reviewed: Record<string, PlanHashes> = existsSync(HASH_FILE)
    ? JSON.parse(readFileSync(HASH_FILE, "utf8"))
    : {};
  const planErrors: string[] = [];
  for (const slug of slugs) {
    const dataPath = path.join(
      import.meta.dir,
      "../hugo/data/merit-badges",
      `${slug}.json`,
    );
    if (!existsSync(dataPath)) {
      console.warn(`[skip] ${slug}: data.json not found`);
      continue;
    }
    const data: BadgeData = JSON.parse(readFileSync(dataPath, "utf8"));
    if (!check) console.log(`[gen] ${data.title}...`);
    const outDir = path.join(baseDir, slug);
    const plan = await loadPlan(slug);
    if (plan) {
      if (accept) reviewed[slug] = hashRequirements(data.requirements);
      const problems = planProblems(
        plan,
        data.requirements,
        reviewed[slug] ?? {},
      );
      planErrors.push(...problems.map(p => `${slug} ${p}`));
      if (problems.length) continue;
    }
    generated.push(slug);
    const variants = optionVariants(plan, data.requirements);
    if (variants.length) {
      options[slug] = {
        requirement: variants[0]!.requirement,
        worksheets: variants.map(v => ({
          label: v.label,
          file: `${slug}-${v.id}-merit-badge-worksheet.pdf`,
        })),
      };
    }
    const files = [
      {
        file: `${slug}-merit-badge-worksheet.pdf`,
        pdf: await generateWorksheet(data, plan),
      },
    ];
    for (const [i, v] of variants.entries()) {
      files.push({
        file: options[slug]!.worksheets[i]!.file,
        pdf: await generateWorksheet(
          { ...data, requirements: v.requirements },
          plan,
          v.label,
        ),
      });
    }
    for (const { file, pdf } of files) {
      const outPath = path.join(outDir, file);
      if (check) {
        if (!existsSync(outPath) || !readFileSync(outPath).equals(pdf)) {
          stale.push(file);
        }
        continue;
      }
      mkdirSync(outDir, { recursive: true });
      writeFileSync(outPath, pdf);
      console.log(`  -> ${outPath}`);
    }
  }

  // A draft into another folder does not count as a review.
  if (accept && baseDir === siteDir) {
    writeFileSync(HASH_FILE, `${JSON.stringify(reviewed, null, 2)}\n`);
  }
  if (planErrors.length) {
    console.error(
      `Worksheet plans to review (scripts/worksheet-plans):\n${planErrors.join("\n")}\n` +
        "Then run `bun run worksheets --accept` and commit.",
    );
    process.exit(1);
  }

  const manifestPath = path.join(
    import.meta.dir,
    "../hugo/data/worksheets.json",
  );
  const manifest = JSON.stringify({ slugs: generated, options }, null, 2);
  const fullRun = baseDir === siteDir && !badgeSlugsEnv && !testMode;

  if (check) {
    if (fullRun && readFileSync(manifestPath, "utf8") !== manifest) {
      stale.push("hugo/data/worksheets.json");
    }
    if (stale.length) {
      console.error(
        `Out of date: ${stale.join(", ")}\nRun \`bun run worksheets\` and commit the PDFs.`,
      );
      process.exit(1);
    }
    console.log(`${generated.length} worksheets are up to date.`);
    return;
  }

  // The manifest drives the site's worksheet links, so only a full run into the
  // site's own folder may rewrite it.
  if (fullRun) {
    writeFileSync(manifestPath, manifest);
    console.log(
      `\nManifest: hugo/data/worksheets.json (${generated.length} badges)`,
    );
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
