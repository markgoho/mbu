import { INK, LINE, MARK, text, type Diagram } from "./draw";
import {
  arrow,
  at,
  dot,
  GEAR,
  helmetHead,
  label,
  limb,
  PANTS,
  pointer,
  profile,
  reach,
  SHIRT,
  SKIN,
  type Point,
} from "./shared/figure";

const ROAD = "#d9dad6";
const GRASS = "#c3d1ab";
const CAR = "#a9b7c0";
const YELLOW = "#d9a400";

/** A car from above, pointing up, centered on (0, 0). 6 by 15 feet at 40 px. */
const car = (extra = "") =>
  `<rect x="-120" y="-300" width="240" height="600" rx="70" fill="${CAR}" stroke="${INK}" stroke-width="6"/>
  <path d="M-92 -120 Q0 -165 92 -120 L78 -50 L-78 -50 Z M-82 190 L82 190 L92 240 Q0 262 -92 240 Z" fill="#fff" stroke="${INK}" stroke-width="5"/>${extra}`;

/** A cyclist from above, riding up the page, centered on (0, 0). */
const riderAbove = () =>
  `<path d="M0 -118 L0 118" stroke="${INK}" stroke-width="16" stroke-linecap="round"/>
  <path d="M-42 -62 Q0 -84 42 -62" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>` +
  limb(
    [
      [-26, 18],
      [-40, -58],
    ],
    15,
    SHIRT,
  ) +
  limb(
    [
      [26, 18],
      [40, -58],
    ],
    15,
    SHIRT,
  ) +
  `<ellipse cx="0" cy="34" rx="37" ry="30" fill="${SHIRT}" stroke="${INK}" stroke-width="5"/>
  <ellipse cx="0" cy="-12" rx="25" ry="31" fill="${GEAR}" stroke="${INK}" stroke-width="5"/><path d="M0 -36 L0 12 M-12 -30 L-12 6 M12 -30 L12 6" stroke="${INK}" stroke-width="4"/>`;

const laneArrow = (x: number, y: number, turn = 0) =>
  `<path transform="translate(${x} ${y}) rotate(${turn})" d="M-9 90 L-9 -30 L-34 -30 L0 -90 L34 -30 L9 -30 L9 90 Z" fill="#fff" stroke="${INK}" stroke-width="4"/>`;

function doorZone(): Diagram {
  // 40 px to a foot: lanes 11 ft, parking 8 ft, cars 6 ft wide
  const h = 1180;
  const body =
    `<rect width="1240" height="${h}" fill="${ROAD}"/>
    <rect x="1200" width="40" height="${h}" fill="${GRASS}"/>
    <path d="M1200 0 V${h}" stroke="${INK}" stroke-width="6"/>
    <path d="M433 0 V${h} M447 0 V${h}" stroke="${YELLOW}" stroke-width="8"/>
    <rect x="760" y="0" width="160" height="${h}" fill="#f1b6a3"/>
    <path d="M760 0 V${h}" stroke="${INK}" stroke-width="5" stroke-dasharray="22 16"/>` +
    at(1040, 300, car()) +
    at(1040, 950, car()) +
    `<path d="M922 205 L792 290" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M922 205 L792 290" stroke="${CAR}" stroke-width="12" stroke-linecap="round"/>` +
    at(620, 640, riderAbove()) +
    laneArrow(220, 330, 180) +
    laneArrow(600, 200) +
    label(840, 660, "4 ft", 60, "middle", 700) +
    label(840, 860, "Door", 54) +
    label(840, 920, "zone", 54) +
    label(220, 650, "Oncoming", 54) +
    label(220, 712, "traffic", 54) +
    label(600, 960, "Ride with", 54) +
    label(600, 1022, "traffic", 54);
  return { width: 1240, height: h, body };
}

/** A rider seen from behind. Their left is on the left. */
const riderBehind = (left: Point[], right: Point[], palm: Point) => {
  const arm = (p: Point[]) => limb(p, 26, SHIRT) + dot(p.at(-1)!, 19);
  return (
    `<rect x="-14" y="150" width="28" height="250" rx="14" fill="#5b5b5b" stroke="${INK}" stroke-width="5"/>
    <path d="M-95 60 H95" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>` +
    limb(
      [
        [-28, 140],
        [-48, 235],
        [-36, 330],
      ],
      32,
      PANTS,
    ) +
    limb(
      [
        [28, 140],
        [48, 225],
        [36, 285],
      ],
      32,
      PANTS,
    ) +
    arm(left) +
    arm(right) +
    limb(
      [
        [0, -40],
        [0, 112],
      ],
      84,
      SHIRT,
    ) +
    `<path d="M-46 146 Q0 122 46 146 Q30 172 0 170 Q-30 172 -46 146 Z" fill="${INK}"/>
    <rect x="-16" y="-108" width="32" height="34" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
    <circle cy="-128" r="42" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
    <path d="M-52 -122 A52 60 0 0 1 52 -122 Q0 -108 -52 -122 Z" fill="${GEAR}" stroke="${INK}" stroke-width="5"/><path d="M-20 -172 L-20 -124 M0 -178 L0 -122 M20 -172 L20 -124" stroke="${INK}" stroke-width="6"/>` +
    `<circle cx="${palm[0]}" cy="${palm[1]}" r="22" fill="${MARK}" stroke="${INK}" stroke-width="5"/>`
  );
};

function handSignals(): Diagram {
  const barLeft: Point[] = [
    [-40, -50],
    [-92, 0],
    [-92, 58],
  ];
  const barRight: Point[] = [
    [40, -50],
    [92, 0],
    [92, 58],
  ];
  const cell = (
    col: number,
    row: number,
    title: string,
    left: Point[],
    right: Point[],
    palm: Point,
  ) =>
    at(
      col * 600,
      row * 680,
      `<rect x="8" y="8" width="584" height="664" fill="none" stroke="${LINE}" stroke-width="3"/>` +
        at(300, 198, riderBehind(left, right, palm), 0.94) +
        text(300, 652, title, { size: 56, weight: 700 }),
    );
  const body =
    cell(
      0,
      0,
      "Left turn",
      [
        [-40, -50],
        [-235, -50],
      ],
      barRight,
      [-235, -50],
    ) +
    cell(
      1,
      0,
      "Right turn",
      barLeft,
      [
        [40, -50],
        [235, -50],
      ],
      [235, -50],
    ) +
    cell(
      0,
      1,
      "Or: right turn",
      [
        [-40, -50],
        [-145, -50],
        [-145, -165],
      ],
      barRight,
      [-145, -165],
    ) +
    cell(
      1,
      1,
      "Stop",
      [
        [-40, -50],
        [-145, -50],
        [-145, 65],
      ],
      barRight,
      [-145, 65],
    );
  return { width: 1200, height: 1360, body };
}

function crossing(): Diagram {
  // two-way streets, 200 px a lane, crossing in the middle of a square
  const [a, m, b, size] = [400, 600, 800, 1200];
  const small = (x: number, y: number, turn: number) =>
    `<g transform="translate(${x} ${y}) rotate(${turn}) scale(.42)">${car()}</g>`;
  const tag = (x: number, y: number, n: string) =>
    `<circle cx="${x}" cy="${y}" r="42" fill="${MARK}" stroke="${INK}" stroke-width="5"/>` +
    text(x, y + 20, n, { size: 58, weight: 700 });
  const body =
    `<rect width="${size}" height="${size}" fill="${GRASS}"/>
    <path d="M${a} 0 H${b} V${size} H${a} Z M0 ${a} H${size} V${b} H0 Z" fill="${ROAD}"/>
    <path d="M${a} 0 V${a} H0 M${b} 0 V${a} H${size} M0 ${b} H${a} V${size} M${size} ${b} H${b} V${size}" fill="none" stroke="${INK}" stroke-width="5"/>
    <path d="M${m} 0 V${a} M${m} ${b} V${size} M0 ${m} H${a} M${b} ${m} H${size}" stroke="${YELLOW}" stroke-width="10"/>
    <path d="M${m + 5} ${b + 12} H${b} M${a} ${a - 12} H${m - 5} M${b + 12} ${a} V${m - 5}" stroke="#fff" stroke-width="16"/>` +
    small(500, 235, 180) +
    small(655, 1010, 0) +
    small(1060, 500, 270) +
    arrow("M500 375 L500 470 Q505 690 700 695 L890 695") +
    arrow("M655 870 Q655 735 790 735 L890 735") +
    arrow("M925 500 L690 500") +
    `<path d="M745 850 L745 440" stroke="#2b6cb0" stroke-width="13" stroke-dasharray="26 18"/><path d="M745 395 l-30 48 h60 Z" fill="#2b6cb0"/>` +
    at(745, 960, riderAbove(), 0.72) +
    tag(380, 235, "1") +
    tag(535, 1010, "2") +
    tag(1060, 340, "3") +
    label(850, 1010, "You", 60, "start", 700);
  return { width: size, height: size, body };
}

const HAND: Point = [398, -306];

/** A bicycle from the side, facing right, wheels on y = 150. */
const bike = (saddle: number) =>
  `<g fill="none" stroke="${INK}">
    <circle cx="0" cy="0" r="142" stroke-width="16"/><circle cx="440" cy="0" r="142" stroke-width="16"/>
    <g stroke-width="15" stroke-linejoin="round" stroke-linecap="round"><path d="M0 0 L170 12 L128 -170 Z M128 -170 L362 -205 M170 12 L372 -165 M352 -238 L375 -160 L440 0 M128 -170 L${128 - (saddle - 170) * 0.23} ${-saddle}"/><path d="M352 -238 L352 -262 L402 -306" stroke-width="13"/></g>
    <path d="M${72 - (saddle - 170) * 0.23} ${-saddle - 6} L${180 - (saddle - 170) * 0.23} ${-saddle}" stroke-width="20" stroke-linecap="round"/>
    <circle cx="170" cy="12" r="30" stroke-width="9"/><path d="M104 12 L236 12" stroke-width="13" stroke-linecap="round"/>
    <path d="M412 -302 L432 -250" stroke-width="9" stroke-linecap="round"/>
  </g>`;

const shoe = ([x, y]: Point) =>
  limb(
    [
      [x - 26, y - 10],
      [x + 26, y - 6],
    ],
    22,
    "#5b5b5b",
  );

const rider = (hip: Point, shoulder: Point, head: Point, elbow: 1 | -1) => {
  const [front, rear]: Point[] = [
    [236, 2],
    [104, 2],
  ];
  return (
    reach(hip, rear, 178, 172, -1, 44, PANTS) +
    shoe(rear) +
    limb([shoulder, hip], 82, SHIRT) +
    reach(hip, front, 178, 172, -1, 44, PANTS) +
    shoe(front) +
    helmetHead(head, 50, 1, 0) +
    reach(shoulder, HAND, 122, 122, elbow, 30, SKIN) +
    dot(HAND, 20) +
    `<path d="M${HAND[0] + 12} ${HAND[1] + 4} L${HAND[0] + 28} ${HAND[1] + 24}" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M${HAND[0] + 12} ${HAND[1] + 4} L${HAND[0] + 28} ${HAND[1] + 24}" stroke="${SKIN}" stroke-width="12" stroke-linecap="round"/>`
  );
};

const ground = (w: number, y: number) =>
  `<rect x="0" y="${y}" width="${w}" height="70" fill="${ROAD}"/><path d="M0 ${y} H${w}" stroke="${INK}" stroke-width="5"/>`;

function emergencyStop(): Diagram {
  const body =
    ground(1040, 850) +
    at(260, 700, bike(235) + rider([-12, -250], [178, -400], [232, -480], -1)) +
    arrow("M200 250 L60 250") +
    label(24, 200, "Hips back", 50, "start") +
    label(700, 180, "Squeeze both", 50, "start") +
    label(700, 240, "brakes", 50, "start") +
    pointer(770, 262, 694, 408) +
    label(560, 905, "Pedals level", 50) +
    pointer(540, 862, 508, 726);
  return { width: 1040, height: 930, body };
}

function readyPosition(): Diagram {
  const body =
    ground(1040, 850) +
    at(260, 700, bike(190) + rider([140, -318], [300, -448], [372, -518], 1)) +
    label(24, 290, "Hips above", 50, "start") +
    label(24, 350, "the pedals", 50, "start") +
    pointer(300, 350, 380, 372) +
    label(740, 160, "Look ahead", 50, "start") +
    arrow("M690 190 L850 230") +
    label(740, 330, "Elbows bent", 50, "start") +
    label(735, 460, "1 finger on", 50, "start") +
    label(735, 520, "each brake", 50, "start") +
    label(560, 905, "Pedals level", 50) +
    pointer(540, 862, 508, 726);
  return { width: 1040, height: 930, body };
}

function helmetFit(): Diagram {
  const helmet = `
    <path d="M-20 5 L30 160 M75 5 L30 160 L-60 228 Q-110 262 -140 240" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>
    <path d="M-205 -10 C-190 -125 -100 -185 -10 -185 C110 -185 195 -110 205 -10 Q0 26 -205 -10 Z" fill="${GEAR}" stroke="${INK}" stroke-width="6"/>
    <path d="M-120 -90 Q-20 -140 90 -100 M-150 -50 Q-20 -90 140 -58" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`;
  const finger = (x1: number, y1: number, x2: number, y2: number) =>
    limb(
      [
        [x1, y1],
        [x2, y2],
      ],
      20,
      SKIN,
    );
  const tag = (y: number, big: string, a: string, b: string) =>
    text(120, y, big, { size: 110, weight: 700 }) +
    text(190, y - 46, a, { size: 48, anchor: "start" }) +
    text(190, y + 8, b, { size: 48, anchor: "start" });
  const body =
    at(
      760,
      360,
      profile(helmet) +
        finger(-330, 10, -190, 10) +
        finger(-330, 36, -190, 36) +
        finger(-235, 330, -128, 252),
    ) +
    tag(190, "2", "fingers", "above brow") +
    tag(510, "V", "straps meet", "below ear") +
    tag(740, "1", "finger", "under strap") +
    pointer(465, 480, 778, 505);
  return { width: 1040, height: 800, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "door-zone-lane-position": doorZone,
  "hand-signals-from-behind": handSignals,
  "crossing-conflicts": crossing,
  "emergency-stop-position": emergencyStop,
  "ready-position-side-view": readyPosition,
  "helmet-fit-2-v-1": helmetFit,
};
