import { INK, LINE, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import {
  arrow,
  big,
  box,
  circle,
  curvedArrow,
  dashed,
  PALE_WOOD,
  shape,
  STEEL,
  stroke,
} from "./shared/shop";

const INKED = "#b4472e";
const PAPER = "#fdfcf6";
const BLUE = "#6fa8cf";
const block = (x: number, y: number, w: number, h: number, fill: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const words = (x: number, y: number, w: number, n: number) =>
  Array.from({ length: n }, (_, i) =>
    stroke(`M${x} ${y + i * 34} H${x + (i === n - 1 ? w * 0.6 : w)}`, 9, LINE),
  ).join("");

function finishing(): Diagram {
  const cards = [0, 1, 2, 3]
    .map(i => {
      const [x, y] = [130 + (i % 2) * 200, 700 + Math.floor(i / 2) * 140];
      return (
        block(x + 18, y + 22, 90, 26, INKED) + words(x + 22, y + 74, 140, 2)
      );
    })
    .join("");
  const body =
    [3, 2, 1, 0]
      .map(i => box(190 + i * 9, 70 + i * 9, 250, 330, PAPER))
      .join("") +
    block(188, 66, 282, 34, INKED) +
    words(225, 170, 180, 5) +
    label(515, 96, "Glue", 50, "start") +
    pointer(508, 82, 474, 82) +
    [3, 2, 1, 0]
      .map(i => box(890 + i * 9, 70 + i * 9, 270, 330, PAPER))
      .join("") +
    [125, 235, 345].map(y => circle(928, y, 15, INK)).join("") +
    words(975, 130, 150, 6) +
    label(840, 250, "Holes", 50, "end") +
    pointer(846, 235, 908, 235) +
    box(130, 690, 400, 290, PAPER) +
    cards +
    dashed("M330 670 V1000 M110 835 H550", INKED, 8) +
    box(890, 670, 300, 330, BLUE) +
    block(925, 850, 230, 80, "#7d9a5b") +
    circle(1090, 770, 30, "#e9b949") +
    dashed(
      "M916 640 V1030 M1164 640 V1030 M860 696 H1220 M860 974 H1220",
      INKED,
      8,
    ) +
    label(1240, 712, "Trim", 50, "start") +
    label(1240, 766, "line", 50, "start") +
    big(330, 505, "Padding", "middle", 60) +
    big(1040, 505, "Drilling", "middle", 60) +
    big(330, 1090, "Cutting", "middle", 60) +
    big(1040, 1090, "Trimming", "middle", 60) +
    stroke("M680 40 V1110 M40 555 H1340", 4, LINE);
  return { width: 1390, height: 1130, body };
}

function flyer(): Diagram {
  const row = (y: number, n: string, s: string, to: number) =>
    label(800, y, `${n}  ${s}`, 54, "start") + pointer(788, y - 18, to, y - 18);
  const body =
    box(60, 40, 620, 900, PAPER) +
    big(370, 160, "Bike Day", "middle", 118) +
    box(120, 215, 500, 280, "#cfe6f2") +
    [250, 480].map(x => circle(x, 415, 56, "none")).join("") +
    stroke(
      "M250 415 L320 330 H445 L480 415 M320 330 L365 415 H250 M365 415 L445 330 M320 330 L308 300 M288 300 H328 M445 330 L436 285 H470",
      10,
    ) +
    big(120, 580, "Saturday, 10 a.m.", "start", 54) +
    big(120, 640, "Lake Park", "start", 54) +
    words(120, 700, 400, 3) +
    box(120, 820, 340, 80, INKED, 14) +
    `<text x="290" y="878" font-size="50" font-weight="700" text-anchor="middle" fill="#fff">Sign up</text>` +
    row(150, "1", "Headline", 625) +
    row(370, "2", "Picture", 622) +
    row(600, "3", "When, where", 590) +
    row(752, "4", "Details", 535) +
    row(878, "5", "What to do", 464);
  return { width: 1220, height: 980, body };
}

/** How dark the ball is at a point: 0 is white, 1 is black. */
const tone = (x: number, y: number) =>
  Math.min(1, Math.max(0.04, Math.hypot(x + 0.38, y + 0.38) / 1.45));

function toneTypes(): Diagram {
  const [r, y] = [190, 240];
  let dots = "";
  const step = 21;
  for (let i = -14; i <= 14; i++)
    for (let j = -14; j <= 14; j++) {
      const [u, v] = [
        ((i + j) * step) / Math.SQRT2,
        ((i - j) * step) / Math.SQRT2,
      ];
      if (Math.hypot(u, v) > r - 4) continue;
      dots += `<circle cx="${(1290 + u).toFixed(1)}" cy="${(y + v).toFixed(1)}" r="${(Math.sqrt(tone(u / r, v / r)) * 11.5).toFixed(1)}" fill="${INK}"/>`;
    }
  const stops = Array.from({ length: 11 }, (_, i) => {
    const g = Math.round(
      255 - (255 - 25) * Math.min(1, 0.04 + (i / 10) * 0.96),
    );
    return `<stop offset="${i * 10}%" stop-color="rgb(${g},${g},${g})"/>`;
  }).join("");
  const c = 0.38 * r;
  const body =
    `<defs><radialGradient id="ball" gradientUnits="userSpaceOnUse" cx="${780 - c}" cy="${y - c}" r="${1.45 * r}">${stops}</radialGradient><clipPath id="line"><circle cx="270" cy="${y}" r="${r}"/></clipPath></defs>` +
    circle(270, y, r, "#fff") +
    `<g clip-path="url(#line)">${shape(`M${270 + 190} ${y - 150} Q${270 + 110} ${y + 110} ${270 - 150} ${y + 190} L${270 + 240} ${y + 240} Z`, INK)}</g>` +
    `<circle cx="780" cy="${y}" r="${r}" fill="url(#ball)"/>` +
    dots +
    big(270, 520, "Line", "middle", 60) +
    label(270, 584, "solid or blank", 50) +
    big(780, 520, "Continuous", "middle", 60) +
    label(780, 584, "smooth shades", 50) +
    big(1290, 520, "Halftone", "middle", 60) +
    label(1290, 584, "dots of one ink", 50);
  return { width: 1560, height: 620, body };
}

/** Each pair of cylinders turns in opposite directions where they touch. */
function offset(): Diagram {
  const x = 560;
  const cylinder = (y: number, fill: string, name: string) =>
    circle(x, y, 150, fill) + big(x, y + 20, name, "middle", 54);
  const turn = (y: number, clockwise: boolean) =>
    clockwise
      ? curvedArrow(`M${x - 85} ${y - 72} A112 112 0 0 1 ${x + 72} ${y - 84}`)
      : curvedArrow(`M${x + 85} ${y - 72} A112 112 0 0 0 ${x - 72} ${y - 84}`);
  const body =
    cylinder(330, STEEL, "Plate") +
    cylinder(635, "#8fb7a5", "Blanket") +
    cylinder(948, STEEL, "Pressure") +
    turn(330, true) +
    turn(635, false) +
    turn(948, true) +
    circle(x - 150, 148, 80, BLUE) +
    circle(x + 150, 148, 80, INKED) +
    label(x - 250, 130, "1 Water", 54, "end", 700) +
    label(x + 250, 130, "2 Ink", 54, "start", 700) +
    stroke("M80 791 H1030", 17) +
    stroke("M80 791 H1030", 8, PAPER) +
    arrow(850, 740, 990, 740) +
    label(120, 760, "Paper", 54, "start", 700) +
    label(740, 350, "3 Ink moves", 50, "start") +
    label(740, 408, "to the blanket", 50, "start") +
    pointer(732, 392, x + 14, 482) +
    label(740, 600, "4 Then to", 50, "start") +
    label(740, 658, "the paper", 50, "start") +
    pointer(732, 660, x + 18, 780);
  return { width: 1130, height: 1130, body };
}

function whereInkSits(): Diagram {
  const at = (x: number, y: number, s: string) =>
    `<g transform="translate(${x} ${y})">${s}</g>`;
  const relief =
    shape(
      "M0 210 V60 H100 V140 H200 V60 H300 V140 H400 V60 H500 V210 Z",
      PALE_WOOD,
    ) + [0, 200, 400].map(x => block(x, 32, 100, 28, INKED)).join("");
  const gravure =
    [60, 215, 370].map(x => block(x, 60, 70, 70, INKED)).join("") +
    `<path d="M0 60 H60 V130 H130 V60 H215 V130 H285 V60 H370 V130 H440 V60 H500 V210 H0 Z" fill="${STEEL}" stroke="${INK}" stroke-width="5"/>`;
  const litho =
    box(0, 60, 500, 150, STEEL) +
    [0, 200, 400].map(x => block(x, 34, 100, 26, INKED)).join("") +
    [100, 300].map(x => block(x, 34, 100, 26, BLUE)).join("");
  const screen =
    stroke("M0 60 H500", 12, INK, 'stroke-dasharray="1 19"') +
    [100, 300].map(x => box(x, 46, 100, 28, "#7d9a5b")).join("") +
    [0, 200, 400].map(x => block(x + 6, 12, 88, 34, INKED)).join("") +
    [50, 250, 450].map(x => arrow(x, 82, x, 138)).join("") +
    [0, 200, 400].map(x => block(x + 6, 166, 88, 14, INKED)).join("") +
    box(-10, 180, 520, 30, PAPER);
  const cell = (x: number, y: number, s: string, a: string, b: string) =>
    at(x, y, s) +
    big(x + 250, y + 290, a, "middle", 60) +
    label(x + 250, y + 352, b, 50);
  const body =
    cell(80, 60, relief, "Relief", "ink on raised parts") +
    cell(740, 60, gravure, "Gravure", "ink in tiny pits") +
    cell(80, 510, litho, "Offset", "flat: ink and water") +
    cell(740, 510, screen, "Screen", "ink goes through") +
    stroke("M660 40 V880 M40 455 H1280", 4, LINE);
  return { width: 1320, height: 900, body };
}

const R =
  "M-80 130 V-130 H20 C110 -130 110 10 30 16 L100 130 H36 L-26 20 V130 Z M-26 -84 V-26 H14 C44 -26 44 -84 14 -84 Z";

function relief(): Diagram {
  const letter = (x: number, flip: number, fill: string, dy = 0) =>
    `<g transform="translate(${x} ${230 + dy}) scale(${flip} 1)"><path d="${R}" fill="${fill}" fill-rule="evenodd" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
  const body =
    box(70, 40, 400, 400, PALE_WOOD) +
    letter(282, -1, "#8a6a45", 12) +
    letter(270, -1, INKED) +
    arrow(520, 240, 700, 240) +
    label(610, 190, "Press", 52) +
    box(760, 40, 400, 400, PAPER) +
    `<g transform="translate(960 230)"><path d="${R}" fill="${INKED}" fill-rule="evenodd"/></g>` +
    big(270, 525, "Block", "middle", 60) +
    label(270, 590, "raised, backward", 50) +
    big(960, 525, "Print", "middle", 60) +
    label(960, 590, "reads forward", 50);
  return { width: 1230, height: 625, body };
}

/** A five-point star, and the same star sampled on a coarse pixel grid. */
function scaling(): Diagram {
  const star = Array.from({ length: 10 }, (_, i) => {
    const [a, r] = [(i * Math.PI) / 5 - Math.PI / 2, i % 2 ? 0.45 : 1];
    return [r * Math.cos(a), r * Math.sin(a)] as const;
  });
  const inside = (x: number, y: number) => {
    let hit = false;
    star.forEach(([x1, y1], i) => {
      const [x2, y2] = star[(i + 9) % 10]!;
      if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1)
        hit = !hit;
    });
    return hit;
  };
  const n = 18;
  let pixels = "";
  for (let i = 0; i < n; i++)
    for (let j = 0; j < n; j++) {
      let cover = 0;
      for (let k = 0; k < 16; k++)
        if (
          inside(
            ((i + ((k % 4) + 0.5) / 4) / n) * 2.1 - 1.05,
            ((j + (Math.floor(k / 4) + 0.5) / 4) / n) * 2.1 - 1.05,
          )
        )
          cover++;
      if (cover)
        pixels += `<rect x="${((i / n) * 2.1 - 1.05).toFixed(4)}" y="${((j / n) * 2.1 - 1.05).toFixed(4)}" width="${(2.12 / n).toFixed(4)}" height="${(2.12 / n).toFixed(4)}" fill="#1f5fb4" fill-opacity="${cover / 16}"/>`;
    }
  const smooth = `<path d="M${star.map(p => p.map(v => v.toFixed(3)).join(" ")).join(" L")} Z" fill="#1f5fb4"/>`;
  const put = (x: number, y: number, s: number, body: string) =>
    `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  const row = (y: number, art: string, name: string, note: string) =>
    put(130, y, 55, art) +
    arrow(225, y, 330, y) +
    put(560, y, 200, art) +
    big(820, y - 10, name, "start", 64) +
    label(820, y + 56, note, 50, "start");
  const body =
    row(230, smooth, "Vector", "edges stay sharp") +
    row(690, pixels, "Raster", "pixels show") +
    stroke("M40 460 H1210", 4, LINE);
  return { width: 1250, height: 910, body };
}

export const diagrams = {
  "pad-drill-cut-trim": finishing,
  "flyer-reading-order": flyer,
  "line-tone-halftone-ball": toneTypes,
  "offset-press-cylinders": offset,
  "where-the-ink-sits": whereInkSits,
  "relief-block-and-print": relief,
  "vector-and-raster-enlarged": scaling,
};
