/** Isometric boxes: x runs down to the right, y down to the left, z up. */
import { INK } from "../draw";

export type Solid = (
  x: [number, number],
  y: [number, number],
  z: [number, number],
  fill: [string, string, string],
) => string;

/** A drawing scale and origin, with the point and box functions for it. */
export function isometric(ox: number, oy: number, unit: number) {
  const point = (x: number, y: number, z: number): [number, number] => [
    ox + (x - y) * Math.cos(Math.PI / 6) * unit,
    oy + (x + y) * 0.5 * unit - z * unit,
  ];
  const face = (fill: string, points: [number, number, number][]) =>
    `<path d="M${points
      .map(p =>
        point(...p)
          .map(n => n.toFixed(1))
          .join(" "),
      )
      .join(
        " L",
      )} Z" fill="${fill}" stroke="${INK}" stroke-width="3.5" stroke-linejoin="round"/>`;
  /** The three sides you can see: top, right (x) and left (y). */
  const solid: Solid = ([x1, x2], [y1, y2], [z1, z2], [top, right, left]) =>
    face(top, [
      [x1, y1, z2],
      [x2, y1, z2],
      [x2, y2, z2],
      [x1, y2, z2],
    ]) +
    face(right, [
      [x2, y1, z1],
      [x2, y2, z1],
      [x2, y2, z2],
      [x2, y1, z2],
    ]) +
    face(left, [
      [x1, y2, z1],
      [x2, y2, z1],
      [x2, y2, z2],
      [x1, y2, z2],
    ]);
  return { point, face, solid };
}
