/** Plain side-view people for exercise and sports diagrams. */
import { INK } from "../draw";
import { limb, SKIN, type Point } from "./figure";

export const TOP = "#8fb0cc";
export const SHORTS = "#51626f";
export const SHOE = "#f4f1e6";
const HAIR = "#3a2c25";

/** A head from the side. face = 1 looks right; tilt turns it clockwise. */
export const head = (
  [x, y]: Point,
  r: number,
  face: 1 | -1 = 1,
  tilt = 0,
) => `<g transform="translate(${x} ${y}) rotate(${tilt}) scale(${face} 1)">
  <circle r="${r}" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
  <path d="M${r} -2 l${r * 0.22} ${r * 0.24} l${-r * 0.26} ${r * 0.06}" fill="${SKIN}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <path d="M${r * 0.72} ${-r * 0.7} A${r} ${r} 0 1 0 ${-r * 0.55} ${r * 0.84} Q${-r * 0.1} ${r * 0.1} ${-r * 0.1} ${-r * 0.3} Q${r * 0.4} ${-r * 0.3} ${r * 0.72} ${-r * 0.7} Z" fill="${HAIR}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
  <circle cx="${r * 0.62}" cy="${-r * 0.02}" r="${r * 0.09}" fill="${INK}"/></g>`;

/** A head from the front. */
export const face = ([x, y]: Point, r: number) =>
  `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${SKIN}" stroke="${INK}" stroke-width="4"/><path d="M${-r} -2 A${r} ${r} 0 0 1 ${r} -2 Q${r * 0.5} ${-r * 0.55} 0 ${-r * 0.5} Q${-r * 0.5} ${-r * 0.55} ${-r} -2 Z" fill="${HAIR}" stroke="${INK}" stroke-width="4"/><circle cx="${-r * 0.35}" cy="${r * 0.08}" r="${r * 0.09}" fill="${INK}"/><circle cx="${r * 0.35}" cy="${r * 0.08}" r="${r * 0.09}" fill="${INK}"/><path d="M${-r * 0.3} ${r * 0.45} Q0 ${r * 0.62} ${r * 0.3} ${r * 0.45}" fill="none" stroke="${INK}" stroke-width="4"/></g>`;

/** Hip, knee, ankle and toe: a bare leg in shorts and a shoe. */
export const leg = (hip: Point, knee: Point, ankle: Point, toe: Point) => {
  const mid: Point = [
    hip[0] + (knee[0] - hip[0]) * 0.62,
    hip[1] + (knee[1] - hip[1]) * 0.62,
  ];
  return (
    limb([hip, knee, ankle], 30, SKIN) +
    limb([ankle, toe], 20, SHOE) +
    limb([hip, mid], 38, SHORTS)
  );
};

/** Shoulder, elbow and hand: a bare arm in a short sleeve. */
export const arm = (shoulder: Point, elbow: Point, hand: Point) => {
  const mid: Point = [
    shoulder[0] + (elbow[0] - shoulder[0]) * 0.45,
    shoulder[1] + (elbow[1] - shoulder[1]) * 0.45,
  ];
  return (
    limb([shoulder, elbow, hand], 22, SKIN) + limb([shoulder, mid], 27, TOP)
  );
};

export const torso = (shoulder: Point, hip: Point) =>
  limb([hip, shoulder], 54, TOP);

export const neck = (shoulder: Point, headAt: Point) =>
  limb([shoulder, headAt], 20, SKIN);

export const floor = (x1: number, x2: number, y: number) =>
  `<line x1="${x1}" y1="${y}" x2="${x2}" y2="${y}" stroke="${INK}" stroke-width="5"/>`;
