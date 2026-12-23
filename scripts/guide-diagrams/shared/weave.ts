/** Over-and-under drawings where a rule, not a hand, decides each crossing. */
import { INK } from "../draw";

type Weave = {
  x: number;
  y: number;
  /** Upright strands: number, spacing and width. */
  stakes: number;
  gap: number;
  width: number;
  /** Strands across: number, spacing and width. */
  rows: number;
  rowGap: number;
  rowWidth: number;
  /** True when the strand across passes over the upright one. */
  over: (row: number, stake: number) => boolean;
  stakeFill: string;
  rowFill: string | ((row: number) => string);
  /** How far the strands stick out past the weave. */
  tail?: number;
};

const strip = (x: number, y: number, w: number, h: number, fill: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;

export function weave(o: Weave): string {
  const tail = o.tail ?? 40;
  const wide = (o.stakes - 1) * o.gap + o.width;
  const tall = (o.rows - 1) * o.rowGap + o.rowWidth;
  const edge = 4;
  const upright = (x: number, y: number, h: number) =>
    strip(x - edge, y, o.width + edge * 2, h, INK) +
    strip(x, y, o.width, h, o.stakeFill);
  let out = "";
  for (let s = 0; s < o.stakes; s++)
    out += upright(o.x + s * o.gap, o.y - tail, tall + tail * 2);
  for (let r = 0; r < o.rows; r++) {
    const y = o.y + r * o.rowGap;
    const fill = typeof o.rowFill === "string" ? o.rowFill : o.rowFill(r);
    out +=
      strip(o.x - tail, y - edge, wide + tail * 2, o.rowWidth + edge * 2, INK) +
      strip(o.x - tail, y, wide + tail * 2, o.rowWidth, fill);
    for (let s = 0; s < o.stakes; s++)
      if (!o.over(r, s))
        out += upright(
          o.x + s * o.gap,
          y - edge - 1,
          o.rowWidth + edge * 2 + 2,
        );
  }
  return out;
}

export const plain = (row: number, stake: number) => (row + stake) % 2 === 0;
/** Over two, under two, one stake further along on every row. */
export const twill = (row: number, stake: number) =>
  Math.floor((stake + row) / 2) % 2 === 0;
