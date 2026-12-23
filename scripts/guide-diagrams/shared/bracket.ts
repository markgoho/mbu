/** One L-shaped bracket, so every view of it is the same part. */
import { shape, stroke } from "./shop";

/** Width, depth and height, and how thick the base and the leg are. */
const { w, d, h, base, leg } = { w: 4, d: 2, h: 3, base: 1, leg: 1 };

/** Front, top or right side view with its lower-left corner at x, y. */
export function view(
  which: "front" | "top" | "side",
  x: number,
  y: number,
  unit: number,
): string {
  const u = (n: number) => n * unit;
  if (which === "front")
    return shape(
      `M${x} ${y} V${y - u(h)} H${x + u(leg)} V${y - u(base)} H${x + u(w)} V${y} Z`,
      "#d6e2e8",
    );
  if (which === "top")
    return (
      shape(`M${x} ${y} V${y - u(d)} H${x + u(w)} V${y} Z`, "#f3f7f9") +
      stroke(`M${x + u(leg)} ${y} v${-u(d)}`, 5)
    );
  return (
    shape(`M${x} ${y} V${y - u(h)} H${x + u(d)} V${y} Z`, "#b9c8d0") +
    stroke(`M${x} ${y - u(base)} h${u(d)}`, 5)
  );
}

/** The bracket in isometric, seen from the front, right and top. */
export function pictorial(x: number, y: number, unit: number): string {
  // px runs along the front, py runs back and pz runs up.
  const p = (px: number, py: number, pz: number) => {
    const c = Math.cos(Math.PI / 6);
    return `${(x + (px * c + py * c) * unit).toFixed(1)} ${(y + (px * 0.5 - py * 0.5 - pz) * unit).toFixed(1)}`;
  };
  const face = (fill: string, ...points: [number, number, number][]) =>
    shape(`M${points.map(q => p(...q)).join(" L")} Z`, fill);
  return (
    face("#f3f7f9", [0, 0, h], [leg, 0, h], [leg, d, h], [0, d, h]) +
    face("#b9c8d0", [leg, 0, base], [leg, d, base], [leg, d, h], [leg, 0, h]) +
    face("#f3f7f9", [leg, 0, base], [w, 0, base], [w, d, base], [leg, d, base]) +
    face("#b9c8d0", [w, 0, 0], [w, d, 0], [w, d, base], [w, 0, base]) +
    face(
      "#d6e2e8",
      [0, 0, 0],
      [w, 0, 0],
      [w, 0, base],
      [leg, 0, base],
      [leg, 0, h],
      [0, 0, h],
    )
  );
}
