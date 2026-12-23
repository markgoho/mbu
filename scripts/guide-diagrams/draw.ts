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
