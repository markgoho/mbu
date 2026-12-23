/** What every badge's diagrams share: colors, text and lines. */
export type Diagram = { width: number; height: number; body: string };

export const INK = "#1f2520";
export const MUTED = "#565f57";
export const LIGHT = "#f2efe2";
export const DARK = "#9aa77c";
export const MARK = "#e9b949";
export const ARROW = "#b4472e";
export const LINE = "#8a9388";

export const text = (
  x: number,
  y: number,
  s: string,
  o: { size?: number; weight?: number; anchor?: string; fill?: string } = {},
) =>
  `<text x="${x}" y="${y}" font-size="${o.size ?? 34}" font-weight="${o.weight ?? 500}" text-anchor="${o.anchor ?? "middle"}" fill="${o.fill ?? INK}">${s.replace(/&/g, "&amp;").replace(/</g, "&lt;")}</text>`;

export const line = (x1: number, y1: number, x2: number, y2: number, o = "") =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="3" ${o}/>`;

// Simple outline people: every limb is a thick line with an ink edge.
export const SKIN = "#d9a77f";
export const SHIRT = "#8fb0cc";
export const PANTS = "#6d7f8e";
export const WATER = "#cfe6f2";

type Point = readonly [number, number];

/** An arm, a leg or a body: a thick line through the points. */
export const limb = (points: Point[], width: number, fill: string) => {
  const d = "M" + points.map(p => p.join(" ")).join(" L");
  const stroke = (color: string, w: number) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  return stroke(INK, width + 7) + stroke(fill, width);
};

/** Limbs that join without an ink line between them. */
export const limbs = (...parts: [Point[], number, string][]) => {
  const d = (points: Point[]) => "M" + points.map(p => p.join(" ")).join(" L");
  const all = (color: (fill: string) => string, extra: number) =>
    parts
      .map(
        ([points, width, fill]) =>
          `<path d="${d(points)}" fill="none" stroke="${color(fill)}" stroke-width="${width + extra}" stroke-linecap="round" stroke-linejoin="round"/>`,
      )
      .join("");
  return all(() => INK, 7) + all(fill => fill, 0);
};

export const shape = (d: string, fill: string, o = "") =>
  `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="4" stroke-linejoin="round" ${o}/>`;

export const arrow = (
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  width = 12,
  o = "",
) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ARROW}" stroke-width="${width}" marker-end="url(#head)" ${o}/>`;
