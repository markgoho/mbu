import { ARROW, INK, MUTED, type Diagram } from "./draw";
import { label, limb, pointer } from "./shared/figure";
import {
  arrow,
  at,
  bar,
  big,
  box,
  circle,
  DARK_STEEL,
  dashed,
  divider,
  shape,
  size,
  STEEL,
  stroke,
} from "./shared/shop";

const RED = "#c62828";
const BLUE = "#a9cde4";
const FUEL = "#e9b949";
const RUBBER = "#4a4f4b";
const LINING = "#b98b5e";
const PALE = "#eef1ea";

const step = (x: number, y: number, n: number) =>
  `<circle cx="${x}" cy="${y}" r="36" fill="${INK}"/><text x="${x}" y="${y + 17}" font-size="48" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>`;

const ground = (x: number, y: number) =>
  stroke(
    `M${x} ${y} V${y + 26} M${x - 34} ${y + 26} H${x + 34} M${x - 21} ${y + 42} H${x + 21} M${x - 8} ${y + 58} H${x + 8}`,
    7,
  );

function jumperCables(): Diagram {
  const battery = (x: number, plus: number, minus: number) =>
    box(x, 520, 290, 170, "#d7dbd4", 10) +
    box(plus - 20, 492, 40, 28, STEEL) +
    box(minus - 20, 492, 40, 28, STEEL) +
    big(plus, 600, "+", "middle", 84) +
    big(minus, 600, "−", "middle", 84);
  const clamp = (x: number, y: number, turn: number, color: string) =>
    at(
      x,
      y,
      turn,
      `<path d="M-14 0 L-22 -58 L22 -58 L14 0 Z" fill="${color}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,
    );
  return {
    width: 1400,
    height: 830,
    body:
      box(30, 130, 610, 600, PALE, 70) +
      box(760, 130, 610, 600, PALE, 70) +
      big(335, 90, "Car with the dead battery") +
      big(1065, 90, "Car with the good battery") +
      box(330, 190, 260, 170, DARK_STEEL, 14) +
      `<text x="460" y="262" font-size="46" font-weight="700" text-anchor="middle" fill="#fff">Bare metal</text><text x="460" y="316" font-size="46" font-weight="700" text-anchor="middle" fill="#fff">on engine</text>` +
      battery(80, 300, 150) +
      battery(960, 1030, 1180) +
      bar(
        "M300 434 C300 400 330 400 400 400 L930 400 C1010 400 1030 400 1030 434",
        18,
        RED,
      ) +
      bar("M1180 434 C1180 290 1150 274 1050 274 L650 274", 18, "#3a3f3b") +
      clamp(300, 492, 0, RED) +
      clamp(1030, 492, 0, RED) +
      clamp(1180, 492, 0, "#3a3f3b") +
      clamp(592, 274, 90, "#3a3f3b") +
      label(700, 374, "red", 46) +
      label(880, 246, "black", 46) +
      step(230, 440, 1) +
      step(958, 460, 2) +
      step(1258, 440, 3) +
      step(612, 200, 4) +
      big(225, 780, "Dead battery") +
      big(1105, 780, "Good battery"),
  };
}

/** A car from the side, front to the left. The ground is y = 0. */
const carSide = (flat: boolean) =>
  shape(
    "M14 -78 L14 -150 Q20 -186 80 -192 L170 -204 Q225 -286 285 -290 L420 -290 Q480 -286 530 -206 L612 -190 Q632 -184 632 -150 L632 -78 Z",
    "#dfe6d3",
  ) +
  shape("M200 -204 Q245 -262 290 -264 L336 -264 L336 -204 Z", "#fff") +
  shape("M356 -264 L416 -264 Q462 -262 498 -204 L356 -204 Z", "#fff") +
  [140, 510]
    .map((x, i) =>
      flat && i === 0
        ? shape(
            `M${x - 66} -4 Q${x - 84} -30 ${x - 60} -58 A62 62 0 1 1 ${x + 60} -58 Q${x + 84} -30 ${x + 66} -4 Z`,
            RUBBER,
          ) + circle(x, -62, 34, STEEL)
        : circle(x, -64, 62, RUBBER) + circle(x, -64, 34, STEEL),
    )
    .join("");

const chock = (x: number, flip = 1) =>
  shape(
    `M${x} 0 L${x + flip * 58} 0 L${x + flip * 58} -14 L${x + flip * 8} -44 Z`,
    FUEL,
  );

function tireChange(): Diagram {
  const [cx, cy] = [1200, 400];
  const nuts = [-90, 54, 198, -18, 126].map(a => [
    cx + 128 * Math.cos((a * Math.PI) / 180),
    cy + 128 * Math.sin((a * Math.PI) / 180),
  ]);
  return {
    width: 1500,
    height: 780,
    body:
      `<g transform="translate(60 560) scale(1.18)">` +
      carSide(true) +
      chock(562) +
      chock(458, -1) +
      stroke(
        "M222 -4 H296 M259 -4 L236 -40 L259 -74 L282 -40 Z M236 -40 H282",
        8,
        RED,
      ) +
      stroke("M-30 3 H680", 6) +
      `</g>` +
      pointer(365, 690, 365, 472) +
      big(365, 740, "Jack point") +
      pointer(690, 690, 580, 548) +
      pointer(690, 690, 762, 548) +
      big(690, 740, "Wheel chocks") +
      pointer(130, 660, 200, 530) +
      big(110, 705, "Flat") +
      divider(890, 60, 890, 730) +
      circle(cx, cy, 262, RUBBER) +
      circle(cx, cy, 196, STEEL) +
      circle(cx, cy, 44, "#fff") +
      dashed(
        `M${nuts.map(p => p.map(v => v.toFixed(1)).join(" ")).join(" L")}`,
        ARROW,
        7,
      ) +
      nuts.map((p, i) => step(p[0]!, p[1]!, i + 1)).join("") +
      big(cx, 90, "Lug nut order") +
      big(cx, 740, "Cross over each time", "middle", 46),
  };
}

function underHood(): Diagram {
  const cap = (x: number, y: number, r: number, fill: string) =>
    circle(x, y, r, fill);
  return {
    width: 1500,
    height: 1080,
    body:
      shape(
        "M390 150 L1110 150 L1170 250 L1170 900 Q1170 960 1110 960 L390 960 Q330 960 330 900 L330 250 Z",
        PALE,
      ) +
      shape("M400 60 L1100 60 L1110 140 L390 140 Z", BLUE) +
      big(750, 118, "Windshield") +
      box(420, 880, 660, 54, STEEL, 8) +
      big(750, 1040, "Front of the car") +
      box(560, 330, 330, 440, DARK_STEEL, 24) +
      `<text x="725" y="520" font-size="54" font-weight="700" text-anchor="middle" fill="#fff">Engine</text>` +
      // oil dipstick
      stroke("M610 800 V700", 9, STEEL) +
      stroke("M610 800 a24 24 0 1 0 1 0", 11, FUEL) +
      // brake fluid, at the back on the driver's side
      box(985, 200, 130, 110, "#fff", 12) +
      cap(1050, 255, 36, INK) +
      // battery
      box(940, 640, 190, 170, "#d7dbd4", 10) +
      big(985, 740, "+", "middle", 64) +
      big(1085, 740, "−", "middle", 64) +
      // coolant tank
      box(372, 230, 140, 190, "#f0c7cf", 18) +
      cap(442, 290, 34, INK) +
      // power steering
      cap(442, 570, 50, "#fff") +
      cap(442, 570, 30, INK) +
      // washer
      box(372, 720, 120, 100, BLUE, 14) +
      cap(432, 770, 30, "#2b6cb0") +
      pointer(260, 555, 410, 570) +
      big(250, 540, "Power", "end", 46) +
      big(250, 592, "steering", "end", 46) +
      pointer(260, 295, 405, 292) +
      big(250, 310, "Coolant", "end", 46) +
      pointer(260, 765, 400, 770) +
      big(250, 780, "Washer", "end", 46) +
      pointer(535, 1000, 602, 842) +
      big(290, 1040, "Oil dipstick", "middle", 46) +
      stroke("M430 1024 L535 1000", 4) +
      pointer(1240, 255, 1088, 255) +
      big(1255, 245, "Brake", "start", 46) +
      big(1255, 297, "fluid", "start", 46) +
      pointer(1240, 725, 1132, 725) +
      big(1255, 740, "Battery", "start", 46),
  };
}

function sparkPlug(): Diagram {
  const threads = Array.from({ length: 7 }, (_, i) => 110 + i * 44)
    .map(y => stroke(`M470 ${y} L790 ${y + 22}`, 5, MUTED))
    .join("");
  return {
    width: 1400,
    height: 820,
    body:
      box(470, 50, 320, 370, STEEL, 6) +
      threads +
      shape("M540 420 L720 420 L672 545 L588 545 Z", "#fff") +
      box(604, 545, 52, 60, DARK_STEEL) +
      shape(
        "M716 420 L790 420 L790 690 Q790 742 738 742 L590 742 L590 676 L700 676 Q716 676 716 660 Z",
        DARK_STEEL,
      ) +
      bar("M150 640 L645 640", 58, FUEL) +
      stroke("M645 609 V671", 5) +
      circle(150, 640, 92, STEEL) +
      circle(150, 640, 24, "#fff") +
      pointer(420, 450, 620, 570) +
      big(405, 420, "Center", "end") +
      big(405, 476, "electrode", "end") +
      pointer(960, 560, 770, 600) +
      big(975, 550, "Ground", "start") +
      big(975, 606, "electrode", "start") +
      size(856, 605, 856, 676) +
      dashed("M665 605 L870 605 M740 676 L870 676", MUTED, 4) +
      big(890, 702, "Gap", "start") +
      big(330, 790, "Gauge wire that just fits"),
  };
}

function tireCode(): Diagram {
  const parts: [number, string, string[], number][] = [
    [120, "P", ["Passenger", "car"], 0],
    [330, "215", ["Width in", "millimeters"], 1],
    [505, "/", [], 0],
    [625, "65", ["Height, 65%", "of width"], 0],
    [775, "R", ["Radial"], 1],
    [925, "16", ["Wheel is 16", "inches across"], 0],
    [1190, "98", ["Load", "index"], 1],
    [1350, "T", ["Speed", "rating"], 0],
  ];
  return {
    width: 1500,
    height: 940,
    body:
      `<rect x="20" y="30" width="1460" height="230" rx="16" fill="${RUBBER}"/>` +
      parts
        .map(([x, s, lines, level]) => {
          const w = s.length * 42;
          const y = level ? 500 : 340;
          return (
            `<text x="${x}" y="200" font-size="150" font-weight="700" text-anchor="middle" fill="#fff">${s}</text>` +
            (lines.length
              ? stroke(`M${x - w} 228 H${x + w}`, 9, FUEL) +
                stroke(`M${x} 262 V${y - 14}`, 5)
              : "") +
            lines
              .map((l, i) => big(x, y + 38 + i * 52, l, "middle", 44))
              .join("")
          );
        })
        .join("") +
      `<rect x="20" y="660" width="1460" height="150" rx="16" fill="${RUBBER}"/>` +
      `<text x="500" y="765" font-size="96" font-weight="700" text-anchor="middle" fill="#fff">DOT ···</text>` +
      [
        [840, "24"],
        [975, "23"],
      ]
        .map(
          ([x, s]) =>
            `<text x="${x}" y="765" font-size="96" font-weight="700" text-anchor="middle" fill="#fff">${s}</text>`,
        )
        .join("") +
      stroke("M786 784 H894 M921 784 H1029", 9, FUEL) +
      stroke("M840 812 L770 850 M975 812 L1050 850", 5) +
      big(700, 900, "Week 24", "middle", 48) +
      big(1110, 900, "of 2023", "middle", 48),
  };
}

function alignment(): Diagram {
  const tire = (x: number, y: number, turn: number) =>
    at(
      x,
      y,
      turn,
      box(-42, -120, 84, 240, RUBBER, 26) +
        stroke("M-14 -112 V112 M14 -112 V112", 4, "#fff"),
    );
  return {
    width: 1620,
    height: 860,
    body:
      // camber: both tops lean in
      big(270, 80, "Camber", "middle", 60) +
      big(270, 140, "from the front", "middle", 46) +
      dashed("M110 230 V600 M430 230 V600") +
      tire(110, 460, 13) +
      tire(430, 460, -13) +
      box(196, 410, 148, 74, STEEL, 10) +
      stroke("M20 594 H520", 7) +
      big(270, 700, "Tops lean in:") +
      big(270, 760, "negative") +
      divider(550, 40, 550, 820) +
      // caster
      big(810, 80, "Caster", "middle", 60) +
      big(810, 140, "from the side", "middle", 46) +
      circle(810, 450, 144, RUBBER) +
      circle(810, 450, 88, STEEL) +
      dashed("M810 230 V600") +
      stroke("M752 600 L892 220", 10, ARROW) +
      circle(810, 450, 14, "#fff") +
      stroke("M580 597 H1050", 7) +
      big(810, 700, "Steering axis leans") +
      big(810, 760, "back: positive") +
      arrow(690, 210, 590, 210) +
      big(640, 265, "front", "middle", 44) +
      divider(1080, 40, 1080, 820) +
      // toe
      big(1350, 80, "Toe", "middle", 60) +
      big(1350, 140, "from above", "middle", 46) +
      arrow(1350, 290, 1350, 200) +
      big(1350, 345, "front", "middle", 44) +
      dashed("M1190 230 V600 M1510 230 V600") +
      tire(1190, 430, 9) +
      tire(1510, 430, -9) +
      stroke("M1238 440 H1462", 12, DARK_STEEL) +
      big(1350, 700, "Fronts point in:") +
      big(1350, 760, "toe-in"),
  };
}

function fourStroke(): Diagram {
  const panel = (
    n: number,
    title: string,
    crank: number,
    intake: boolean,
    exhaust: boolean,
    fill: string,
  ) => {
    const cx = 190;
    const [crankY, r, rod] = [700, 76, 190];
    const a = (crank * Math.PI) / 180;
    const pin = [cx + r * Math.sin(a), crankY - r * Math.cos(a)] as const;
    const pistonY = pin[1] - Math.sqrt(rod * rod - (pin[0] - cx) ** 2);
    const down = Math.sin(a) > 0;
    const valve = (x: number, open: boolean) => {
      const dy = open ? 34 : 0;
      return (
        stroke(`M${x} ${190 + dy} V${318 + dy}`, 12, DARK_STEEL) +
        shape(
          `M${x - 36} ${338 + dy} H${x + 36} L${x + 12} ${318 + dy} H${x - 12} Z`,
          DARK_STEEL,
        )
      );
    };
    const top = pistonY - 40;
    return `<g transform="translate(${n * 380} 0)">
      ${big(cx, 70, `${n + 1}. ${title}`, "middle", 46)}
      ${shape(`M${cx - 104} 338 H${cx + 104} V${top} H${cx - 104} Z`, fill, 0.1)}
      ${stroke(`M${cx - 104} 338 V610 M${cx + 104} 338 V610`, 14)}
      ${stroke(`M${cx - 104} 338 H${cx - 86} M${cx - 14} 338 H${cx + 14} M${cx + 86} 338 H${cx + 104}`, 14)}
      ${stroke(`M${cx - 86} 338 Q${cx - 90} 262 ${cx - 170} 262 M${cx - 14} 338 Q${cx - 20} 200 ${cx - 170} 200`, 6)}
      ${stroke(`M${cx + 86} 338 Q${cx + 90} 262 ${cx + 170} 262 M${cx + 14} 338 Q${cx + 20} 200 ${cx + 170} 200`, 6)}
      ${valve(cx - 50, intake)}${valve(cx + 50, exhaust)}
      ${intake ? arrow(cx - 172, 231, cx - 92, 231) : ""}
      ${exhaust ? arrow(cx + 80, 231, cx + 158, 231) : ""}
      ${n === 2 ? stroke(`M${cx} 352 l-22 36 l40 -6 l-26 44`, 9, ARROW) : ""}
      ${bar(`M${cx} ${pistonY} L${pin[0]} ${pin[1]}`, 22, STEEL)}
      ${box(cx - 96, top, 192, 88, STEEL, 6)}
      ${circle(cx, crankY, 104, "none")}
      ${bar(`M${cx} ${crankY} L${pin[0]} ${pin[1]}`, 30, DARK_STEEL)}
      ${circle(pin[0], pin[1], 15, "#fff")}${circle(cx, crankY, 15, "#fff")}
      ${down ? arrow(cx + 144, 430, cx + 144, 540) : arrow(cx + 144, 540, cx + 144, 430)}
      ${n ? divider(0, 30, 0, 860) : ""}
    </g>`;
  };
  return {
    width: 1520,
    height: 880,
    body:
      panel(0, "Intake", 75, true, false, "#d5e8f3") +
      panel(1, "Compression", 325, false, false, "#8fbfdc") +
      panel(2, "Power", 45, false, false, "#f2a65a") +
      panel(3, "Exhaust", 285, false, true, "#c9ccc6"),
  };
}

function discAndDrum(): Diagram {
  const arc = (r: number, from: number, to: number) => {
    const p = (a: number) =>
      `${1130 + r * Math.cos((a * Math.PI) / 180)} ${430 + r * Math.sin((a * Math.PI) / 180)}`;
    return `M${p(from)} A${r} ${r} 0 ${to - from > 180 ? 1 : 0} 1 ${p(to)}`;
  };
  return {
    width: 1500,
    height: 860,
    body:
      big(370, 70, "Disc, from the edge", "middle", 54) +
      // rotor
      box(345, 190, 50, 480, STEEL) +
      box(395, 390, 120, 80, DARK_STEEL) +
      // caliper bridging the rotor, piston on the left
      shape("M150 150 H560 V360 H470 V230 H270 V370 H150 Z", "#d9dcd3") +
      box(230, 250, 62, 90, "#fff") +
      box(292, 240, 18, 120, DARK_STEEL) +
      box(310, 240, 32, 120, LINING) +
      box(452, 240, 18, 120, DARK_STEEL) +
      box(398, 240, 54, 120, LINING) +
      arrow(170, 295, 214, 295) +
      arrow(570, 300, 522, 300) +
      pointer(180, 520, 322, 345) +
      pointer(180, 520, 424, 345) +
      big(150, 575, "Pads") +
      pointer(480, 620, 385, 600) +
      big(495, 640, "Rotor", "start") +
      big(355, 208, "Caliper", "middle", 46) +
      big(370, 780, "Pads squeeze the rotor") +
      divider(740, 40, 740, 820) +
      big(1130, 70, "Drum, cover off", "middle", 54) +
      circle(1130, 430, 280, STEEL) +
      circle(1130, 430, 244, "#fff") +
      bar(arc(216, -62, 62), 34, LINING) +
      bar(arc(216, 118, 242), 34, LINING) +
      bar(arc(188, -62, 62), 14, DARK_STEEL) +
      bar(arc(188, 118, 242), 14, DARK_STEEL) +
      box(1056, 226, 148, 60, "#fff", 10) +
      stroke("M1056 256 H1034 M1204 256 H1226", 14, DARK_STEEL) +
      box(1086, 594, 88, 44, DARK_STEEL, 8) +
      circle(1130, 430, 50, DARK_STEEL) +
      arrow(1022, 430, 926, 430) +
      arrow(1238, 430, 1334, 430) +
      label(1130, 350, "Wheel cylinder", 46) +
      pointer(1130, 305, 1130, 262) +
      pointer(1130, 540, 1310, 560) +
      pointer(1130, 540, 950, 560) +
      label(1130, 560, "Shoes", 50) +
      pointer(1440, 660, 1372, 580) +
      big(1430, 710, "Drum") +
      big(1130, 780, "Shoes push out on the drum"),
  };
}

function padWear(): Diagram {
  const panel = (x: number, mm: number, title: string) => {
    const t = mm * 13;
    return (
      big(x + 210, 74, title, "middle", 54) +
      box(x + 330, 130, 90, 470, STEEL) +
      box(x + 330 - t - 46, 210, 46, 300, DARK_STEEL) +
      box(x + 330 - t, 210, t, 300, LINING) +
      size(x + 330 - t, 160, x + 330, 160)
    );
  };
  return {
    width: 1400,
    height: 760,
    body:
      panel(120, 11, "New pad") +
      panel(820, 3, "Worn out") +
      big(330, 140, "10 to 12 mm", "end", 48) +
      big(1050, 140, "3 mm or less", "end", 48) +
      divider(700, 40, 700, 720) +
      pointer(190, 640, 285, 470) +
      big(130, 700, "Steel backing", "start", 46) +
      pointer(560, 660, 500, 560) +
      big(560, 710, "Rotor", "middle", 46) +
      pointer(190, 300, 350, 330) +
      big(180, 315, "Lining", "end", 46),
  };
}

/** Parts of a drive train seen from above, front at the top. */
const wheelTop = (x: number, y: number, driven: boolean) =>
  box(x - 26, y - 56, 52, 112, driven ? ARROW : "#fff", 14) +
  stroke(
    `M${x - 14} ${y - 30} H${x + 14} M${x - 14} ${y} H${x + 14} M${x - 14} ${y + 30} H${x + 14}`,
    5,
    driven ? "#fff" : INK,
  );

function driveTrain(): Diagram {
  const wheel = (x: number, y: number, driven: boolean) =>
    box(x - 70, y - 32, 140, 64, driven ? ARROW : "#fff", 16);
  return {
    width: 1560,
    height: 780,
    body:
      wheel(250, 110, false) +
      wheel(250, 590, false) +
      wheel(1330, 110, true) +
      wheel(1330, 590, true) +
      box(130, 260, 260, 180, DARK_STEEL, 16) +
      box(390, 285, 220, 130, STEEL, 12) +
      bar("M610 350 H1270", 26, "#fff") +
      circle(640, 350, 22, STEEL) +
      circle(1240, 350, 22, STEEL) +
      circle(1330, 350, 72, STEEL) +
      bar("M1330 278 V142 M1330 422 V558", 24, "#fff") +
      arrow(700, 300, 900, 300) +
      arrow(1395, 270, 1395, 170) +
      arrow(1395, 430, 1395, 530) +
      `<text x="260" y="368" font-size="50" font-weight="700" text-anchor="middle" fill="#fff">Engine</text>` +
      pointer(500, 200, 500, 300) +
      big(560, 180, "Transmission") +
      big(940, 430, "Drive shaft") +
      pointer(700, 560, 645, 375) +
      pointer(840, 560, 1225, 372) +
      big(740, 615, "Universal joints") +
      pointer(1080, 170, 1275, 315) +
      big(1010, 150, "Differential") +
      pointer(1190, 560, 1325, 480) +
      big(1090, 615, "Axle shafts") +
      big(250, 740, "Front") +
      big(1400, 740, "Drive wheels", "middle", 48),
  };
}

function driveLayouts(): Diagram {
  const panel = (x: number, title: string, front: boolean, rear: boolean) => {
    const both = front && rear;
    return (
      big(x, 74, title, "middle", 54) +
      `<rect x="${x - 190}" y="120" width="380" height="640" rx="90" fill="${PALE}" stroke="${INK}" stroke-width="5"/>` +
      (front ? stroke(`M${x - 140} 250 H${x + 140}`, 16, ARROW) : "") +
      (rear
        ? stroke(`M${x} 370 V630 M${x - 140} 630 H${x + 140}`, 16, ARROW)
        : "") +
      (both
        ? stroke(`M${x - 60} 430 H${x} M${x - 60} 430 V250`, 16, ARROW)
        : "") +
      box(x - 66, 150, 132, 76, DARK_STEEL, 10) +
      (rear
        ? box(x - 34, 226, 68, 144, STEEL, 8)
        : box(x - 60, 226, 120, 60, STEEL, 8)) +
      (both
        ? box(x - 78, 396, 124, 66, "#e9b949", 8) +
          circle(x - 60, 250, 26, STEEL)
        : "") +
      (rear ? circle(x, 630, 40, STEEL) : "") +
      wheelTop(x - 150, 250, front) +
      wheelTop(x + 150, 250, front) +
      wheelTop(x - 150, 630, rear) +
      wheelTop(x + 150, 630, rear)
    );
  };
  return {
    width: 1500,
    height: 860,
    body:
      panel(250, "Front", true, false) +
      panel(750, "Rear", false, true) +
      panel(1250, "Four or all", true, true) +
      big(250, 832, "Front wheels pull", "middle", 46) +
      big(750, 832, "Rear wheels push", "middle", 46) +
      big(1250, 832, "All four drive", "middle", 46),
  };
}

const block = (
  x: number,
  y: number,
  w: number,
  h: number,
  s: string | string[],
  fill: string,
  px = 50,
) => {
  const lines = [s].flat();
  return (
    box(x - w / 2, y - h / 2, w, h, fill, 16) +
    lines
      .map((l, i) =>
        big(
          x,
          y + px * 0.35 + (i - (lines.length - 1) / 2) * px * 1.12,
          l,
          "middle",
          px,
        ),
      )
      .join("")
  );
};

function hybrid(): Diagram {
  const panel = (x: number, title: string, braking: boolean) =>
    big(x, 74, title, "middle", 56) +
    block(x - 190, 230, 270, 130, "Engine", braking ? "#fff" : FUEL) +
    block(x - 190, 640, 270, 130, "Battery", BLUE) +
    block(x + 180, 440, 270, 130, ["Electric", "motor"], "#dfe6d3") +
    circle(x + 180, 740, 84, RUBBER) +
    circle(x + 180, 740, 44, STEEL) +
    big(x + 60, 860, "Wheels", "middle", 50) +
    (braking
      ? arrow(x + 180, 645, x + 180, 525) +
        arrow(x + 60, 515, x - 40, 595) +
        big(x - 190, 340, "off", "middle", 46)
      : arrow(x - 40, 595, x + 60, 515) +
        arrow(x + 180, 515, x + 180, 635) +
        arrow(x - 40, 285, x + 60, 365));
  return {
    width: 1500,
    height: 890,
    body:
      panel(370, "Speeding up", false) +
      divider(750, 40, 750, 850) +
      panel(1130, "Slowing down", true),
  };
}

function airAndFuel(): Diagram {
  return {
    width: 1560,
    height: 860,
    body:
      // air, along the top
      arrow(30, 170, 130, 170) +
      big(80, 110, "Air", "middle", 54) +
      block(280, 170, 230, 130, ["Air", "filter"], BLUE) +
      arrow(405, 170, 475, 170) +
      block(630, 170, 250, 130, "Throttle", BLUE) +
      arrow(765, 170, 835, 170) +
      block(1000, 170, 270, 130, ["Intake", "manifold"], BLUE) +
      stroke("M1140 170 H1330 V356", 13, ARROW, `marker-end="url(#head)"`) +
      // fuel, along the bottom
      block(200, 690, 290, 130, "Fuel tank", FUEL) +
      arrow(355, 690, 425, 690) +
      block(570, 690, 230, 130, ["Fuel", "pump"], FUEL) +
      arrow(695, 690, 765, 690) +
      block(910, 690, 230, 130, ["Fuel", "filter"], FUEL) +
      arrow(1035, 690, 1105, 690) +
      block(1300, 690, 330, 130, "Fuel injector", FUEL) +
      arrow(1330, 615, 1330, 560) +
      block(1330, 455, 330, 160, ["Engine", "cylinder"], "#dfe6d3") +
      big(700, 470, "Air and fuel meet here", "middle", 50) +
      pointer(990, 455, 1165, 455),
  };
}

function engineComputer(): Diagram {
  const inputs = [
    "Air flow",
    "Throttle position",
    "Coolant temperature",
    "Crankshaft position",
    "Oxygen in exhaust",
  ];
  return {
    width: 1560,
    height: 900,
    body:
      big(290, 70, "Sensors report", "middle", 54) +
      big(1300, 70, "Computer acts", "middle", 54) +
      inputs
        .map((s, i) => {
          const y = 170 + i * 150;
          return (
            block(290, y, 520, 104, s, BLUE, 48) +
            arrow(560, y, 690, 470 + (i - 2) * 50)
          );
        })
        .join("") +
      block(850, 470, 280, 330, ["Engine", "control", "unit"], "#dfe6d3", 54) +
      arrow(1000, 420, 1100, 330) +
      arrow(1000, 520, 1100, 610) +
      block(
        1320,
        310,
        400,
        150,
        ["Fuel injectors:", "how much, when"],
        FUEL,
        46,
      ) +
      block(
        1320,
        630,
        400,
        150,
        ["Ignition coils:", "when to spark"],
        FUEL,
        46,
      ),
  };
}

const wire = (d: string) => stroke(d, 11, ARROW);
const quiet = (d: string) => stroke(d, 7);
const head = (x: number, y: number, turn: number) =>
  `<path d="M-22 -22 L24 0 L-22 22 Z" fill="${ARROW}" stroke="#fff" stroke-width="3" transform="translate(${x} ${y}) rotate(${turn})"/>`;

const carBattery = (x: number, y: number) =>
  box(x - 130, y, 260, 150, "#d7dbd4", 10) +
  box(x - 92, y - 26, 40, 26, STEEL) +
  box(x + 52, y - 26, 40, 26, STEEL) +
  big(x - 72, y + 70, "+", "middle", 64) +
  big(x + 72, y + 70, "−", "middle", 64) +
  big(x, y + 134, "Battery", "middle", 44);

function startAndCharge(): Diagram {
  return {
    width: 1600,
    height: 900,
    body:
      big(400, 70, "Starting", "middle", 58) +
      carBattery(200, 560) +
      // feed from + up to the split
      wire("M128 534 V300 M128 420 H470 M128 300 H250") +
      head(128, 480, -90) +
      head(300, 420, 0) +
      // ignition switch, closed
      wire("M250 300 H370") +
      circle(250, 300, 13, "#fff") +
      circle(370, 300, 13, "#fff") +
      big(300, 200, "Ignition", "middle", 46) +
      big(300, 252, "switch", "middle", 46) +
      wire("M370 300 H590 V350") +
      head(480, 300, 0) +
      box(470, 350, 240, 130, "#f3e3b5", 12) +
      big(590, 432, "Solenoid", "middle", 48) +
      wire("M590 480 V570") +
      head(590, 530, 90) +
      circle(590, 660, 90, STEEL) +
      big(590, 676, "Starter", "middle", 46) +
      wire("M272 534 V500 H360 V790") +
      head(360, 650, -90) +
      ground(360, 790) +
      wire("M590 750 V790") +
      ground(590, 790) +
      divider(800, 40, 800, 860) +
      big(1200, 70, "Charging", "middle", 58) +
      carBattery(1000, 560) +
      circle(1390, 480, 130, STEEL) +
      big(1390, 470, "Alternator", "middle", 46) +
      big(1390, 524, "+ regulator", "middle", 40) +
      wire("M1390 350 V250 H928 V534") +
      head(1160, 250, 180) +
      head(928, 420, 90) +
      wire("M1072 534 V500 H1160 V790") +
      head(1160, 650, 90) +
      ground(1160, 790) +
      wire("M1390 610 V790") +
      head(1390, 700, -90) +
      ground(1390, 790) +
      big(1390, 200, "Engine turns it", "middle", 44),
  };
}

function headlights(): Diagram {
  const lamp = (x: number, y: number, on: boolean, s: string) => {
    const c = 34;
    return (
      circle(x, y, 48, on ? "#ffd93b" : "#e2e4df") +
      stroke(
        `M${x - c} ${y - c} L${x + c} ${y + c} M${x + c} ${y - c} L${x - c} ${y + c}`,
        5,
      ) +
      big(x, y - 64, s, "middle", 44)
    );
  };
  // Rows: the lit low beams and the unlit high beams of both headlights.
  return {
    width: 1700,
    height: 920,
    body:
      carBattery(180, 560) +
      wire("M108 534 V270 H230") +
      head(108, 400, -90) +
      box(230, 225, 170, 90, "#fff", 12) +
      stroke("M230 270 Q272 226 315 270 T400 270", 8, ARROW) +
      big(315, 200, "Fuse", "middle", 48) +
      wire("M400 270 H520") +
      head(460, 270, 0) +
      // relay: the contact is closed because the coil has power
      box(500, 200, 250, 330, PALE, 14) +
      wire("M500 270 H750") +
      circle(550, 270, 13, "#fff") +
      circle(700, 270, 13, "#fff") +
      big(625, 176, "Relay", "middle", 48) +
      dashed("M625 284 V376", MUTED, 6) +
      box(570, 380, 110, 90, "#f3e3b5", 8) +
      big(625, 440, "coil", "middle", 40) +
      // control circuit: battery feed, headlight switch, coil, ground
      stroke("M430 270 V620 H470", 7, ARROW) +
      stroke("M470 620 H560", 7, ARROW) +
      circle(470, 620, 13, "#fff") +
      circle(560, 620, 13, "#fff") +
      stroke("M560 620 H600 V470", 7, ARROW) +
      big(515, 690, "Headlight", "middle", 46) +
      big(515, 742, "switch", "middle", 46) +
      stroke("M655 470 V590 H720 V620", 7, ARROW) +
      ground(720, 620) +
      wire("M750 270 H860") +
      head(805, 270, 0) +
      // dimmer switch, set to low
      wire("M860 270 L950 210") +
      circle(860, 270, 13, "#fff") +
      circle(950, 210, 13, "#fff") +
      circle(950, 330, 13, "#fff") +
      big(890, 130, "Dimmer", "middle", 48) +
      // low beams, in parallel and lit
      wire("M950 210 H1100 V560 H1212 M1100 190 H1212 M1100 210 V190") +
      head(1100, 460, 90) +
      // high beams, not fed; the arc is a wire that crosses without touching
      quiet(
        "M950 330 H1010 V720 H1212 M1010 350 H1076 A24 24 0 0 1 1124 350 H1212",
      ) +
      wire("M1308 190 H1460 V790 M1308 560 H1460") +
      quiet("M1308 350 H1460 M1308 720 H1460") +
      head(1460, 460, 90) +
      ground(1460, 790) +
      lamp(1260, 190, true, "Low") +
      lamp(1260, 350, false, "High") +
      lamp(1260, 560, true, "Low") +
      lamp(1260, 720, false, "High") +
      big(1500, 285, "Left", "start", 46) +
      big(1500, 655, "Right", "start", 46) +
      wire("M252 534 V500 H350 V790") +
      head(350, 650, -90) +
      ground(350, 790),
  };
}

function oilDonut(): Diagram {
  const [cx, cy] = [700, 400];
  return {
    width: 1400,
    height: 800,
    body:
      circle(cx, cy, 330, "#fff") +
      circle(cx, cy, 150, "#fff") +
      stroke(
        `M${cx - 330} ${cy} H${cx - 150} M${cx + 150} ${cy} H${cx + 330}`,
        6,
      ) +
      `<path id="arcTop" d="M${cx - 215} ${cy} A215 215 0 0 1 ${cx + 215} ${cy}" fill="none"/><path id="arcBottom" d="M${cx - 262} ${cy} A262 262 0 0 0 ${cx + 262} ${cy}" fill="none"/>` +
      `<text font-size="62" font-weight="700" text-anchor="middle" fill="${INK}"><textPath href="#arcTop" startOffset="50%">API SERVICE SQ</textPath></text>` +
      `<text font-size="50" font-weight="700" text-anchor="middle" fill="${INK}"><textPath href="#arcBottom" startOffset="50%">RESOURCE CONSERVING</textPath></text>` +
      big(cx, 385, "SAE", "middle", 64) +
      big(cx, 455, "5W-30", "middle", 74) +
      pointer(1070, 130, 928, 238) +
      big(1085, 90, "Quality", "start") +
      big(1085, 146, "grade", "start") +
      pointer(1080, 400, 840, 420) +
      big(1090, 395, "Thickness", "start") +
      big(1090, 451, "grade", "start") +
      pointer(330, 690, 480, 600) +
      big(320, 690, "Saves", "end") +
      big(320, 746, "fuel", "end"),
  };
}

function fuses(): Diagram {
  const fuse = (x: number, blown: boolean) =>
    box(x - 150, 130, 300, 210, "#8fb9e3", 18) +
    box(x - 112, 330, 76, 220, STEEL) +
    box(x + 36, 330, 76, 220, STEEL) +
    `<rect x="${x - 118}" y="166" width="236" height="140" rx="10" fill="#e6f0fa"/>` +
    stroke(`M${x - 92} 306 V230 M${x + 92} 306 V230`, 26, DARK_STEEL) +
    (blown
      ? stroke(
          `M${x - 92} 230 Q${x - 80} 200 ${x - 44} 206 M${x + 92} 230 Q${x + 82} 200 ${x + 48} 212`,
          14,
          DARK_STEEL,
        ) +
        `<ellipse cx="${x}" cy="212" rx="42" ry="30" fill="${INK}" opacity=".35"/>`
      : stroke(`M${x - 92} 230 Q${x} 140 ${x + 92} 230`, 14, DARK_STEEL));
  return {
    width: 1300,
    height: 720,
    body:
      big(320, 80, "Good", "middle", 60) +
      big(980, 80, "Blown", "middle", 60) +
      fuse(320, false) +
      fuse(980, true) +
      big(320, 640, "Strip is whole", "middle", 52) +
      big(980, 640, "Strip is broken", "middle", 52) +
      divider(650, 40, 650, 680),
  };
}

function gauges(): Diagram {
  /** Angles run from 0 at the left end of the scale to 1 at the right end. */
  const gauge = (
    cx: number,
    cy: number,
    r: number,
    needle: number,
    ticks: number,
    marks: [number, string][],
    name: string,
    red?: [number, number],
  ) => {
    const at = (t: number, k: number) => {
      const a = ((150 + 240 * t) * Math.PI) / 180;
      return `${(cx + k * Math.cos(a)).toFixed(1)} ${(cy + k * Math.sin(a)).toFixed(1)}`;
    };
    return (
      circle(cx, cy, r, "#fff") +
      (red
        ? `<path d="M${at(red[0], r - 20)} A${r - 20} ${r - 20} 0 0 1 ${at(red[1], r - 20)}" fill="none" stroke="${RED}" stroke-width="22"/>`
        : "") +
      Array.from({ length: ticks + 1 }, (_, i) =>
        stroke(`M${at(i / ticks, r - 8)} L${at(i / ticks, r - 32)}`, 6),
      ).join("") +
      marks
        .map(([t, s]) => {
          const [x, y] = at(t, r - 66)
            .split(" ")
            .map(Number);
          return big(x!, y! + 15, s, "middle", 42);
        })
        .join("") +
      stroke(`M${cx} ${cy} L${at(needle, r - 44)}`, 11, ARROW) +
      circle(cx, cy, 18, INK) +
      big(cx, cy + r + 58, name, "middle", 50)
    );
  };
  return {
    width: 1500,
    height: 1000,
    body:
      gauge(
        400,
        270,
        230,
        0.35,
        8,
        [0, 2, 4, 6, 8].map(n => [n / 8, `${n}`]),
        "Tachometer",
        [6.5 / 8, 1],
      ) +
      big(400, 400, "x1000 rpm", "middle", 40) +
      gauge(
        1100,
        270,
        230,
        55 / 120,
        12,
        [0, 40, 80, 120].map(n => [n / 120, `${n}`]),
        "Speedometer",
      ) +
      big(1100, 400, "mph", "middle", 40) +
      gauge(
        260,
        760,
        150,
        0.7,
        4,
        [
          [0, "E"],
          [1, "F"],
        ],
        "Fuel",
      ) +
      gauge(
        750,
        760,
        150,
        0.5,
        4,
        [
          [0, "C"],
          [1, "H"],
        ],
        "Temperature",
        [0.85, 1],
      ) +
      gauge(
        1240,
        760,
        150,
        0.5,
        4,
        [
          [0, "L"],
          [1, "H"],
        ],
        "Oil pressure",
      ),
  };
}

function seatBelt(): Diagram {
  const SKIN = "#c68a5e";
  return {
    width: 1360,
    height: 1020,
    body:
      // seat
      shape(
        "M400 380 Q400 330 450 330 L850 330 Q900 330 900 380 L920 800 L380 800 Z",
        "#c9cfc6",
      ) +
      box(540, 170, 220, 130, "#c9cfc6", 40) +
      stroke("M610 300 V330 M690 300 V330", 14, DARK_STEEL) +
      // legs, hips and body, facing you
      shape(
        "M470 760 Q470 730 510 730 L790 730 Q830 730 830 760 L850 960 L690 960 L660 830 L640 830 L610 960 L450 960 Z",
        "#6d7f8e",
      ) +
      shape(
        "M500 420 Q510 372 570 360 L730 360 Q790 372 800 420 L808 740 L492 740 Z",
        "#dfe6d3",
      ) +
      limb(
        [
          [524, 420],
          [462, 600],
          [500, 720],
        ],
        46,
        "#dfe6d3",
      ) +
      limb(
        [
          [776, 420],
          [838, 600],
          [800, 720],
        ],
        46,
        "#dfe6d3",
      ) +
      circle(505, 742, 27, SKIN) +
      circle(795, 742, 27, SKIN) +
      box(615, 300, 70, 66, SKIN) +
      circle(650, 235, 84, SKIN) +
      stroke("M618 232 v4 M682 232 v4", 12) +
      stroke("M622 270 Q650 288 678 270", 6) +
      // belt: over the shoulder, across the chest, down to the buckle; low lap
      bar("M845 300 L752 372 L472 742", 34, "#3a3f3b") +
      bar("M866 745 Q650 790 472 742", 34, "#3a3f3b") +
      box(438, 712, 62, 62, RED, 8) +
      pointer(1010, 500, 690, 460) +
      big(1025, 490, "Across", "start") +
      big(1025, 546, "the chest", "start") +
      pointer(1010, 340, 772, 356) +
      big(1025, 330, "On shoulder,", "start") +
      big(1025, 386, "off neck", "start") +
      pointer(1010, 700, 720, 768) +
      big(1025, 690, "Low on", "start") +
      big(1025, 746, "the hips", "start") +
      pointer(330, 700, 440, 740) +
      big(315, 700, "Buckle", "end"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "jumper-cable-order": jumperCables,
  "tire-change-setup": tireChange,
  "under-hood-map": underHood,
  "spark-plug-gap-gauge": sparkPlug,
  "tire-size-code": tireCode,
  "wheel-alignment-angles": alignment,
  "four-stroke-engine": fourStroke,
  "disc-and-drum-brakes": discAndDrum,
  "brake-pad-wear": padWear,
  "rear-drive-train": driveTrain,
  "drive-wheel-layouts": driveLayouts,
  "hybrid-power-flow": hybrid,
  "air-and-fuel-paths": airAndFuel,
  "engine-computer-signals": engineComputer,
  "starting-and-charging": startAndCharge,
  "headlight-circuit": headlights,
  "api-oil-symbol": oilDonut,
  "good-and-blown-fuse": fuses,
  "dashboard-gauges": gauges,
  "seat-belt-fit": seatBelt,
};
