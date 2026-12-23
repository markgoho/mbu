/** Collections: one well-labeled piece in a display. */
import { type Diagram, INK, text } from "./draw";
import { box, shape, stroke } from "./shared/shop";

function label(): Diagram {
  const line = (y: number, s: string, weight = 500, size = 52) =>
    text(620, y, s, { size, weight, anchor: "start" });
  const crystal = (x: number, y: number, w: number, h: number, turn: number) =>
    `<g transform="translate(${x} ${y}) rotate(${turn})">${shape(`M${-w} 0 V${-h} L0 ${-h - w * 1.6} L${w} ${-h} V0 Z`, "#e4eef4")}${stroke(`M${-w * 0.3} 0 V${-h} L0 ${-h - w * 1.6} M${-w} ${-h} L${-w * 0.3} ${-h} L${w} ${-h}`, 4)}</g>`;
  return {
    width: 1300,
    height: 700,
    body:
      stroke("M20 620 H1280", 7, INK) +
      box(90, 540, 420, 80, "#cdb489") +
      crystal(210, 540, 44, 170, -24) +
      crystal(400, 540, 40, 150, 26) +
      crystal(300, 540, 58, 270, 0) +
      box(580, 140, 660, 420, "#fff", 10) +
      line(226, "Quartz", 800, 72) +
      line(310, "Mount Ida, Arkansas") +
      line(384, "Found June 2025") +
      line(458, "Hard enough to") +
      line(520, "scratch glass"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "quartz-with-label": label,
};
