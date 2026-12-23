import { INK, type Diagram } from "./draw";
import {
  arrow,
  at,
  BLUE,
  DEEP,
  JACKET,
  kayakTop,
  label,
  leader,
  limb,
  paddlerTop,
  RED,
  SKIN,
  WATER,
  WOOD,
  type Point,
} from "./shared/water";

const ROCK = "#8f8a80";
const rock = (x: number, y: number, scale = 1) =>
  at(
    x,
    y,
    `<path d="M-70 6 Q-74 -52 -20 -58 Q40 -66 66 -22 Q80 30 32 54 Q-40 68 -70 6 Z" fill="${ROCK}" stroke="${INK}" stroke-width="6"/><path d="M-28 -28 L6 -36 M-40 14 L-6 24" stroke="${INK}" stroke-width="4"/>`,
    0,
    scale,
  );
/** A flow line of water, and the small arrowhead that goes on its end. */
const flow = (d: string) =>
  `<path d="${d}" fill="none" stroke="${BLUE}" stroke-width="7"/>`;
const tip = (x: number, y: number, turn = 0) =>
  at(
    x,
    y,
    `<path d="M-14 -16 L16 0 L-14 16 Z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>`,
    turn,
  );

/** Front view of a paddler giving a signal. y = 0 is the shoulders. */
const signal = (arms: Point[][], paddles: string) =>
  `<path d="M-56 12 Q-40 -6 -18 -6 L0 30 L18 -6 Q40 -6 56 12 L52 160 H-52 Z" fill="${JACKET}" stroke="${INK}" stroke-width="5"/><path d="M0 30 V160" stroke="${INK}" stroke-width="4"/>` +
  `<rect x="-17" y="-40" width="34" height="50" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>` +
  `<ellipse cx="0" cy="-72" rx="38" ry="46" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>` +
  `<circle cx="-14" cy="-70" r="5" fill="${INK}"/><circle cx="14" cy="-70" r="5" fill="${INK}"/>` +
  `<path d="M-44 -76 Q-44 -132 0 -132 Q44 -132 44 -76 Q0 -98 -44 -76 Z" fill="${RED}" stroke="${INK}" stroke-width="5"/>` +
  `<path d="M-120 140 Q-92 250 0 262 Q92 250 120 140 Q0 168 -120 140 Z" fill="${BLUE}" stroke="${INK}" stroke-width="5"/>` +
  paddles +
  arms.map(a => limb(a, 22, SKIN)).join("");

/** A paddle, blade up at turn 0. The end of the shaft is at x y. */
const paddleUp = (x: number, y: number, turn: number, length: number) =>
  at(
    x,
    y,
    `<path d="M-6 0 V${-length + 90} Q-30 ${-length + 60} -26 ${-length + 12} Q0 ${-length - 6} 26 ${-length + 12} Q30 ${-length + 60} 6 ${-length + 90} V0 Z" fill="${WOOD}" stroke="${INK}" stroke-width="5"/>`,
    turn,
  );

function riverSignals(): Diagram {
  const w = 440;
  const h = 720;
  const panel = (i: number, name: string, body: string) =>
    at(
      (i % 3) * w + w / 2,
      Math.floor(i / 3) * h,
      `<rect x="${-w / 2 + 8}" y="8" width="${w - 16}" height="${h - 16}" rx="18" fill="${WATER}"/>` +
        label(0, 70, name, { size: 50, weight: 700 }) +
        at(0, 440, body),
    );
  const upDown = (x: number) =>
    arrow(`M${x} -130 V-170`, 11) + arrow(`M${x} -100 V-60`, 11);
  /** Both hands hold the paddle overhead, leaning `turn` degrees. */
  const lean = (turn: number) => {
    const r = (turn * Math.PI) / 180;
    const p = (d: number): Point => [Math.sin(r) * d, -148 - Math.cos(r) * d];
    const s = turn > 0 ? 1 : -1;
    return signal(
      [
        [[-s * 48, 14], [-s * 96, -84], p(14)],
        [[s * 48, 14], [s * 112, -78], p(60)],
      ],
      paddleUp(0, -148, turn, 200),
    );
  };
  const body =
    panel(
      0,
      "Stop",
      signal(
        [
          [
            [-48, 14],
            [-104, -80],
            [-74, -196],
          ],
          [
            [48, 14],
            [104, -80],
            [74, -196],
          ],
        ],
        paddleUp(-145, -196, 90, 290),
      ) +
        upDown(-170) +
        upDown(170),
    ) +
    panel(
      1,
      "Help",
      lean(12) +
        `<rect x="-10" y="-52" width="34" height="18" rx="6" fill="#f2c230" stroke="${INK}" stroke-width="4"/>` +
        `<path d="M50 -58 Q60 -44 50 -30 M64 -66 Q80 -44 64 -22" fill="none" stroke="${INK}" stroke-width="6"/>` +
        arrow("M-10 -318 Q-76 -306 -112 -256", 11) +
        arrow("M92 -306 Q132 -286 152 -240", 11) +
        label(134, 66, "3 long", { size: 46 }) +
        label(134, 114, "blasts", { size: 46 }),
    ) +
    panel(
      2,
      "Are you OK?",
      signal(
        [
          [
            [-48, 14],
            [-138, -70],
            [-22, -132],
          ],
          [
            [48, 14],
            [92, 78],
            [66, 138],
          ],
        ],
        paddleUp(-168, 138, 90, 340),
      ),
    ) +
    panel(3, "Come ahead", lean(0)) +
    panel(4, "Go river left", lean(-45)) +
    panel(5, "Go river right", lean(45));
  return { width: w * 3, height: h * 2, body };
}

function riverFeatures(): Diagram {
  const wings = (y: number) =>
    `M880 ${y - 118} Q560 ${y - 104} 372 ${y} Q560 ${y + 104} 880 ${y + 118}`;
  const body =
    `<rect width="1600" height="1000" fill="#dfe6c8"/>` +
    `<path d="M0 90 Q400 70 800 92 T1600 84 V900 Q1200 924 800 902 T0 906 Z" fill="${WATER}" stroke="${INK}" stroke-width="5"/>` +
    // the smooth tongue between the rocks
    `<path d="M470 420 Q760 470 1010 500 Q760 530 470 580 Z" fill="${DEEP}" stroke="${INK}" stroke-width="5"/>` +
    [330, 670]
      .map(
        y =>
          `<path d="${wings(y)}" fill="none" stroke="#fff" stroke-width="18"/><path d="${wings(y)}" fill="none" stroke="${INK}" stroke-width="5"/>` +
          rock(480, y, 0.95) +
          [-22, 26]
            .map(d => flow(`M760 ${y + d} H590`) + tip(584, y + d, 180))
            .join(""),
      )
      .join("") +
    [150, 500, 850].map(y => flow(`M60 ${y} H250`) + tip(256, y)).join("") +
    flow("M620 500 H880") +
    tip(886, 500) +
    flow("M1180 500 H1400") +
    tip(1406, 500) +
    label(160, 460, "Current", { size: 52 }) +
    label(300, 56, "Upstream V", { size: 54, weight: 700 }) +
    leader(330, 72, 384, 322) +
    label(1270, 640, "Downstream V", { size: 54, weight: 700 }) +
    leader(1180, 596, 985, 506) +
    label(1040, 340, "Eddy", { size: 54, weight: 700 }) +
    leader(965, 322, 790, 330) +
    label(1240, 190, "Eddy line", { size: 54, weight: 700 }) +
    leader(1105, 180, 820, 214) +
    label(700, 965, "Rock", { size: 52 }) +
    leader(690, 918, 500, 690);
  return { width: 1600, height: 1000, body };
}

function waveTrain(): Diagram {
  const surface =
    "M0 250 Q300 240 420 260 C560 290 590 330 680 330 C770 330 760 175 835 175 C910 175 910 330 985 330 C1060 330 1050 215 1115 215 C1180 215 1180 325 1245 325 C1310 325 1305 255 1360 255 C1420 255 1420 305 1600 300";
  const bed =
    "M0 560 H250 Q330 560 380 440 Q440 380 520 440 Q590 570 700 610 H1600";
  const body =
    `<path d="${surface} V700 H0 Z" fill="${WATER}"/><path d="${surface}" fill="none" stroke="${BLUE}" stroke-width="9"/>` +
    `<path d="${bed} V700 H0 Z" fill="${ROCK}" stroke="${INK}" stroke-width="6"/>` +
    flow(
      "M60 420 Q260 420 380 350 Q470 310 580 390 Q640 430 700 420 C770 410 780 270 840 270",
    ) +
    tip(846, 270, 8) +
    flow("M700 510 H1180") +
    tip(1186, 510) +
    flow("M1260 420 H1470") +
    tip(1476, 420) +
    label(170, 385, "Current", { size: 52 }) +
    label(835, 140, "Standing wave", { size: 54, weight: 700 }) +
    `<path d="M640 82 V56 H1430 V82" fill="none" stroke="${INK}" stroke-width="5"/>` +
    label(1035, 42, "Wave train", { size: 54, weight: 700 }) +
    label(450, 640, "Rock", { size: 54 });
  return { width: 1600, height: 700, body };
}

const boat = kayakTop() + at(0, 20, paddlerTop());

function maneuvers(): Diagram {
  const w = 760;
  const h = 640;
  const panel = (i: number, name: string, body: string) =>
    at(
      (i % 2) * w,
      Math.floor(i / 2) * h,
      `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="18" fill="${WATER}"/>` +
        label(36, 70, name, { anchor: "start", size: 52, weight: 700 }) +
        body,
    );
  const current = (...ys: number[]) =>
    ys.map(y => flow(`M40 ${y} h110`) + tip(156, y)).join("");
  /** Bow at `turn` degrees: 0 is up, 90 is downstream, -90 is upstream. */
  const kayak = (x: number, y: number, turn: number, later = false) =>
    `<g ${later ? 'opacity=".45"' : ""}>${at(x, y, boat, turn, 0.52)}</g>`;
  const eddy =
    `<path d="M280 210 Q470 150 730 160 M280 330 Q470 384 730 376" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="16 12"/>` +
    rock(230, 270, 1.05) +
    flow("M700 270 H640") +
    tip(630, 270, 180);
  // Ferries cross from the top bank to the bottom one.
  const ferry = (turn: number, bowX: number, bowY: number) =>
    current(140, 330, 560) +
    kayak(440, 180, turn) +
    kayak(440, 510, turn, true) +
    arrow("M440 262 V400", 14) +
    label(bowX, bowY, "Bow", { size: 44 });
  const body =
    panel(0, "Upstream ferry", ferry(-113, 300, 265)) +
    panel(1, "Downstream ferry", ferry(67, 600, 150)) +
    panel(
      2,
      "Eddy turn",
      current(140, 600) +
        eddy +
        kayak(190, 478, 48) +
        kayak(470, 250, -90, true) +
        arrow("M272 404 L330 350 Q370 314 424 306", 14),
    ) +
    panel(
      3,
      "Peel-out",
      current(140, 560) +
        eddy +
        kayak(450, 300, -135) +
        kayak(600, 540, 96, true) +
        arrow("M350 400 Q350 520 465 530", 14),
    );
  return { width: w * 2, height: h * 2, body };
}

/** End view. The current comes from the left, so the left edge is up. */
function edge(): Diagram {
  const body =
    `<rect y="560" width="1200" height="240" fill="${WATER}"/><path d="M0 560 H1200" stroke="${BLUE}" stroke-width="8"/>` +
    at(
      640,
      540,
      `<path d="M-215 -30 Q-205 78 -90 84 H90 Q205 78 215 -30 Q110 -76 0 -76 Q-110 -76 -215 -30 Z" fill="#e9b949" stroke="${INK}" stroke-width="8"/>`,
      15,
    ) +
    at(
      640,
      300,
      `<path d="M-84 20 Q-60 -8 -27 -10 L0 44 L27 -10 Q60 -8 84 20 L78 190 H-78 Z" fill="${JACKET}" stroke="${INK}" stroke-width="7"/><path d="M0 44 V190" stroke="${INK}" stroke-width="5"/><rect x="-25" y="-62" width="50" height="70" fill="${SKIN}" stroke="${INK}" stroke-width="6"/><ellipse cx="0" cy="-110" rx="56" ry="66" fill="${SKIN}" stroke="${INK}" stroke-width="6"/><circle cx="-20" cy="-106" r="7" fill="${INK}"/><circle cx="20" cy="-106" r="7" fill="${INK}"/><path d="M-64 -116 Q-64 -198 0 -198 Q64 -198 64 -116 Q0 -148 -64 -116 Z" fill="${RED}" stroke="${INK}" stroke-width="7"/>` +
        `<path d="M-330 70 H330" stroke="${INK}" stroke-width="18"/><path d="M-330 70 H330" stroke="#aab2b5" stroke-width="9"/>` +
        [-1, 1]
          .map(
            s =>
              `<ellipse cx="${s * 370}" cy="70" rx="64" ry="26" fill="${WOOD}" stroke="${INK}" stroke-width="6"/>` +
              limb(
                [
                  [s * 74, 28],
                  [s * 130, 130],
                  [s * 150, 74],
                ],
                34,
                SKIN,
              ),
          )
          .join(""),
    ) +
    flow("M50 660 H330") +
    tip(344, 660) +
    flow("M50 720 H330") +
    tip(344, 720) +
    label(190, 625, "Current", { size: 56, weight: 700 }) +
    arrow("M360 530 V446", 16) +
    label(230, 510, "Raise", { size: 56, weight: 700 });
  return { width: 1200, height: 800, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "river-signals-drawn": riverSignals,
  "river-features-drawn": riverFeatures,
  "standing-wave-and-train": waveTrain,
  "whitewater-moves-drawn": maneuvers,
  "raise-the-edge": edge,
};
