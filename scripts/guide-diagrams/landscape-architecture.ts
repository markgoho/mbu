/** Landscape Architecture: an entry redesign and four ways to hold rain. */
import { type Diagram, INK, text } from "./draw";
import { arrow, box, circle, shape, stroke } from "./shared/shop";

const WATER = "#3f86b8";
const GRASS = "#dce8c8";
const PAVED = "#d5d3ca";
const word = (x: number, y: number, s: string, anchor = "middle") =>
  text(x, y, s, { size: 48, weight: 600, anchor });
const tree = (x: number, y: number, r = 46) =>
  circle(x, y, r, "#8fb46a") + circle(x, y, 7, INK);
const flow = (d: string) =>
  stroke(d, 9, WATER, `stroke-dasharray="22 14"`);
const drop = (x: number, y: number, turn: number) =>
  `<path transform="translate(${x} ${y}) rotate(${turn})" d="M-22 -16 L14 0 L-22 16 Z" fill="${WATER}"/>`;

function entryRedesign(): Diagram {
  const site = (x: number) =>
    `<rect x="${x}" y="90" width="610" height="780" fill="${GRASS}" stroke="${INK}" stroke-width="5"/>` +
    box(x + 120, 110, 370, 150, "#e2b9a6") +
    word(x + 305, 202, "Building") +
    `<rect x="${x + 2}" y="760" width="606" height="108" fill="${PAVED}"/>` +
    stroke(`M${x} 760 H${x + 610}`, 5) +
    word(x + 305, 830, "Drop-off");
  const [a, b] = [20, 670];
  return {
    width: 1300,
    height: 1000,
    body:
      word(a + 305, 62, "Before") +
      word(b + 305, 62, "After") +
      site(a) +
      // A narrow, bent path with a puddle where the runoff crosses it.
      [INK, PAVED]
        .map(
          (color, i) =>
            `<path d="M${a + 305} 263 V400 L${a + 170} 520 V757" fill="none" stroke="${color}" stroke-width="${54 - i * 9}" stroke-linejoin="round"/>`,
        )
        .join("") +
      shape(
        `M${a + 90} 610 Q${a + 110} 560 ${a + 190} 572 Q${a + 280} 570 ${a + 266} 624 Q${a + 250} 672 ${a + 160} 664 Q${a + 84} 664 ${a + 90} 610 Z`,
        "#a9d0e6",
      ) +
      flow(`M${a + 570} 480 L${a + 316} 590`) +
      drop(a + 304, 595, 157) +
      word(a + 330, 700, "Puddle", "start") +
      site(b) +
      // A straight, wide path. The planted channel runs beside it, uphill.
      box(b + 245, 263, 120, 495, PAVED) +
      `<path d="M${b + 440} 330 V758" stroke="${INK}" stroke-width="62" stroke-linecap="butt"/><path d="M${b + 440} 334 V756" stroke="#7fa55a" stroke-width="54"/>` +
      [370, 440, 510, 580, 650, 720]
        .map((y, i) => circle(b + 430 + (i % 2) * 20, y - 14, 9, "#cfe3b4"))
        .join("") +
      flow(`M${b + 590} 460 L${b + 500} 500`) +
      drop(b + 488, 506, 156) +
      box(b + 60, 590, 187, 130, "#c9b48c") +
      box(b + 78, 640, 114, 30, "#8a6a44") +
      tree(b + 90, 350) +
      tree(b + 170, 460) +
      tree(b + 550, 330) +
      word(b + 305, 940, "Wide path, shelter and trees") +
      word(a + 305, 940, "Narrow, bent and wet"),
  };
}

function stormwater(): Diagram {
  const [w, h] = [620, 470];
  const ground = "M0 200 H580 V330 H0 Z";
  const plant = (x: number, y: number, s = 1) =>
    stroke(
      `M${x} ${y} l${-16 * s} ${-50 * s} M${x} ${y} v${-64 * s} M${x} ${y} l${16 * s} ${-50 * s}`,
      6,
      "#4f7d33",
    );
  const soil = "#c2a377";
  const down = (x: number, y: number) =>
    stroke(`M${x} ${y} v44`, 9, WATER) + drop(x, y + 52, 90);
  const panels: [string, string][] = [
    [
      "Rain garden",
      shape("M0 170 H130 Q170 250 290 250 Q410 250 450 170 H580 V330 H0 Z", soil) +
        `<path d="M156 210 Q200 247 290 247 Q380 247 424 210 Z" fill="#a9d0e6"/>` +
        [200, 260, 320, 380].map(x => plant(x, 240)).join("") +
        [220, 290, 360].map(x => down(x, 262)).join(""),
    ],
    [
      "Bioswale",
      shape("M0 120 L580 190 V330 H0 Z", soil) +
        stroke("M30 116 L540 178", 12, "#a9d0e6") +
        [90, 200, 310, 420, 520].map(x => plant(x, 122 + x * 0.12)).join("") +
        arrow(150, 16, 450, 52),
    ],
    [
      "Permeable paving",
      shape(ground, soil) +
        `<path d="M3 200 H577 V262 H3 Z" fill="#e6e3da"/>` +
        Array.from({ length: 34 }, (_, i) =>
          circle(14 + i * 17, 236 + (i % 2) * 14, 7, "#c9cec6"),
        ).join("") +
        [0, 1, 2, 3, 4, 5]
          .map(i => box(4 + i * 97, 166, 82, 40, "#aab2b5"))
          .join("") +
        [93, 190, 287, 384, 481].map(x => down(x, 262)).join(""),
    ],
    [
      "Planted basin",
      shape("M0 110 H60 L130 270 H450 L520 110 H580 V330 H0 Z", soil) +
        `<path d="M98 190 H482 L449 267 H131 Z" fill="#a9d0e6"/>` +
        [180, 250, 330, 400].map(x => plant(x, 268, 1.7)).join("") +
        box(446, 226, 134, 30, "#dfe4e5") +
        arrow(500, 241, 556, 241),
    ],
  ];
  return {
    width: 2 * w + 40,
    height: 2 * h,
    body: panels
      .map(
        ([name, body], i) =>
          `<g transform="translate(${30 + (i % 2) * (w + 20)} ${10 + Math.floor(i / 2) * h})">${body}${word(290, 396, name)}</g>`,
      )
      .join(""),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "entry-before-and-after": entryRedesign,
  "four-stormwater-features": stormwater,
};
