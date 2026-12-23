/** Coin Collecting: how a coin is made, its parts, and where the Mint is. */
import { type Diagram, INK, text } from "./draw";
import { LAND } from "./shared/north-america";
import { arrow, box, circle, shape, stroke } from "./shared/shop";

const NICKEL = "#c3c9cc";
const COPPER = "#c9814f";
const word = (x: number, y: number, s: string, anchor = "middle", px = 50) =>
  text(x, y, s, { size: px, weight: 600, anchor });

function coinSteps(): Diagram {
  const steps: [string, string][] = [
    [
      "Roll of metal",
      circle(-40, 0, 96, NICKEL) +
        circle(-40, 0, 62, "#dfe4e5") +
        circle(-40, 0, 28, "#fff") +
        stroke("M-40 96 H170", 14) +
        stroke("M-40 96 H170", 7, NICKEL),
    ],
    [
      "Punch out blanks",
      box(-160, 20, 320, 34, NICKEL) +
        [-100, 0, 100].map(x => box(x - 30, -80, 60, 74, "#7d868a")).join("") +
        [-100, 0, 100].map(x => box(x - 26, 82, 52, 12, NICKEL)).join("") +
        arrow(-176, -96, -176, -24),
    ],
    [
      "Heat and wash",
      box(-150, -90, 300, 180, "#aab2b5", 14) +
        box(-116, -56, 232, 112, "#f2b27a") +
        [-66, 0, 66].map(x => circle(x, 14, 28, COPPER)).join(""),
    ],
    [
      "Raise the rim",
      box(-150, -8, 110, 24, NICKEL) +
        arrow(-16, 4, 34, 4) +
        shape("M70 -24 H90 V-8 H150 V-24 H170 V32 H150 V16 H90 V32 H70 Z", NICKEL),
    ],
    [
      "Strike both sides",
      box(-70, -110, 140, 80, "#7d868a") +
        box(-70, 34, 140, 80, "#7d868a") +
        shape("M-66 -16 H-50 V-6 H50 V-16 H66 V20 H50 V10 H-50 V20 H-66 Z", NICKEL) +
        box(-118, -22, 44, 48, "#aab2b5") +
        box(74, -22, 44, 48, "#aab2b5") +
        arrow(-140, -116, -140, -40) +
        arrow(140, 118, 140, 46),
    ],
    [
      "Check and count",
      shape("M-90 -50 Q-120 90 -70 100 H70 Q120 90 90 -50 Z", "#e8d5ad") +
        [-50, 0, 50].map(x => circle(x, -56, 28, NICKEL)).join("") +
        stroke("M-34 34 L-8 60 L42 4", 14, "#3f6627"),
    ],
  ];
  return {
    width: 1320,
    height: 900,
    body: steps
      .map(([name, body], i) => {
        const [x, y] = [220 + (i % 3) * 440, Math.floor(i / 3) * 450];
        return (
          `<rect x="${x - 212}" y="${y + 8}" width="424" height="340" rx="16" fill="#f5f3ec"/>` +
          `<g transform="translate(${x + 14} ${y + 192})">${body}</g>` +
          text(x - 190, y + 66, "ABCDEF"[i]!, {
            size: 58,
            weight: 800,
            anchor: "start",
          }) +
          word(x, y + 408, name)
        );
      })
      .join(""),
  };
}

function mintMap(): Diagram {
  // The same equal-area view as the shared outline.
  const rad = Math.PI / 180;
  const n = (Math.sin(20 * rad) + Math.sin(60 * rad)) / 2;
  const c = Math.cos(20 * rad) ** 2 + 2 * n * Math.sin(20 * rad);
  const rho = (lat: number) =>
    (901 * Math.sqrt(c - 2 * n * Math.sin(lat * rad))) / n;
  const s = 1.9;
  const place = (lon: number, lat: number): [number, number] => {
    const angle = n * (lon + 98) * rad;
    return [
      620 + rho(lat) * Math.sin(angle) * s,
      430 - (rho(38) - rho(lat) * Math.cos(angle)) * s,
    ];
  };
  const sites: [string, number, number, number, number, string][] = [
    ["San Francisco (S)", -122.42, 37.77, -14, 74, "start"],
    ["Denver (D)", -104.99, 39.74, 0, -34, "middle"],
    ["Fort Knox", -85.96, 37.88, -20, 62, "middle"],
    ["Washington", -77.03, 38.9, 34, 84, "start"],
    ["Philadelphia (P)", -75.16, 39.95, 40, 30, "start"],
    ["West Point (W)", -73.96, 41.39, 40, -16, "start"],
  ];
  const land = Object.entries(LAND)
    .map(
      ([name, d]) =>
        `<path d="${d}" fill="${name === "usa" ? "#dfe8d0" : "#fff"}" stroke="${name === "usa" ? INK : "#b9beb6"}" stroke-width="1.6" stroke-linejoin="round"/>`,
    )
    .sort((a, b) => a.indexOf(INK) - b.indexOf(INK))
    .join("");
  const mint = new Set([0, 1, 4, 5]);
  return {
    width: 1640,
    height: 960,
    body:
      `<g transform="translate(620 430) scale(${s})">${land}</g>` +
      `<rect y="850" width="1640" height="110" fill="#fff"/>` +
      sites
        .map(([name, lon, lat, dx, dy, anchor], i) => {
          const [x, y] = place(lon, lat);
          return (
            (mint.has(i)
              ? circle(x, y, 17, "#e9b949")
              : box(x - 14, y - 14, 28, 28, "#fff")) +
            `<g paint-order="stroke" stroke="#fff" stroke-width="12" stroke-linejoin="round">${text(x + dx, y + dy, name, { size: 56, weight: 700, anchor })}</g>`
          );
        })
        .join("") +
      circle(60, 908, 17, "#e9b949") +
      word(94, 926, "Makes coins", "start", 56) +
      box(496, 894, 28, 28, "#fff") +
      word(546, 926, "Office or vault, makes no coins", "start", 56),
  };
}

function coinParts(): Diagram {
  const ring = (x: number) =>
    circle(x, 390, 250, NICKEL) + circle(x, 390, 226, "#dfe4e5");
  const pointer = (d: string, x: number, y: number) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="8" fill="${INK}"/>`;
  const small = (x: number, y: number, s: string, size = 36) =>
    text(x, y, s, { size, weight: 700 });
  return {
    width: 1300,
    height: 1130,
    body:
      word(320, 56, "Obverse (front)", "middle", 56) +
      word(980, 56, "Reverse (back)", "middle", 56) +
      ring(320) +
      ring(980) +
      // Front: a head, a date, a mint mark and the two mottos.
      shape(
        "M270 510 Q300 480 292 446 Q240 440 246 366 Q240 262 330 256 Q414 262 410 344 L432 390 L408 400 Q414 440 372 440 Q368 480 402 510 Q336 540 270 510 Z",
        "#aeb6ba",
      ) +
      small(320, 222, "LIBERTY") +
      small(320, 584, "2025") +
      small(466, 480, "P") +
      // Back: an eagle's place taken by a plain tree.
      stroke("M980 500 V330", 20, "#8d979c") +
      shape("M980 236 L1064 372 H1022 L1078 440 H882 L938 372 H896 Z", "#aeb6ba") +
      small(980, 230, "UNITED STATES", 32) +
      small(980, 560, "QUARTER DOLLAR", 32) +
      // Names.
      pointer("M120 730 L176 584", 180, 574) +
      word(120, 782, "Rim") +
      pointer("M330 730 L322 604", 322, 598) +
      word(330, 782, "Date") +
      pointer("M560 730 L482 510", 478, 502) +
      word(570, 782, "Mint mark") +
      pointer("M980 730 V576", 980, 570) +
      word(980, 782, "Value") +
      // The edge, seen from the side.
      box(90, 900, 640, 34, "#dfe4e5") +
      box(90, 934, 640, 72, COPPER) +
      box(90, 1006, 640, 34, "#dfe4e5") +
      stroke(
        Array.from({ length: 31 }, (_, i) => `M${110 + i * 20} 904 V1036`).join(" "),
        3,
      ) +
      word(410, 1104, "Edge, with reeding") +
      pointer("M790 916 H750", 730, 917) +
      word(804, 934, "Copper-nickel", "start") +
      pointer("M790 980 H750", 730, 970) +
      word(804, 998, "Copper core", "start"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "coin-six-steps": coinSteps,
  "mint-locations-map": mintMap,
  "coin-parts": coinParts,
};
