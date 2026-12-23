import { INK, type Diagram } from "./draw";
import {
  arrow,
  at,
  figureEight,
  kayakTop,
  label,
  limb,
  paddlerTop,
  SKIN,
  WATER,
  WOOD,
  type Point,
} from "./shared/water";

/** Six strokes on the right side, bow up. Blade paths follow the pamphlet. */
function strokes(): Diagram {
  const w = 420;
  const h = 610;
  const seat = 20;
  type Stroke = [
    name: string,
    result: string,
    start: Point,
    startAngle: number,
    end: Point,
    endAngle: number,
    path: string,
  ];
  const list: Stroke[] = [
    ["Forward", "Boat goes ahead", [76, -82], 0, [76, 40], 0, "M76 -66 V14"],
    ["Back", "Boat backs up", [76, 40], 0, [76, -82], 0, "M76 24 V-56"],
    ["Draw", "Boat moves right", [166, 20], 90, [64, 20], 90, "M160 58 H78"],
    [
      "Forward sweep",
      "Bow turns left",
      [54, -96],
      -60,
      [44, 160],
      60,
      "M72 -92 C196 -70 200 140 80 158",
    ],
    [
      "Reverse sweep",
      "Bow turns right",
      [44, 160],
      60,
      [54, -96],
      -60,
      "M64 158 C200 140 196 -70 90 -90",
    ],
    [
      "Stern draw",
      "Stern moves right",
      [160, 62],
      20,
      [48, 156],
      65,
      "M154 80 Q138 136 84 152",
    ],
  ];
  const body = list
    .map(([name, result, start, startAngle, end, endAngle, path], i) => {
      const [bx, by] = start;
      const lap = seat - 22;
      const len = Math.hypot(bx, by - lap);
      // a point on the straight shaft, `d` from the lap toward the water
      const on = (d: number): Point => [
        (bx / len) * d,
        lap + ((by - lap) / len) * d,
      ];
      // In a draw the shaft is nearly upright, so from above it looks short and
      // both hands are out over the water.
      const upright = name === "Draw";
      const far = upright ? on(104) : on(-100);
      const blade = ([x, y]: Point, angle: number, ghost = false) =>
        `<ellipse cx="${x}" cy="${y}" rx="29" ry="9" transform="rotate(${angle} ${x} ${y})" fill="${ghost ? "none" : WOOD}" stroke="${INK}" stroke-width="4" ${ghost ? 'stroke-dasharray="8 7"' : ""}/>`;
      const shaft = (width: number, stroke: string) =>
        `<line x1="${far[0]}" y1="${far[1]}" x2="${bx}" y2="${by}" stroke="${stroke}" stroke-width="${width}"/>`;
      return at(
        (i % 3) * w + w / 2,
        Math.floor(i / 3) * h,
        `<rect x="${-w / 2 + 8}" y="8" width="${w - 16}" height="${h - 16}" rx="18" fill="${WATER}"/>` +
          label(0, 64, name, { size: 48, weight: 700 }) +
          label(0, 116, result, { size: 44 }) +
          at(
            -30,
            366,
            kayakTop() +
              at(0, seat, paddlerTop()) +
              shaft(13, INK) +
              shaft(7, "#aab2b5") +
              blade(start, startAngle) +
              blade(far, startAngle + 90) +
              limb([[-24, seat - 6], on(upright ? 116 : -46)], 13, SKIN) +
              limb([[24, seat - 6], on(upright ? 140 : len * 0.5)], 13, SKIN) +
              blade(end, endAngle, true) +
              arrow(path, 11),
          ),
      );
    })
    .join("");
  return { width: w * 3, height: h * 2, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "kayak-strokes-drawn": strokes,
  "kayak-figure-eight-drawn": () =>
    figureEight(kayakTop() + at(0, 20, paddlerTop())),
};
