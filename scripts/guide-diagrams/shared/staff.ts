/** A treble staff that places each note by its name, so none is guessed. */
import { INK, text } from "../draw";
import { stroke } from "./shop";

export const GAP = 40;
const STEPS = "CDEFGAB";

/** Lines and spaces above the bottom line, which is E4. */
const step = (note: string) =>
  STEPS.indexOf(note[0]!) + 7 * Number(note[1]) - (STEPS.indexOf("E") + 7 * 4);

export const noteY = (note: string, top: number) =>
  top + 4 * GAP - (step(note) * GAP) / 2;

export const staff = (x1: number, x2: number, top: number) =>
  Array.from({ length: 5 }, (_, i) =>
    stroke(`M${x1} ${top + i * GAP} H${x2}`, 4),
  ).join("") +
  `<text x="${x1 + 12}" y="${top + 3 * GAP + 1}" font-size="162" font-family="FreeSerif" fill="${INK}">\u{1D11E}</text>`;

export const barLine = (x: number, top: number) =>
  stroke(`M${x} ${top} V${top + 4 * GAP}`, 5);

/** A note of 1, 2 or 4 beats. Stems go up below the middle line. */
export function note(
  x: number,
  name: string,
  beats: 1 | 2 | 4,
  top: number,
): string {
  const y = noteY(name, top);
  const open = beats > 1;
  const up = step(name) < 4;
  const ledger = name === "C4" ? stroke(`M${x - 42} ${y} H${x + 42}`, 4) : "";
  const stem =
    beats === 4
      ? ""
      : stroke(
          up
            ? `M${x + 22} ${y - 6} V${y - 128}`
            : `M${x - 22} ${y + 6} V${y + 128}`,
          5,
        );
  return (
    ledger +
    stem +
    `<ellipse cx="${x}" cy="${y}" rx="${beats === 4 ? 27 : 23}" ry="17" transform="rotate(${beats === 4 ? 0 : -20} ${x} ${y})" fill="${open ? "#fff" : INK}" stroke="${INK}" stroke-width="${open ? 7 : 4}"/>`
  );
}

export const time = (x: number, top: number, a: string, b: string) =>
  text(x, top + 2 * GAP - 6, a, { size: 104, weight: 800 }) +
  text(x, top + 4 * GAP - 4, b, { size: 104, weight: 800 });
