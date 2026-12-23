/** Drafting: views, sizes, scales and lettering, each drawn to measure. */
import { type Diagram, INK, MARK, text } from "./draw";
import { pictorial, view } from "./shared/bracket";
import { bedroomPlan } from "./shared/plan";
import { circle, dashed, shape, size, stroke } from "./shared/shop";

const RED = "#c0271c";
const word = (x: number, y: number, s: string, anchor = "middle", px = 50) =>
  text(x, y, s, { size: px, weight: 600, anchor });

function drawingTypes(): Diagram {
  const s = 62;
  const circuit =
    // One loop: battery, open switch, resistor and LED.
    stroke("M80 190 V110 H150 M232 110 H330 V170", 6) +
    stroke("M150 110 L222 66", 7) +
    circle(150, 110, 8, INK) +
    circle(232, 110, 8, INK) +
    stroke("M330 170 l22 12 l-44 24 l44 24 l-44 24 l44 24 l-22 12 V350", 6) +
    shape("M294 350 H366 L330 412 Z", "#fff") +
    stroke("M294 414 H366 M330 414 V470 H80 V250", 6) +
    stroke("M40 190 H120 M58 210 H102 M40 230 H120 M58 250 H102", 6) +
    stroke("M384 372 l40 -28 m-20 0 h20 v20 M392 404 l40 -28 m-20 0 h20 v20", 5);
  return {
    width: 1300,
    height: 1290,
    body:
      `<g transform="translate(150 100) scale(0.52)">${bedroomPlan(false)}</g>` +
      word(370, 580, "Architectural:") +
      word(370, 638, "a room from above") +
      `<g transform="translate(790 20)">${circuit}</g>` +
      word(1010, 580, "Electrical:") +
      word(1010, 638, "parts as symbols") +
      view("top", 220, 850, s) +
      view("front", 220, 1100, s) +
      view("side", 530, 1100, s) +
      pictorial(820, 1000, s) +
      word(650, 1200, "Mechanical:") +
      word(650, 1258, "one part, three views"),
  };
}

function paperSizes(): Diagram {
  const u = 25;
  // Every sheet starts at the same corner, with its name along its own top.
  const sheets: [string, number, number, string][] = [
    ["E  34 × 44", 34, 44, "#eef2e6"],
    ["D  22 × 34", 22, 34, "#dfe8d0"],
    ["C  17 × 22", 17, 22, "#cbd9b6"],
    ["B  11 × 17", 11, 17, "#b4c79b"],
    ["A", 8.5, 11, "#9db681"],
  ];
  const [left, bottom] = [20, 20 + 44 * u];
  return {
    width: 40 + 34 * u,
    height: 40 + 44 * u,
    body:
      sheets
        .map(
          ([name, w, h, fill]) =>
            `<rect x="${left}" y="${bottom - h * u}" width="${w * u}" height="${h * u}" fill="${fill}" stroke="${INK}" stroke-width="5"/>` +
            text(left + 16, bottom - h * u + 62, name, {
              size: 48,
              weight: 800,
              anchor: "start",
            }),
        )
        .join("") +
      word(left + 16, bottom - 11 * u + 122, "8.5 × 11", "start", 46),
  };
}

function titleBlock(): Diagram {
  const cell = (
    x: number,
    y: number,
    w: number,
    name: string,
    value: string,
  ) =>
    `<rect x="${x}" y="${y}" width="${w}" height="140" fill="#fff" stroke="${INK}" stroke-width="6"/>` +
    text(x + 20, y + 50, name, { size: 44, anchor: "start", fill: "#565f57" }) +
    text(x + 20, y + 116, value, { size: 56, weight: 600, anchor: "start" });
  return {
    width: 1300,
    height: 600,
    body:
      cell(20, 20, 1260, "Title", "SHELF BRACKET") +
      cell(20, 160, 700, "Drawn by", "YOUR NAME") +
      cell(720, 160, 560, "Date", "03/04/2026") +
      cell(20, 300, 700, "Checked by", "") +
      cell(720, 300, 560, "Scale", "1:2") +
      cell(20, 440, 700, "Drawing number", "DWG-001") +
      cell(720, 440, 560, "Sheet", "1 OF 1"),
  };
}

/** Single-stroke capitals and numerals: how wide, then the pencil's path. */
const STROKES: Record<string, [number, string]> = {
  A: [4.4, "M0 6 L2.2 0 L4.4 6 M0.8 4 H3.6"],
  B: [
    4,
    "M0 0 V6 H2.6 A1.6 1.6 0 0 0 2.6 2.8 H0 M0 0 H2.3 A1.4 1.4 0 0 1 2.3 2.8",
  ],
  C: [4.4, "M4.2 1.3 A2.6 3 0 1 0 4.2 4.7"],
  D: [4.2, "M0 0 V6 H1.4 A3 3 0 0 0 1.4 0 H0"],
  E: [3.6, "M3.6 0 H0 V6 H3.6 M0 2.9 H2.8"],
  F: [3.6, "M3.6 0 H0 V6 M0 2.9 H2.8"],
  G: [4.5, "M4.2 1.3 A2.6 3 0 1 0 4.4 4.4 V3.3 H2.7"],
  H: [4, "M0 0 V6 M4 0 V6 M0 2.9 H4"],
  I: [0.2, "M0.1 0 V6"],
  J: [3.2, "M3.2 0 V4.4 A1.6 1.6 0 0 1 0 4.4"],
  K: [4, "M0 0 V6 M4 0 L0 3.8 M1.5 2.4 L4 6"],
  L: [3.4, "M0 0 V6 H3.4"],
  M: [4.8, "M0 6 V0 L2.4 6 L4.8 0 V6"],
  N: [4, "M0 6 V0 L4 6 V0"],
  O: [5, "M2.5 0 A2.5 3 0 1 0 2.5 6 A2.5 3 0 1 0 2.5 0"],
  P: [3.9, "M0 6 V0 H2.3 A1.6 1.6 0 0 1 2.3 3.2 H0"],
  Q: [5, "M2.5 0 A2.5 3 0 1 0 2.5 6 A2.5 3 0 1 0 2.5 0 M3.1 4.2 L4.8 6.1"],
  R: [4, "M0 6 V0 H2.3 A1.6 1.6 0 0 1 2.3 3.2 H0 M2.2 3.2 L4 6"],
  S: [
    4,
    "M3.8 1.2 C3.4 -0.4 0.2 -0.4 0.2 1.5 C0.2 3.3 4 2.6 4 4.5 C4 6.5 0.4 6.4 0 4.7",
  ],
  T: [4, "M0 0 H4 M2 0 V6"],
  U: [4, "M0 0 V4 A2 2 0 0 0 4 4 V0"],
  V: [4.4, "M0 0 L2.2 6 L4.4 0"],
  W: [6, "M0 0 L1.5 6 L3 0 L4.5 6 L6 0"],
  X: [4.2, "M0 0 L4.2 6 M4.2 0 L0 6"],
  Y: [4.2, "M0 0 L2.1 2.9 L4.2 0 M2.1 2.9 V6"],
  Z: [4, "M0 0 H4 L0 6 H4"],
  "1": [1.4, "M0 1.3 L1.4 0 V6"],
  "2": [3.8, "M0.1 1.6 C0.2 -0.5 3.7 -0.5 3.7 1.7 C3.7 3.2 1 4 0 6 H3.8"],
  "3": [
    3.8,
    "M0.2 1.2 C0.6 -0.4 3.6 -0.4 3.5 1.5 C3.4 2.7 2.5 2.8 1.6 2.8 C2.8 2.8 3.8 3.1 3.8 4.4 C3.8 6.5 0.4 6.5 0 4.8",
  ],
  "4": [4, "M3 6 V0 L0 4.4 H4"],
  "5": [3.8, "M3.5 0 H0.6 L0.2 2.8 C1.4 1.8 3.8 2.2 3.8 4 C3.8 6.4 0.6 6.5 0 5"],
  "6": [
    3.8,
    "M3.3 0.6 C1.8 -0.7 0 0.6 0 4.1 M1.9 2.3 A1.9 1.85 0 1 0 1.9 6 A1.9 1.85 0 1 0 1.9 2.3",
  ],
  "7": [3.8, "M0 0 H3.8 L1.4 6"],
  "8": [
    3.8,
    "M1.9 0 A1.6 1.4 0 1 0 1.9 2.8 A1.6 1.4 0 1 0 1.9 0 M1.9 2.8 A1.9 1.6 0 1 0 1.9 6 A1.9 1.6 0 1 0 1.9 2.8",
  ],
  "9": [
    3.8,
    "M0.5 5.4 C2 6.7 3.8 5.4 3.8 1.9 M1.9 0 A1.9 1.85 0 1 0 1.9 3.7 A1.9 1.85 0 1 0 1.9 0",
  ],
  "0": [3.8, "M1.9 0 A1.9 3 0 1 0 1.9 6 A1.9 3 0 1 0 1.9 0"],
};

function lettering(): Diagram {
  const u = 21;
  const width = 1180;
  return {
    width,
    height: 850,
    body: ["ABCDEFGH", "IJKLMNOPQ", "RSTUVWXYZ", "0123456789"]
      .map((row, i) => {
        const y = 40 + i * 210;
        const used = [...row].reduce((sum, c) => sum + STROKES[c]![0] * u, 0);
        const gap = Math.min(62, (width - 100 - used) / (row.length - 1));
        let x = 50;
        const letters = [...row]
          .map(c => {
            const [w, d] = STROKES[c]!;
            const here = `<g transform="translate(${x} ${y}) scale(${u})">${stroke(d, 0.42)}</g>`;
            x += w * u + gap;
            return here;
          })
          .join("");
        return (
          stroke(
            `M20 ${y} H${width - 20} M20 ${y + 6 * u} H${width - 20}`,
            3,
            "#5b9bc4",
          ) + letters
        );
      })
      .join(""),
  };
}

function architectScale(): Diagram {
  // A quarter inch on paper is one foot; here each foot is 72 wide.
  const [foot, zero, edge] = [72, 1110, 330];
  const marks = Array.from({ length: 13 }, (_, i) => {
    const x = zero - i * foot;
    return (
      stroke(`M${x} ${edge} v${i % 4 === 0 ? 70 : 44}`, 5) +
      (i % 4 === 0 ? word(x, edge + 128, String(i), "middle", 58) : "")
    );
  }).join("");
  const inches = Array.from({ length: 13 }, (_, i) => {
    const long = i % 6 === 0 ? 44 : i % 3 === 0 ? 32 : 20;
    return stroke(`M${zero + (i * foot) / 12} ${edge} v${long}`, 3);
  }).join("");
  const [a, b] = [zero - 12 * foot, zero + foot / 2];
  return {
    width: 1300,
    height: 700,
    body:
      word((a + b) / 2, 90, "Wall: 12 feet 6 inches", "middle", 60) +
      size(a, 160, b, 160) +
      dashed(`M${a} 180 V${edge} M${b} 180 V${edge}`) +
      `<rect x="${a}" y="${edge - 90}" width="${b - a}" height="60" fill="#c9cec6" stroke="${INK}" stroke-width="5"/>` +
      `<path d="M30 ${edge} H1270 V${edge + 190} H30 Z" fill="${MARK}" fill-opacity="0.35" stroke="${INK}" stroke-width="5"/>` +
      word(64, edge + 160, "1/4", "start", 58) +
      marks +
      inches +
      word(520, 610, "Whole feet:") +
      word(520, 668, "left of the 0") +
      word(1270, 610, "Inches:", "end") +
      word(1270, 668, "right of the 0", "end") +
      stroke(`M1190 562 L${b + 4} 386`, 4),
  };
}

function threeViews(): Diagram {
  const u = 92;
  const [fx, fy] = [90, 830];
  const [sx, ty] = [fx + 4 * u + 120, fy - 3 * u - 130];
  const guides =
    `M${fx} ${ty} V${fy - 3 * u} M${fx + u} ${ty} V${fy - 3 * u} M${fx + 4 * u} ${ty} V${fy - u}` +
    ` M${fx + u} ${fy - 3 * u} H${sx} M${fx + 4 * u} ${fy - u} H${sx} M${fx + 4 * u} ${fy} H${sx}`;
  return {
    width: 1300,
    height: 920,
    body:
      dashed(guides, "#5b9bc4", 4) +
      view("top", fx, ty, u) +
      view("front", fx, fy, u) +
      view("side", sx, fy, u) +
      word(fx + 2 * u, ty - 2 * u - 26, "Top") +
      word(fx + 2 * u, fy + 66, "Front") +
      word(sx + u, fy + 66, "Right side") +
      pictorial(800, 320, 74) +
      word(1010, 560, "The part"),
  };
}

function redline(): Diagram {
  // A cloud is a ring of small bumps around the thing that is wrong.
  const cloud = (x: number, y: number, rx: number, ry: number) => {
    const points = Array.from({ length: 15 }, (_, i) => {
      const a = (i / 14) * 2 * Math.PI;
      return `${(x + rx * Math.cos(a)).toFixed(1)} ${(y + ry * Math.sin(a)).toFixed(1)}`;
    });
    return stroke(
      `M${points[0]} ${points
        .slice(1)
        .map(p => `A30 30 0 0 1 ${p}`)
        .join(" ")}`,
      7,
      RED,
    );
  };
  const red = (x: number, y: number, s: string, anchor = "middle") =>
    text(x, y, s, { size: 60, weight: 700, anchor, fill: RED });
  const blank = (x: number, y: number) =>
    `<rect x="${x - 70}" y="${y - 40}" width="140" height="80" fill="#fff"/>`;
  return {
    width: 1080,
    height: 850,
    body:
      shape("M160 330 H760 V690 H160 Z", "#e4ecf0") +
      circle(300, 510, 48, "#fff") +
      stroke("M160 312 V200 M760 312 V200 M778 330 H900 M778 690 H900", 3) +
      size(160, 228, 760, 228) +
      blank(460, 228) +
      word(460, 248, "5.00", "middle", 58) +
      size(860, 330, 860, 690) +
      blank(860, 510) +
      word(860, 530, "3.00", "middle", 58) +
      // The checker's marks.
      cloud(460, 226, 120, 72) +
      stroke("M392 250 L528 206", 8, RED) +
      red(660, 110, "6.00", "start") +
      stroke("M646 104 L574 160", 6, RED) +
      stroke("M668 510 A48 48 0 1 1 667.9 508", 7, RED, `stroke-dasharray="16 14"`) +
      red(640, 810, "Add a second hole") +
      stroke("M640 746 L624 580", 7, RED, `marker-end="url(#head)"`),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "three-drawing-types": drawingTypes,
  "paper-sizes-to-scale": paperSizes,
  "title-block-fields": titleBlock,
  "single-stroke-letters": lettering,
  "reading-quarter-inch-scale": architectScale,
  "third-angle-views": threeViews,
  "redline-marks": redline,
};
