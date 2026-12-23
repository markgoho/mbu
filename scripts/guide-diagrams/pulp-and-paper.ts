import { LINE, type Diagram } from "./draw";
import { label } from "./shared/figure";
import { arrow, big, box, shape, STEEL, stroke, WOOD } from "./shared/shop";

const WATER = "#cfe6f2";
const PULP = "#dfe3d6";

function byHand(): Diagram {
  const tub = (x: number, y: number, fill: string) =>
    shape(
      `M${x + 12} ${y + 60} H${x + 408} L${x + 380} ${y + 230} H${x + 40} Z`,
      fill,
      0,
    ) +
    stroke(`M${x} ${y} L${x + 40} ${y + 230} H${x + 380} L${x + 420} ${y}`, 10);
  const scrap = (x: number, y: number, turn: number) =>
    `<g transform="translate(${x} ${y}) rotate(${turn})">${box(-32, -22, 64, 44, "#fff")}</g>`;
  const cell = (x: number, y: number, n: string, a: string) =>
    big(x, y, `${n}  ${a}`, "middle", 58);
  const drops = (x: number, y: number) =>
    shape(`M${x} ${y} q18 28 0 36 q-18 -8 0 -36 Z`, "#6fa8cf", 3);
  const body =
    tub(120, 190, WATER) +
    scrap(220, 310, 20) +
    scrap(310, 345, -15) +
    scrap(400, 300, 35) +
    scrap(440, 365, -30) +
    scrap(235, 385, 5) +
    // Blender, with its lid on
    shape("M880 90 H1090 L1062 330 H908 Z", "#fff") +
    shape("M893 200 H1077 L1062 330 H908 Z", PULP) +
    box(868, 62, 234, 32, "#5b6a73", 8) +
    shape("M1084 140 H1150 V270 H1070", "none") +
    stroke("M985 330 V300 M950 296 L985 304 L1020 296", 8) +
    shape("M900 332 H1070 L1096 440 H874 Z", STEEL) +
    // Screen lifted level out of the tub
    tub(120, 800, PULP) +
    box(170, 700, 320, 24, WOOD) +
    box(170, 728, 320, 18, "#fff") +
    box(170, 746, 320, 24, WOOD) +
    [215, 280, 345, 410].map(x => drops(x, 785)).join("") +
    arrow(560, 800, 560, 690) +
    // Wet sheet between two towels under a board
    box(780, 850, 420, 48, "#9fb0bd", 20) +
    box(820, 902, 340, 18, "#fff") +
    box(780, 924, 420, 48, "#9fb0bd", 20) +
    box(740, 976, 500, 34, WOOD) +
    arrow(880, 700, 880, 825) +
    arrow(1100, 700, 1100, 825) +
    label(990, 780, "Towels", 48) +
    cell(330, 530, "1", "Soak") +
    cell(985, 530, "2", "Blend") +
    cell(330, 1120, "3", "Lift and drain") +
    cell(985, 1120, "4", "Press, then dry") +
    stroke("M655 40 V1130 M40 575 H1270", 4, LINE);
  return { width: 1310, height: 1150, body };
}

function fibers(): Diagram {
  const fiber = (x: number, y: number, w: number, fill: string) =>
    stroke(
      `M${x} ${y} C${x + w * 0.3} ${y - w * 0.05} ${x + w * 0.6} ${y + w * 0.05} ${x + w} ${y}`,
      27,
    ) +
    stroke(
      `M${x} ${y} C${x + w * 0.3} ${y - w * 0.05} ${x + w * 0.6} ${y + w * 0.05} ${x + w} ${y}`,
      19,
      fill,
    );
  const body =
    big(60, 90, "Softwood", "start", 64) +
    label(440, 90, "long: stronger paper", 52, "start") +
    [170, 240, 310].map(y => fiber(80, y, 1050, "#c98f5a")).join("") +
    label(605, 400, "about 3 mm", 52) +
    stroke("M60 440 H1190", 4, LINE) +
    big(60, 535, "Hardwood", "start", 64) +
    label(440, 535, "short: smoother paper", 52, "start") +
    [610, 660, 710].map(y => fiber(80, y, 350, "#8a5a3c")).join("") +
    label(480, 680, "about 1 mm", 52, "start");
  return { width: 1250, height: 760, body };
}

export const diagrams = {
  "hand-papermaking-four-steps": byHand,
  "long-and-short-wood-fibers": fibers,
};
