import { ARROW, INK, type Diagram } from "./draw";
import {
  arrow,
  at,
  BLUE,
  CLOTH,
  DEEP,
  figureEight,
  HAIR,
  hull,
  JACKET,
  label,
  leader,
  liftTest,
  limb,
  paddle,
  paddlerTop,
  RED,
  SAND,
  SKIN,
  WATER,
  waves,
  WOOD,
  type Point,
} from "./shared/water";

const INSIDE = "#f4efe2";

/** An open tandem canoe from above, bow up, 400 long. */
const canoeTop = (fill = BLUE, inside = INSIDE) =>
  `<path d="${hull(400, 92)}" fill="${fill}" stroke="${INK}" stroke-width="5"/><path d="${hull(368, 72)}" fill="${inside}" stroke="${INK}" stroke-width="3"/>` +
  [-20, 62]
    .map(
      y =>
        `<rect x="-35" y="${y - 5}" width="70" height="10" fill="${WOOD}" stroke="${INK}" stroke-width="3"/>`,
    )
    .join("");

/** The same canoe upside down. */
const canoeUpsideDown = (fill = RED) =>
  `<path d="${hull(400, 92)}" fill="${fill}" stroke="${INK}" stroke-width="5"/><line x1="0" x2="0" y1="-178" y2="178" stroke="${INK}" stroke-width="5"/>`;

function strokes(): Diagram {
  const w = 420;
  const h = 640;
  const bow: Point = [0, -88];
  const stern: Point = [0, 112];
  type Stroke = {
    name: string;
    who: "bow" | "stern";
    blade: Point;
    angle: number;
    end: Point;
    endAngle: number;
    path: string;
  };
  const list: Stroke[] = [
    {
      name: "Forward",
      who: "bow",
      blade: [78, -168],
      angle: 0,
      end: [78, -58],
      endAngle: 0,
      path: "M78 -152 V-84",
    },
    {
      name: "Back",
      who: "bow",
      blade: [78, -58],
      angle: 0,
      end: [78, -168],
      endAngle: 0,
      path: "M78 -74 V-142",
    },
    {
      name: "J-stroke",
      who: "stern",
      blade: [66, 40],
      angle: 0,
      end: [96, 172],
      endAngle: 90,
      path: "M66 56 V150 Q66 172 73 172",
    },
    {
      name: "Draw",
      who: "bow",
      blade: [160, -88],
      angle: 90,
      end: [66, -88],
      endAngle: 90,
      path: "M146 -88 H92",
    },
    {
      name: "Pushaway",
      who: "bow",
      blade: [66, -88],
      angle: 90,
      end: [160, -88],
      endAngle: 90,
      path: "M80 -88 H134",
    },
    {
      name: "Forward sweep, bow",
      who: "bow",
      blade: [50, -196],
      angle: -72,
      end: [162, -88],
      endAngle: 0,
      path: "M72 -192 Q150 -182 162 -112",
    },
    {
      name: "Forward sweep, stern",
      who: "stern",
      blade: [162, 112],
      angle: 0,
      end: [50, 220],
      endAngle: 72,
      path: "M162 128 Q150 206 88 217",
    },
    {
      name: "Reverse sweep, bow",
      who: "bow",
      blade: [162, -88],
      angle: 0,
      end: [50, -196],
      endAngle: -72,
      path: "M162 -104 Q150 -182 88 -193",
    },
    {
      name: "Reverse sweep, stern",
      who: "stern",
      blade: [50, 220],
      angle: 72,
      end: [162, 112],
      endAngle: 0,
      path: "M72 216 Q150 206 162 136",
    },
  ];
  const body = list
    .map((s, i) => {
      const [px, py] = s.who === "bow" ? bow : stern;
      const [bx, by] = s.blade;
      const grip: Point = [px + (bx - px) * 0.3, py + (by - py) * 0.3 - 4];
      const mid: Point = [px + (bx - px) * 0.62, py + (by - py) * 0.62];
      const lines = s.name.split(", ");
      return at(
        (i % 3) * w + w / 2,
        Math.floor(i / 3) * h,
        `<rect x="${-w / 2 + 8}" y="8" width="${w - 16}" height="${h - 16}" rx="18" fill="${WATER}"/>` +
          label(0, 62, lines[0], { size: 46, weight: 700 }) +
          (lines[1] || s.name === "J-stroke"
            ? label(
                0,
                112,
                `${(lines[1] ?? "stern").replace(/^./, c => c.toUpperCase())} paddler`,
                { size: 40 },
              )
            : "") +
          at(
            -28,
            376,
            canoeTop() +
              at(
                ...(s.who === "bow" ? stern : bow),
                paddlerTop({ faded: true }),
              ) +
              paddle(grip, s.blade, s.angle) +
              at(
                px,
                py,
                limb(
                  [
                    [-20, 0],
                    [grip[0] - px, grip[1] - py],
                  ],
                  12,
                  SKIN,
                ) +
                  limb(
                    [
                      [22, 0],
                      [mid[0] - px, mid[1] - py],
                    ],
                    12,
                    SKIN,
                  ) +
                  paddlerTop(),
              ) +
              paddle(grip, s.end, s.endAngle, true) +
              arrow(s.path, s.name === "J-stroke" ? 7 : 11),
          ),
      );
    })
    .join("");
  return { width: w * 3, height: h * 3, body };
}

function canoeOverCanoe(): Diagram {
  const w = 700;
  const h = 640;
  const swimmer = (hands: Point[]) => paddlerTop({ hands });
  const rescue = (extra = "") => at(350, 0, at(0, 0, canoeTop(), 90) + extra);
  // rescuers kneel near the middle and face each other
  const rescuers = (reach: Point[]) =>
    at(-88, 0, `${paddlerTop({ hands: reach, turn: 90 })}`) +
    at(
      88,
      0,
      `${paddlerTop({ hands: reach.map(([x, y]) => [-x, y]), turn: -90 })}`,
    );
  // swimmers on the far side (top), one at each end, holding the gunwale
  const farSide = (y: number) =>
    at(
      350 - 135,
      y - 78,
      swimmer([
        [-10, -44],
        [10, -44],
      ]),
      180,
    ) +
    at(
      350 + 135,
      y - 78,
      swimmer([
        [-10, -44],
        [10, -44],
      ]),
      180,
    );
  const panel = (i: number, title: string, body: string) =>
    at(
      (i % 2) * w,
      Math.floor(i / 2) * h,
      `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" rx="18" fill="${WATER}"/>` +
        label(36, 68, title, { anchor: "start", size: 46, weight: 700 }) +
        body,
    );
  const y = 230;
  const body =
    panel(
      0,
      "1. Swimmers to far side",
      farSide(y) +
        at(
          0,
          y,
          rescue(
            rescuers([
              [-2, -46],
              [14, -40],
            ]),
          ),
        ) +
        at(350, y + 104, canoeTop(RED, DEEP), 90),
    ) +
    panel(
      1,
      "2. Make a T, lift the end",
      farSide(y) +
        at(0, y, rescue()) +
        at(350, y + 176, canoeUpsideDown()) +
        at(
          350,
          y,
          rescuers([
            [-6, -62],
            [16, -62],
          ]),
        ) +
        arrow(`M520 ${y + 250} V${y + 130}`, 14),
    ) +
    panel(
      2,
      "3. Balance it and drain",
      farSide(y + 80) +
        at(0, y + 80, rescue()) +
        at(350, y + 80, canoeUpsideDown()) +
        at(
          350,
          y + 80,
          rescuers([
            [-14, -48],
            [14, -48],
          ]),
        ) +
        [
          [-46, 150],
          [46, 150],
          [-40, 192],
          [40, 192],
        ]
          .map(
            ([x, dy]) =>
              `<path d="M${350 + x} ${y + 80 + dy - 40} q-13 22 0 30 q13 -8 0 -30 Z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>`,
          )
          .join(""),
    ) +
    panel(
      3,
      "4. Climb in, outer side",
      at(0, y + 10, rescue()) +
        at(350, y + 104, canoeTop(RED), 90) +
        at(
          350 - 88,
          y + 10,
          paddlerTop({
            hands: [
              [-16, -34],
              [16, -46],
            ],
            turn: 180,
          }),
        ) +
        at(
          350 + 88,
          y + 10,
          paddlerTop({
            hands: [
              [-16, -34],
              [16, -46],
            ],
            turn: 180,
          }),
        ) +
        at(
          350,
          y + 196,
          swimmer([
            [-14, -56],
            [14, -56],
          ]),
        ) +
        at(
          350 + 160,
          y + 178,
          swimmer([
            [-10, -44],
            [10, -44],
          ]),
        ) +
        arrow(`M350 ${y + 330} V${y + 252}`, 14),
    );
  return { width: w * 2, height: h * 2, body };
}

/** Side view of a hull. y = 0 is the ground under its lowest point. */
function profile(
  length: number,
  depth: number,
  rise: number,
  rocker: number,
  fill: string,
): string {
  const l = length / 2;
  const top = -depth;
  return (
    `<path d="M${-l} ${top - rise} Q${-l * 0.72} ${top + 6} 0 ${top} Q${l * 0.72} ${top + 6} ${l} ${top - rise} Q${l + 14} ${-rocker - depth * 0.35} ${l - 42} ${-rocker} Q${l * 0.5} 0 0 0 Q${-l * 0.5} 0 ${-l + 42} ${-rocker} Q${-l - 14} ${-rocker - depth * 0.35} ${-l} ${top - rise} Z" fill="${fill}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M${-l} ${top - rise} Q${-l * 0.72} ${top + 6} 0 ${top} Q${l * 0.72} ${top + 6} ${l} ${top - rise}" fill="none" stroke="${WOOD}" stroke-width="9"/><path d="M${-l} ${top - rise} Q${-l * 0.72} ${top + 6} 0 ${top} Q${l * 0.72} ${top + 6} ${l} ${top - rise}" transform="translate(0 6)" fill="none" stroke="${INK}" stroke-width="3"/>`
  );
}

function types(): Diagram {
  const ft = 70;
  const row = (y: number, name: string, body: string) =>
    label(60, y - 205, name, { anchor: "start", size: 52, weight: 700 }) +
    `<line x1="40" x2="1360" y1="${y}" y2="${y}" stroke="${INK}" stroke-width="4" stroke-dasharray="14 12"/>` +
    at(700, y - 2, body);
  const body =
    row(270, "Recreational, 16 feet", profile(16 * ft, 95, 45, 4, BLUE)) +
    row(580, "Touring, 18 feet", profile(18 * ft, 88, 38, 8, "#5f9a63")) +
    row(890, "Whitewater, 12 feet", profile(12 * ft, 118, 42, 46, RED)) +
    leader(1240, 800, 1088, 868) +
    label(1240, 780, "Rocker", { size: 52 });
  return { width: 1400, height: 940, body };
}

function parts(): Diagram {
  // From above, bow to the right
  const l = 620;
  const cy = 330;
  const outer = `M${-l} 0 C${-l * 0.5} -128 ${l * 0.5} -128 ${l} 0 C${l * 0.5} 128 ${-l * 0.5} 128 ${-l} 0 Z`;
  const half = (x: number) => 97 * (1 - Math.abs(x / l) ** 2.2);
  const cross = (x: number, w: number, fill: string) =>
    `<rect x="${x - w / 2}" y="${-half(x) + 6}" width="${w}" height="${2 * half(x) - 12}" fill="${fill}" stroke="${INK}" stroke-width="4"/>`;
  const deck = (s: 1 | -1) =>
    `<path d="M${s * l} 0 L${s * 500} -34 L${s * 500} 34 Z" fill="${DEEP}" stroke="${INK}" stroke-width="5"/>`;
  const SEAT = "#e9b949";
  const top =
    `<path d="${outer}" fill="${INSIDE}" stroke="${INK}" stroke-width="16"/><path d="${outer}" fill="none" stroke="${WOOD}" stroke-width="8"/>` +
    deck(1) +
    deck(-1) +
    cross(-420, 60, SEAT) +
    cross(270, 60, SEAT) +
    cross(-230, 22, WOOD) +
    cross(120, 22, WOOD) +
    `<path d="M-30 -90 L-2 -90 L-2 -44 Q-16 -26 -2 0 Q-16 26 -2 44 L-2 90 L-30 90 L-30 44 Q-48 26 -30 0 Q-48 -26 -30 -44 Z" fill="${WOOD}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  const X = 760;
  const name = (s: string, x: number, y: number, tx: number, ty: number) =>
    label(x, y, s, { size: 48 }) + leader(x, y < ty ? y + 14 : y - 46, tx, ty);
  const side = at(X, 830, profile(1240, 118, 45, 6, BLUE));
  const body =
    at(X, cy, top) +
    name("Stern seat", 330, 130, X - 420, cy - 8) +
    name("Thwart", 580, 80, X - 230, cy - 50) +
    name("Yoke", 760, 130, X - 16, cy - 50) +
    name("Thwart", 930, 80, X + 120, cy - 50) +
    name("Bow seat", 1140, 130, X + 270, cy - 8) +
    name("Deck", 180, 510, X - 535, cy + 4) +
    name("Gunwale", 760, 530, X, cy + 95) +
    name("Deck", 1340, 510, X + 535, cy + 4) +
    side +
    name("Hull", 560, 930, 600, 780) +
    name("Keel line", 960, 930, 900, 829) +
    label(105, 930, "Stern", { size: 52, weight: 700 }) +
    label(1415, 930, "Bow", { size: 52, weight: 700 });
  return { width: 1520, height: 960, body };
}

const figureEightCourse = () =>
  figureEight(canoeTop() + at(0, -88, paddlerTop()) + at(0, 112, paddlerTop()));

/** Sitting in the canoe, seen from the front, checking a paddle's length. */
function paddleSize(): Diagram {
  const wl = 800;
  const shoulder = 392;
  const chin = 296;
  const px = 800;
  const body =
    `<rect y="${wl}" width="1200" height="260" fill="${WATER}"/>` +
    // legs and seat, then the near side of the hull in section
    `<path d="M300 640 Q300 880 500 880 Q700 880 700 640" fill="${INSIDE}" stroke="${INK}" stroke-width="22"/><path d="M300 640 Q300 880 500 880 Q700 880 700 640" fill="none" stroke="${RED}" stroke-width="12"/>` +
    `<rect x="312" y="700" width="376" height="26" fill="${WOOD}" stroke="${INK}" stroke-width="5"/>` +
    limb(
      [
        [455, 700],
        [420, 720],
        [420, 850],
      ],
      54,
      CLOTH,
    ) +
    limb(
      [
        [545, 700],
        [580, 720],
        [580, 850],
      ],
      54,
      CLOTH,
    ) +
    // paddle, straight up and down
    `<path d="M${px - 13} ${wl} V372 H${px + 13} V${wl} Q${px + 50} 850 ${px + 46} 980 Q${px} 1022 ${px - 46} 980 Q${px - 50} 850 ${px - 13} ${wl} Z" fill="${WOOD}" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M${px - 44} 366 Q${px - 44} 336 ${px} 336 Q${px + 44} 336 ${px + 44} 366 Q${px + 30} 388 ${px} 388 Q${px - 30} 388 ${px - 44} 366 Z" fill="${WOOD}" stroke="${INK}" stroke-width="6"/>` +
    // body
    `<path d="M465 270 h70 v110 h-70 Z" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>` +
    limb(
      [
        [398, 420],
        [350, 560],
        [430, 660],
      ],
      44,
      SKIN,
    ) +
    `<path d="M385 440 Q395 398 455 388 L500 480 L545 388 Q605 398 615 440 L605 690 H395 Z" fill="${JACKET}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><line x1="500" x2="500" y1="480" y2="690" stroke="${INK}" stroke-width="5"/>` +
    limb(
      [
        [604, 425],
        [700, 560],
        [px - 4, 540],
      ],
      44,
      SKIN,
    ) +
    `<rect x="${px - 26}" y="512" width="52" height="58" rx="20" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M418 190 Q414 ${chin} 500 ${chin} Q586 ${chin} 582 190 Q578 100 500 100 Q422 100 418 190 Z" fill="${SKIN}" stroke="${INK}" stroke-width="6"/><path d="M412 200 Q405 80 500 80 Q595 80 588 200 Q570 150 500 145 Q430 150 412 200 Z" fill="${HAIR}" stroke="${INK}" stroke-width="5"/><circle cx="468" cy="205" r="7" fill="${INK}"/><circle cx="532" cy="205" r="7" fill="${INK}"/><path d="M475 252 Q500 268 525 252" fill="none" stroke="${INK}" stroke-width="5"/>` +
    // the band the grip has to fall in
    [chin, shoulder]
      .map(
        y =>
          `<line x1="596" x2="910" y1="${y}" y2="${y}" stroke="${ARROW}" stroke-width="6" stroke-dasharray="16 11"/>`,
      )
      .join("") +
    label(930, chin + 14, "Chin", { anchor: "start", size: 54 }) +
    label(930, shoulder + 20, "Shoulder", { anchor: "start", size: 54 }) +
    `<rect y="${wl}" width="280" height="260" fill="none"/>` +
    waves(0, 285, wl) +
    waves(716, 1200, wl) +
    leader(960, 700, px + 16, wl) +
    label(1010, 680, "Throat", { size: 54 }) +
    label(1010, 930, "Blade", { size: 54 }) +
    leader(935, 912, px + 20, 912);
  return { width: 1200, height: 1060, body };
}

function throwBag(): Diagram {
  const ground = 690;
  const body =
    `<path d="M0 ${ground} H560 Q600 ${ground} 640 900 H0 Z" fill="${SAND}" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M588 740 H1600 V900 H638 Q620 800 588 740 Z" fill="${WATER}"/>` +
    waves(590, 1600, 742) +
    // rope: tail below the holding hand, then out to the bag past the swimmer
    `<path d="M322 400 C330 480 300 560 322 610 M322 400 C420 330 420 330 490 300 C800 90 1180 120 1420 480" fill="none" stroke="${INK}" stroke-width="11"/><path d="M322 400 C330 480 300 560 322 610 M322 400 C420 330 420 330 490 300 C800 90 1180 120 1420 480" fill="none" stroke="#f2c230" stroke-width="6"/>` +
    // back leg, front leg (thrower's right arm throws, so the left foot leads)
    limb(
      [
        [240, 470],
        [310, 570],
        [330, 680],
      ],
      46,
      CLOTH,
    ) +
    limb(
      [
        [230, 470],
        [205, 580],
        [130, 680],
      ],
      46,
      CLOTH,
    ) +
    `<path d="M108 696 h70 M312 696 h70" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>` +
    // off arm holds the rope low in front
    limb(
      [
        [258, 290],
        [290, 370],
        [322, 396],
      ],
      34,
      SKIN,
    ) +
    `<path d="M190 250 Q240 225 290 255 L286 475 Q235 495 186 470 Z" fill="${JACKET}" stroke="${INK}" stroke-width="6"/>` +
    `<circle cx="252" cy="165" r="56" fill="${SKIN}" stroke="${INK}" stroke-width="6"/><path d="M196 170 Q190 100 255 104 Q305 106 306 145 Q250 135 240 200 Q205 210 196 170 Z" fill="${HAIR}" stroke="${INK}" stroke-width="5"/><circle cx="286" cy="165" r="6" fill="${INK}"/>` +
    // throwing arm, finished pointing at the swimmer
    limb(
      [
        [240, 290],
        [350, 300],
        [450, 270],
      ],
      36,
      SKIN,
    ) +
    // bag
    at(
      1425,
      492,
      `<path d="M-30 -8 L30 -8 L38 74 H-38 Z" fill="${RED}" stroke="${INK}" stroke-width="6"/>`,
      -22,
    ) +
    // swimmer
    limb(
      [
        [1120, 735],
        [1070, 690],
        [1062, 640],
      ],
      26,
      SKIN,
    ) +
    `<path d="M1085 742 Q1090 700 1130 700 Q1172 700 1178 742 Z" fill="${JACKET}" stroke="${INK}" stroke-width="6"/><circle cx="1130" cy="665" r="38" fill="${SKIN}" stroke="${INK}" stroke-width="6"/><path d="M1092 660 Q1092 622 1132 624 Q1170 626 1168 660 Q1130 640 1092 660 Z" fill="${HAIR}" stroke="${INK}" stroke-width="4"/>` +
    leader(430, 520, 330, 412) +
    label(445, 560, "Hold the rope", { anchor: "start", size: 54 }) +
    label(1405, 640, "Bag goes past", { size: 54 }) +
    label(1130, 840, "Swimmer", { size: 54 });
  return { width: 1600, height: 900, body };
}

function shoreLaunch(): Diagram {
  const panel = (y: number, title: string, ok: boolean, body: string) =>
    at(
      0,
      y,
      `<g transform="translate(0 185)"><rect y="300" x="430" width="970" height="190" fill="${WATER}"/>` +
        body +
        waves(440, 1400, 300) +
        "</g>" +
        `<circle cx="70" cy="62" r="40" fill="${ok ? "#fff" : ARROW}" stroke="${ok ? INK : ARROW}" stroke-width="6"/>` +
        (ok
          ? `<path d="M50 62 L65 80 L92 44" fill="none" stroke="${INK}" stroke-width="10"/>`
          : `<path d="M52 44 L88 80 M88 44 L52 80" stroke="#fff" stroke-width="11"/>`) +
        label(130, 80, title, { anchor: "start", size: 54, weight: 700 }),
    );
  const boat = profile(800, 84, 34, 5, BLUE);
  // kneels at the water's edge with both hands on the deck at the bow
  const holder =
    limb(
      [
        [330, 215],
        [415, 262],
        [325, 278],
      ],
      42,
      CLOTH,
    ) +
    `<path d="M282 72 Q330 42 372 72 L368 228 Q322 243 284 222 Z" fill="${JACKET}" stroke="${INK}" stroke-width="6"/><circle cx="335" cy="-6" r="48" fill="${SKIN}" stroke="${INK}" stroke-width="6"/><path d="M286 0 Q282 -60 338 -58 Q382 -56 382 -22 Q335 -30 325 24 Q295 32 286 0 Z" fill="${HAIR}" stroke="${INK}" stroke-width="5"/><circle cx="364" cy="-6" r="6" fill="${INK}"/>` +
    limb(
      [
        [340, 92],
        [405, 170],
        [452, 226],
      ],
      30,
      SKIN,
    );
  const body =
    panel(
      0,
      "All of it floats",
      true,
      at(905, 345, boat) +
        `<path d="M0 300 H440 Q490 302 560 490 H0 Z" fill="${SAND}" stroke="${INK}" stroke-width="5"/>` +
        at(72, 0, holder),
    ) +
    panel(
      690,
      "Bridging: one end on shore",
      false,
      at(750, 330, boat, 9) +
        `<path d="M0 272 H410 Q480 272 600 490 H0 Z" fill="${SAND}" stroke="${INK}" stroke-width="5"/>`,
    );
  return { width: 1400, height: 1370, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "canoe-strokes-drawn": strokes,
  "canoe-over-canoe-steps": canoeOverCanoe,
  "canoe-types-drawn": types,
  "canoe-parts-drawn": parts,
  "figure-eight-drawn": figureEightCourse,
  "paddle-size-in-canoe": paddleSize,
  "throw-bag-drawn": throwBag,
  "canoe-shore-launch-drawn": shoreLaunch,
  "canoe-life-jacket-lift-test": liftTest,
};
