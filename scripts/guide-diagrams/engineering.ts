/** Engineering: the six simple machines and a bend test. */
import { type Diagram, INK, text } from "./draw";
import {
  arrow,
  box,
  circle,
  curvedArrow,
  dashed,
  shape,
  size,
  stroke,
} from "./shared/shop";

const word = (x: number, y: number, s: string, anchor = "middle") =>
  text(x, y, s, { size: 52, weight: 600, anchor });
/** Where the load goes: a wide open arrow, so color is not the only sign. */
const result = (x: number, y: number, turn: number) =>
  `<path transform="translate(${x} ${y}) rotate(${turn})" d="M-14 0 V-46 H-34 L0 -86 L34 -46 H14 V0 Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;

function simpleMachines(): Diagram {
  const load = (x: number, y: number) => box(x - 40, y - 64, 80, 64, "#e9b949");
  const machines: [string, string][] = [
    [
      "Lever",
      shape("M-60 90 L-20 10 L20 90 Z", "#aab2b5") +
        `<g transform="rotate(8 -20 0)">${box(-170, -14, 350, 24, "#cdb489")}${load(-120, -14)}</g>` +
        arrow(150, -110, 150, -18) +
        result(-150, -116, 0),
    ],
    [
      "Wheel and axle",
      circle(0, -30, 92, "#cdb489") +
        circle(0, -30, 26, "#aab2b5") +
        stroke("M26 -30 V70", 7, "#2b6cb0") +
        load(26, 124) +
        curvedArrow("M-104 -80 A116 116 0 0 0 -92 38") +
        result(112, 126, 0),
    ],
    [
      "Pulley",
      stroke("M-60 -150 H60 M0 -150 V-80", 10) +
        stroke("M-52 50 V-80 A52 52 0 0 1 52 -80 V40", 7, "#2b6cb0") +
        circle(0, -80, 48, "#aab2b5") +
        circle(0, -80, 9, INK) +
        load(-52, 114) +
        arrow(110, -40, 110, 60) +
        result(-140, 100, 0),
    ],
    [
      "Inclined plane",
      shape("M-180 100 H180 V-60 Z", "#cdb489") +
        `<g transform="translate(0 20) rotate(-24)">${load(0, 0)}</g>` +
        arrow(-150, 0, -74, -34) +
        result(78, -44, 66),
    ],
    [
      "Wedge",
      shape("M-150 -20 H-34 L-6 120 H-150 Z M150 -20 H34 L6 120 H150 Z", "#cdb489") +
        shape("M-42 -60 H42 L0 104 Z", "#aab2b5") +
        arrow(0, -160, 0, -78) +
        result(-66, 60, -90) +
        result(66, 60, 90),
    ],
    [
      "Screw",
      shape("M-150 20 H150 V120 H-150 Z", "#cdb489") +
        shape("M-18 -80 H18 V84 L0 110 L-18 84 Z", "#aab2b5") +
        [-50, -24, 2, 28, 54, 80]
          .map(y => stroke(`M-24 ${y + 8} L24 ${y - 8}`, 6))
          .join("") +
        shape("M-52 -106 H52 L22 -78 H-22 Z", "#aab2b5") +
        curvedArrow("M-60 -134 A66 20 0 0 1 74 -128") +
        result(100, -60, 180),
    ],
  ];
  return {
    width: 1320,
    height: 940,
    body: machines
      .map(([name, body], i) => {
        const [x, y] = [220 + (i % 3) * 440, Math.floor(i / 3) * 470];
        return (
          `<rect x="${x - 212}" y="${y + 8}" width="424" height="372" rx="16" fill="#f3f3ec"/>` +
          `<g transform="translate(${x} ${y + 216})">${body}</g>` +
          word(x, y + 438, name)
        );
      })
      .join(""),
  };
}

function bendTest(): Diagram {
  return {
    width: 1200,
    height: 720,
    body:
      stroke("M40 640 H1160", 7) +
      box(110, 260, 130, 380, "#dfe4e5") +
      box(900, 260, 130, 380, "#dfe4e5") +
      dashed("M110 246 H1030") +
      stroke("M110 246 H240 Q570 420 900 246 H1030", 32) +
      stroke("M110 246 H240 Q570 420 900 246 H1030", 22, "#d9a873") +
      stroke("M570 350 V410", 6) +
      shape("M460 410 H680 L650 540 H490 Z", "#e9b949") +
      word(570, 490, "Weight") +
      size(630, 246, 630, 326) +
      word(630, 110, "Measure how far it bends") +
      stroke("M630 128 V226", 4) +
      word(570, 700, "Same length, same weight each time"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "six-simple-machines": simpleMachines,
  "bend-test-setup": bendTest,
};
