/** Geocaching: the two cache ratings and how GPS finds a place. */
import { type Diagram, INK, text } from "./draw";
import { arrow, box, circle, stroke } from "./shared/shop";

const word = (x: number, y: number, s: string, anchor = "middle") =>
  text(x, y, s, { size: 50, weight: 600, anchor });

function ratings(): Diagram {
  const cell = (x: number, y: number, fill: string, lines: string[]) =>
    `<rect x="${x}" y="${y}" width="500" height="320" fill="${fill}" stroke="${INK}" stroke-width="5"/>` +
    lines
      .map((l, i) => word(x + 250, y + 118 + i * 62 + (3 - lines.length) * 31, l))
      .join("");
  return {
    width: 1240,
    height: 860,
    body:
      cell(200, 20, "#dfe8d0", ["Tiny box, well", "disguised, by a", "flat sidewalk"]) +
      cell(700, 20, "#b4c79b", ["Hard puzzle,", "then a steep,", "rocky climb"]) +
      cell(200, 340, "#f5f7f0", ["Large box in", "plain sight by", "a flat path"]) +
      cell(700, 340, "#dfe8d0", ["Easy to spot, at", "the end of a", "steep trail"]) +
      `<g transform="translate(66 340) rotate(-90)">${text(0, 0, "Difficulty: finding it", { size: 54, weight: 700 })}</g>` +
      text(150, 650, "1", { size: 60, weight: 800 }) +
      text(150, 72, "5", { size: 60, weight: 800 }) +
      arrow(150, 580, 150, 110) +
      text(220, 730, "1", { size: 60, weight: 800 }) +
      text(1180, 730, "5", { size: 60, weight: 800 }) +
      arrow(270, 710, 1120, 710) +
      text(700, 820, "Terrain: getting there", { size: 54, weight: 700 }),
  };
}

function trilateration(): Diagram {
  const you: [number, number] = [620, 640];
  const satellites: [number, number][] = [
    [240, 170],
    [650, 90],
    [1050, 210],
  ];
  const satellite = ([x, y]: [number, number], n: number) =>
    box(x - 96, y - 22, 62, 44, "#7fa8c9") +
    box(x + 34, y - 22, 62, 44, "#7fa8c9") +
    box(x - 34, y - 34, 68, 68, "#dfe4e5") +
    text(x, y + 18, String(n), { size: 52, weight: 800 });
  const arcs = satellites
    .map(([x, y], i) => {
      const r = Math.hypot(you[0] - x, you[1] - y);
      const middle = Math.atan2(you[1] - y, you[0] - x);
      const [a, b] = [middle - 0.5, middle + 0.5];
      const dash = ["", `stroke-dasharray="30 14"`, `stroke-dasharray="8 14"`][i];
      return (
        stroke(
          `M${x + r * Math.cos(a)} ${y + r * Math.sin(a)} A${r} ${r} 0 0 1 ${x + r * Math.cos(b)} ${y + r * Math.sin(b)}`,
          8,
          ["#2f74b5", "#b4472e", "#4f7d33"][i],
          dash,
        ) + stroke(`M${x} ${y + 44} L${you[0]} ${you[1]}`, 3, "#8a9388")
      );
    })
    .join("");
  return {
    width: 1300,
    height: 900,
    body:
      `<path d="M0 760 Q650 520 1300 760 V900 H0 Z" fill="#dce8c8" stroke="${INK}" stroke-width="5"/>` +
      arcs +
      satellites.map((s, i) => satellite(s, i + 1)).join("") +
      circle(you[0], you[1], 22, "#e9b949") +
      word(620, 800, "You: where the") +
      word(620, 860, "distances meet"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "difficulty-and-terrain": ratings,
  "gps-three-distances": trilateration,
};
