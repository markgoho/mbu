import { readFileSync } from "node:fs";
import path from "node:path";
import {
  INK,
  LIGHT,
  MUTED,
  SKIN,
  WATER,
  arrow,
  line,
  shape,
  text,
  type Diagram,
} from "./draw";

const label = (x: number, y: number, s: string, size = 48, anchor = "middle") =>
  text(x, y, s, { size, weight: 700, anchor });

const OIL = "#e9b949";
const HEAD = "#4b86b4";

/** The nine United Nations GHS pictograms, unchanged. */
function ghs(): Diagram {
  const all = [
    ["flamme", "Flammable"],
    ["rondflam", "Oxidizer"],
    ["explos", "Explosive"],
    ["skull", "Toxic"],
    ["exclam", "Irritant"],
    ["silhouette", "Health hazard"],
    ["acid", "Corrosive"],
    ["bottle", "Gas under pressure"],
    ["pollu", "Environment"],
  ];
  let b = "";
  all.forEach(([file, name], i) => {
    const x = 200 + (i % 3) * 400;
    const y = 10 + Math.floor(i / 3) * 400;
    const svg = readFileSync(
      path.join(import.meta.dir, "shared/ghs", `${file}.svg`),
    ).toString("base64");
    b += `<image href="data:image/svg+xml;base64,${svg}" x="${x - 150}" y="${y}" width="300" height="300"/>`;
    b += label(x, y + 356, name!, 46);
  });
  return { width: 1200, height: 1190, body: b };
}

const flame = (x: number, y: number, k: number) =>
  `<g transform="translate(${x} ${y}) scale(${k})">${shape("M0 -120 C30 -60 80 -30 70 40 C64 90 30 110 0 110 C-34 110 -72 88 -72 36 C-72 0 -50 -20 -40 -50 C-24 -30 -16 -20 -12 -8 C0 -40 6 -80 0 -120 Z", "#e8762c")}<path d="M4 -20 C20 10 40 26 34 62 C30 86 14 94 0 94 C-20 94 -36 82 -34 56 C-32 30 -8 14 4 -20 Z" fill="${OIL}"/></g>`;

function fireTriangle(): Diagram {
  const [top, left, right] = [
    [600, 120],
    [270, 690],
    [930, 690],
  ];
  const side = (a: number[], c: number[], color: string) =>
    `<line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="${INK}" stroke-width="50" stroke-linecap="round"/><line x1="${a[0]}" y1="${a[1]}" x2="${c[0]}" y2="${c[1]}" stroke="${color}" stroke-width="40" stroke-linecap="round"/>`;
  let b = side(left!, top!, "#d9583b") + side(top!, right!, "#7fb2d6");
  b += side(left!, right!, "#b98d57");
  b += flame(600, 510, 1.35);
  b += label(330, 260, "Heat", 64, "end");
  b += text(330, 322, "Take it away:", { size: 46, anchor: "end" });
  b += text(330, 378, "cool with water", { size: 46, anchor: "end" });
  b += label(870, 260, "Oxygen", 64, "start");
  b += text(870, 322, "Take it away: sand,", { size: 46, anchor: "start" });
  b += text(870, 378, "baking soda, CO₂", { size: 46, anchor: "start" });
  b += label(600, 806, "Fuel", 64);
  b += text(600, 868, "Take it away: move unburned fuel", { size: 46 });
  return { width: 1290, height: 900, body: b };
}

const cup = (
  x: number,
  y: number,
  w: number,
  h: number,
  level: number,
  fill: string,
  extra = "",
) => {
  const slope = w * 0.09;
  const at = (dy: number) => slope * (dy / h);
  const top = h - level;
  return (
    `<path d="M${x - w / 2 + at(top)} ${y + top} L${x - w / 2 + slope} ${y + h} H${x + w / 2 - slope} L${x + w / 2 - at(top)} ${y + top} Z" fill="${fill}"/>` +
    extra +
    `<path d="M${x - w / 2} ${y} L${x - w / 2 + slope} ${y + h} H${x + w / 2 - slope} L${x + w / 2} ${y}" fill="none" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`
  );
};

/** Colors and liquids from the table and the list on the page. */
function cabbage(): Diagram {
  const all: [string, string, string, string, string][] = [
    ["White", "vinegar", "2–3", "#e0457b", "pink-red"],
    ["Milk", "", "6.5", "#a678b4", "purple"],
    ["Water", "", "7", "#6a5fb0", "blue-violet"],
    ["Baking", "soda", "8–9", "#3f8fa8", "blue-green"],
    ["Laundry", "detergent", "10–11", "#5fa04a", "green"],
  ];
  let b = "";
  all.forEach(([one, two, ph, fill, name], i) => {
    const x = 145 + i * 275;
    b += label(x, two ? 60 : 88, one, 48);
    b += two ? label(x, 116, two, 48) : "";
    b += cup(x, 150, 210, 280, 200, fill);
    b += text(x, 492, name, { size: 44 });
    b += label(x, 572, `pH ${ph}`, 52);
  });
  b += `<path d="M40 640 H590" stroke="${INK}" stroke-width="6" marker-start="url(#ink)"/><path d="M800 640 H1360" stroke="${INK}" stroke-width="6" marker-end="url(#ink)"/><defs><marker id="ink" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill="${INK}"/></marker></defs>`;
  b += label(315, 706, "more acidic", 48) + label(1080, 706, "more basic", 48);
  b += label(695, 656, "neutral", 48);
  return { width: 1390, height: 730, body: b };
}

/** One soap molecule: the head at (x, y), the tail `turn` degrees away. */
const soap = (x: number, y: number, turn: number, k = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${k})"><path d="M0 0 C8 14 -8 28 0 42 C8 56 -8 70 0 84" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><circle r="17" fill="${HEAD}" stroke="${INK}" stroke-width="4"/></g>`;

const specks = (points: number[][]) =>
  points
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="#6b3f24"/>`)
    .join("");

function soapLiftsOil(): Diagram {
  let b = `<rect y="230" width="1360" height="520" fill="${WATER}"/>`;
  b += shape("M-10 640 H1370 V770 H-10 Z", SKIN);
  b += label(760, 716, "skin", 50);
  // One molecule, named.
  b += soap(240, 70, -90, 1.7);
  b += text(195, 88, "head", { size: 48, weight: 700, anchor: "end" });
  b += text(400, 88, "tail", { size: 48, weight: 700, anchor: "start" });
  b += text(560, 60, "The head sticks to water.", {
    size: 46,
    anchor: "start",
  });
  b += text(560, 120, "The tail sticks to oil.", { size: 46, anchor: "start" });
  b += line(0, 230, 1360, 230);
  // 1: tails in the oil.
  b += `<path d="M90 638 C90 520 200 480 300 480 C400 480 510 520 510 638 Z" fill="${OIL}" stroke="${INK}" stroke-width="4"/>`;
  b += specks([
    [220, 590],
    [300, 550],
    [380, 600],
    [300, 610],
    [180, 612],
    [430, 580],
  ]);
  for (const [x, y, turn] of [
    [82, 540, -62],
    [130, 478, -40],
    [205, 434, -20],
    [300, 416, 0],
    [395, 434, 20],
    [470, 478, 40],
    [518, 540, 62],
  ])
    b += soap(x!, y!, turn!);
  b += label(300, 330, "1. Tails dig in", 50);
  // 2: the micelle.
  const [cx, cy] = [980, 480];
  b += `<circle cx="${cx}" cy="${cy}" r="66" fill="${OIL}" stroke="${INK}" stroke-width="4"/>`;
  b += specks([
    [960, 460],
    [1000, 470],
    [975, 505],
    [1010, 500],
  ]);
  for (let i = 0; i < 14; i++) {
    const a = (i * 2 * Math.PI) / 14;
    b += soap(
      cx + 124 * Math.sin(a),
      cy - 124 * Math.cos(a),
      (i * 360) / 14,
      0.95,
    );
  }
  b += label(980, 310, "2. Oil lifts off", 50);
  b += arrow(1150, 480, 1300, 480);
  b += text(1225, 560, "rinses", { size: 46 });
  b += text(1225, 610, "away", { size: 46 });
  b += arrow(580, 560, 780, 510);
  b += text(300, 688, "oil and powder", { size: 46 });
  return { width: 1360, height: 750, body: b };
}

function yeastCups(): Diagram {
  const liquid = "#d9bd84";
  const cups: [string, string, string, number, string][] = [
    ["A", "no alcohol", "", 110, "lots of foam"],
    ["B", "1 teaspoon", "of alcohol", 44, "less foam"],
    ["C", "1 tablespoon", "of alcohol", 0, "little or none"],
  ];
  let b = "";
  cups.forEach(([name, one, two, foam, note], i) => {
    const x = 200 + i * 400;
    const y = 90;
    let extra = "";
    const surface = y + 330 - 190;
    if (foam) {
      extra += `<path d="M${x - 118} ${surface + 6} V${surface - foam} Q${x} ${surface - foam - 24} ${x + 118} ${surface - foam} V${surface + 6} Z" fill="${LIGHT}"/>`;
      for (let k = 0; k < foam / 3; k++) {
        const px = x - 100 + ((k * 73) % 200);
        const py = surface - 8 - ((k * 37) % Math.max(14, foam - 14));
        extra += `<circle cx="${px}" cy="${py}" r="${9 + (k % 3) * 4}" fill="#fff" stroke="${MUTED}" stroke-width="2.5"/>`;
      }
      for (let k = 0; k < foam / 5; k++)
        extra += `<circle cx="${x - 84 + ((k * 67) % 168)}" cy="${surface + 26 + ((k * 53 + (k % 4) * 29) % 140)}" r="6" fill="#fff" stroke="${MUTED}" stroke-width="2"/>`;
    }
    b += label(x, 66, `Cup ${name}`, 60);
    b += cup(x, y, 270, 330, 190, liquid, extra);
    b += text(x, 486, one, { size: 48, weight: 700 });
    b += two ? text(x, 542, two, { size: 48, weight: 700 }) : "";
    b += text(x, 616, note, { size: 48 });
  });
  return { width: 1200, height: 650, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "ghs-nine-pictograms": ghs,
  "fire-triangle-take-one-away": fireTriangle,
  "cabbage-indicator-five-liquids": cabbage,
  "soap-lifts-oil-and-powder": soapLiftsOil,
  "yeast-three-cups": yeastCups,
};
