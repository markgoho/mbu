/** Shapes the nature badges share: ground, trees, leaves and labels. */
import { INK, text } from "../draw";

export const SOIL = "#b98d5e";
export const DUFF = "#6b4a30";
export const GRASS = "#b9cf95";
export const LEAF = "#7fa35a";
export const BARK = "#8a6a4a";
export const CHAR = "#4c4843";
export const FLAME = "#e8762c";

export const big = (
  x: number,
  y: number,
  s: string,
  anchor = "middle",
  size = 50,
  fill = INK,
) => text(x, y, s, { size, weight: 700, anchor, fill });

export const path = (d: string, fill: string, width = 5, extra = "") =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;

export const stroke = (d: string, color: string, width: number, extra = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;

/** A line from a label to the thing it names, with a dot on the thing. */
export const lead = (...points: [number, number][]) => {
  const d = "M" + points.map(p => p.join(" ")).join(" L");
  const [x, y] = points.at(-1)!;
  return `${stroke(d, "#fff", 11)}${stroke(d, INK, 5)}<circle cx="${x}" cy="${y}" r="10" fill="${INK}" stroke="#fff" stroke-width="3"/>`;
};

export const move = (x: number, y: number, body: string, scale = 1, turn = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">${body}</g>`;

export const flame = (x: number, y: number, s = 1) =>
  move(
    x,
    y,
    path(
      "M-26 0 C-52 -40 -22 -58 -20 -100 C6 -84 4 -62 14 -52 C22 -64 22 -74 18 -86 C52 -54 48 -20 26 0 Z",
      FLAME,
      4,
    ) +
      `<path d="M-10 -3 C-22 -24 -4 -36 0 -52 C18 -32 18 -14 8 -3 Z" fill="#f7d057"/>`,
    s,
  );

/** A broadleaf tree standing at (x, y), h tall. */
export const tree = (x: number, y: number, h: number, w = h * 0.5) => {
  const t = h * 0.045;
  const c = y - h + w * 0.55;
  return (
    path(
      `M${x - t} ${y} L${x - t * 0.7} ${c} H${x + t * 0.7} L${x + t} ${y} Z`,
      BARK,
    ) +
    path(
      `M${x - w * 0.42} ${c + w * 0.32} C${x - w * 0.7} ${c + w * 0.1} ${x - w * 0.5} ${c - w * 0.3} ${x - w * 0.25} ${c - w * 0.28} C${x - w * 0.15} ${c - w * 0.62} ${x + w * 0.2} ${c - w * 0.62} ${x + w * 0.26} ${c - w * 0.28} C${x + w * 0.55} ${c - w * 0.3} ${x + w * 0.68} ${c + w * 0.1} ${x + w * 0.42} ${c + w * 0.32} Q${x} ${c + w * 0.5} ${x - w * 0.42} ${c + w * 0.32} Z`,
      LEAF,
    )
  );
};

/** A leaf whose stalk starts at the origin and which points up. */
export const leaf = (
  edge: "smooth" | "toothed" | "lobed",
  length = 170,
  fill = LEAF,
) => {
  const w = length * 0.27;
  const top = -length;
  const base = -length * 0.18;
  let right: string;
  let left: string;
  if (edge === "smooth") {
    right = `C${w * 1.35} ${base - 20} ${w * 1.1} ${top * 0.72} 0 ${top}`;
    left = `C${-w * 1.1} ${top * 0.72} ${-w * 1.35} ${base - 20} 0 ${base}`;
  } else if (edge === "toothed") {
    const n = 8;
    const at = (i: number) => {
      const t = i / n;
      return [
        w * 1.05 * Math.sin(Math.PI * Math.pow(t, 0.8)),
        base + (top - base) * t,
      ];
    };
    let r = "";
    let l = "";
    for (let i = 1; i <= n; i++) {
      const [x, y] = at(i);
      const [px, py] = at(i - 0.55);
      const [qx, qy] = at(i - 0.95);
      r +=
        i === n
          ? ` L0 ${top}`
          : ` L${qx + 3} ${qy} L${px + w * 0.22} ${py - 6} L${x} ${y}`;
    }
    for (let i = n; i >= 1; i--) {
      const [px, py] = at(i - 0.55);
      const [qx, qy] = at(i - 0.95);
      l +=
        i === n
          ? ` L${-qx - 3} ${qy}`
          : ` L${-px - w * 0.22} ${py - 6} L${-qx - 3} ${qy}`;
    }
    right = r;
    left = l + ` L0 ${base}`;
  } else {
    const s = length / 170;
    const half = [
      [22, -52],
      [46, -62],
      [40, -80],
      [18, -84],
      [54, -104],
      [60, -118],
      [44, -128],
      [18, -122],
      [36, -146],
      [32, -160],
      [12, -156],
      [0, -172],
    ] as const;
    const smooth = (
      points: readonly (readonly [number, number])[],
      m: number,
    ) =>
      points
        .map((p, i) => {
          const q = points[i + 1];
          if (!q) return `L${p[0] * m * s} ${p[1] * s}`;
          return `Q${p[0] * m * s} ${p[1] * s} ${((p[0] + q[0]) / 2) * m * s} ${((p[1] + q[1]) / 2) * s}`;
        })
        .join(" ");
    right = smooth(half, 1);
    left = smooth([...half].reverse().slice(1), -1) + ` L0 ${base}`;
  }
  return `${path(`M0 ${base} ${right} ${left} Z`, fill, 4)}${stroke(`M0 0 V${top * 0.86}`, INK, 4)}`;
};

/** Soft, repeatable unevenness for rings and rough edges. */
export const wobble = (angle: number, seed = 0) =>
  0.5 * Math.sin(3 * angle + seed) +
  0.3 * Math.sin(5 * angle + 1.7 * seed + 1) +
  0.2 * Math.sin(8 * angle + 2.3 * seed);
