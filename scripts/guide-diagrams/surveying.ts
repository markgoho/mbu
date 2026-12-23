/** Surveying: one sample lot, from its field notes to the plotted map. */
import { type Diagram, INK, text } from "./draw";
import { box, circle, shape, size, stroke } from "./shared/shop";

const word = (x: number, y: number, s: string, anchor = "middle", px = 48) =>
  text(x, y, s, { size: px, weight: 600, anchor });

/** Point, angle turned clockwise from the line A-B, and feet from A. */
const NOTES: [string, number, number][] = [
  ["B", 0, 100],
  ["C", 45, 150],
  ["D", 75, 140],
  ["E", 90, 110],
  ["Oak", 20, 65],
  ["Rock", 60, 90],
  ["Shrub", 80, 50],
];

const plot = (
  [ax, ay]: [number, number],
  angle: number,
  feet: number,
  scale: number,
): [number, number] => {
  const a = (angle * Math.PI) / 180;
  return [ax + Math.sin(a) * feet * scale, ay - Math.cos(a) * feet * scale];
};

function fieldNotes(): Diagram {
  const a: [number, number] = [90, 590];
  const s = 4.2;
  const at = NOTES.map(([, angle, feet]) => plot(a, angle, feet, s));
  const lot = [a, at[0]!, at[1]!, at[2]!, at[3]!].map(p => p.join(" ")).join(" L");
  const rays = at
    .map(p => stroke(`M${a.join(" ")} L${p.join(" ")}`, 3, "#5b9bc4"))
    .join("");
  const names: [number, number, string][] = [
    [0, -28, "middle"],
    [30, -14, "start"],
    [26, 16, "start"],
    [0, 66, "middle"],
    [26, 0, "start"],
    [24, 14, "start"],
    [22, -12, "start"],
  ];
  const row = (y: number, cells: string[], weight = 500) =>
    cells
      .map((c, i) =>
        text([30, 260, 480][i]! + 700, y, c, {
          size: 48,
          anchor: "start",
          weight,
        }),
      )
      .join("");
  return {
    width: 1400,
    height: 700,
    body:
      shape(`M${lot} Z`, "#eef2e6") +
      rays +
      circle(a[0], a[1], 15, "#b4472e") +
      word(a[0] - 30, a[1] + 64, "A") +
      at
        .map(
          ([x, y], i) =>
            (i < 4
              ? box(x - 11, y - 11, 22, 22, "#fff")
              : circle(x, y, 12, "#8fb46a")) +
            word(x + names[i]![0], y + names[i]![1], NOTES[i]![0], names[i]![2]),
        )
        .join("") +
      row(70, ["Point", "Angle", "Feet"], 700) +
      stroke("M726 96 H1380", 5) +
      NOTES.map(([p, angle, feet], i) =>
        row(164 + i * 84, [p, `${angle}°`, String(feet)]),
      ).join(""),
  };
}

function protractor(): Diagram {
  const a: [number, number] = [330, 760];
  const s = 4.5;
  const b = plot(a, 0, 100, s);
  const c = plot(a, 45, 150, s);
  const r = 300;
  const ticks = Array.from({ length: 19 }, (_, i) => {
    const angle = i * 10;
    const [x1, y1] = plot(a, angle, r, 1);
    const [x2, y2] = plot(a, angle, r - (i % 3 === 0 ? 34 : 20), 1);
    const [tx, ty] = plot(a, angle, r - 66, 1);
    return (
      stroke(`M${x1} ${y1} L${x2} ${y2}`, 4) +
      (i % 3 === 0 && angle > 0 && angle < 180 && angle !== 60
        ? text(tx, ty + 14, String(angle), { size: 42 })
        : "")
    );
  }).join("");
  // The scale's edge lies along the line from A to C.
  const ruler =
    `<g transform="translate(${a[0]} ${a[1]}) rotate(-45)"><path d="M0 4 H${165 * s} V84 H0 Z" fill="#f3dca4" fill-opacity="0.92" stroke="${INK}" stroke-width="4"/>` +
    Array.from({ length: 17 }, (_, i) =>
      stroke(`M${i * 10 * s} 4 v${i % 5 === 0 ? 30 : 18}`, 4),
    ).join("") +
    [50, 100, 150]
      .map(n => text(n * s, 74, String(n), { size: 40, weight: 600 }))
      .join("") +
    "</g>";
  return {
    width: 1240,
    height: 1100,
    body:
      `<path d="M${a[0]} ${a[1] - r} A${r} ${r} 0 0 1 ${a[0]} ${a[1] + r} Z" fill="#e4f0f6" stroke="${INK}" stroke-width="4"/>` +
      ticks +
      stroke(`M${a[0]} ${a[1]} L${b[0]} ${b[1] - 60}`, 6) +
      ruler +
      stroke(`M${a[0]} ${a[1]} L${c[0]} ${c[1]}`, 5, "#b4472e") +
      circle(a[0], a[1], 15, "#b4472e") +
      circle(b[0], b[1], 12, "#fff") +
      circle(c[0], c[1], 14, "#b4472e") +
      word(a[0] - 34, a[1] + 16, "A", "end", 56) +
      word(b[0] - 34, b[1] + 16, "B", "end", 56) +
      word(c[0], c[1] - 34, "C", "middle", 56) +
      word(20, 90, "1  Zero on the line A to B", "start", 52) +
      word(20, 160, "2  Mark 45°", "start", 52) +
      word(700, 960, "3  Measure 150 feet", "start", 52) +
      word(700, 1022, "to scale, and mark C", "start", 52) +
      stroke("M800 906 L742 486", 4),
  };
}

function leveling(): Diagram {
  // 58 pixels to a foot; the ground is 0.85 feet lower at corner 2.
  const foot = 58;
  const sight = 250;
  const [g1, g2] = [sight + 4.25 * foot, sight + 5.1 * foot];
  const rod = (x: number, ground: number) =>
    box(x - 20, ground - 7 * foot, 40, 7 * foot, "#fff") +
    Array.from({ length: 6 }, (_, i) =>
      stroke(`M${x - 18} ${ground - (i + 1) * foot} h36`, 4),
    ).join("");
  return {
    width: 1300,
    height: 850,
    body:
      shape(
        `M10 ${g1} H330 Q620 ${g1 + 34} 900 ${g2} H1290 V712 H10 Z`,
        "#d9c9a3",
      ) +
      rod(180, g1) +
      rod(1100, g2) +
      stroke(`M200 ${sight} H1080`, 6, "#b4472e", `stroke-dasharray="22 14"`) +
      // Level on its tripod.
      stroke(`M620 300 L540 ${g1 + 26} M620 300 L640 ${g1 + 30} M620 300 L712 ${g1 + 30}`, 14) +
      box(546, 224, 148, 52, "#e9b949", 12) +
      box(590, 276, 60, 24, "#7d868a") +
      word(620, 180, "Level") +
      size(256, sight, 256, g1) +
      word(280, 392, "4.25 ft", "start", 52) +
      size(1022, sight, 1022, g2) +
      word(998, 412, "5.10 ft", "end", 52) +
      word(180, 600, "Benchmark") +
      word(180, 662, "100.00 ft") +
      word(1100, 620, "Corner 2") +
      word(1100, 680, "99.15 ft") +
      word(650, 772, "100.00 + 4.25 = 104.25", "middle", 54) +
      word(650, 836, "104.25 − 5.10 = 99.15", "middle", 54),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "radial-survey-notes": fieldNotes,
  "plot-with-protractor": protractor,
  "level-and-rod-readings": leveling,
};
