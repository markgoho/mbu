import { INK, LINE, MARK, MUTED, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import {
  arrow,
  big,
  box,
  circle,
  curvedArrow,
  DARK_STEEL,
  shape,
  STEEL,
  stroke,
  WOOD,
} from "./shared/shop";

const STAGE = "#e8d5ad";
const SEAT = "#a9b7c0";
const RED = "#b9574a";

/** A row of seats seen from above. */
const seats = (x: number, y: number, count: number, step = 50) =>
  Array.from({ length: count }, (_, i) =>
    box(x + i * step, y, step - 12, 36, SEAT, 10),
  ).join("");

const seatsDown = (x: number, y: number, count: number, step = 50) =>
  Array.from({ length: count }, (_, i) =>
    box(x, y + i * step, 36, step - 12, SEAT, 10),
  ).join("");

function stageAreas(): Diagram {
  const names = [
    ["USR", "USC", "USL"],
    ["SR", "C", "SL"],
    ["DSR", "DSC", "DSL"],
  ];
  const cells = names
    .flatMap((row, r) =>
      row.map(
        (name, c) =>
          box(100 + c * 340, 90 + r * 200, 340, 200, STAGE) +
          big(270 + c * 340, 150 + r * 200, name, "middle", 58),
      ),
    )
    .join("");
  const body =
    cells +
    circle(1000, 230, 34, MARK) +
    big(1000, 248, "J", "middle", 48) +
    curvedArrow("M960 245 C760 330 460 420 330 610") +
    `<circle cx="300" cy="645" r="30" fill="none" stroke="${INK}" stroke-width="5" stroke-dasharray="10 9"/>` +
    seats(130, 770, 20) +
    seats(130, 822, 20) +
    label(610, 935, "Audience", 58);
  return { width: 1220, height: 970, body };
}

function flySystem(): Diagram {
  // The head block has a groove for each line. Every line goes over the top.
  const [hx, hy] = [1105, 150];
  const lift = [250, 480, 710]
    .map((x, i) => {
      const r = 46 + i * 6;
      return (
        circle(x + 18, 128, 24, STEEL) +
        stroke(
          `M${x} 620 V122 Q${x + 2} ${hy - r} ${x + 20} ${hy - r} H${hx} A${r} ${r} 0 0 1 ${hx + r} ${hy} V340`,
          5,
          DARK_STEEL,
        )
      );
    })
    .join("");
  const body =
    box(120, 40, 1120, 24, STEEL) +
    circle(hx, hy, 66, STEEL) +
    lift +
    circle(hx, 970, 48, STEEL) +
    stroke("M1145 340 V150 A40 40 0 0 0 1065 150 V970", 9, "#2b6cb0") +
    stroke("M1145 520 V970 A40 40 0 0 1 1065 970", 9, "#2b6cb0") +
    circle(hx, hy, 9, INK) +
    box(1100, 330, 110, 190, "#fff") +
    [0, 1, 2, 3]
      .map(i => box(1112, 385 + i * 32, 86, 26, DARK_STEEL))
      .join("") +
    box(1034, 780, 62, 90, RED, 8) +
    stroke("M1040 800 L975 765", 16, INK) +
    box(170, 612, 620, 20, STEEL, 8) +
    shape("M210 632 H750 V880 H210 Z", "#cfe0c8") +
    stroke("M250 850 Q340 700 440 850 M400 850 Q520 660 650 850", 6, MUTED) +
    box(120, 900, 680, 26, WOOD) +
    arrow(850, 760, 850, 600) +
    arrow(1265, 350, 1265, 510) +
    label(595, 598, "Batten", 50) +
    label(365, 330, "Lift", 50, "middle") +
    label(365, 385, "lines", 50, "middle") +
    label(595, 225, "Loft", 50) +
    label(595, 280, "blocks", 50) +
    label(1260, 180, "Head block", 50, "start") +
    pointer(1250, 164, 1172, 156) +
    label(1300, 420, "Counter-", 50, "start") +
    label(1300, 475, "weights", 50, "start") +
    label(940, 420, "Hand", 50, "end") +
    label(940, 475, "line", 50, "end") +
    pointer(950, 440, 1060, 440) +
    label(960, 860, "Rope", 50, "end") +
    label(960, 915, "lock", 50, "end") +
    label(460, 975, "Stage floor", 50);
  return { width: 1540, height: 1040, body };
}

function theaterSection(): Diagram {
  const house = [0, 1, 2, 3, 4, 5]
    .map(i => {
      const x = 130 + i * 78;
      const y = 640 + i * 28;
      return shape(
        `M${x} ${y} v-62 q0 -12 12 -12 q12 0 12 12 v34 h32 v28 z`,
        RED,
        4,
      );
    })
    .join("");
  const body =
    // Building: roof, tall loft over the stage, back wall
    `<path d="M80 640 V330 L640 300 V60 H1330 V950 H80 Z" fill="#f2efe2"/>` +
    `<path d="M80 640 V330 L640 300 V60 H1330 V950 M80 640" fill="none" stroke="${INK}" stroke-width="8"/>` +
    // House floor slopes to the pit; pit is the sunken gap before the stage
    shape("M80 640 L560 812 V950 H80 Z", "#c9c4b4") +
    shape("M560 900 H720 V790 H1330 V950 H560 Z", "#c9c4b4") +
    stroke("M560 812 V900 H720 V790", 6) +
    box(720, 770, 610, 26, WOOD) +
    house +
    // Proscenium wall seen edge on
    box(840, 300, 34, 170, STEEL) +
    `<path d="M640 300 H840" stroke="${INK}" stroke-width="8"/>` +
    stroke("M895 300 V764", 14, RED) +
    // Scenery stored in the loft
    [980, 1040, 1100]
      .map(
        x => stroke(`M${x} 90 V190`, 4) + box(x - 8, 190, 16, 170, "#cfe0c8"),
      )
      .join("") +
    stroke("M930 90 H1290", 10, DARK_STEEL) +
    stroke("M1270 200 V764", 12, "#6f93b5") +
    label(300, 560, "Audience", 52) +
    label(560, 410, "Proscenium", 52) +
    label(560, 467, "arch", 52) +
    pointer(706, 393, 846, 393) +
    label(1100, 440, "Fly loft", 52) +
    label(1225, 620, "Cyc", 52, "end") +
    pointer(1232, 604, 1266, 604) +
    label(1080, 742, "Stage", 52) +
    label(778, 742, "Apron", 50) +
    label(640, 1010, "Orchestra pit", 52) +
    pointer(640, 965, 640, 870) +
    label(960, 560, "Curtain", 50, "start") +
    pointer(952, 545, 902, 545);
  return { width: 1400, height: 1040, body };
}

function lightBeams(): Diagram {
  const col = 380;
  const soft = (id: string, edge: number) =>
    `<radialGradient id="${id}"><stop offset="0" stop-color="${MARK}"/><stop offset="${edge}" stop-color="${MARK}"/><stop offset="1" stop-color="${MARK}" stop-opacity="0"/></radialGradient>`;
  const lamp = (x: number, body: string) =>
    `<g transform="translate(${x} 70)">${stroke("M-34 46 V0 H34 V46", 9)}${body}${stroke("M40 60 C100 40 90 -44 60 -44 C36 -44 40 0 62 14", 5, "#fff")}</g>`;
  const beam = (x: number, top: number, half: number, y: number) =>
    `<path d="M${x - top} 230 L${x - half} ${y} H${x + half} L${x + top} 230 Z" fill="${MARK}" opacity="0.28"/>`;
  const xs = [190, 190 + col, 190 + col * 2, 190 + col * 3];
  const body =
    `<defs>${soft("fresnel", 0.35)}${soft("flood", 0.1)}${soft("par", 0.7)}</defs>` +
    `<rect x="0" y="0" width="1520" height="720" fill="#4a5058"/>` +
    box(-10, 44, 1540, 22, STEEL) +
    beam(xs[0]!, 26, 88, 590) +
    beam(xs[1]!, 50, 140, 590) +
    beam(xs[2]!, 50, 150, 590) +
    beam(xs[3]!, 80, 185, 590) +
    lamp(
      xs[0]!,
      box(-40, 34, 80, 56, DARK_STEEL, 12) + box(-26, 90, 52, 72, STEEL),
    ) +
    lamp(xs[1]!, box(-58, 40, 116, 120, DARK_STEEL, 14)) +
    lamp(xs[2]!, box(-54, 34, 108, 128, STEEL, 34)) +
    lamp(xs[3]!, shape("M-50 44 H50 L88 160 H-88 Z", DARK_STEEL)) +
    `<ellipse cx="${xs[0]}" cy="590" rx="88" ry="46" fill="${MARK}" stroke="#fff" stroke-width="5"/>
    <ellipse cx="${xs[1]}" cy="590" rx="160" ry="76" fill="url(#fresnel)"/>
    <ellipse cx="${xs[2]}" cy="590" rx="160" ry="52" fill="url(#par)"/>
    <ellipse cx="${xs[3]}" cy="590" rx="188" ry="96" fill="url(#flood)"/>` +
    ["Ellipsoidal", "Fresnel", "PAR can", "Floodlight"]
      .map((name, i) => big(xs[i]!, 790, name, "middle", 58))
      .join("") +
    ["sharp edge", "soft edge", "bright oval", "wide wash"]
      .map((name, i) => label(xs[i]!, 856, name, 50))
      .join("");
  return { width: 1520, height: 890, body };
}

function stageTypes(): Diagram {
  const wall = (x: number) => box(x, 90, 380, 22, INK);
  const body =
    // Proscenium: one side
    wall(40) +
    box(90, 112, 280, 190, STAGE) +
    box(40, 290, 80, 26, INK) +
    box(340, 290, 80, 26, INK) +
    seats(82, 360, 6) +
    seats(82, 412, 6) +
    seats(82, 464, 6) +
    // Thrust: three sides
    wall(560) +
    box(660, 112, 180, 280, STAGE) +
    seatsDown(604, 140, 5) +
    seatsDown(556, 140, 5) +
    seatsDown(860, 140, 5) +
    seatsDown(908, 140, 5) +
    seats(656, 412, 4, 48) +
    seats(656, 464, 4, 48) +
    // Arena: all four sides
    box(1180, 212, 180, 180, STAGE) +
    seats(1176, 104, 4, 48) +
    seats(1176, 156, 4, 48) +
    seats(1176, 412, 4, 48) +
    seats(1176, 464, 4, 48) +
    seatsDown(1124, 208, 4, 48) +
    seatsDown(1076, 208, 4, 48) +
    seatsDown(1380, 208, 4, 48) +
    seatsDown(1428, 208, 4, 48) +
    label(230, 220, "Stage", 48) +
    label(750, 260, "Stage", 48) +
    label(1270, 318, "Stage", 48) +
    big(230, 590, "Proscenium", "middle", 58) +
    big(750, 590, "Thrust", "middle", 58) +
    big(1270, 590, "Arena", "middle", 58) +
    stroke("M490 70 V620 M1020 70 V620", 4, LINE);
  return { width: 1500, height: 630, body };
}

export const diagrams = {
  "stage-areas-and-a-cross": stageAreas,
  "counterweight-fly-system": flySystem,
  "theater-side-view": theaterSection,
  "stage-light-beams": lightBeams,
  "three-stage-types": stageTypes,
};
