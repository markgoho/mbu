/**
 * Signals, codes and signs, drawn from the charts in the Signs, Signals, and
 * Codes merit badge pamphlet and from the USGS sheet of map symbols.
 */
import {
  type Diagram,
  INK,
  limb,
  line,
  MARK,
  SHIRT,
  SKIN,
  shape,
  text,
} from "./draw";
import { face } from "./shared/person";

type Point = [number, number];
const RED = "#c8322b";
const YELLOW = "#f4c62e";
const BLUE = "#2563a8";
const WHITE = "#ffffff";

const at = (x: number, y: number, body: string, scale = 1) =>
  `<g transform="translate(${x} ${y}) scale(${scale})">${body}</g>`;

/** Lines of text centered on x. */
const lines = (x: number, y: number, words: string[], size = 48, gap = 1.12) =>
  words
    .map((word, i) => text(x, y + i * size * gap, word, { size, weight: 600 }))
    .join("");

// ---- Semaphore ----

/**
 * The two flag positions of each letter, seen when you face the sender. They
 * run clockwise from straight down: 1 is low on the viewer's left, 4 is
 * straight up and 7 is low on the viewer's right.
 */
export const SEMAPHORE: Record<string, [number, number]> = {
  A: [0, 1],
  B: [0, 2],
  C: [0, 3],
  D: [0, 4],
  E: [0, 5],
  F: [0, 6],
  G: [0, 7],
  H: [1, 2],
  I: [1, 3],
  J: [4, 6],
  K: [1, 4],
  L: [1, 5],
  M: [1, 6],
  N: [1, 7],
  O: [2, 3],
  P: [2, 4],
  Q: [2, 5],
  R: [2, 6],
  S: [2, 7],
  T: [3, 4],
  U: [3, 5],
  V: [4, 7],
  W: [5, 6],
  X: [5, 7],
  Y: [3, 6],
  Z: [6, 7],
};

const direction = (position: number): Point => {
  const angle = (position * Math.PI) / 4;
  return [-Math.sin(angle), Math.cos(angle)];
};

/** A person with two semaphore flags, about 230 high, neck at 0,0. */
function sender(positions: [number, number]): string {
  const flag = (position: number) => {
    const [x, y] = direction(position);
    // Down hangs in front of the leg, so the two hands never share a line.
    const side = position === 0 ? 0 : position < 4 ? -1 : 1;
    const other = positions[0] === position ? positions[1] : positions[0];
    const upSide = position === 4 ? (other > 0 && other < 4 ? 1 : -1) : side;
    const downSide = position === 0 ? (other <= 4 ? 1 : -1) : upSide;
    const from: Point = [20 * downSide, 14];
    const hand: Point = [from[0] + x * 58, from[1] + y * 58];
    const tip: Point = [from[0] + x * 116, from[1] + y * 116];
    const turn = (Math.atan2(y, x) * 180) / Math.PI;
    // The cloth hangs on the side away from the body's middle.
    const flip = downSide < 0 ? -1 : 1;
    const s = 46;
    const cloth =
      `<g transform="translate(${tip[0]} ${tip[1]}) rotate(${turn}) scale(-1 ${flip})">` +
      `<path d="M0 0 H${s} V${s} H0 Z" fill="${YELLOW}" stroke="${INK}" stroke-width="3"/>` +
      `<path d="M0 0 H${s} L0 ${s} Z" fill="${RED}"/>` +
      `<path d="M0 0 H${s} V${s} H0 Z" fill="none" stroke="${INK}" stroke-width="3"/></g>`;
    return (
      cloth +
      `<path d="M${hand} L${tip}" stroke="${INK}" stroke-width="6"/>` +
      `<path d="M${from} L${hand}" stroke="${INK}" stroke-width="17" stroke-linecap="round"/>`
    );
  };
  return (
    `<circle cy="-24" r="19" fill="${INK}"/>` +
    `<path d="M-24 4 H24 V78 H-24 Z" fill="${INK}" stroke="${INK}" stroke-width="8" stroke-linejoin="round"/>` +
    `<path d="M-13 78 V142 M13 78 V142" stroke="${INK}" stroke-width="19" stroke-linecap="round"/>` +
    positions.map(flag).join("")
  );
}

function semaphoreAlphabet(): Diagram {
  const [columns, w, h] = [5, 270, 300];
  const body = Object.entries(SEMAPHORE)
    .map(([letter, positions], i) => {
      const x = (i % columns) * w + w / 2;
      const y = Math.floor(i / columns) * h;
      return (
        `<rect x="${x - w / 2 + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="14" fill="#eef4f7"/>` +
        at(x, y + 142, sender(positions), 0.88) +
        text(x - w / 2 + 44, y + 62, letter, { size: 60, weight: 800 })
      );
    })
    .join("");
  return { width: columns * w, height: 6 * h, body };
}

// ---- International Code of Signals ----

/** Signal flags, 150 wide and 110 high, with the mast on the left. */
const FLAGS: Record<string, string> = {
  A: `<path d="M0 0 H75 V110 H0 Z" fill="${WHITE}"/><path d="M75 0 H150 L112 55 L150 110 H75 Z" fill="${BLUE}"/>`,
  B: `<path d="M0 0 H150 L112 55 L150 110 H0 Z" fill="${RED}"/>`,
  C: [BLUE, WHITE, RED, WHITE, BLUE]
    .map((c, i) => `<path d="M0 ${i * 22} h150 v22 h-150 Z" fill="${c}"/>`)
    .join(""),
  G: [YELLOW, BLUE, YELLOW, BLUE, YELLOW, BLUE]
    .map((c, i) => `<path d="M${i * 25} 0 h25 v110 h-25 Z" fill="${c}"/>`)
    .join(""),
  J: [BLUE, WHITE, BLUE]
    .map(
      (c, i) =>
        `<path d="M0 ${(i * 110) / 3} h150 v${110 / 3} h-150 Z" fill="${c}"/>`,
    )
    .join(""),
  N: Array.from({ length: 16 }, (_, i) => {
    const [c, r] = [i % 4, Math.floor(i / 4)];
    return `<path d="M${c * 37.5} ${r * 27.5} h37.5 v27.5 h-37.5 Z" fill="${(c + r) % 2 ? WHITE : BLUE}"/>`;
  }).join(""),
  O: `<path d="M0 0 H150 V110 Z" fill="${RED}"/><path d="M0 0 V110 H150 Z" fill="${YELLOW}"/>`,
  Q: `<path d="M0 0 H150 V110 H0 Z" fill="${YELLOW}"/>`,
  V: `<path d="M0 0 H150 V110 H0 Z" fill="${WHITE}"/><path d="M0 0 L150 110 M150 0 L0 110" stroke="${RED}" stroke-width="22"/>`,
  W: `<path d="M0 0 H150 V110 H0 Z" fill="${BLUE}"/><path d="M27 22 H123 V88 H27 Z" fill="${WHITE}"/><path d="M52 40 H98 V70 H52 Z" fill="${RED}"/>`,
};

const flag = (letter: string) => {
  const edge =
    letter === "A" || letter === "B"
      ? "M0 0 H150 L112 55 L150 110 H0 Z"
      : "M0 0 H150 V110 H0 Z";
  return (
    `<clipPath id="flag${letter}"><path d="${edge}"/></clipPath><g clip-path="url(#flag${letter})">${FLAGS[letter]}</g>` +
    `<path d="${edge}" fill="none" stroke="${INK}" stroke-width="3"/>` +
    `<path d="M-6 -8 V122" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`
  );
};

function tenFlags(): Diagram {
  const names: [string, string[]][] = [
    ["A", ["Diver down"]],
    ["B", ["Dangerous", "cargo"]],
    ["C", ["Yes"]],
    ["G", ["I need", "a pilot"]],
    ["J", ["On fire,", "keep clear"]],
    ["N", ["No"]],
    ["O", ["Man", "overboard"]],
    ["Q", ["Ship is", "healthy"]],
    ["V", ["I need", "help"]],
    ["W", ["I need", "medical help"]],
  ];
  const [w, h] = [600, 215];
  const body = names
    .map(([letter, meaning], i) => {
      const [x, y] = [Math.floor(i / 5) * w, (i % 5) * h];
      return (
        at(x + 100, y + 42, flag(letter), 1.15) +
        text(x + 48, y + 122, letter, { size: 66, weight: 800 }) +
        meaning
          .map((word, k) =>
            text(
              x + 296,
              y + (meaning.length === 1 ? 122 : 94) + k * 52,
              word,
              {
                size: 46,
                anchor: "start",
              },
            ),
          )
          .join("")
      );
    })
    .join("");
  return { width: 2 * w, height: 5 * h, body };
}

function twoFlagSystems(): Diagram {
  return {
    width: 1200,
    height: 720,
    body:
      line(600, 40, 600, 680, `stroke-dasharray="14 12"`) +
      text(300, 74, "Semaphore", { size: 58, weight: 700 }) +
      at(300, 300, sender(SEMAPHORE.N!), 1.7) +
      lines(300, 612, ["The arms", "spell N"], 52) +
      text(900, 74, "Signal flag", { size: 58, weight: 700 }) +
      `<path d="M775 130 V540" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>` +
      at(790, 200, flag("N"), 1.9) +
      lines(900, 612, ["The pattern", "means N, or “No”"], 52),
  };
}

// ---- Braille ----

const FIRST_TEN = ["1", "12", "14", "145", "15", "124", "1245", "125", "24", "245"];
/** The dots of each letter: K to T add dot 3, U to Z add 3 and 6, W is apart. */
export const BRAILLE: Record<string, string> = {
  ...Object.fromEntries(
    [..."ABCDEFGHIJ"].map((letter, i) => [letter, FIRST_TEN[i]!]),
  ),
  ...Object.fromEntries(
    [..."KLMNOPQRST"].map((letter, i) => [letter, `${FIRST_TEN[i]}3`]),
  ),
  ...Object.fromEntries(
    [..."UVXYZ"].map((letter, i) => [letter, `${FIRST_TEN[i]}36`]),
  ),
  W: "2456",
};

const cell = (dots: string, gap: number, r: number) =>
  [1, 2, 3, 4, 5, 6]
    .map(n => {
      const [x, y] = [n > 3 ? gap : 0, ((n - 1) % 3) * gap];
      return dots.includes(String(n))
        ? `<circle cx="${x}" cy="${y}" r="${r}" fill="${INK}"/>`
        : `<circle cx="${x}" cy="${y}" r="${r * 0.36}" fill="#b9c0b8"/>`;
    })
    .join("");

function brailleAlphabet(): Diagram {
  const [columns, w, h] = [6, 210, 270];
  const body = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"]
    .map((letter, i) => {
      const [x, y] = [(i % columns) * w, Math.floor(i / columns) * h];
      return (
        `<rect x="${x + 6}" y="${y + 6}" width="${w - 12}" height="${h - 12}" rx="14" fill="#f3f3ec"/>` +
        at(x + 76, y + 46, cell(BRAILLE[letter]!, 58, 22)) +
        text(x + w / 2, y + 244, letter, { size: 58, weight: 700 })
      );
    })
    .join("");
  return { width: columns * w, height: 5 * h, body };
}

function brailleCell(): Diagram {
  const dots = [1, 2, 3, 4, 5, 6]
    .map(n => {
      const [x, y] = [n > 3 ? 370 : 210, 130 + ((n - 1) % 3) * 150];
      return (
        `<circle cx="${x}" cy="${y}" r="54" fill="${WHITE}" stroke="${INK}" stroke-width="6"/>` +
        text(x, y + 23, String(n), { size: 66, weight: 700 })
      );
    })
    .join("");
  return {
    width: 1100,
    height: 640,
    body:
      `<rect x="110" y="36" width="360" height="488" rx="30" fill="#f3f3ec" stroke="${INK}" stroke-width="4"/>` +
      dots +
      text(290, 600, "Dot numbers", { size: 54, weight: 600 }) +
      `<rect x="630" y="36" width="360" height="488" rx="30" fill="#f3f3ec" stroke="${INK}" stroke-width="4"/>` +
      at(730, 130, cell(BRAILLE.F!, 150, 54)) +
      text(810, 600, "F is dots 1, 2, 4", { size: 54, weight: 600 }),
  };
}

// ---- Rescue signals ----

function groundToAir(): Diagram {
  const strip = (d: string) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="42" stroke-linejoin="bevel"/><path d="${d}" fill="none" stroke="#f0762b" stroke-width="32" stroke-linejoin="bevel"/>`;
  const signs: [string, string[]][] = [
    ["M-80 -90 L0 90 L80 -90", ["Need help"]],
    ["M-80 -90 L80 90 M80 -90 L-80 90", ["Need medical", "help"]],
    ["M-70 95 V-90 L70 90 V-95", ["No"]],
    ["M-80 -95 L0 0 L80 -95 M0 -12 V95", ["Yes"]],
    ["M0 95 V-70 M-72 0 L0 -78 L72 0", ["Going", "this way"]],
  ];
  const place: Point[] = [
    [200, 0],
    [600, 0],
    [1000, 0],
    [400, 430],
    [800, 430],
  ];
  return {
    width: 1200,
    height: 880,
    body: signs
      .map(([d, meaning], i) => {
        const [x, y] = place[i]!;
        return (
          `<rect x="${x - 180}" y="${y + 16}" width="360" height="270" rx="16" fill="#dfe7cf"/>` +
          at(x, y + 151, strip(d)) +
          lines(x, y + 344, meaning, 52)
        );
      })
      .join(""),
  };
}

function signalMirror(): Diagram {
  const eye: Point = [330, 452];
  const plane: Point = [1130, 172];
  const along = (t: number): Point => [
    eye[0] + (plane[0] - eye[0]) * t,
    eye[1] + (plane[1] - eye[1]) * t,
  ];
  const [mx, my] = along(0.13);
  const [vx, vy] = along(0.5);
  return {
    width: 1300,
    height: 860,
    body:
      // Sun and its ray to the mirror.
      `<circle cx="560" cy="86" r="50" fill="${MARK}" stroke="${INK}" stroke-width="4"/>` +
      text(660, 104, "Sun", { size: 54, anchor: "start" }) +
      `<path d="M546 138 L${mx + 28} ${my + 46}" stroke="${MARK}" stroke-width="12"/>` +
      // Shoulders and the far arm that holds the mirror.
      limb([[240, 860], [240, 720]], 190, SHIRT) +
      limb([[244, 640], [246, 590]], 62, SKIN) +
      limb([[250, 720], [392, 760], [mx + 36, my + 124]], 48, SHIRT) +
      // The extended arm.
      limb([[250, 712], [480, 640], [vx - 10, vy + 104]], 46, SHIRT) +
      limb([[vx - 24, vy + 118], [vx - 2, vy + 70]], 40, SKIN) +
      limb([[vx - 4, vy + 60], [vx - 32, vy - 34]], 20, SKIN) +
      limb([[vx + 6, vy + 60], [vx + 40, vy - 18]], 20, SKIN) +
      // Head.
      `<path d="M318 398 C300 330 170 320 146 410 C126 490 150 590 212 612 L282 606 C312 606 322 584 318 560 L334 536 L322 520 L352 494 L328 452 Z" fill="${SKIN}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
      `<path d="M322 400 C300 318 160 306 138 414 C126 480 140 540 164 566 C190 540 184 480 214 440 C250 428 300 424 322 400 Z" fill="#3a2c25" stroke="${INK}" stroke-width="5"/>` +
      `<circle cx="${eye[0] - 30}" cy="${eye[1] + 10}" r="8" fill="${INK}"/>` +
      // The mirror, just under the line of sight, and the hand on it.
      `<path d="M${mx - 14} ${my + 12} L${mx + 64} ${my + 90}" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M${mx - 12} ${my + 14} L${mx + 62} ${my + 88}" stroke="#d6e6ee" stroke-width="16" stroke-linecap="round"/>` +
      limb([[mx + 40, my + 112], [mx + 60, my + 84]], 26, SKIN) +
      // Flash to the hand.
      `<path d="M${mx + 28} ${my + 46} L${vx - 34} ${vy + 34}" stroke="${MARK}" stroke-width="12"/>` +
      // Line of sight.
      `<path d="M${eye[0] - 12} ${eye[1] + 4} L${plane[0] - 60} ${plane[1] + 21}" stroke="#b4472e" stroke-width="7" stroke-dasharray="20 14"/>` +
      // Aircraft.
      shape(
        "M1070 186 Q1090 150 1140 156 L1210 160 L1240 118 L1262 120 L1254 176 Q1200 200 1110 200 Z",
        "#f4f1e6",
      ) +
      shape("M1130 176 L1206 226 L1232 226 L1186 176 Z", "#cfd6d8") +
      text(520, 772, "Mirror by", { size: 54, anchor: "start" }) +
      text(520, 832, "your eye", { size: 54, anchor: "start" }) +
      `<path d="M510 752 L${mx + 40} ${my + 128}" stroke="${INK}" stroke-width="4"/>` +
      text(870, 470, "V fingers around", { size: 54, anchor: "start" }) +
      text(870, 530, "the aircraft", { size: 54, anchor: "start" }) +
      `<path d="M860 452 L${vx + 48} ${vy + 34}" stroke="${INK}" stroke-width="4"/>`,
  };
}

// ---- Silent Scout signals ----

/** Head, neck and shirt from the front. Shoulders are at x = ±62, y = 0. */
const trunk =
  limb([[0, -20], [0, -50]], 30, SKIN) +
  shape("M-66 -14 Q0 -44 66 -14 Q84 60 78 170 H-78 Q-84 60 -66 -14 Z", "#cdb98d") +
  shape("M-34 -26 L0 40 L34 -26 L0 -8 Z", "#9c3b32") +
  face([0, -92], 46);

const sleeve = (points: Point[]) => limb(points, 32, "#cdb98d");
const hand = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="21" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
const palm = (x: number, y: number) =>
  [-15, -5, 5, 15]
    .map(dx => limb([[x + dx, y], [x + dx * 1.3, y - 34]], 8, SKIN))
    .join("") +
  limb([[x + 14, y + 8], [x + 32, y - 12]], 9, SKIN) +
  hand(x, y);
const hanging = (side: 1 | -1) =>
  sleeve([
    [64 * side, 4],
    [98 * side, 84],
    [94 * side, 160],
  ]);
const curve = (d: string) =>
  `<path d="${d}" fill="none" stroke="#b4472e" stroke-width="11" marker-end="url(#head)"/>`;

function silentSignals(): Diagram {
  const out = (side: 1 | -1, y: number) =>
    sleeve([
      [64 * side, 4],
      [170 * side, 4 + y / 2],
    ]) + hand(192 * side, 4 + y * 0.6);
  const signals: [string[], string][] = [
    [
      ["Attention"],
      hanging(1) +
        trunk +
        sleeve([
          [-64, 4],
          [-112, -84], [-104, -160],
        ]) +
        [-15, 0, 15]
          .map(dx => limb([[-104 + dx, -188], [-104 + dx * 1.2, -240]], 9, SKIN))
          .join("") +
        `<circle cx="-104" cy="-180" r="25" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>` +
        limb([[-88, -164], [-118, -176]], 10, SKIN),
    ],
    [
      ["Gather"],
      hanging(1) +
        trunk +
        sleeve([
          [-64, 4],
          [-92, -80],
          [-84, -164],
        ]) +
        hand(-84, -184) +
        curve("M-34 -214 A54 22 0 1 0 -50 -190"),
    ],
    [["Line up"], out(-1, 0) + out(1, 0) + trunk],
    [["Half circle"], out(-1, 90) + out(1, 90) + trunk],
    [
      ["Stop"],
      hanging(1) +
        trunk +
        sleeve([
          [-64, 4],
          [-94, -80],
          [-92, -160],
        ]) +
        palm(-92, -184),
    ],
    [
      ["Hurry"],
      hanging(1) +
        trunk +
        sleeve([
          [-64, 4],
          [-124, -46],
          [-98, -140],
        ]) +
        hand(-98, -160) +
        curve("M-160 -120 V-206") +
        curve("M-160 -166 V-78"),
    ],
  ];
  return {
    width: 1320,
    height: 1100,
    body: signals
      .map(([name, body], i) => {
        const [x, y] = [220 + (i % 3) * 440, Math.floor(i / 3) * 550];
        return (
          `<clipPath id="s${i}"><rect x="${x - 212}" y="${y}" width="424" height="450"/></clipPath>` +
          `<rect x="${x - 212}" y="${y + 8}" width="424" height="442" rx="16" fill="#eef4f7"/>` +
          `<g clip-path="url(#s${i})">${at(x, y + 280, body, 0.98)}</g>` +
          text(x, y + 516, name[0]!, { size: 58, weight: 700 })
        );
      })
      .join(""),
  };
}

// ---- Trail signs ----

const WOOD = "#a9743f";
const STONE = "#b9bdb6";
const stick = (x1: number, y1: number, x2: number, y2: number) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${WOOD}" stroke-width="16" stroke-linecap="round"/>`;
const stone = (x: number, y: number, rx: number, ry: number) =>
  `<path d="M${x - rx} ${y + ry * 0.2} Q${x - rx * 0.9} ${y - ry} ${x - rx * 0.1} ${y - ry} Q${x + rx * 0.9} ${y - ry * 1.05} ${x + rx} ${y + ry * 0.1} Q${x + rx * 0.9} ${y + ry} ${x} ${y + ry} Q${x - rx * 0.95} ${y + ry} ${x - rx} ${y + ry * 0.2} Z" fill="${STONE}" stroke="${INK}" stroke-width="4"/>`;

function trailSigns(): Diagram {
  const pebbles = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * 2 * Math.PI;
    return stone(Math.cos(a) * 92, Math.sin(a) * 92, 19, 16);
  }).join("");
  const box =
    stick(-140, -60, 0, -60) +
    stick(-140, 60, 0, 60) +
    stick(-140, -60, -140, 60) +
    stick(0, -60, 0, 60);
  const signs: [string, string[]][] = [
    [
      stick(-120, 0, 120, 0) + stick(120, 0, 62, -56) + stick(120, 0, 62, 56),
      ["This is", "the way"],
    ],
    [stick(-85, -85, 85, 85) + stick(85, -85, -85, 85), ["Not this", "way"]],
    [
      box +
        text(-70, 30, "3", { size: 90, weight: 700 }) +
        stick(20, 0, 145, 0) +
        stick(145, 0, 104, -40) +
        stick(145, 0, 104, 40),
      ["Go 3 steps", "this way"],
    ],
    [stone(0, 48, 82, 46) + stone(0, -34, 46, 34), ["This is", "the trail"]],
    [
      stone(-40, 48, 82, 46) + stone(-40, -34, 46, 34) + stone(96, 62, 42, 32),
      ["Turn", "right"],
    ],
    [
      stone(40, 48, 82, 46) + stone(40, -34, 46, 34) + stone(-96, 62, 42, 32),
      ["Turn", "left"],
    ],
    [pebbles + stone(0, 0, 26, 22), ["End of", "the trail"]],
  ];
  const place = (i: number): Point =>
    i < 6
      ? [220 + (i % 3) * 440, Math.floor(i / 3) * 440]
      : [660, 880];
  return {
    width: 1320,
    height: 1320,
    body: signs
      .map(([body, meaning], i) => {
        const [x, y] = place(i);
        return (
          `<rect x="${x - 205}" y="${y + 10}" width="410" height="270" rx="16" fill="#efe9d8"/>` +
          at(x, y + 145, body) +
          lines(x, y + 340, meaning, 56)
        );
      })
      .join(""),
  };
}

// ---- USGS map symbols ----

function mapSymbols(): Diagram {
  const CYAN = "#0f9fbf";
  const BROWN = "#a3592a";
  const wave = "M20 74 Q70 40 120 70 T220 62";
  const path = (d: string, color: string, width: number, o = "") =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" ${o}/>`;
  const symbols: [string[], string][] = [
    [["Stream, flows", "all year"], path(wave, CYAN, 7)],
    [
      ["Stream, dry", "part of the year"],
      path(wave, CYAN, 7, `stroke-dasharray="40 10 6 8 6 8 6 10"`),
    ],
    [
      ["Lake or pond"],
      `<path d="M40 74 Q30 30 100 32 Q200 14 206 60 Q214 104 130 100 Q56 112 40 74 Z" fill="#cfeaf1" stroke="${CYAN}" stroke-width="6"/>`,
    ],
    [["Woodland"], `<path d="M20 14 H220 V106 H20 Z" fill="#cfe6c4"/>`],
    [
      ["Contour line"],
      path("M20 90 Q100 60 220 34", BROWN, 4),
    ],
    [
      ["Index contour,", "with elevation"],
      path("M20 94 Q40 88 58 82 M190 42 Q206 37 220 32", BROWN, 9) +
        `<text transform="translate(123 76) rotate(-15)" font-size="40" font-weight="600" text-anchor="middle" fill="${BROWN}">6000</text>`,
    ],
    [["Trail"], path("M20 60 H220", INK, 7, `stroke-dasharray="22 13"`)],
    [["Road, light duty"], path("M20 50 H220 M20 72 H220", INK, 6)],
    [["Building"], `<path d="M92 36 H148 V84 H92 Z" fill="${INK}"/>`],
    [
      ["Bench mark,", "with elevation"],
      text(58, 58, "BM", { size: 40 }) +
        path("M96 44 L124 72 M124 44 L96 72", INK, 6) +
        text(178, 88, "5280", { size: 40 }),
    ],
  ];
  return {
    width: 1300,
    height: 830,
    body: symbols
      .map(([name, body], i) => {
        const [x, y] = [Math.floor(i / 5) * 650, (i % 5) * 166];
        return (
          `<rect x="${x + 8}" y="${y + 10}" width="634" height="146" rx="12" fill="#f7f5ee"/>` +
          at(x + 14, y + 23, body) +
          name
            .map((word, k) =>
              text(
                x + 262,
                y + (name.length === 1 ? 98 : 72) + k * 52,
                word,
                { size: 46, anchor: "start" },
              ),
            )
            .join("")
        );
      })
      .join(""),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "ground-to-air-signals": groundToAir,
  "signal-mirror-aim": signalMirror,
  "semaphore-and-signal-flag": twoFlagSystems,
  "semaphore-alphabet": semaphoreAlphabet,
  "ten-signal-flags": tenFlags,
  "braille-cell-dots": brailleCell,
  "braille-alphabet": brailleAlphabet,
  "silent-scout-signals": silentSignals,
  "trail-signs": trailSigns,
  "map-symbols": mapSymbols,
};
