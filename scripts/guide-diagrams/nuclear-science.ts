import { INK, SHIRT, SKIN, arrow, shape, text, type Diagram } from "./draw";

const label = (
  x: number,
  y: number,
  s: string,
  size = 50,
  anchor = "middle",
  fill = INK,
) => text(x, y, s, { size, weight: 700, anchor, fill });
const plain = (x: number, y: number, s: string, size = 46, anchor = "middle") =>
  text(x, y, s, { size, anchor });
const draw = (d: string, color = INK, w = 6, more = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  more = "",
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const circle = (x: number, y: number, r: number, fill: string, more = "") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const EDGE = `stroke="${INK}" stroke-width="5"`;
const PROTON = "#d9583b";
const NEUTRON = "#8f9ba3";
const ball = (x: number, y: number, kind: "p" | "n", r = 40) =>
  circle(x, y, r, kind === "p" ? PROTON : NEUTRON, EDGE) +
  label(x, y + r * 0.4, kind === "p" ? "+" : "n", r * 1.2, "middle", "#fff");

function hydrogen(): Diagram {
  const kinds: [string, string, string, ["p" | "n", number, number][]][] = [
    ["Hydrogen-1", "1", "0 neutrons", [["p", 0, 0]]],
    [
      "Hydrogen-2",
      "2",
      "1 neutron",
      [
        ["p", -36, 0],
        ["n", 36, 0],
      ],
    ],
    [
      "Hydrogen-3",
      "3",
      "2 neutrons",
      [
        ["n", 38, 24],
        ["n", -38, 24],
        ["p", 0, -40],
      ],
    ],
  ];
  let b = "";
  kinds.forEach(([name, mass, note, parts], i) => {
    const x = 220 + i * 440;
    b += label(x, 60, name, 56);
    b += circle(
      x,
      280,
      170,
      "none",
      `stroke="${INK}" stroke-width="4" stroke-dasharray="12 14"`,
    );
    for (const [kind, dx, dy] of parts) b += ball(x + dx, 280 + dy, kind);
    b +=
      circle(x + 120, 160, 24, "#2f74b5", EDGE) +
      label(x + 120, 172, "–", 40, "middle", "#fff");
    b +=
      label(x + 6, 574, "H", 96, "start") +
      label(x - 4, 534, mass, 54, "end") +
      label(x - 4, 588, "1", 54, "end");
    b += plain(x, 662, note, 50);
  });
  b +=
    circle(90, 752, 30, PROTON, EDGE) +
    label(90, 768, "+", 44, "middle", "#fff") +
    plain(136, 768, "proton", 50, "start");
  b +=
    circle(530, 752, 30, NEUTRON, EDGE) +
    label(530, 766, "n", 40, "middle", "#fff") +
    plain(576, 768, "neutron", 50, "start");
  b +=
    circle(990, 752, 24, "#2f74b5", EDGE) +
    label(990, 764, "–", 40, "middle", "#fff") +
    plain(1030, 768, "electron", 50, "start");
  return { width: 1320, height: 810, body: b };
}

function tracks(): Diagram {
  let b = "";
  const row = (i: number, name: string, note: string[], track: string) => {
    const y = i * 250;
    b += rect(560, y + 8, 720, 226, "#1c2733", `rx="14"`) + track;
    b += label(20, y + 80, name, 56, "start");
    note.forEach((s, j) => (b += plain(20, y + 142 + j * 54, s, 48, "start")));
  };
  const white = (d: string, w: number) =>
    draw(d, "#fff", w + 12, `opacity="0.25"`) + draw(d, "#fff", w);
  row(0, "Alpha", ["short, thick,", "straight"], white("M810 150L1000 96", 22));
  row(
    1,
    "Beta",
    ["thin, crooked"],
    white(
      "M610 450L650 410Q664 396 660 376L700 352Q730 340 726 384L770 440Q790 460 806 420L816 350L880 330Q912 322 900 360L934 424L1010 410Q1040 404 1026 372L1050 300L1110 316L1140 372Q1160 400 1180 360L1230 310",
      5,
    ),
  );
  row(2, "Muon", ["thin, long,", "straight"], white("M580 712L1260 540", 7));
  return { width: 1300, height: 744, body: b };
}

function fission(): Diagram {
  const uranium = (x: number, y: number) =>
    circle(x, y, 90, "#8bbf6a", EDGE) + label(x, y + 18, "U-235", 50);
  const n = (x: number, y: number) =>
    circle(x, y, 24, NEUTRON, EDGE) +
    label(x, y + 13, "n", 36, "middle", "#fff");
  const go = (x1: number, y1: number, x2: number, y2: number) =>
    arrow(x1, y1, x2, y2, 14);
  let b =
    n(50, 420) +
    go(84, 420, 160, 420) +
    uranium(262, 420) +
    label(10, 370, "neutron", 46, "start");
  b +=
    draw("M250 306L262 254L280 290L306 244", "#e08a00", 10) +
    label(290, 220, "energy", 50);
  b += arrow(368, 420, 446, 420, 24);
  b +=
    circle(530, 310, 64, "#e2c05a", EDGE) +
    circle(530, 540, 54, "#c98ad0", EDGE);
  b += label(540, 660, "two smaller", 50) + label(540, 716, "nuclei", 50);
  // Three neutrons, three fates.
  b +=
    go(610, 390, 716, 196) +
    n(736, 158) +
    go(770, 150, 876, 140) +
    uranium(980, 136);
  b +=
    label(1090, 124, "splits next:", 48, "start") +
    label(1090, 178, "chain goes on", 48, "start");
  b +=
    go(610, 420, 850, 420) +
    n(894, 420) +
    rect(926, 290, 54, 250, "#4a5358", EDGE);
  b +=
    label(1010, 408, "control rod", 48, "start") +
    label(1010, 462, "absorbs it", 48, "start");
  b +=
    go(610, 450, 850, 640) +
    n(880, 662) +
    go(912, 684, 996, 744) +
    label(1020, 716, "escapes", 48, "start");
  return { width: 1440, height: 780, body: b };
}

/** The beam points at the detector wall, away from the person at the controls. */
function xrayRoom(): Diagram {
  let b = rect(30, 90, 1240, 760, "#fff", `stroke="#59636a" stroke-width="34"`);
  b += shape("M330 335L1214 210V460Z", "#f7dd8a");
  b +=
    rect(210, 280, 120, 110, "#7d8d97", EDGE) +
    label(270, 250, "X-ray unit", 50);
  b +=
    rect(1216, 190, 36, 300, "#39464e") +
    label(1236, 170, "detector", 50, "end");
  b +=
    `<ellipse cx="1120" cy="335" rx="42" ry="82" fill="${SHIRT}" ${EDGE}/>` +
    circle(1120, 335, 36, SKIN, EDGE) +
    label(1100, 520, "patient", 50);
  b += label(740, 352, "beam", 50);
  b +=
    rect(48, 610, 466, 26, "#59636a") +
    rect(180, 610, 170, 26, "#a9d3ea", EDGE) +
    label(66, 590, "leaded glass", 48, "start");
  b +=
    `<ellipse cx="265" cy="712" rx="82" ry="42" fill="${SHIRT}" ${EDGE}/>` +
    circle(265, 712, 36, SKIN, EDGE) +
    label(265, 812, "operator", 50);
  b +=
    rect(800, 830, 190, 40, "#fff") +
    draw("M800 850V660", INK, 10) +
    draw("M800 660A190 190 0 0 1 990 850", INK, 4, `stroke-dasharray="12 12"`);
  b +=
    label(1000, 740, "door with", 48, "start") +
    label(1000, 792, "sign", 48, "start");
  b += label(650, 54, "shielded walls", 50);
  return { width: 1300, height: 880, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "hydrogen-three-isotopes": hydrogen,
  "cloud-chamber-three-tracks": tracks,
  "xray-room-safe-operator": xrayRoom,
  "fission-chain-three-neutrons": fission,
};
