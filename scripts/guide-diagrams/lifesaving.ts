import {
  ARROW,
  arrow,
  INK,
  limb,
  limbs,
  line,
  shape,
  SKIN,
  text,
  WATER,
  type Diagram,
} from "./draw";

type Point = readonly [number, number];

const TRUNKS = "#2f6f9f";
const SHORTS = "#c9762b";

const water = (y: number, width: number, height: number) =>
  `<rect x="0" y="${y}" width="${width}" height="${height - y}" fill="${WATER}"/>`;

/** The surface goes on last, so it shows where it crosses a body. */
const surface = (y: number, width: number) => {
  let d = `M0 ${y}`;
  for (let x = 0; x < width; x += 60) d += ` q15 -9 30 0 t30 0`;
  return `<path d="${d}" fill="none" stroke="#2b6cb0" stroke-width="7"/>`;
};

/** A head from the side. Up is the crown; `turn` tips it, in degrees. */
const profile = (x: number, y: number, turn: number, flip = false, r = 40) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${((flip ? -1 : 1) * r) / 40} ${r / 40})">
    <path d="M36 -10 L54 8 L36 12 Z" fill="${SKIN}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>
    <circle r="40" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
    <path d="M22 -34 A40 40 0 1 0 -26 30 Q-10 8 -4 -14 Q8 -18 22 -34 Z" fill="${INK}"/>
    <circle cx="22" cy="-7" r="4.5" fill="${INK}"/>
  </g>`;

/** Swimmers from the side: bare torso, trunks, legs. */
function body(neck: Point, hip: Point, legs: Point[][], suit = TRUNKS): string {
  const mid: Point = [
    hip[0] + (neck[0] - hip[0]) * 0.12,
    hip[1] + (neck[1] - hip[1]) * 0.12,
  ];
  const length = Math.hypot(neck[0] - hip[0], neck[1] - hip[1]);
  const top: Point = [
    neck[0] + ((neck[0] - hip[0]) / length) * 48,
    neck[1] + ((neck[1] - hip[1]) / length) * 48,
  ];
  return limbs(
    [[top, neck], 32, SKIN],
    ...legs.map(l => [[hip, ...l], 34, SKIN] as [Point[], number, string]),
    [[neck, hip], 56, SKIN],
    [[mid, hip], 56, suit],
    ...legs.map(
      l =>
        [
          [
            hip,
            [
              hip[0] + (l[0]![0] - hip[0]) * 0.35,
              hip[1] + (l[0]![1] - hip[1]) * 0.35,
            ],
          ],
          46,
          suit,
        ] as [Point[], number, string],
    ),
  );
}

const arm = (...points: Point[]) => limb(points, 26, SKIN);
const step = (x: number, y: number, n: number) =>
  `<circle cx="${x}" cy="${y}" r="38" fill="${INK}"/>` +
  text(x, y + 18, String(n), { size: 52, weight: 700, fill: "#fff" });

/** Source: Lifesaving pamphlet, pages 28 and 29. */
function distressOrDrowning(): Diagram {
  const [width, height, s] = [1300, 900, 330];
  let out = water(s, width, height);
  const face = (x: number, y: number, tilt: number) =>
    `<circle cx="${x}" cy="${y}" r="70" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>` +
    (tilt
      ? `<path d="M${x - 70} ${y - 6} A70 70 0 0 1 ${x + 70} ${y - 6} Q${x} ${y - 78} ${x - 70} ${y - 6} Z" fill="${INK}"/>`
      : `<path d="M${x - 70} ${y - 4} Q${x - 66} ${y - 72} ${x} ${y - 72} Q${x + 66} ${y - 72} ${x + 70} ${y - 4} Q${x} ${y - 46} ${x - 70} ${y - 4} Z" fill="${INK}"/>`) +
    `<circle cx="${x - 24}" cy="${y - (tilt ? 18 : -2)}" r="7" fill="${INK}"/><circle cx="${x + 24}" cy="${y - (tilt ? 18 : -2)}" r="7" fill="${INK}"/>` +
    `<ellipse cx="${x}" cy="${y + (tilt ? 18 : 34)}" rx="${tilt ? 15 : 20}" ry="${tilt ? 11 : 13}" fill="#7c2a20" stroke="${INK}" stroke-width="3"/>`;
  // both seen from the front, upright
  const torso = (x: number, y: number, suit: string) =>
    shape(
      `M${x - 34} ${y} Q${x - 92} ${y + 8} ${x - 88} ${y + 60} L${x - 58} ${y + 225} L${x + 58} ${y + 225} L${x + 88} ${y + 60} Q${x + 92} ${y + 8} ${x + 34} ${y} Z`,
      SKIN,
    ) +
    shape(
      `M${x - 62} ${y + 185} L${x + 62} ${y + 185} L${x + 66} ${y + 280} L${x + 8} ${y + 280} L${x} ${y + 245} L${x - 8} ${y + 280} L${x - 66} ${y + 280} Z`,
      suit,
    );

  const d = 340;
  const wide = (points: Point[]) => limb(points, 44, SKIN);
  // distressed: legs kick, one arm waves, one pushes water
  out += wide([
    [d - 36, 600],
    [d - 95, 680],
    [d - 45, 770],
  ]);
  out += wide([
    [d + 36, 600],
    [d + 105, 670],
    [d + 170, 745],
  ]);
  out += limb(
    [
      [d + 72, 372],
      [d + 150, 260],
      [d + 135, 120],
    ],
    38,
    SKIN,
  );
  out += limb(
    [
      [d - 72, 375],
      [d - 165, 420],
      [d - 230, 375],
    ],
    38,
    SKIN,
  );
  out += torso(d, 335, TRUNKS) + face(d, 255, 0);
  out += `<path d="M${d + 95} 70 q32 -22 62 -2 M${d + 100} 42 q34 -26 72 0" fill="none" stroke="${ARROW}" stroke-width="9" stroke-linecap="round"/>`;
  out += text(d - 200, 190, "“Help!”", { size: 56, weight: 700 });
  out += text(d, 872, "Distressed", { size: 58, weight: 700 });

  // drowning: upright, head back, mouth at the surface, legs still
  const a = 960;
  out += wide([
    [a - 34, 660],
    [a - 36, 770],
  ]);
  out += wide([
    [a + 34, 660],
    [a + 36, 770],
  ]);
  out += limb(
    [
      [a - 72, 428],
      [a - 160, 400],
      [a - 240, 425],
    ],
    38,
    SKIN,
  );
  out += limb(
    [
      [a + 72, 428],
      [a + 160, 400],
      [a + 240, 425],
    ],
    38,
    SKIN,
  );
  out += torso(a, 385, SHORTS) + face(a, 318, 1);
  out += arrow(a - 215, 470, a - 215, 550, 14);
  out += arrow(a + 215, 470, a + 215, 550, 14);
  out += text(a, 190, "Silent", { size: 56, weight: 700 });
  out += text(a, 872, "Drowning", { size: 58, weight: 700 });
  out += surface(s, width);
  return { width, height, body: out };
}

/** Source: Swimming pamphlet, page 53. */
export function feetfirstDive(): Diagram {
  const [width, height, s] = [1280, 900, 250];
  let out = water(s, width, height);
  // 1 tread, head up
  out += body(
    [150, 290],
    [150, 440],
    [
      [
        [215, 520],
        [170, 610],
      ],
      [
        [105, 530],
        [40, 590],
      ],
    ],
  );
  out += profile(155, 215, 0);
  out += arm([150, 300], [205, 340], [262, 285]);
  // 2 press down, rise
  out += body(
    [480, 185],
    [480, 340],
    [
      [
        [486, 440],
        [482, 545],
      ],
    ],
  );
  out += profile(484, 112, 0);
  out += arm([480, 200], [515, 275], [505, 350]);
  out += arrow(570, 290, 570, 400, 14);
  out += text(596, 360, "hands", { anchor: "start", size: 46, weight: 700 });
  // 3 sink, feet down, arms still at the sides
  out += body(
    [790, 330],
    [790, 485],
    [
      [
        [794, 585],
        [790, 690],
      ],
    ],
  );
  out += profile(793, 256, 0);
  out += arm([790, 345], [808, 420], [797, 495]);
  out += arrow(880, 520, 880, 640, 14);
  out += text(906, 596, "body", { anchor: "start", size: 46, weight: 700 });
  // 4 under: palms push the water up
  out += body(
    [1090, 480],
    [1090, 635],
    [
      [
        [1094, 735],
        [1090, 835],
      ],
    ],
  );
  out += profile(1093, 405, 0);
  out += arm([1090, 495], [1150, 450], [1150, 345]);
  out += arrow(1215, 440, 1215, 345, 14);
  out += text(1195, 306, "hands", { size: 46, weight: 700 });
  out += surface(s, width);
  [
    [60, 60],
    [390, 60],
    [700, 60],
    [1010, 60],
  ].forEach(([x, y], i) => (out += step(x!, y!, i + 1)));
  return { width, height, body: out };
}

/** Source: Swimming pamphlet, page 54. */
export function headfirstDive(): Diagram {
  const [width, height, s] = [1280, 900, 300];
  let out = water(s, width, height);
  // 1 glide forward, face down
  out += arm([128, 318], [35, 315]);
  out += body(
    [130, 325],
    [270, 325],
    [
      [
        [360, 325],
        [445, 322],
      ],
    ],
  );
  out += profile(76, 335, -90, true, 36);
  // 2 bend at the waist: hips at the surface, head and arms down
  out += arm([555, 448], [530, 560]);
  out += body(
    [560, 440],
    [600, 305],
    [
      [
        [690, 310],
        [780, 312],
      ],
    ],
  );
  out += profile(543, 507, 195, true, 36);
  // 3 legs lift
  out += arm([865, 480], [860, 600]);
  out += body(
    [866, 475],
    [880, 330],
    [
      [
        [935, 250],
        [990, 165],
      ],
    ],
  );
  out += profile(863, 541, 183, true, 36);
  // 4 straight down
  out += arm([1165, 480], [1165, 610]);
  out += body(
    [1165, 470],
    [1165, 320],
    [
      [
        [1165, 220],
        [1165, 118],
      ],
    ],
  );
  out += profile(1165, 536, 180, true, 36);
  out += arrow(1165, 665, 1165, 800, 16);
  out += surface(s, width);
  [
    [60, 60],
    [560, 60],
    [840, 60],
    [1060, 60],
  ].forEach(([x, y], i) => (out += step(x!, y!, i + 1)));
  return { width, height, body: out };
}

/** Source: Lifesaving pamphlet, page 64. */
function wristTow(): Diagram {
  const [width, height, s] = [1300, 640, 210];
  let out = water(s, width, height);
  // victim on the back, head first, arm straight past the head
  out += body(
    [860, 238],
    [1010, 250],
    [
      [
        [1110, 262],
        [1215, 280],
      ],
    ],
    SHORTS,
  );
  out += limb(
    [
      [850, 236],
      [600, 212],
    ],
    28,
    SKIN,
  );
  out += profile(806, 206, -90, false, 40);
  // rescuer on one side, ahead: sidestroke, scissors kick
  out += arm([290, 262], [180, 300], [95, 275]);
  out += body(
    [300, 262],
    [420, 365],
    [
      [
        [530, 395],
        [625, 465],
      ],
      [
        [470, 475],
        [570, 555],
      ],
    ],
  );
  out += arm([312, 270], [585, 212]);
  out += `<circle cx="598" cy="211" r="24" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
  out += profile(255, 196, -10, false, 42);
  out += arrow(250, 90, 90, 90, 16);
  out += text(600, 105, "Hold the wrist", { size: 56, weight: 700 });
  out += line(600, 122, 599, 180);
  out += text(1010, 180, "Face up", { size: 56, weight: 700 });
  out += text(880, 420, "Both arms straight", { size: 56, weight: 700 });
  out += line(720, 365, 690, 240);
  out += surface(s, width);
  return { width, height, body: out };
}

/** Source: Lifesaving pamphlet, page 84. */
function hipAndShoulderSupport(): Diagram {
  const [width, height, s] = [1200, 700, 330];
  let out = water(s, width, height);
  // rescuer behind the victim, facing us, chest-deep
  const r = 640;
  out += shape(
    `M${r - 40} 215 Q${r - 130} 230 ${r - 138} 300 L${r - 95} 640 L${r + 95} 640 L${r + 138} 300 Q${r + 130} 230 ${r + 40} 215 Z`,
    SKIN,
  );
  out += `<circle cx="${r}" cy="140" r="78" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
  out += `<path d="M${r - 78} 137 Q${r - 74} 60 ${r} 60 Q${r + 74} 60 ${r + 78} 137 Q${r} 88 ${r - 78} 137 Z" fill="${INK}"/>`;
  // arms go down behind the victim, then forward underneath
  out += limb(
    [
      [r - 120, 290],
      [r - 215, 400],
      [r - 215, 412],
    ],
    48,
    SKIN,
  );
  out += limb(
    [
      [r + 120, 290],
      [r + 130, 400],
      [r + 130, 412],
    ],
    48,
    SKIN,
  );
  // victim, faceup and level
  out += body(
    [395, 352],
    [760, 356],
    [
      [
        [920, 360],
        [1110, 366],
      ],
    ],
    SHORTS,
  );
  out += arm([412, 350], [560, 366], [705, 366]);
  out += profile(318, 322, -90, false, 48);
  // hands hold from below
  for (const x of [r - 215, r + 130])
    out += `<ellipse cx="${x}" cy="412" rx="66" ry="26" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
  out += text(280, 560, "Under shoulders", { size: 54, weight: 700 });
  out += line(400, 512, 420, 440);
  out += text(960, 560, "Under hips", { size: 54, weight: 700 });
  out += line(880, 512, 785, 440);
  out += text(210, 200, "Face clear", { size: 54, weight: 700 });
  out += line(240, 218, 300, 268);
  out += surface(s, width);
  return { width, height, body: out };
}

export const diagrams: Record<string, () => Diagram> = {
  "distressed-or-drowning": distressOrDrowning,
  "feetfirst-surface-dive-steps": feetfirstDive,
  "headfirst-surface-dive-steps": headfirstDive,
  "wrist-tow-head-first": wristTow,
  "hip-and-shoulder-support": hipAndShoulderSupport,
};
