import { INK, LINE, MARK, text, type Diagram } from "./draw";
import {
  arrow,
  at,
  dot,
  label,
  limb,
  PANTS,
  pointer,
  SHIRT,
  SKIN,
} from "./shared/figure";
import { GRASS, ROAD } from "./shared/road";

const RED = "#d0342c";
const GREEN = "#2e9e4f";
const AMBER = "#f2b63c";
const STEEL = "#a9b7c0";
const GROUND = "#d8cfb8";

const dims = (x1: number, x2: number, y: number) =>
  `<path d="M${x1} ${y - 22} V${y + 22} M${x2} ${y - 22} V${y + 22} M${x1} ${y} H${x2}" stroke="${INK}" stroke-width="5"/>`;

/** The track from the end: how far a train hangs over, and where it's safe. 22 px to a foot. */
function clearance(): Diagram {
  const [w, h, g, c] = [1100, 860, 680, 220];
  const rail = (x: number) =>
    `<path d="M${x - 8} ${g - 74} h16 v8 h-5 v18 h9 v6 h-24 v-6 h9 v-18 h-5 Z" fill="${STEEL}" stroke="${INK}" stroke-width="3"/>`;
  const right = c + 52;
  const body =
    `<rect y="${g}" width="${w}" height="${h - g}" fill="${GROUND}"/><path d="M0 ${g} H${w}" stroke="${INK}" stroke-width="5"/>
    <path d="M${c - 190} ${g} L${c - 120} ${g - 42} H${c + 120} L${c + 190} ${g} Z" fill="#c4c1b8" stroke="${INK}" stroke-width="4"/>
    <rect x="${c - 94}" y="${g - 44}" width="188" height="20" fill="#9a7442" stroke="${INK}" stroke-width="3"/>` +
    rail(c - 52) +
    rail(right) +
    `<rect x="${c - 62}" y="${g - 128}" width="22" height="54" fill="#777" stroke="${INK}" stroke-width="4"/><rect x="${right - 11}" y="${g - 128}" width="22" height="54" fill="#777" stroke="${INK}" stroke-width="4"/>
    <path d="M${c - 115} ${g - 110} V${g - 380} Q${c - 110} ${g - 420} ${c} ${g - 420} Q${c + 110} ${g - 420} ${c + 115} ${g - 380} V${g - 110} Z" fill="${MARK}" stroke="${INK}" stroke-width="6"/>
    <path d="M${c - 90} ${g - 310} h80 v-66 h-72 Z M${c + 90} ${g - 310} h-80 v-66 h72 Z" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${c}" cy="${g - 210}" r="24" fill="#fff" stroke="${INK}" stroke-width="5"/>
    <path d="M${right} ${g - 40} V${g + 78} M${c + 115} ${g - 100} V${g + 42}" stroke="${INK}" stroke-width="3" stroke-dasharray="10 9"/>` +
    dims(right, right + 330, g + 62) +
    label(right + 90, g + 130, "15 ft from the rail", 52, "start", 700) +
    label(420, 330, "Overhang", 52, "start", 700) +
    label(420, 390, "3 ft", 52, "start") +
    pointer(440, 410, right + 32, g - 86) +
    `<g transform="translate(900 ${g}) scale(.34) translate(-1110 ${-g + 18})">` +
    limb(
      [
        [1095, 530],
        [1085, 600],
        [1080, 662],
      ],
      30,
      PANTS,
    ) +
    limb(
      [
        [1125, 530],
        [1135, 600],
        [1140, 662],
      ],
      30,
      PANTS,
    ) +
    limb(
      [
        [1110, 435],
        [1110, 520],
      ],
      66,
      SHIRT,
    ) +
    limb(
      [
        [1078, 430],
        [1062, 480],
        [1070, 530],
      ],
      20,
      SHIRT,
    ) +
    limb(
      [
        [1142, 430],
        [1158, 480],
        [1150, 530],
      ],
      20,
      SHIRT,
    ) +
    dot([1110, 356], 40, SKIN) +
    "</g>" +
    label(900, 440, "Stay on", 52, "middle", 700) +
    label(900, 500, "this side", 52, "middle", 700);
  return { width: w, height: h, body };
}

const crossbuck = (s = 1) =>
  at(
    0,
    0,
    `<g transform="rotate(45)"><rect x="-190" y="-32" width="380" height="64" fill="#fff" stroke="${INK}" stroke-width="6"/>${text(-112, 18, "RAIL", { size: 52, weight: 700 })}${text(114, 18, "ROAD", { size: 52, weight: 700 })}</g><g transform="rotate(-45)"><rect x="-190" y="-32" width="380" height="64" fill="#fff" stroke="${INK}" stroke-width="6"/>${text(0, 18, "CROSSING", { size: 58, weight: 700 })}</g>`,
    s,
  );

/** Flashing lights and a gate, as a driver in the right lane sees them. */
function crossingSignal(): Diagram {
  const [w, h, g, m] = [1200, 1180, 1080, 800];
  const stripes = Array.from(
    { length: 9 },
    (_, i) =>
      `<rect x="${98 + i * 75}" y="790" width="38" height="44" fill="${RED}"/>`,
  ).join("");
  const lamp = (x: number, on: boolean) =>
    `<circle cx="${x}" cy="560" r="78" fill="#2a2e2b" stroke="${INK}" stroke-width="5"/><circle cx="${x}" cy="560" r="44" fill="${on ? RED : "#6b2a26"}" stroke="${INK}" stroke-width="5"/>` +
    (on
      ? [200, 240, 280, 320, 40, 80, 120, 160]
          .map(
            a =>
              `<path transform="translate(${x} 560) rotate(${a})" d="M92 0 H122" stroke="${RED}" stroke-width="10" stroke-linecap="round"/>`,
          )
          .join("")
      : "");
  const body =
    `<path d="M0 ${g} H700 L760 ${h} H0 Z" fill="${ROAD}"/><path d="M700 ${g} H${w} V${h} H760 Z" fill="${GRASS}"/><path d="M0 ${g} H${w}" stroke="${INK}" stroke-width="5"/>
    <path d="M${m} ${g} V60" stroke="${INK}" stroke-width="42"/><path d="M${m} ${g} V60" stroke="${STEEL}" stroke-width="30"/>
    <path d="M${m - 34} 60 a34 34 0 0 1 68 0 Z" fill="${STEEL}" stroke="${INK}" stroke-width="5"/>
    <path d="M${m - 150} 560 H${m + 150}" stroke="${INK}" stroke-width="22"/>` +
    lamp(m - 140, true) +
    lamp(m + 140, false) +
    at(m, 260, crossbuck()) +
    `<rect x="60" y="790" width="730" height="44" fill="#fff"/>${stripes}<rect x="60" y="790" width="730" height="44" fill="none" stroke="${INK}" stroke-width="5"/>
    <rect x="${m - 55}" y="750" width="110" height="130" rx="10" fill="${STEEL}" stroke="${INK}" stroke-width="5"/>` +
    [110, 340, 570]
      .map(
        x =>
          `<rect x="${x - 17}" y="752" width="34" height="38" rx="8" fill="${RED}" stroke="${INK}" stroke-width="4"/>`,
      )
      .join("") +
    label(40, 80, "Bell", 60, "start", 700) +
    pointer(170, 60, m - 34, 44) +
    label(40, 230, "Crossbuck", 60, "start", 700) +
    pointer(350, 215, m - 130, 170) +
    label(40, 470, "Red lights", 60, "start", 700) +
    label(40, 536, "flash in turn", 60, "start") +
    pointer(390, 510, m - 212, 556) +
    label(40, 940, "Gate across", 60, "start", 700) +
    label(40, 1006, "your lane", 60, "start", 700) +
    pointer(250, 890, 250, 838);
  return { width: w, height: h, body };
}

/** The marks on the road before a crossing, from above. */
function roadMarks(): Diagram {
  const [w, h] = [1120, 1500];
  const [l, m, r] = [110, 380, 650];
  const letter = (x: number, y: number) =>
    `<g transform="translate(${x} ${y}) scale(1 2)">${text(0, 0, "R", { size: 92, weight: 800, fill: "#fff" })}</g>`;
  const track = (y: number) =>
    Array.from(
      { length: 19 },
      (_, i) =>
        `<rect x="${10 + i * 60}" y="${y - 16}" width="26" height="142" fill="#9a7442" stroke="${INK}" stroke-width="3"/>`,
    ).join("") +
    `<path d="M0 ${y + 14} H${w} M0 ${y + 96} H${w}" stroke="${INK}" stroke-width="16"/><path d="M0 ${y + 14} H${w} M0 ${y + 96} H${w}" stroke="${STEEL}" stroke-width="8"/>`;
  const body =
    `<rect width="${w}" height="${h}" fill="${GRASS}"/><rect x="${l}" width="${r - l}" height="${h}" fill="#7d827e" stroke="${INK}" stroke-width="6"/>` +
    track(70) +
    `<path d="M${l + 14} 220 V${h} M${r - 14} 220 V${h}" stroke="#fff" stroke-width="8"/><path d="M${m - 10} 430 V${h} M${m + 10} 430 V${h}" stroke="${AMBER}" stroke-width="9"/>
    <path d="M${m + 18} 440 H${r - 20}" stroke="#fff" stroke-width="30"/>
    <path d="M${m + 28} 820 H${r - 24} M${m + 28} 1330 H${r - 24}" stroke="#fff" stroke-width="24"/>
    <path d="M${m + 40} 880 L${r - 38} 1270 M${r - 38} 880 L${m + 40} 1270" stroke="#fff" stroke-width="34"/>` +
    letter(m + 52, 1138) +
    letter(r - 50, 1138) +
    `<path d="M${r + 40} 168 H${r + 90} M${r + 40} 425 H${r + 90} M${r + 65} 168 V425" stroke="${INK}" stroke-width="6"/>` +
    label(r + 110, 285, "15 ft", 60, "start", 700) +
    label(r + 110, 350, "or more", 60, "start") +
    label(r + 70, 520, "Stop line", 60, "start", 700) +
    pointer(r + 60, 505, r - 60, 446) +
    label(r + 70, 720, "Double line:", 60, "start", 700) +
    label(r + 70, 786, "no passing", 60, "start") +
    pointer(r + 60, 705, m + 14, 690) +
    label(r + 70, 1060, "Crossing", 60, "start", 700) +
    label(r + 70, 1126, "ahead", 60, "start", 700) +
    pointer(r + 60, 1050, r - 70, 960) +
    arrow(`M${m + 135} 1470 V1375`);
  return { width: w, height: h, body };
}

/** An upper-quadrant semaphore: the arm to the right of the mast. */
function semaphore(): Diagram {
  const panel = (
    i: number,
    angle: number,
    color: string,
    name: string,
    say: string,
  ) =>
    at(
      i * 420 + 150,
      0,
      `<path d="M0 760 V170" stroke="${INK}" stroke-width="34"/><path d="M0 760 V170" stroke="${STEEL}" stroke-width="24"/><path d="M-70 760 H70" stroke="${INK}" stroke-width="16"/>
      <g transform="translate(0 330) rotate(${-angle})"><path d="M-20 -26 H200 L200 26 H-20 Z" fill="${RED}" stroke="${INK}" stroke-width="6"/><path d="M150 -26 h24 v52 h-24 Z" fill="#fff"/></g>
      <circle cy="330" r="22" fill="${STEEL}" stroke="${INK}" stroke-width="5"/>
      <circle cx="-66" cy="330" r="38" fill="${color}" stroke="${INK}" stroke-width="6"/><path d="M-28 330 H-18" stroke="${INK}" stroke-width="10"/>` +
        text(55, 850, name, { size: 64, weight: 700 }) +
        text(55, 920, say, { size: 50 }),
    );
  const body =
    panel(0, 0, RED, "Stop", "Red light") +
    panel(1, 45, AMBER, "Approach", "Yellow light") +
    panel(2, 90, GREEN, "Clear", "Green light") +
    `<path d="M420 40 V930 M840 40 V930" stroke="${LINE}" stroke-width="4"/>`;
  return { width: 1260, height: 960, body };
}

const wheel = (x: number, y: number, r: number, fill = "#777") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${INK}" stroke-width="4"/><circle cx="${x}" cy="${y}" r="${r * 0.25}" fill="${INK}"/>`;

/** How a diesel-electric locomotive turns fuel into motion. */
function locomotive(): Diagram {
  const num = (x: number, y: number, n: string) =>
    `<circle cx="${x}" cy="${y}" r="36" fill="${MARK}" stroke="${INK}" stroke-width="5"/>${text(x, y + 18, n, { size: 52, weight: 700 })}`;
  const part = (x: number, wide: number, fill: string, n: string) =>
    `<rect x="${x}" y="230" width="${wide}" height="170" rx="10" fill="${fill}" stroke="${INK}" stroke-width="5"/>${num(x + wide / 2, 315, n)}`;
  const motors = [150, 270, 390, 950, 1070, 1190];
  const row = (y: number, n: string, name: string, does: string) =>
    num(60, y - 18, n) +
    text(120, y, name, { size: 56, weight: 700, anchor: "start" }) +
    text(600, y, does, { size: 52, anchor: "start" });
  const body =
    `<path d="M60 460 V190 H1010 V120 H1190 L1210 220 H1280 V460 Z" fill="#fff" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>
    <path d="M1060 145 H1172 L1186 215 H1060 Z" fill="#cfe6f2" stroke="${INK}" stroke-width="5"/>
    <rect x="50" y="440" width="1240" height="42" fill="${STEEL}" stroke="${INK}" stroke-width="5"/>` +
    part(120, 380, "#d8b487", "1") +
    part(550, 170, "#b9cfa0", "2") +
    part(770, 200, "#cfe6f2", "3") +
    arrow("M500 270 H538", 11) +
    arrow("M720 270 H758", 11) +
    motors.map(x => wheel(x, 560, 54)).join("") +
    motors
      .map(
        x =>
          `<rect x="${x - 27}" y="528" width="54" height="54" rx="8" fill="${MARK}" stroke="${INK}" stroke-width="5"/>`,
      )
      .join("") +
    text(270, 578, "4", { size: 50, weight: 700 }) +
    text(1070, 578, "4", { size: 50, weight: 700 }) +
    arrow("M870 400 V494 H1070 V516", 9) +
    arrow("M850 400 V494 H270 V516", 9) +
    `<path d="M0 616 H1340" stroke="${INK}" stroke-width="10"/>` +
    row(715, "1", "Diesel engine", "burns fuel, turns") +
    row(800, "2", "Alternator", "makes electricity") +
    row(885, "3", "Inverters", "control the power") +
    row(970, "4", "Traction motors", "turn the axles");
  return { width: 1340, height: 1010, body };
}

/** Ten cars from the side, all facing the same way. */
function carTypes(): Diagram {
  const trucks = (a = 95, b = 445) =>
    [a - 28, a + 28, b - 28, b + 28].map(x => wheel(x, 232, 20)).join("") +
    `<path d="M${a - 50} 212 H${a + 50} M${b - 50} 212 H${b + 50}" stroke="${INK}" stroke-width="10"/><path d="M8 200 H28 M512 200 H532" stroke="${INK}" stroke-width="12"/>`;
  const box = (d: string, fill: string, more = "") =>
    `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    more;
  const ln = (d: string, wdt = 4) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${wdt}"/>`;
  const cars: [string, string][] = [
    [
      "Boxcar",
      box(
        "M28 206 V50 H512 V206 Z",
        "#b5764f",
        ln(
          "M205 58 V206 M335 58 V206 M270 58 V206 M70 50 V206 M115 50 V206 M160 50 V206 M380 50 V206 M425 50 V206 M470 50 V206",
        ),
      ),
    ],
    ["Flatcar", box("M28 206 V176 H512 V206 Z", "#d8b487")],
    [
      "Gondola",
      box(
        "M28 206 V110 H512 V206 Z",
        "#8fa7b5",
        ln(
          "M90 110 V206 M150 110 V206 M210 110 V206 M270 110 V206 M330 110 V206 M390 110 V206 M450 110 V206",
        ),
      ),
    ],
    [
      "Hopper",
      box(
        "M28 66 H512 V120 L445 176 L400 176 L380 214 H330 L300 176 H240 L210 214 H160 L140 176 L95 176 L28 120 Z",
        "#9b9b93",
        ln(
          "M100 66 V170 M185 66 V176 M270 66 V176 M355 66 V176 M440 66 V170 M34 124 V200 M506 124 V200",
        ) + ln("M28 202 H512", 10),
      ),
    ],
    [
      "Tank car",
      box(
        "M70 80 H470 A62 62 0 0 1 470 200 H70 A62 62 0 0 1 70 80 Z",
        "#3f464c",
        `<rect x="236" y="54" width="68" height="28" fill="${STEEL}" stroke="${INK}" stroke-width="5"/>` +
          ln("M28 206 H512", 12),
      ),
    ],
    [
      "Well car",
      `<rect x="120" y="24" width="300" height="94" fill="#c8603f" stroke="${INK}" stroke-width="5"/><rect x="120" y="120" width="300" height="94" fill="#5c94b8" stroke="${INK}" stroke-width="5"/>` +
        ln(
          "M160 24 V118 M200 24 V118 M240 24 V118 M280 24 V118 M320 24 V118 M360 24 V118 M160 120 V170 M200 120 V170 M240 120 V170 M280 120 V170 M320 120 V170 M360 120 V170",
        ) +
        box(
          "M28 206 V176 H112 V172 H428 V176 H512 V206 H430 V226 H110 V206 Z",
          "#e9b949",
        ),
    ],
    [
      "Autorack",
      box(
        "M28 206 V26 H512 V206 Z",
        "#b9bdb6",
        ln(
          "M28 86 H512 M28 146 H512 M88 26 V206 M148 26 V206 M208 26 V206 M268 26 V206 M328 26 V206 M388 26 V206 M448 26 V206",
        ),
      ),
    ],
    [
      "Centerbeam",
      box(
        "M28 206 V180 H512 V206 Z M28 180 V40 H50 V180 Z M490 180 V40 H512 V180 Z",
        "#c8603f",
        `<rect x="50" y="40" width="440" height="24" fill="#c8603f" stroke="${INK}" stroke-width="5"/>` +
          ln(
            "M110 64 V180 M170 64 V180 M230 64 V180 M290 64 V180 M350 64 V180 M410 64 V180",
            12,
          ) +
          ln("M110 180 L170 64 M230 180 L290 64 M350 180 L410 64", 5),
      ),
    ],
    [
      "Reefer",
      box(
        "M28 206 V50 H512 V206 Z",
        "#fff",
        ln("M215 58 V206 M325 58 V206") +
          `<rect x="430" y="96" width="68" height="84" fill="${STEEL}" stroke="${INK}" stroke-width="5"/>` +
          ln("M440 114 H488 M440 130 H488 M440 146 H488 M440 162 H488"),
      ),
    ],
    [
      "Coach",
      box(
        "M28 206 V74 Q30 50 60 50 H480 Q510 50 512 74 V206 Z",
        STEEL,
        `<path d="M100 88 h62 v44 h-62 Z M176 88 h62 v44 h-62 Z M252 88 h62 v44 h-62 Z M328 88 h62 v44 h-62 Z" fill="#cfe6f2" stroke="${INK}" stroke-width="5"/><rect x="44" y="84" width="42" height="122" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="424" y="84" width="42" height="122" fill="#fff" stroke="${INK}" stroke-width="5"/>`,
      ),
    ],
  ];
  const body = cars
    .map(([name, d], i) =>
      at(
        (i % 2) * 600 + 30,
        Math.floor(i / 2) * 350 + 10,
        trucks(
          ...((name === "Well car" ? [60, 480] : [95, 445]) as [
            number,
            number,
          ]),
        ) +
          d +
          text(270, 318, name, { size: 56, weight: 700 }),
      ),
    )
    .join("");
  return { width: 1200, height: 1770, body };
}

/** A 4 by 8 foot HO plan. 13 px to an inch, a square is 6 inches. */
function trackPlan(): Diagram {
  const [ox, oy, s] = [20, 90, 13];
  const X = (i: number) => ox + i * s;
  const Y = (i: number) => oy + i * s;
  let grid = "";
  for (let i = 0; i <= 96; i += 6) grid += `M${X(i)} ${Y(0)} V${Y(48)} `;
  for (let i = 0; i <= 48; i += 6) grid += `M${X(0)} ${Y(i)} H${X(96)} `;
  const track = (d: string, color = INK) =>
    `<path d="${d}" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>`;
  const r = 18 * s;
  const stop = (x: number, y: number) =>
    `<path d="M${X(x)} ${Y(y) - 16} v32" stroke="${INK}" stroke-width="9"/>`;
  const body =
    `<rect x="${X(0)}" y="${Y(0)}" width="${96 * s}" height="${48 * s}" fill="#fff"/><path d="${grid}" stroke="#bcd0b0" stroke-width="3"/><rect x="${X(0)}" y="${Y(0)}" width="${96 * s}" height="${48 * s}" fill="none" stroke="${INK}" stroke-width="7"/>` +
    track(
      `M${X(24)} ${Y(5)} H${X(72)} A${r} ${r} 0 0 1 ${X(72)} ${Y(41)} H${X(24)} A${r} ${r} 0 0 1 ${X(24)} ${Y(5)} Z`,
    ) +
    track(
      `M${X(26)} ${Y(5)} L${X(36)} ${Y(9)} H${X(60)} L${X(70)} ${Y(5)}`,
      "#2b6cb0",
    ) +
    track(`M${X(68)} ${Y(41)} L${X(48)} ${Y(33)} H${X(22)}`, "#b4472e") +
    track(`M${X(58)} ${Y(37)} H${X(22)}`, "#b4472e") +
    track(`M${X(48)} ${Y(33)} L${X(38)} ${Y(29)} H${X(22)}`, "#b4472e") +
    stop(22, 29) +
    stop(22, 33) +
    stop(22, 37) +
    `<rect x="${X(41)}" y="${Y(12)}" width="${14 * s}" height="${4.4 * s}" fill="${MARK}" stroke="${INK}" stroke-width="5"/>` +
    label(X(48), Y(21.5), "Station", 54, "middle", 700) +
    label(20, 58, "Main line", 54, "start", 700) +
    pointer(150, 74, X(14), Y(9)) +
    label(X(48), 58, "Siding", 54, "middle", 700) +
    pointer(X(48), 74, X(48), Y(8.6)) +
    label(X(13), Y(26), "Yard", 54, "middle", 700) +
    label(X(48), Y(48) + 66, "8 ft", 54, "middle") +
    label(X(96) + 22, Y(26), "4 ft", 54, "start");
  return { width: X(96) + 140, height: Y(48) + 96, body };
}

/** The same 40-foot boxcar in four scales, drawn to one ruler: 100 px to an inch. */
function scales(): Diagram {
  let y = 20;
  const rows: [string, number, string][] = [
    ["O", 48, "10 in"],
    ["HO", 87, "5½ in"],
    ["N", 160, "3 in"],
    ["Z", 220, "2¼ in"],
  ];
  const body = rows
    .map(([name, ratio, size]) => {
      const k = (100 * 12) / ratio; // px to a real foot
      const [wide, tall] = [40.5 * k, 14.5 * k];
      const wheels = [5, 10.5, 30, 35.5]
        .map(f => wheel(40 + f * k, y + tall - 1.4 * k, 1.4 * k))
        .join("");
      const car =
        wheels +
        `<rect x="40" y="${y}" width="${wide}" height="${tall - 2.6 * k}" fill="#b5764f" stroke="${INK}" stroke-width="5"/><path d="M${40 + 16 * k} ${y + 6} V${y + tall - 2.7 * k} M${40 + 24.5 * k} ${y + 6} V${y + tall - 2.7 * k}" stroke="${INK}" stroke-width="4"/>`;
      const big = name === "O";
      const [tx, ty] = big
        ? [70, y + tall + 58]
        : [40 + wide + 40, y + tall / 2 + 20];
      y += tall + (big ? 96 : 40);
      return (
        car +
        text(tx, ty, `${name}  1:${ratio}`, {
          size: 60,
          weight: 700,
          anchor: "start",
        }) +
        text(tx + (name === "HO" ? 300 : 290), ty, size, {
          size: 56,
          anchor: "start",
        })
      );
    })
    .join("");
  return { width: 1100, height: Math.round(y) + 10, body };
}

/** One DC power pack, three blocks: only the block that's switched on runs. */
function blocks(): Diagram {
  const colors = ["#2e9e4f", "#8a9388", "#8a9388"];
  const seg = (d: string, on: boolean) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="44"/><path d="${d}" fill="none" stroke="${on ? "#a9d8b3" : "#e4e6e1"}" stroke-width="34"/><path d="${d}" fill="none" stroke="${INK}" stroke-width="22"/><path d="${d}" fill="none" stroke="${on ? "#a9d8b3" : "#e4e6e1"}" stroke-width="12"/>`;
  const loco = (x: number, y: number, n: string) =>
    at(
      x,
      y,
      `<rect x="-80" y="-34" width="160" height="68" rx="14" fill="${MARK}" stroke="${INK}" stroke-width="6"/>${text(0, 20, n, { size: 56, weight: 700 })}`,
    );
  const feeder = (x: number, i: number, on: boolean) =>
    `<path d="M${x} 560 V690 M${x} 800 V880" stroke="${colors[i]}" stroke-width="12"/>
    <path d="M${x} 800 L${on ? x : x + 62} ${on ? 690 : 712}" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><circle cx="${x}" cy="800" r="13" fill="${INK}"/><circle cx="${x}" cy="690" r="13" fill="${INK}"/>` +
    text(x + (on ? 40 : 80), on ? 770 : 790, on ? "On" : "Off", {
      size: 56,
      weight: 700,
      anchor: "start",
    });
  const body =
    seg("M590 90 H300 A220 220 0 0 0 300 530 H390", true) +
    seg("M414 530 H786", false) +
    seg("M810 530 H900 A220 220 0 0 0 900 90 H614", false) +
    loco(330, 90, "A") +
    loco(695, 530, "B") +
    arrow("M220 190 Q160 235 150 310", 12) +
    text(300, 330, "Block 1", { size: 60, weight: 700 }) +
    text(600, 440, "Block 2", { size: 60, weight: 700 }) +
    text(900, 330, "Block 3", { size: 60, weight: 700 }) +
    feeder(330, 0, true) +
    feeder(600, 1, false) +
    feeder(870, 2, false) +
    `<path d="M330 880 H870 M600 880 V930" fill="none" stroke="${INK}" stroke-width="12"/>
    <rect x="400" y="930" width="400" height="120" rx="14" fill="#f2efe2" stroke="${INK}" stroke-width="6"/>` +
    text(600, 1010, "Power pack", { size: 60, weight: 700 });
  return { width: 1200, height: 1080, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "track-clearance-end-view": clearance,
  "crossing-lights-and-gate": crossingSignal,
  "crossing-road-marks-overhead": roadMarks,
  "semaphore-three-positions": semaphore,
  "diesel-electric-power-path": locomotive,
  "ten-railroad-cars": carTypes,
  "ho-track-plan-4x8": trackPlan,
  "boxcar-in-four-scales": scales,
  "dc-blocks-one-power-pack": blocks,
};
