import { INK, type Diagram } from "./draw";
import {
  arrow,
  at,
  label,
  liftTest,
  limb,
  paddlerTop,
  SAND,
  SKIN,
  WATER,
  WOOD,
  type Point,
} from "./shared/water";

/**
 * A rowboat from above, bow up, 300 long. The rower faces the stern. `left`
 * and `right` are how far each blade is ahead of the oarlock.
 */
function rowboat(left = 0, right = 0): string {
  const oar = (s: 1 | -1, ahead: number) => {
    const lock: Point = [s * 57, 18];
    const blade: Point = [s * 190, 18 - ahead];
    const slope = (blade[1] - lock[1]) / (blade[0] - lock[0]);
    const hand: Point = [s * 14, lock[1] + slope * (s * 14 - lock[0])];
    const shaft = (width: number, color: string) =>
      `<line x1="${hand[0]}" y1="${hand[1]}" x2="${blade[0]}" y2="${blade[1]}" stroke="${color}" stroke-width="${width}" stroke-linecap="round"/>`;
    return (
      shaft(14, INK) +
      shaft(7, WOOD) +
      `<ellipse cx="${blade[0]}" cy="${blade[1]}" rx="34" ry="11" transform="rotate(${(Math.atan(slope) * 180) / Math.PI} ${blade[0]} ${blade[1]})" fill="${WOOD}" stroke="${INK}" stroke-width="5"/>` +
      `<circle cx="${lock[0]}" cy="${lock[1]}" r="8" fill="${INK}"/>` +
      limb([[s * 24, -26], hand], 13, SKIN)
    );
  };
  return (
    `<path d="M0 -150 C44 -110 64 -30 60 40 Q58 100 44 142 H-44 Q-58 100 -60 40 C-64 -30 -44 -110 0 -150 Z" fill="#5f9a63" stroke="${INK}" stroke-width="6"/><path d="M0 -128 C34 -92 50 -24 47 40 Q45 92 34 128 H-34 Q-45 92 -47 40 C-50 -24 -34 -92 0 -128 Z" fill="#f4efe2" stroke="${INK}" stroke-width="4"/>` +
    [-88, -30, 98]
      .map(
        y =>
          `<rect x="${y === -88 ? -26 : -40}" y="${y - 12}" width="${y === -88 ? 52 : 80}" height="24" fill="${WOOD}" stroke="${INK}" stroke-width="4"/>`,
      )
      .join("") +
    at(0, -30, paddlerTop(), 180) +
    oar(-1, left) +
    oar(1, right)
  );
}

function pivot(): Diagram {
  const body =
    `<rect width="1100" height="860" fill="${WATER}"/>` +
    at(550, 460, rowboat(70, -70), 0, 1.5) +
    // the port blade goes toward the stern, the starboard blade toward the bow
    arrow("M225 420 V600", 18) +
    arrow("M875 560 V380", 18) +
    arrow("M420 190 Q560 80 730 190", 18) +
    label(225, 330, "Pull", { size: 60, weight: 700 }) +
    label(875, 690, "Push", { size: 60, weight: 700 }) +
    label(550, 85, "Bow", { size: 60, weight: 700 }) +
    label(550, 760, "Stern", { size: 60, weight: 700 });
  return { width: 1100, height: 860, body };
}

function sternTow(): Diagram {
  const w = 1200;
  const h = 480;
  const sx = 190;
  const swimmer = (x: number, hands: Point[], turn = 0) =>
    at(x, 300, paddlerTop({ hands }), turn);
  const panel = (i: number, name: string, body: string) =>
    at(
      0,
      i * h,
      `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" fill="${WATER}"/><path d="M1090 8 H${w - 8} V${h - 8} H1050 Q1120 240 1090 8 Z" fill="${SAND}" stroke="${INK}" stroke-width="5"/>` +
        label(36, 74, name, { anchor: "start", size: 54, weight: 700 }) +
        body,
    );
  const body =
    panel(
      0,
      "1. Row toward the swimmer",
      swimmer(
        sx,
        [
          [-30, -40],
          [30, -40],
        ],
        90,
      ) +
        at(720, 300, rowboat(), -90, 0.74) +
        arrow("M560 300 H440", 16),
    ) +
    panel(
      1,
      "2. Turn the stern to them",
      swimmer(
        sx,
        [
          [-30, -40],
          [30, -40],
        ],
        90,
      ) +
        at(560, 300, rowboat(60, -60), 90, 0.74) +
        arrow("M706 190 Q790 230 786 330", 16),
    ) +
    panel(
      2,
      "3. They hold on. Row to shore",
      swimmer(
        sx + 180,
        [
          [-14, -58],
          [14, -58],
        ],
        90,
      ) +
        at(530, 300, rowboat(), 90, 0.74) +
        arrow("M700 300 H880", 16),
    );
  return { width: w, height: h * 3, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "rowboat-pivot-drawn": pivot,
  "stern-tow-drawn": sternTow,
  "rowing-life-jacket-lift-test": liftTest,
};
