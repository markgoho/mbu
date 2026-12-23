/** Shapes the shop badges share: Metalwork, Welding, Woodwork, Wood Carving. */
import { ARROW, INK, MUTED, text } from "../draw";

export const STEEL = "#aab2b5";
export const DARK_STEEL = "#7d868a";
export const WOOD = "#cdb489";
export const PALE_WOOD = "#e8d5ad";
export const HOT = "#e8762c";
export const COPPER = "#d98f5c";

export const big = (
  x: number,
  y: number,
  s: string,
  anchor = "middle",
  size = 50,
) => text(x, y, s, { size, weight: 700, anchor });

export const stroke = (d: string, width: number, color = INK, extra = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;

export const shape = (d: string, fill: string, width = 5) =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${width}" stroke-linejoin="round"/>`;

export const box = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  r = 0,
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${INK}" stroke-width="5"/>`;

export const circle = (x: number, y: number, r: number, fill: string) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="5"/>`;

/** A drawing moved to a point and turned, in degrees clockwise. */
export const at = (x: number, y: number, turn: number, body: string) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})">${body}</g>`;

export const arrow = (x1: number, y1: number, x2: number, y2: number) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ARROW}" stroke-width="13" marker-end="url(#head)"/>`;

export const curvedArrow = (d: string) =>
  stroke(d, 13, ARROW, `marker-end="url(#head)"`);

export const dashed = (d: string, color = MUTED, width = 5) =>
  stroke(d, width, color, `stroke-dasharray="14 13"`);

/** An outlined bar, wire or hose. `d` is its center line. */
export const bar = (d: string, width: number, fill: string) =>
  `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width + 9}" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${width}" stroke-linejoin="round"/>`;

export const divider = (x1: number, y1: number, x2: number, y2: number) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#d9dcd3" stroke-width="5"/>`;

/** A dimension line with a tick at each end. Its label is drawn apart. */
export function size(x1: number, y1: number, x2: number, y2: number): string {
  const length = Math.hypot(x2 - x1, y2 - y1);
  const nx = (-(y2 - y1) / length) * 16;
  const ny = ((x2 - x1) / length) * 16;
  return stroke(
    `M${x1} ${y1} L${x2} ${y2} M${x1 - nx} ${y1 - ny} L${x1 + nx} ${y1 + ny} M${x2 - nx} ${y2 - ny} L${x2 + nx} ${y2 + ny}`,
    4,
    MUTED,
  );
}
