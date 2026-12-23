/** The 12-part artist's color wheel (red, yellow and blue primaries). */
import { INK, text } from "../draw";

/** Clockwise from the top. Every third step from 0, 4 and 8 is a primary. */
export const HUES = [
  { name: "Yellow", fill: "#f7e017" },
  { name: "Yellow-orange", fill: "#f9b417" },
  { name: "Orange", fill: "#f28a1c" },
  { name: "Red-orange", fill: "#e8562a" },
  { name: "Red", fill: "#d3202e" },
  { name: "Red-violet", fill: "#a3246c" },
  { name: "Violet", fill: "#6f2f8f" },
  { name: "Blue-violet", fill: "#4a3f9f" },
  { name: "Blue", fill: "#1f5fb4" },
  { name: "Blue-green", fill: "#14888f" },
  { name: "Green", fill: "#2f9e44" },
  { name: "Yellow-green", fill: "#a5cb2b" },
] as const;

export const onWheel = (i: number, r: number, c: number): [number, number] => {
  const a = ((i * 30 - 90) * Math.PI) / 180;
  return [c + r * Math.cos(a), c + r * Math.sin(a)];
};

/** A ring of 12 named hues in a square of side 2c. */
export function colorWheel(c: number, outer: number, inner: number): string {
  return HUES.map(({ name, fill }, i) => {
    const [a, b] = [i - 0.5, i + 0.5];
    const p = (at: number, r: number) =>
      onWheel(at, r, c)
        .map(n => n.toFixed(1))
        .join(" ");
    const light = i <= 2 || i === 11;
    const [x, y] = onWheel(i, (outer + inner) / 2 + 6, c);
    const words = name.split(/(?<=-)/);
    const size = words.length > 1 ? 42 : 54;
    const lines = words
      .map((word, n) =>
        text(x, y + 16 + (n - (words.length - 1) / 2) * 44, word, {
          size,
          weight: i % 4 === 0 ? 800 : 600,
          fill: light ? INK : "#fff",
        }),
      )
      .join("");
    return `<path d="M${p(a, outer)} A${outer} ${outer} 0 0 1 ${p(b, outer)} L${p(b, inner)} A${inner} ${inner} 0 0 0 ${p(a, inner)} Z" fill="${fill}" stroke="#fff" stroke-width="7"/>${lines}`;
  }).join("");
}
