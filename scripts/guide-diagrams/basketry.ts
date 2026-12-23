import { INK, LINE, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import { arrow, big, box, circle, stroke } from "./shared/shop";
import { plain, twill, weave } from "./shared/weave";

const REED = "#d9b77c";
const DARK_REED = "#a97b43";
const WOOD = "#e8d5ad";

const strand = (d: string, width: number, fill: string) =>
  stroke(d, width + 7) + stroke(d, width, fill);

/** A coil that grows from the middle, held by slanting stitches. */
function coiled(cx: number, cy: number): string {
  const turns = 6;
  const step = 29;
  const at = (t: number): [number, number] => [
    cx + (8 + step * t) * Math.cos(t * 2 * Math.PI),
    cy + (8 + step * t) * Math.sin(t * 2 * Math.PI),
  ];
  let d = "";
  let stitches = "";
  for (let t = 0; t <= turns; t += 1 / 60)
    d += `${d ? "L" : "M"}${at(t)
      .map(n => n.toFixed(1))
      .join(" ")} `;
  // Each stitch ties a coil to the coil inside it.
  for (let n = 10; n < turns * turns * 5; n++) {
    const t = Math.sqrt(n / 5);
    if (t < 1.1) continue;
    const [a, b] = [at(t + 0.012), at(t - 1)];
    stitches += stroke(
      `M${a.map(v => v.toFixed(1)).join(" ")} L${b.map(v => v.toFixed(1)).join(" ")}`,
      5,
      "#7c4a24",
    );
  }
  return stroke(d, step - 2) + stroke(d, step - 8, REED) + stitches;
}

/** Spokes from the middle with one round weaver, over one and under one. */
function wicker(cx: number, cy: number): string {
  const spokes = 17; // odd, so one weaver alternates on every round
  const rounds = 6;
  const r = (n: number) => 62 + (n / spokes) * 19;
  const p = (n: number, radius: number) => {
    const a = (n / spokes) * 2 * Math.PI;
    return `${(cx + radius * Math.cos(a)).toFixed(1)} ${(cy + radius * Math.sin(a)).toFixed(1)}`;
  };
  let out = "";
  for (let s = 0; s < spokes; s++)
    out += strand(`M${p(s, 0)} L${p(s, 205)}`, 9, DARK_REED);
  let d = "";
  for (let n = 0; n <= spokes * rounds; n += 0.1)
    d += `${d ? "L" : "M"}${p(n, r(n))} `;
  out += stroke(d, 17) + stroke(d, 11, REED);
  for (let n = 0; n <= spokes * rounds; n++)
    if (n % 2)
      out += `<g stroke-linecap="butt">${strand(`M${p(n, r(n) - 9)} L${p(n, r(n) + 9)}`, 9, DARK_REED).replaceAll('stroke-linecap="round"', 'stroke-linecap="butt"')}</g>`;
  return out;
}

/** Two crossed hoops with ribs between them, woven in from both ends. */
function ribbed(cx: number, cy: number): string {
  const half = 190;
  const depths = [45, 85, 125, 165];
  const p = (depth: number, t: number): [number, number] => [
    cx - half + 2 * half * t,
    cy + depth * Math.sin(Math.PI * t),
  ];
  const curve = (depth: number, from = 0, to = 1) => {
    let d = "";
    for (let t = from; t <= to + 1e-6; t += (to - from) / 24)
      d += `${d ? "L" : "M"}${p(depth, t)
        .map(n => n.toFixed(1))
        .join(" ")} `;
    return d;
  };
  let out = strand(
    `M${cx - half} ${cy} A${half} 200 0 0 1 ${cx + half} ${cy}`,
    14,
    WOOD,
  );
  out += depths.map(v => strand(curve(v), 10, DARK_REED)).join("");
  const across = [0.07, 0.12, 0.17, 0.22, 0.27, 0.32];
  [...across, ...across.map(t => 1 - t)].forEach((t, k) => {
    const all = [0, ...depths];
    out += strand(
      "M" +
        all
          .map(v =>
            p(v, t)
              .map(n => n.toFixed(1))
              .join(" "),
          )
          .join(" L"),
      7,
      REED,
    );
    depths.forEach((v, i) => {
      if ((i + k) % 2)
        out += strand(curve(v, t - 0.018, t + 0.018), 10, DARK_REED).replaceAll(
          'stroke-linecap="round"',
          'stroke-linecap="butt"',
        );
    });
  });
  return (
    out +
    `<ellipse cx="${cx}" cy="${cy}" rx="${half}" ry="30" fill="none" stroke="${INK}" stroke-width="21"/><ellipse cx="${cx}" cy="${cy}" rx="${half}" ry="30" fill="none" stroke="${WOOD}" stroke-width="14"/>`
  );
}

function basketTypes(): Diagram {
  const body =
    weave({
      x: 130,
      y: 75,
      stakes: 7,
      gap: 50,
      width: 42,
      rows: 7,
      rowGap: 50,
      rowWidth: 42,
      over: plain,
      stakeFill: DARK_REED,
      rowFill: REED,
      tail: 22,
    }) +
    coiled(940, 245) +
    wicker(300, 800) +
    ribbed(940, 830) +
    big(300, 530, "Plaited", "middle", 60) +
    big(940, 530, "Coiled", "middle", 60) +
    big(300, 1100, "Wicker", "middle", 60) +
    big(940, 1100, "Ribbed", "middle", 60) +
    stroke("M620 30 V1110 M30 565 H1210", 4, LINE);
  return { width: 1240, height: 1140, body };
}

/** A pair of weavers that swap front and back between every two stakes. */
function twined(x: number, y: number, stakes: number, gap: number): string {
  const wave = (from: number, to: number, sign: 1 | -1) => {
    let d = "";
    for (let t = from; t <= to + 1e-6; t += 0.05)
      d += `${d ? "L" : "M"}${(x + t * gap).toFixed(1)} ${(y - sign * 15 * Math.sin(Math.PI * t)).toFixed(1)} `;
    return d;
  };
  const butt = (s: string) =>
    s.replaceAll('stroke-linecap="round"', 'stroke-linecap="butt"');
  const [end, first] = [stakes - 1 + 0.6, -0.6];
  // Both strands behind first, then the stakes, then the strand in front.
  const colors = [REED, "#6f93b5"] as const;
  let out =
    butt(strand(wave(first, end, 1), 17, colors[0])) +
    butt(strand(wave(first, end, -1), 17, colors[1]));
  for (let s = 0; s < stakes; s++) {
    out +=
      box(x + s * gap - 13, y - 36, 26, 72, DARK_REED).replace(
        'stroke-width="5"',
        'stroke-width="0"',
      ) +
      stroke(
        `M${x + s * gap - 13} ${y - 36} v72 M${x + s * gap + 13} ${y - 36} v72`,
        5,
      );
    // The front strand always climbs to the right.
    out += butt(
      strand(
        wave(s - 0.42, s + 0.42, s % 2 === 0 ? 1 : -1),
        17,
        colors[s % 2 === 0 ? 0 : 1],
      ),
    );
  }
  return out;
}

function weaves(): Diagram {
  const base = {
    y: 110,
    stakes: 8,
    gap: 52,
    width: 26,
    rows: 6,
    rowGap: 62,
    rowWidth: 30,
    stakeFill: DARK_REED,
    rowFill: REED,
    tail: 30,
  };
  const stakes = Array.from({ length: 7 }, (_, s) =>
    box(1147 + s * 60, 50, 26, 440, DARK_REED),
  ).join("");
  const body =
    weave({ ...base, x: 60, over: plain }) +
    weave({ ...base, x: 580, over: twill }) +
    stakes +
    [140, 240, 340, 440].map(y => twined(1160, y - 20, 7, 60)).join("") +
    big(255, 570, "Plain", "middle", 60) +
    big(775, 570, "Twill", "middle", 60) +
    big(1340, 570, "Twining", "middle", 60) +
    label(255, 632, "over 1, under 1", 48) +
    label(775, 632, "over 2, under 2", 48) +
    label(1340, 632, "2 weavers twist", 48);
  return { width: 1590, height: 670, body };
}

function campstoolSeat(): Diagram {
  const n = 11;
  const x = 330;
  const woven = 6;
  const rail = (a: number, b: number, w: number, h: number) =>
    box(a, b, w, h, WOOD, 12);
  const body =
    rail(290, 110, 60, 620) +
    rail(870, 110, 60, 620) +
    rail(330, 120, 560, 50) +
    rail(330, 670, 560, 50) +
    [
      [320, 145],
      [900, 145],
      [320, 695],
      [900, 695],
    ]
      .map(([a, b]) => circle(a!, b!, 44, "#cdb489"))
      .join("") +
    // Warp strips wrap the front and back rails.
    Array.from({ length: n }, (_, i) =>
      box(x + 45 + i * 46, 112, 38, 616, DARK_REED),
    ).join("") +
    Array.from({ length: woven }, (_, r) => {
      const top = 620 - r * 46;
      return (
        box(282, top, 656, 38, REED) +
        Array.from({ length: n }, (_, i) =>
          plain(r, i)
            ? ""
            : `<rect x="${x + 45 + i * 46}" y="${top - 5}" width="38" height="48" fill="${DARK_REED}"/>` +
              stroke(
                `M${x + 45 + i * 46} ${top - 5} v48 M${x + 83 + i * 46} ${top - 5} v48`,
                5,
              ),
        ).join("")
      );
    }).join("") +
    arrow(230, 640, 230, 420) +
    label(610, 80, "Back rail", 52) +
    label(610, 800, "Front rail", 52) +
    label(1000, 260, "Warp", 56, "start", 700) +
    label(1000, 318, "front to back", 46, "start") +
    pointer(992, 245, 822, 245) +
    label(1000, 540, "Weft", 56, "start", 700) +
    label(1000, 598, "side to side", 46, "start") +
    pointer(992, 525, 925, 525) +
    label(190, 520, "Weave", 50, "end") +
    label(190, 575, "this way", 50, "end");
  return {
    width: 1340,
    height: 830,
    body: `<g transform="translate(20 0)">${body}</g>`,
  };
}

export const diagrams = {
  "basket-types-by-structure": basketTypes,
  "plain-twill-twining": weaves,
  "campstool-seat-warp-weft": campstoolSeat,
};
