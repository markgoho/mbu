import { INK, LINE, type Diagram } from "./draw";
import { label, limb, SHIRT } from "./shared/figure";
import {
  arrow,
  big,
  box,
  DARK_STEEL,
  PALE_WOOD,
  shape,
  STEEL,
  stroke,
  WOOD,
} from "./shared/shop";

const GLOVE = "#7d9a5b";

/** Side view: block clamped down, both hands behind the cutting edge. */
function safeCut(): Diagram {
  const glove = (x: number, y: number, turn: number) =>
    `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="-58" y="-44" width="116" height="92" rx="40" fill="${GLOVE}" stroke="${INK}" stroke-width="6"/><path d="M-26 -42 V4 M4 -44 V4 M32 -40 V4" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>`;
  const body =
    box(40, 640, 1300, 54, WOOD) +
    box(120, 694, 60, 170, WOOD) +
    box(1200, 694, 60, 170, WOOD) +
    // The block, with the groove already cut to the left of the edge
    shape(
      "M520 640 V452 H660 Q720 452 748 480 L800 474 Q815 452 850 452 H1230 V640 Z",
      PALE_WOOD,
    ) +
    // C-clamp around the block and the bench top
    shape(
      "M1090 392 H1318 V780 H1090 V742 H1276 V430 H1128 V452 H1090 Z",
      STEEL,
    ) +
    stroke("M1112 780 V735 M1112 742 V704", 18, DARK_STEEL) +
    box(1086, 694, 52, 16, DARK_STEEL) +
    stroke("M1112 780 V842 M1072 842 H1152", 14, DARK_STEEL) +
    // Gouge: edge in the groove, handle up and to the left
    `<g transform="translate(796 476) rotate(28)">${shape("M0 0 L-46 -17 H-330 V17 H-20 Z", STEEL)}${box(-560, -34, 236, 68, "#b5763f", 26)}</g>` +
    limb(
      [
        [40, 300],
        [250, 330],
        [545, 330],
      ],
      70,
      SHIRT,
    ) +
    limb(
      [
        [40, 130],
        [180, 150],
        [330, 215],
      ],
      70,
      SHIRT,
    ) +
    glove(590, 356, 28) +
    glove(378, 246, 28) +
    arrow(850, 400, 1030, 400) +
    shape("M780 440 q20 -34 46 -20 q-8 22 -30 28 Z", WOOD) +
    label(930, 350, "Cut away", 56, "middle", 700) +
    label(470, 120, "Both hands behind", 52, "start") +
    label(470, 180, "the sharp edge", 52, "start") +
    label(1180, 350, "Clamp", 54, "start") +
    label(880, 580, "Work", 54);
  return { width: 1390, height: 880, body };
}

const PLASTER = "#e6e9ec";
const CLAY = "#b98a6a";
const PEAR = "#a5bf5a";
const CAST = "#c9a24b";

/** A pear lying on its side, stem to the left, about 300 long. */
const PEAR_TOP = "M-150 0 C-150 -46 -100 -56 -50 -62 C0 -112 120 -120 150 0";
const PEAR_LOW = "C120 120 0 112 -50 62 C-100 56 -150 46 -150 0 Z";

function twoPartMold(): Diagram {
  const at = (x: number, y: number, s: string) =>
    `<g transform="translate(${x} ${y})">${s}</g>`;
  const pear = shape(`${PEAR_TOP} ${PEAR_LOW}`, PEAR);
  const frame = stroke("M-220 -170 V160 H220 V-170", 16, "#8a6a45");
  const keys = (up: number) =>
    [-190, 190]
      .map(
        x =>
          `<path d="M${x - 14} 0 A14 14 0 0 ${up} ${x + 14} 0 Z" fill="${PLASTER}" stroke="${INK}" stroke-width="5"/>`,
      )
      .join("");
  const slab = (y: number, h: number, fill: string) =>
    `<rect x="-212" y="${y}" width="424" height="${h}" fill="${fill}" stroke="${INK}" stroke-width="5"/>`;
  const cell = (x: number, n: string, a: string, b: string) =>
    big(x, 505, `${n}  ${a}`, "middle", 56) + label(x, 568, b, 48);
  const body =
    at(
      260,
      250,
      slab(0, 152, CLAY) + slab(-150, 150, PLASTER) + keys(0) + pear + frame,
    ) +
    at(
      780,
      250,
      slab(0, 152, PLASTER) +
        slab(-150, 150, "#c3ccd4") +
        pear +
        keys(1) +
        frame,
    ) +
    at(
      1300,
      240,
      `<g transform="scale(0.93)"><g transform="rotate(-90)">${slab(0, 152, PLASTER)}${slab(-152, 152, "#c3ccd4")}${shape(`${PEAR_TOP} ${PEAR_LOW}`, CAST)}<path d="M138 -30 H214 V30 H138 Z" fill="${CAST}"/><path d="M144 -30 H212 M144 30 H212" stroke="${INK}" stroke-width="5"/></g>` +
        stroke("M-165 -120 H165 M-165 130 H165", 14, "#8a6a45") +
        "</g>",
    ) +
    label(120, 385, "Clay", 48) +
    label(260, 124, "Plaster", 44) +
    label(780, 124, "Plaster", 44) +
    label(780, 394, "First half", 42) +
    cell(260, "1", "Half in clay", "pour plaster over it") +
    cell(780, "2", "Turn it over", "pour the other half") +
    cell(1300, "3", "Take pear out", "fill the hollow") +
    stroke("M520 40 V580 M1040 40 V580", 4, LINE);
  return { width: 1560, height: 600, body };
}

export const diagrams = {
  "gouge-cut-away-from-hands": safeCut,
  "two-part-fruit-mold": twoPartMold,
};
