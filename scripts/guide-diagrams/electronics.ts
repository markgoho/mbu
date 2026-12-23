import { ARROW, INK, type Diagram } from "./draw";
import { pointer } from "./shared/figure";
import {
  arrow,
  at,
  bar,
  big,
  box,
  circle,
  COPPER,
  DARK_STEEL,
  divider,
  shape,
  STEEL,
  stroke,
} from "./shared/shop";

type Point = readonly [number, number];

const BOARD = "#cfe3cf";
const PLASTIC = "#4a4f4b";
const SKIN = "#c98d5f";
const SOLDER = "#d5dadd";
const RED = "#c62828";

const wire = (d: string, width = 7, color = INK) => stroke(d, width, color);
const node = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="13" fill="${INK}"/>`;
const move = (x: number, y: number, body: string) => at(x, y, 0, body);
/** Current: a red wire with arrowheads part of the way along. */
const live = (d: string) => stroke(d, 10, ARROW);
const head = (x: number, y: number, turn: number) =>
  at(x, y, turn, `<path d="M-20 -21 L22 0 L-20 21 Z" fill="${ARROW}"/>`);

// Symbols, each centered on 0,0 and lying along x with leads to ±110.
const resistor = wire(
  "M-110 0 H-60 L-50 -28 L-30 28 L-10 -28 L10 28 L30 -28 L50 28 L60 0 H110",
);
const diode =
  wire("M-110 0 H110") +
  shape("M-34 -40 L34 0 L-34 40 Z", "#fff", 7) +
  wire("M34 -42 V42", 9);
const led =
  diode +
  [0, 44]
    .map(x =>
      at(
        x - 14,
        -58,
        -50,
        wire("M0 0 H46", 6) +
          `<path d="M40 -13 L64 0 L40 13 Z" fill="${INK}"/>`,
      ),
    )
    .join("");
const battery =
  wire("M-110 0 H-14 M14 0 H110") +
  wire("M-14 -52 V52", 8) +
  wire("M14 -28 V28", 17);
const openSwitch =
  wire("M-110 0 H-60 M60 0 H110") +
  wire("M-60 0 L48 -58", 8) +
  circle(-60, 0, 11, "#fff") +
  circle(60, 0, 11, "#fff");
const ground = wire("M0 -90 V0 M-60 0 H60 M-38 24 H38 M-16 48 H16", 8);
const npn =
  circle(0, 0, 86, "#fff") +
  wire("M-150 0 H-34") +
  wire("M-34 -50 V50", 11) +
  wire("M-34 -20 L40 -62 V-130 M-34 20 L40 62 V130") +
  at(24, 53, 30, `<path d="M-22 -15 L12 0 L-22 15 Z" fill="${INK}"/>`);

function wristStrap(): Diagram {
  const cord = Array.from(
    { length: 9 },
    (_, i) =>
      `<ellipse cx="${512 + i * 26}" cy="${338 + i * 17}" rx="17" ry="25" fill="none" stroke="${INK}" stroke-width="6"/>`,
  ).join("");
  return {
    width: 1500,
    height: 860,
    body:
      // table and mat
      box(90, 560, 1320, 40, "#cdb489") +
      box(200, 520, 1010, 40, "#7fa8c9", 8) +
      // board on the mat
      box(280, 494, 330, 24, "#5f9e6e") +
      box(340, 466, 70, 28, PLASTIC) +
      box(480, 470, 50, 24, PLASTIC) +
      // forearm from the upper left, hand on the board's edge
      bar("M60 190 L330 350", 74, SKIN) +
      shape(
        "M306 296 L400 350 Q450 396 436 452 L404 462 L390 420 L372 466 L340 456 L336 400 L270 372 Z",
        SKIN,
      ) +
      // strap round the wrist
      stroke("M222 330 L268 250", 40, INK) +
      stroke("M222 330 L268 250", 30, "#2b6cb0") +
      circle(262, 264, 15, STEEL) +
      // cord to the mat's snap
      stroke("M266 262 Q400 240 500 330", 7) +
      cord +
      stroke("M728 480 Q760 500 800 512", 7) +
      circle(810, 512, 18, STEEL) +
      // ground wire
      stroke("M1130 512 H1290 V730", 9, "#2f7d4f") +
      circle(1130, 512, 18, STEEL) +
      wire("M1230 730 H1350 M1254 756 H1326 M1276 782 H1304", 9) +
      pointer(330, 130, 262, 236) +
      big(345, 120, "Wrist strap", "start") +
      pointer(760, 330, 660, 420) +
      big(775, 335, "Cord", "start") +
      pointer(900, 690, 900, 545) +
      big(900, 745, "Anti-static mat") +
      pointer(290, 690, 330, 508) +
      big(290, 745, "Circuit board") +
      big(1290, 840, "Ground") +
      big(1310, 470, "Ground wire", "middle", 46),
  };
}

function symbols(): Diagram {
  const cell = (i: number, name: string, body: string) =>
    move(
      250 + (i % 3) * 480,
      150 + Math.floor(i / 3) * 360,
      body + big(0, 165, name, "middle", 52),
    );
  return {
    width: 1460,
    height: 1060,
    body:
      cell(0, "Resistor", resistor) +
      cell(
        1,
        "Capacitors",
        wire("M-190 0 H-124 M-96 0 H-30") +
          wire("M-124 -50 V50 M-96 -50 V50", 9) +
          wire("M30 0 H96 M116 0 H190") +
          wire("M96 -50 V50 M142 -50 Q92 0 142 50", 9) +
          big(66, -24, "+", "middle", 50),
      ) +
      cell(
        2,
        "Transistor",
        `<g transform="translate(0 -14) scale(.8)">${npn}</g>` +
          big(-100, -30, "B", "middle", 46) +
          big(66, -88, "C", "middle", 46) +
          big(66, 96, "E", "middle", 46),
      ) +
      cell(
        3,
        "Integrated circuit",
        [-48, -16, 16, 48]
          .map(y => wire(`M-120 ${y} H-70 M70 ${y} H120`))
          .join("") + box(-70, -80, 140, 160, "#fff"),
      ) +
      cell(
        4,
        "Battery",
        battery +
          big(-52, -26, "+", "middle", 50) +
          big(56, -26, "−", "middle", 50),
      ) +
      cell(5, "Ground", move(0, 10, ground)) +
      cell(6, "LED", move(0, 20, led)) +
      cell(7, "Diode", diode) +
      cell(8, "Switch", openSwitch),
  };
}

/** Hold-on LED: S1 charges C1, which then feeds Q1's base through R1. */
function schematic(): Diagram {
  const [top, bottom, base] = [90, 960, 620];
  const upright = (x: number, y: number, body: string) => at(x, y, 90, body);
  return {
    width: 1500,
    height: 1050,
    body:
      wire(`M150 ${top} H1020 M150 ${bottom} H1020`) +
      wire(`M150 ${top} V400 M150 620 V${bottom}`) +
      upright(150, 510, battery) +
      big(100, 480, "+", "end") +
      big(215, 505, "B1", "start") +
      big(215, 560, "9 V", "start") +
      // S1 and C1
      wire(`M470 ${top} V210 M470 430 V750 M470 850 V${bottom}`) +
      upright(470, 320, openSwitch) +
      big(560, 340, "S1", "start") +
      wire("M418 760 H522", 10) +
      wire("M418 806 Q470 760 522 806", 10) +
      wire("M470 750 V760 M470 784 V850") +
      big(430, 735, "+", "end") +
      big(560, 795, "C1", "start") +
      big(560, 850, "100 µF", "start") +
      node(470, top) +
      node(470, bottom) +
      node(470, base) +
      // R1 to the base
      wire(`M470 ${base} H610 M790 ${base} H840`) +
      move(710, base, resistor) +
      big(710, 555, "R1  10 kΩ") +
      move(980, base, npn) +
      big(1090, 610, "Q1", "start") +
      big(1090, 665, "2N2222", "start") +
      // R2, D1 and the collector
      upright(1020, 200, resistor) +
      big(1090, 195, "R2", "start") +
      big(1090, 250, "470 Ω", "start") +
      upright(1020, 400, led) +
      big(1160, 415, "D1  LED", "start") +
      wire(`M1020 310 V290 M1020 ${base - 110} V${base - 130}`) +
      wire(`M1020 ${base + 130} V${bottom}`),
  };
}

function solderJoint(): Diagram {
  const section = (y: number) =>
    box(-170, y, 140, 60, BOARD) +
    box(30, y, 140, 60, BOARD) +
    box(-110, y - 14, 80, 14, COPPER) +
    box(30, y - 14, 80, 14, COPPER);
  const lead = (y: number) => box(-13, y - 150, 26, 280, STEEL);
  return {
    width: 1600,
    height: 940,
    body:
      big(430, 66, "Making the joint", "middle", 54) +
      // the solder side of the board faces up
      move(
        430,
        560,
        section(0) +
          lead(0) +
          box(-120, 130, 240, 90, "#e8d5ad", 30) +
          // iron: tip rests on the pad and the lead together
          shape(
            "M-16 -18 L-16 -60 L-190 -290 L-232 -258 L-70 -18 Z",
            DARK_STEEL,
          ) +
          shape("M-190 -290 L-232 -258 L-330 -388 L-288 -420 Z", "#e9b949") +
          // solder from the other side
          stroke("M22 -22 Q130 -110 330 -250", 15, INK) +
          stroke("M22 -22 Q130 -110 330 -250", 8, SOLDER),
      ) +
      pointer(110, 480, 300, 440) +
      big(100, 540, "Iron") +
      pointer(760, 440, 660, 390) +
      big(720, 495, "Solder", "start") +
      pointer(200, 700, 350, 555) +
      big(190, 755, "Pad") +
      pointer(650, 690, 446, 660) +
      big(665, 705, "Lead", "start") +
      big(430, 865, "Part, under the board", "middle", 48) +
      divider(900, 40, 900, 900) +
      big(1250, 66, "Good", "middle", 54) +
      move(
        1250,
        320,
        section(0) +
          shape("M-108 -14 Q-28 -30 -15 -120 H15 Q28 -30 108 -14 Z", SOLDER) +
          lead(0),
      ) +
      divider(960, 490, 1560, 490) +
      big(1250, 560, "Cold: do it again", "middle", 54) +
      move(
        1250,
        790,
        section(0) +
          `<circle cx="0" cy="-62" r="62" fill="#8d9496" stroke="${INK}" stroke-width="5"/>` +
          lead(0),
      ),
  };
}

function boardParts(): Diagram {
  const hole = (x: number, y: number) =>
    circle(x, y, 32, COPPER) + circle(x, y, 13, "#fff");
  const trace = (d: string) => stroke(d, 16, COPPER);
  const smd = (x: number, y: number) => box(x, y, 60, 76, COPPER);
  return {
    width: 1500,
    height: 960,
    body:
      box(330, 170, 840, 610, BOARD, 20) +
      trace("M480 310 V460 L560 540 H690") +
      trace("M780 310 H880 V440") +
      trace("M880 440 V610 H890") +
      trace("M1010 610 H1080 V310") +
      hole(480, 310) +
      hole(780, 310) +
      // silkscreen outline of a resistor between its two holes
      `<rect x="530" y="272" width="200" height="76" fill="#fff" fill-opacity=".55" stroke="#fff" stroke-width="8"/>` +
      big(630, 328, "R1") +
      circle(690, 540, 20, COPPER) +
      circle(690, 540, 8, "#fff") +
      smd(850, 572) +
      smd(990, 572) +
      hole(1080, 310) +
      pointer(322, 230, 452, 300) +
      big(310, 200, "Through-", "end", 48) +
      big(310, 254, "hole pad", "end", 48) +
      pointer(230, 530, 514, 496) +
      big(150, 546, "Trace", "middle", 48) +
      pointer(660, 850, 688, 558) +
      big(640, 905, "Via", "middle", 48) +
      pointer(960, 850, 890, 646) +
      pointer(960, 850, 1016, 646) +
      big(1000, 905, "Surface-mount pads", "middle", 48) +
      pointer(630, 110, 630, 276) +
      big(630, 90, "Silkscreen", "middle", 48),
  };
}

function binary(): Diagram {
  const n = 42;
  const places = [32, 16, 8, 4, 2, 1];
  const used = places.filter(p => n & p);
  if (used.reduce((a, b) => a + b, 0) !== n) throw new Error("bad sum");
  return {
    width: 1400,
    height: 640,
    body:
      places
        .map((p, i) => {
          const x = 100 + i * 200;
          const on = (n & p) > 0;
          return (
            big(x + 100, 90, String(p), "middle", 64) +
            box(x + 10, 130, 180, 180, on ? "#ffe08a" : "#fff", 12) +
            big(x + 100, 262, on ? "1" : "0", "middle", 120) +
            (on ? arrow(x + 100, 330, x + 100, 410) : "") +
            (on ? big(x + 100, 500, String(p), "middle", 72) : "")
          );
        })
        .join("") +
      big(400, 500, "+", "middle", 72) +
      big(800, 500, "+", "middle", 72) +
      big(1200, 500, `= ${n}`, "middle", 72) +
      big(700, 600, "Add the places that have a 1", "middle", 54),
  };
}

function meterModes(): Diagram {
  const meter = (x: number, y: number, mode: string) =>
    box(x - 80, y - 62, 160, 124, "#e9b949", 18) +
    box(x - 58, y - 44, 116, 88, "#eef4ec", 8) +
    big(x, y + 24, mode, "middle", 68);
  const lamp = (x: number, y: number) =>
    circle(x, y, 46, "#ffd93b") +
    wire(
      `M${x - 32} ${y - 32} L${x + 32} ${y + 32} M${x + 32} ${y - 32} L${x - 32} ${y + 32}`,
      6,
    );
  const cell = (x: number, y: number) =>
    move(
      x,
      y,
      wire("M-50 -14 H50", 8) +
        wire("M-28 14 H28", 17) +
        big(-66, -26, "+") +
        big(-66, 60, "−"),
    );
  const probe = (d: string, color: string) => stroke(d, 9, color);
  const title = (x: number, a: string, b: string, c: string) =>
    big(x, 66, a, "middle", 56) + big(x, 700, b) + big(x, 758, c);
  return {
    width: 1680,
    height: 790,
    body:
      title(280, "Voltage", "Across the part,", "power on") +
      live("M120 356 V180 H280 V314") +
      live("M280 406 V560 H120 V384") +
      head(200, 180, 0) +
      head(200, 560, 180) +
      cell(120, 370) +
      lamp(280, 360) +
      probe("M280 240 H450 V298", RED) +
      probe("M280 480 H450 V422", INK) +
      node(280, 240) +
      node(280, 480) +
      meter(450, 360, "V") +
      divider(560, 40, 560, 760) +
      title(840, "Current", "In the loop,", "power on") +
      live("M680 356 V180 H1000 V314") +
      live("M1000 406 V560 H920") +
      live("M760 560 H680 V384") +
      head(840, 180, 0) +
      head(960, 560, 180) +
      head(720, 560, 180) +
      cell(680, 370) +
      lamp(1000, 360) +
      meter(840, 560, "A") +
      divider(1120, 40, 1120, 760) +
      title(1400, "Resistance", "Part taken out,", "no power") +
      move(1400, 230, resistor) +
      probe("M1290 230 H1230 V480 H1320", RED) +
      probe("M1510 230 H1570 V480 H1480", INK) +
      node(1290, 230) +
      node(1510, 230) +
      meter(1400, 480, "Ω"),
  };
}

function mountTypes(): Diagram {
  const leads: Point[] = [
    [210, 230],
    [530, 230],
  ];
  return {
    width: 1500,
    height: 700,
    body:
      big(370, 70, "Through hole", "middle", 56) +
      // leads bend down and pass through the board
      leads.map(([x]) => bar(`M370 250 H${x} V570`, 16, STEEL)).join("") +
      box(250, 200, 240, 100, "#e8d5ad", 40) +
      stroke("M310 206 V294", 18, "#8a4b20") +
      stroke("M350 206 V294", 18, INK) +
      stroke("M390 206 V294", 18, RED) +
      stroke("M445 206 V294", 18, "#c9a227") +
      box(60, 400, 134, 70, BOARD) +
      box(226, 400, 288, 70, BOARD) +
      box(546, 400, 134, 70, BOARD) +
      leads
        .map(
          ([x]) =>
            box(x - 66, 470, 50, 14, COPPER) +
            box(x + 16, 470, 50, 14, COPPER) +
            shape(
              `M${x - 58} 484 H${x + 58} Q${x + 18} 500 ${x + 11} 550 H${x - 11} Q${x - 18} 500 ${x - 58} 484 Z`,
              SOLDER,
            ),
        )
        .join("") +
      big(370, 650, "Solder underneath") +
      divider(750, 40, 750, 670) +
      big(1130, 70, "Surface mount", "middle", 56) +
      box(820, 400, 620, 70, BOARD) +
      box(1010, 386, 80, 14, COPPER) +
      box(1170, 386, 80, 14, COPPER) +
      shape("M1014 384 Q1050 376 1056 340 V384 Z", SOLDER) +
      shape("M1246 384 Q1210 376 1204 340 V384 Z", SOLDER) +
      box(1058, 326, 144, 58, PLASTIC) +
      box(1058, 326, 30, 58, STEEL) +
      box(1172, 326, 30, 58, STEEL) +
      pointer(1320, 260, 1224, 368) +
      big(1330, 235, "Solder") +
      pointer(960, 260, 1120, 338) +
      big(930, 235, "Part") +
      big(1130, 650, "All on top"),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "wrist-strap-ground-path": wristStrap,
  "schematic-symbol-chart": symbols,
  "led-hold-schematic": schematic,
  "solder-joint-section": solderJoint,
  "circuit-board-parts": boardParts,
  "binary-place-values": binary,
  "multimeter-hookups": meterModes,
  "through-hole-and-surface-mount": mountTypes,
};
