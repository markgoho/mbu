import { INK, LINE, line, MUTED, text, type Diagram } from "./draw";
import {
  arrow,
  at,
  dot,
  GEAR,
  label,
  limb,
  SKIN,
  type Point,
} from "./shared/figure";
import {
  arm,
  face,
  floor,
  head,
  leg,
  neck,
  SHOE,
  SHORTS,
  TOP,
  torso,
} from "./shared/person";

const [W, H] = [600, 470];
const FLOOR = 372;

/** Straight body from the shoulders to the heels. */
function flat(shoulder: Point, ankle: Point): string {
  const p = (t: number): Point => [
    ankle[0] + (shoulder[0] - ankle[0]) * t,
    ankle[1] + (shoulder[1] - ankle[1]) * t,
  ];
  const at110: Point = [
    shoulder[0] + (shoulder[0] - ankle[0]) * 0.15,
    shoulder[1] + (shoulder[1] - ankle[1]) * 0.15,
  ];
  return (
    neck(shoulder, at110) +
    leg(p(0.6), p(0.3), p(0.02), [ankle[0] - 2, FLOOR - 12]) +
    torso(shoulder, p(0.6)) +
    head(at110, 30, 1, 62)
  );
}

const pushUp = () =>
  flat([425, 238], [115, 340]) +
  arm([425, 238], [398, 300], [428, 358]) +
  arrow("M335 150 L335 215") +
  floor(40, 560, FLOOR);

const plank = () =>
  flat([420, 288], [105, 346]) +
  arm([420, 288], [420, 356], [492, 358]) +
  floor(40, 560, FLOOR);

const squat = () => {
  const [hip, sh]: [Point, Point] = [
    [205, 268],
    [262, 158],
  ];
  return (
    neck(sh, [280, 108]) +
    leg(hip, [300, 270], [262, 354], [308, 360]) +
    torso(sh, hip) +
    head([282, 100], 32) +
    arm(sh, [330, 170], [398, 166]) +
    arrow("M120 160 L120 250") +
    floor(40, 560, FLOOR)
  );
};

const lunge = () => {
  const [hip, sh]: [Point, Point] = [
    [270, 258],
    [270, 136],
  ];
  return (
    neck(sh, [272, 90]) +
    leg(hip, [256, 326], [168, 334], [160, 360]) +
    leg(hip, [366, 262], [366, 354], [412, 360]) +
    torso(sh, hip) +
    head([272, 80], 32) +
    arm(sh, [222, 190], [262, 238]) +
    floor(40, 560, FLOOR)
  );
};

const row = () => {
  const [hip, sh]: [Point, Point] = [
    [205, 205],
    [322, 162],
  ];
  return (
    neck(sh, [370, 146]) +
    leg(hip, [270, 272], [238, 354], [284, 360]) +
    torso(sh, hip) +
    head([380, 142], 32, 1, 30) +
    `<path d="M350 262 q-22 -30 0 -36 q24 6 2 36" fill="none" stroke="${INK}" stroke-width="7"/><rect x="306" y="258" width="92" height="92" rx="22" fill="${GEAR}" stroke="${INK}" stroke-width="5"/><rect x="322" y="300" width="60" height="38" rx="8" fill="none" stroke="${INK}" stroke-width="4"/>` +
    arm(sh, [272, 196], [348, 234]) +
    arrow("M450 330 L450 235") +
    floor(40, 560, FLOOR)
  );
};

const carry = () => {
  const jug = (x: number) =>
    `<path d="M${x - 14} 262 h28 v14 q26 10 26 34 v36 q0 10 -10 10 h-60 q-10 0 -10 -10 v-36 q0 -24 26 -34 Z" fill="#dcebf3" stroke="${INK}" stroke-width="5"/><path d="M${x - 26} 300 h52" stroke="${INK}" stroke-width="4"/>`;
  return (
    limb(
      [
        [300, 130],
        [300, 90],
      ],
      24,
      SKIN,
    ) +
    limb(
      [
        [278, 240],
        [274, 300],
        [272, 352],
      ],
      32,
      SKIN,
    ) +
    limb(
      [
        [322, 240],
        [326, 300],
        [328, 352],
      ],
      32,
      SKIN,
    ) +
    limb(
      [
        [268, 358],
        [256, 360],
      ],
      20,
      SHOE,
    ) +
    limb(
      [
        [332, 358],
        [344, 360],
      ],
      20,
      SHOE,
    ) +
    limb(
      [
        [280, 232],
        [278, 276],
      ],
      40,
      SHORTS,
    ) +
    limb(
      [
        [320, 232],
        [322, 276],
      ],
      40,
      SHORTS,
    ) +
    `<path d="M250 130 Q300 112 350 130 L342 238 L258 238 Z" fill="${TOP}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    jug(212) +
    jug(388) +
    arm([256, 142], [226, 200], [212, 258]) +
    arm([344, 142], [374, 200], [388, 258]) +
    face([300, 76], 34) +
    floor(40, 560, FLOOR)
  );
};

const sitUp = () => {
  // Knees bent, arms crossed on the chest, a partner on the feet
  const [hip, sh]: [Point, Point] = [
    [220, 346],
    [148, 246],
  ];
  return (
    // partner, kneeling
    leg([520, 318], [452, 356], [540, 358], [560, 356]) +
    torso([474, 204], [520, 312]) +
    neck([474, 204], [452, 160]) +
    head([448, 152], 31, -1, -18) +
    leg(hip, [292, 254], [352, 352], [396, 360]) +
    neck(sh, [128, 206]) +
    torso(sh, hip) +
    head([124, 198], 31, 1, -30) +
    arm(sh, [214, 268], [166, 232]) +
    arm([474, 204], [430, 262], [372, 338]) +
    arrow("M70 330 Q46 270 72 212") +
    floor(20, 580, FLOOR)
  );
};

const pullUp = () => {
  const side = (s: 1 | -1) =>
    arm([300 + 42 * s, 140], [300 + 98 * s, 176], [300 + 92 * s, 104]);
  return (
    `<path d="M120 ${FLOOR} V100 H480 V${FLOOR}" fill="none" stroke="${INK}" stroke-width="16"/>` +
    limb(
      [
        [300, 130],
        [300, 90],
      ],
      24,
      SKIN,
    ) +
    limb(
      [
        [284, 244],
        [284, 292],
        [290, 336],
      ],
      30,
      SKIN,
    ) +
    limb(
      [
        [316, 244],
        [316, 292],
        [310, 336],
      ],
      30,
      SKIN,
    ) +
    limb(
      [
        [290, 338],
        [290, 350],
      ],
      20,
      SHOE,
    ) +
    limb(
      [
        [310, 338],
        [310, 350],
      ],
      20,
      SHOE,
    ) +
    limb(
      [
        [284, 236],
        [284, 272],
      ],
      36,
      SHORTS,
    ) +
    limb(
      [
        [316, 236],
        [316, 272],
      ],
      36,
      SHORTS,
    ) +
    `<path d="M252 132 Q300 116 348 132 L338 238 L262 238 Z" fill="${TOP}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    face([300, 58], 34) +
    `<path d="M120 100 H480" stroke="${INK}" stroke-width="16"/>` +
    side(1) +
    side(-1) +
    dot([392, 100], 16) +
    dot([208, 100], 16) +
    arrow("M430 300 L430 200") +
    floor(40, 560, FLOOR)
  );
};

function grid(panels: [string, string][]): Diagram {
  const body = panels
    .map(([name, draw], i) =>
      at(
        (i % 2) * W,
        Math.floor(i / 2) * H,
        `<rect x="6" y="6" width="${W - 12}" height="${H - 12}" fill="none" stroke="${LINE}" stroke-width="3"/>` +
          draw +
          text(W / 2, 438, name, { size: 50, weight: 700 }),
      ),
    )
    .join("");
  return { width: 2 * W, height: Math.ceil(panels.length / 2) * H, body };
}

// 5th and 85th percentile at each birthday from 11 to 18
const BOYS = [
  [14.6, 15, 15.5, 16, 16.6, 17.1, 17.7, 18.2],
  [20.2, 21, 21.9, 22.7, 23.5, 24.2, 24.9, 25.6],
] as const;
const GIRLS = [
  [14.4, 14.8, 15.3, 15.8, 16.3, 16.8, 17.2, 17.5],
  [20.9, 21.7, 22.6, 23.3, 24, 24.7, 25.2, 25.6],
] as const;

/** CDC 2000 growth charts, BMI-for-age: 5th and 85th percentiles at 11 to 18. */
function bmiForAge(): Diagram {
  const data = {
    Boys: BOYS,
    Girls: GIRLS,
  };
  const [w, h] = [1040, 1240];
  const X = (age: number) => 150 + (age - 11) * 98;
  let body = "";
  Object.entries(data).forEach(([who, [low, high]], i) => {
    const top = 90 + i * 590;
    const Y = (bmi: number) => top + 420 - (bmi - 13) * 28;
    const curve = (v: readonly number[]) =>
      v.map((b, k) => `${X(11 + k)} ${Y(b)}`);
    body += text(150, top - 24, who, {
      size: 56,
      weight: 700,
      anchor: "start",
    });
    body += text(132, top - 24, "BMI", {
      size: 44,
      anchor: "end",
      fill: MUTED,
    });
    for (let b = 15; b <= 27; b += 4)
      body +=
        `<line x1="150" x2="836" y1="${Y(b)}" y2="${Y(b)}" stroke="#d6d9d2" stroke-width="3"/>` +
        text(132, Y(b) + 15, String(b), {
          size: 44,
          anchor: "end",
          fill: MUTED,
        });
    body += `<path d="M${curve(low).join(" L")} L${curve(high).reverse().join(" L")} Z" fill="#cfe0b8"/>`;
    for (const v of [low, high])
      body += `<path d="M${curve(v).join(" L")}" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>`;
    body += line(150, top + 420, 836, top + 420);
    for (let a = 11; a <= 18; a++)
      body += text(X(a), top + 468, String(a), { size: 44, fill: MUTED });
    const mid = (Y(low[4]!) + Y(high[4]!)) / 2;
    body += text(X(14.5), mid + 16, "Healthy range", { size: 52, weight: 700 });
    body += text(852, Y(high[7]!) + 16, "85th", {
      size: 46,
      anchor: "start",
      weight: 600,
    });
    body += text(852, Y(low[7]!) + 16, "5th", {
      size: 46,
      anchor: "start",
      weight: 600,
    });
  });
  body += text(493, 1222, "Age", { size: 48, weight: 700 });
  return { width: w, height: h, body };
}

/** A typical night. Deep sleep early, REM late. Source: NINDS, Brain Basics. */
function sleepStages(): Diagram {
  const [x0, perHour] = [230, 104];
  const Y = { Awake: 130, REM: 250, Light: 370, Deep: 490 } as const;
  type Stage = keyof typeof Y;
  // stage and minutes
  const night: [Stage, number][] = [
    ["Awake", 12],
    ["Light", 23],
    ["Deep", 45],
    ["Light", 12],
    ["REM", 8],
    ["Light", 25],
    ["Deep", 35],
    ["Light", 18],
    ["REM", 16],
    ["Light", 40],
    ["Deep", 16],
    ["Light", 16],
    ["REM", 24],
    ["Light", 58],
    ["REM", 34],
    ["Light", 52],
    ["REM", 42],
    ["Light", 24],
    ["Awake", 40],
  ];
  const fill: Record<Stage, string> = {
    Awake: "#e6e8e2",
    REM: "#e9b949",
    Light: "#c4d6e4",
    Deep: "#41698c",
  };
  let body = "";
  for (const [name, y] of Object.entries(Y))
    body +=
      text(200, y + 17, name, { size: 50, weight: 700, anchor: "end" }) +
      `<line x1="${x0}" x2="${x0 + 9 * perHour}" y1="${y + 45}" y2="${y + 45}" stroke="#d6d9d2" stroke-width="3"/>`;
  let t = 0;
  let last: number | undefined;
  for (const [stage, minutes] of night) {
    const x = x0 + (t / 60) * perHour;
    const w = (minutes / 60) * perHour;
    if (last !== undefined) body += line(x, last, x, Y[stage]);
    body += `<rect x="${x}" y="${Y[stage] - 34}" width="${w}" height="68" fill="${fill[stage]}" stroke="${INK}" stroke-width="4"/>`;
    last = Y[stage];
    t += minutes;
  }
  for (const [hour, name] of [
    [0, "10 p.m."],
    [3, "1 a.m."],
    [6, "4 a.m."],
    [9, "7 a.m."],
  ] as const)
    body +=
      line(x0 + hour * perHour, 545, x0 + hour * perHour, 565) +
      text(x0 + hour * perHour, 612, name, { size: 44, fill: MUTED });
  body += label(x0 + 1.6 * perHour, 66, "Most deep sleep", 46);
  body += label(x0 + 7 * perHour, 66, "Most REM sleep", 46);
  return { width: 1240, height: 650, body };
}

export const diagrams = {
  "exercise-form-grid": () =>
    grid([
      ["Push-up", pushUp()],
      ["Squat", squat()],
      ["Forward lunge", lunge()],
      ["Front plank", plank()],
      ["Backpack row", row()],
      ["Farmer’s carry", carry()],
    ]),
  "fitness-test-form": () =>
    grid([
      ["Sit-up", sitUp()],
      ["Plank hold", plank()],
      ["Push-up", pushUp()],
      ["Pull-up", pullUp()],
    ]),
  "bmi-for-age-range": bmiForAge,
  "sleep-stages-night": sleepStages,
};
