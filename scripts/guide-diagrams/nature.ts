import { INK, type Diagram } from "./draw";
import { big, move, path, stroke } from "./shared/field";
import { leafClues } from "./shared/leaves";

const JELLY = "#dcebee";

/** Four things you can find without catching an animal. */
function pondClues(): Diagram {
  const egg = (x: number, y: number, r: number, dot: number) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${JELLY}" stroke="#7d949b" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${dot}" fill="${INK}"/>`;
  const cluster = (R: number, step: number, r: number, dot: number) => {
    let e = "";
    for (let row = -4; row <= 4; row++)
      for (let col = -4; col <= 4; col++) {
        const x = col * step + (row % 2 ? step / 2 : 0);
        const y = row * step * 0.87;
        if (Math.hypot(x, y) < R) e += egg(x, y, r, dot);
      }
    return e;
  };
  const frog = cluster(150, 56, 30, 9);
  const salamander =
    `<circle r="172" fill="#eef5f2" stroke="#7d949b" stroke-width="7"/>` +
    cluster(120, 54, 23, 9);
  // two long strings of jelly, each with a line of eggs
  let toad = "";
  for (const dy of [-34, 40]) {
    const f = (x: number) => dy + 62 * Math.sin(x / 48 + dy);
    const pts = Array.from({ length: 81 }, (_, i) => -200 + i * 5);
    const d = "M" + pts.map(x => `${x} ${f(x).toFixed(1)}`).join("L");
    toad += stroke(d, "#7d949b", 40) + stroke(d, JELLY, 32);
    for (let x = -196; x <= 200; x += 13)
      toad += `<circle cx="${x}" cy="${f(x).toFixed(1)}" r="8" fill="${INK}"/>`;
  }
  // a shed skin: a thin, empty tube, torn open at the head end
  const s =
    "M-210 60 C-150 -60 -80 -60 -30 20 C20 100 90 90 130 0 C146 -40 170 -60 206 -62";
  let shed = stroke(s, "#9a8d6c", 66) + stroke(s, "#f3ecd4", 56);
  shed +=
    stroke(
      s,
      "#c8bb94",
      56,
      `stroke-dasharray="3 15" style="stroke-linecap:butt"`,
    ) + stroke(s, "#f3ecd4", 22);
  shed += path(
    "M196 -96 L236 -84 L214 -66 L240 -46 L200 -30 Q184 -62 196 -96 Z",
    "#e0d5b2",
    5,
  );
  const cell = (x: number, y: number, body: string, one: string, two: string) =>
    move(x, y, body) +
    big(x, y + 240, one, "middle", 54) +
    big(x, y + 300, two, "middle", 46);
  let b = "";
  b += cell(310, 220, frog, "Frog eggs", "A clump");
  b += cell(950, 220, toad, "Toad eggs", "Long strings");
  b += cell(
    310,
    800,
    salamander,
    "Salamander eggs",
    "Clear jelly around them all",
  );
  b += cell(950, 800, shed, "Snake shed", "A thin, empty skin");
  return { width: 1260, height: 1130, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "pond-egg-and-shed-clues": pondClues,
  "leaf-arrangement-and-edge": () =>
    leafClues([
      "opposite",
      "alternate",
      "whorled",
      "smooth",
      "toothed",
      "lobed",
    ]),
};
