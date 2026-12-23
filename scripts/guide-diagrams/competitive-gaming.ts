/** Competitive Gaming: the parts inside a desktop computer. */
import { type Diagram, INK, text } from "./draw";
import { box, circle, stroke } from "./shared/shop";

function pcParts(): Diagram {
  const fan = (x: number, y: number, r: number) =>
    circle(x, y, r, "#dfe4e5") +
    [0, 72, 144, 216, 288]
      .map(
        a =>
          `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 0 Q${r * 0.5} ${-r * 0.7} 0 ${-r * 0.86} Q${-r * 0.15} ${-r * 0.4} 0 0 Z" fill="#7d868a"/>`,
      )
      .join("") +
    circle(x, y, r * 0.2, INK);
  const name = (
    x: number,
    y: number,
    lines: string[],
    anchor: string,
    [tx, ty]: [number, number],
  ) => {
    const from = anchor === "end" ? x + 12 : x - 12;
    return (
      `<path d="M${from} ${y - 16} L${tx} ${ty}" stroke="#fff" stroke-width="11"/><path d="M${from} ${y - 16} L${tx} ${ty}" stroke="${INK}" stroke-width="4"/><circle cx="${tx}" cy="${ty}" r="9" fill="${INK}"/>` +
      lines
        .map((l, i) => text(x, y + i * 54, l, { size: 50, weight: 600, anchor }))
        .join("")
    );
  };
  return {
    width: 1400,
    height: 1120,
    body:
      box(360, 30, 680, 1050, "#f5f3ec", 16) +
      // Motherboard with its parts.
      box(440, 80, 440, 640, "#7fa55a") +
      box(560, 170, 180, 180, "#aab2b5") +
      fan(650, 260, 78) +
      [782, 826].map(x => box(x, 130, 18, 250, "#2f74b5")).join("") +
      box(500, 440, 160, 34, "#e9b949") +
      // Graphics card across the board.
      box(384, 510, 520, 120, "#51626f", 8) +
      fan(500, 570, 48) +
      fan(640, 570, 48) +
      fan(780, 570, 48) +
      // Rear and front fans.
      box(372, 190, 44, 150, "#dfe4e5") +
      box(966, 180, 48, 170, "#dfe4e5") +
      box(966, 400, 48, 170, "#dfe4e5") +
      // Power supply.
      box(384, 830, 330, 210, "#aab2b5") +
      fan(500, 935, 74) +
      stroke("M714 900 H800 V720", 16) +
      name(330, 130, ["Motherboard"], "end", [470, 120]) +
      name(330, 300, ["CPU, under", "its cooler"], "end", [600, 260]) +
      name(330, 480, ["SSD", "(storage)"], "end", [530, 457]) +
      name(330, 660, ["Graphics", "card (GPU)"], "end", [430, 600]) +
      name(330, 930, ["Power", "supply"], "end", [420, 960]) +
      name(1080, 170, ["RAM"], "start", [845, 200]) +
      name(1080, 380, ["Case fans"], "start", [990, 300]) +
      name(1080, 860, ["Case"], "start", [1038, 780]),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "inside-a-gaming-pc": pcParts,
};
