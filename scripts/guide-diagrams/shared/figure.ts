/** Simple outline people, ropes and arrows for the diagrams. */
import { ARROW, INK, text } from "../draw";

export type Point = [number, number];

export const SKIN = "#e8c39e";
export const SHIRT = "#dfe6d3";
export const PANTS = "#9fb0bd";
export const ROPE = "#2b6cb0";
export const GEAR = "#e9b949";

const d = (points: Point[]) => "M" + points.map(p => p.join(" ")).join(" L");

/** A thick outlined line: an arm, a leg, a torso or a strap. */
export const limb = (points: Point[], width: number, fill = SHIRT) =>
  `<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${d(points)}" stroke="${INK}" stroke-width="${width + 8}"/><path d="${d(points)}" stroke="${fill}" stroke-width="${width}"/></g>`;

export const dot = (p: Point, r: number, fill = SKIN) =>
  `<circle cx="${p[0]}" cy="${p[1]}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="4"/>`;

export const rope = (path: string, color = ROPE, width = 11) =>
  `<path d="${path}" fill="none" stroke="#fff" stroke-width="${width + 6}" stroke-linecap="round"/><path d="${path}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;

export const arrow = (path: string, width = 13) =>
  `<path d="${path}" fill="none" stroke="#fff" stroke-width="${width + 7}"/><path d="${path}" fill="none" stroke="${ARROW}" stroke-width="${width}" marker-end="url(#head)"/>`;

/** The joint between two bones, bent to one side of the line from a to b. */
export function joint(
  a: Point,
  b: Point,
  l1: number,
  l2: number,
  side: 1 | -1,
): Point {
  const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
  const dist = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.01);
  const along = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
  const off = Math.sqrt(Math.max(0, l1 * l1 - along * along)) * side;
  const [ux, uy] = [dx / Math.hypot(dx, dy), dy / Math.hypot(dx, dy)];
  return [a[0] + ux * along - uy * off, a[1] + uy * along + ux * off];
}

/** A two-part arm or leg that ends in a hand or shoe. */
export const reach = (
  a: Point,
  b: Point,
  l1: number,
  l2: number,
  side: 1 | -1,
  width: number,
  fill: string,
) => limb([a, joint(a, b, l1, l2, side), b], width, fill);

/** A head in a helmet, seen from the side. face = 1 looks right. */
export const helmetHead = (c: Point, r: number, face: 1 | -1, tilt = 0) =>
  `<g transform="translate(${c[0]} ${c[1]}) scale(${face} 1) rotate(${tilt})">
    <circle r="${r}" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
    <path d="M${r} 0 l${r * 0.24} ${r * 0.22} l${-r * 0.28} ${r * 0.08}" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
    <path d="M${-r * 0.35} ${-r * 0.2} L${-r * 0.05} ${r * 0.55} L${r * 0.5} ${r * 0.88}" fill="none" stroke="${INK}" stroke-width="5"/>
    <path d="M${-r * 1.2} ${-r * 0.12} A${r * 1.2} ${r * 1.15} 0 0 1 ${r * 1.2} ${-r * 0.22} Z" fill="${GEAR}" stroke="${INK}" stroke-width="4"/>
    <circle cx="${r * 0.6}" cy="${r * 0.12}" r="${r * 0.09}" fill="${INK}"/>
  </g>`;

export const label = (
  x: number,
  y: number,
  s: string,
  size = 46,
  anchor = "middle",
  weight = 600,
) =>
  `<g paint-order="stroke" stroke="#fff" stroke-width="12" stroke-linejoin="round">${text(x, y, s, { size, anchor, weight })}</g>`;

export const pointer = (x1: number, y1: number, x2: number, y2: number) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="10"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="4"/><circle cx="${x2}" cy="${y2}" r="7" fill="${INK}"/>`;

export const at = (x: number, y: number, body: string, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;

/** A head seen from the side, facing left, for showing how a helmet fits. */
export const profile = (helmet: string) =>
  `<path d="M95 330 L95 215 C140 180 160 120 155 50 C150 -60 80 -120 -20 -120 C-110 -120 -165 -60 -165 15 C-165 35 -160 50 -165 65 L-205 125 C-207 135 -195 140 -180 140 C-185 155 -188 160 -178 170 C-188 182 -180 190 -172 196 C-178 225 -160 240 -130 240 L-60 235 L-60 330" fill="${SKIN}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
  <path d="M-165 45 Q-140 28 -108 40" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>
  <ellipse cx="-133" cy="72" rx="12" ry="9" fill="${INK}"/>
  <path d="M-178 170 L-140 172" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="30" cy="95" rx="24" ry="38" fill="${SKIN}" stroke="${INK}" stroke-width="6"/>
  ${helmet}`;
