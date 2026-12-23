/** A bedroom floor plan, 14 by 12 feet inside, for Architecture and Drafting. */
import { INK, text } from "../draw";
import { size, stroke } from "./shop";

const FOOT = 60;
const WALL = 30;

/** The room with its inside corner at 0,0. `dimensions` adds the two sizes and the closet's name. */
export function bedroomPlan(dimensions = true): string {
  const [w, h] = [14 * FOOT, 12 * FOOT];
  const gap = (x: number, y: number, gw: number, gh: number) =>
    `<rect x="${x}" y="${y}" width="${gw}" height="${gh}" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  const closet = 2.5 * FOOT;
  return (
    `<path d="M${-WALL} ${-WALL} H${w + WALL} V${h + WALL} H${-WALL} Z M0 0 V${h} H${w} V0 Z" fill="#c9cec6" fill-rule="evenodd" stroke="${INK}" stroke-width="5"/>` +
    // Closet: a wall beside it and two sliding doors under it.
    `<path d="M${8 * FOOT} 0 V${closet} H${8.8 * FOOT} V${closet - 24} H${8.4 * FOOT} V0 Z M${w} ${closet} H${13.6 * FOOT} V${closet - 24} H${w} Z" fill="#c9cec6" stroke="${INK}" stroke-width="5"/>` +
    stroke(
      `M${8.8 * FOOT} ${closet - 18} H${11.4 * FOOT} M${11 * FOOT} ${closet - 7} H${13.6 * FOOT}`,
      5,
    ) +
    // Two windows, one in the left wall and one in the bottom wall.
    gap(-WALL, 4 * FOOT, WALL, 4 * FOOT) +
    stroke(`M${-WALL / 2} ${4 * FOOT} v${4 * FOOT}`, 4) +
    gap(3 * FOOT, h, 4 * FOOT, WALL) +
    stroke(`M${3 * FOOT} ${h + WALL / 2} h${4 * FOOT}`, 4) +
    // A 3-foot door, hinged at the lower end, swings into the room.
    `<rect x="${w - 3}" y="${7.5 * FOOT}" width="${WALL + 6}" height="${3 * FOOT}" fill="#fff"/>` +
    stroke(
      `M${w} ${7.5 * FOOT} h${WALL} M${w} ${10.5 * FOOT} h${WALL} M${w} ${10.5 * FOOT} h${-3 * FOOT}`,
      5,
    ) +
    stroke(
      `M${w - 3 * FOOT} ${10.5 * FOOT} A${3 * FOOT} ${3 * FOOT} 0 0 1 ${w} ${7.5 * FOOT}`,
      4,
      INK,
      `stroke-dasharray="12 10"`,
    ) +
    (dimensions
      ? text(11.2 * FOOT, 1.35 * FOOT, "Closet", { size: 48 }) +
        size(0, -76, w, -76) +
        text(w / 2, -98, `14'-0"`, { size: 52 }) +
        size(-82, 0, -82, h) +
        `<g transform="translate(-102 ${h / 2}) rotate(-90)">${text(0, 0, `12'-0"`, { size: 52 })}</g>`
      : "")
  );
}
