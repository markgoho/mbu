/**
 * Star places come from the HYG catalog (v4.1), as stereographic x and y in
 * degrees with north up and east left, then the magnitude. Moon and Dipper
 * places were computed with astronomy-engine for 40° N, 90° W.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import {
  ARROW,
  INK,
  MARK,
  SHIRT,
  SKIN,
  arrow,
  limb,
  shape,
  text,
  type Diagram,
} from "./draw";

const NIGHT = "#14213d";
const GRAY = "#aab2b5";
const LENS = "#a9d3ea";
const SUN = "#f4b52e";

const label = (
  x: number,
  y: number,
  s: string,
  size = 50,
  anchor = "middle",
  fill = INK,
) => text(x, y, s, { size, weight: 700, anchor, fill });
const white = (x: number, y: number, s: string, size = 48, anchor = "middle") =>
  label(x, y, s, size, anchor, "#fff");
const rect = (x: number, y: number, w: number, h: number, fill: string) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"/>`;
const path_ = (d: string, color = INK, w = 5, o = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${o}/>`;
const pointer = (x1: number, y1: number, x2: number, y2: number, c = INK) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="5"/><circle cx="${x2}" cy="${y2}" r="9" fill="${c}"/>`;

// ---- Stars
type Star = readonly [number, number, number];
type Stars = Record<string, Star>;
const starDot = (x: number, y: number, mag: number, fill = "#fff") =>
  `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${Math.max(4.5, 15 - mag * 2.8).toFixed(1)}" fill="${fill}"/>`;

/** Draws a figure and returns the place of each star on the page. */
function figure(
  stars: Stars,
  lines: string[],
  x: number,
  y: number,
  k: number,
  bright: Record<string, string> = {},
) {
  const at = (id: string) =>
    [x + stars[id]![0] * k, y + stars[id]![1] * k] as const;
  let svg = "";
  for (const chain of lines)
    svg += path_(
      "M" +
        chain
          .split(" ")
          .map(id => at(id).join(" "))
          .join(" L"),
      "#8fb3dd",
      4,
    );
  for (const [id, [, , mag]] of Object.entries(stars))
    svg += starDot(...at(id), mag, bright[id]);
  return { svg, at };
}

const LEO: Stars = {
  eps: [14.31, -6.48, 2.97],
  mu: [12.51, -8.59, 3.88],
  zet: [7.21, -5.6, 3.43],
  gam: [6.6, -1.97, 2.01],
  eta: [9.75, 0.98, 3.48],
  alp: [9.74, 5.82, 1.36],
  the: [-6.33, 2.47, 3.33],
  bet: [-14.85, 2.87, 2.14],
  del: [-6.12, -2.64, 2.56],
};
const SCORPIUS: Stars = {
  bet: [10.14, -11.83, 2.56],
  del: [11.09, -8.87, 2.29],
  pi: [11.07, -5.31, 2.89],
  sig: [6.07, -6.24, 2.9],
  alp: [4.17, -5.49, 1.06],
  tau: [2.67, -3.75, 2.82],
  eps: [-0.45, 2.29, 2.29],
  mu: [-0.76, 6.06, 3],
  zet: [-1.23, 10.4, 3.62],
  eta: [-4.44, 11.42, 3.32],
  the: [-9.1, 11.63, 1.86],
  iot: [-11.44, 9.02, 2.99],
  kap: [-10.62, 7.78, 2.39],
  lam: [-9.11, 5.62, 1.62],
};
const TAURUS: Stars = {
  alp: [0.02, 2.49, 0.87],
  the: [1.77, 3.12, 3.4],
  gam: [3.91, 3.33, 3.65],
  del: [3.12, 1.43, 3.77],
  eps: [1.74, -0.19, 3.53],
  zet: [-14.44, -2.81, 2.97],
  bet: [-11.14, -10.13, 1.65],
  lam: [8.66, 6.33, 3.41],
};
const PLEIADES = [
  [11.72, -5.6, 3.72],
  [11.61, -5.95, 4.3],
  [11.48, -5.84, 3.87],
  [11.4, -5.41, 4.14],
  [11.12, -5.54, 2.85],
  [10.74, -5.46, 3.62],
] as const;
const GEMINI: Stars = {
  alp: [-6.53, -8.11, 1.58],
  tau: [-1.55, -6.26, 4.41],
  eps: [4.54, -1.21, 3.06],
  mu: [9.49, 1.15, 2.87],
  eta: [11.37, 1.01, 3.31],
  bet: [-9.14, -4.39, 1.16],
  ups: [-7.13, -3.11, 4.06],
  del: [-3.74, 1.97, 3.5],
  zet: [-0.03, 3.43, 4.01],
  gam: [6.34, 7.49, 1.93],
  iot: [-4.81, -3.9, 3.78],
};

function zodiac(): Diagram {
  const orange = "#ffb36b";
  let b = rect(0, 0, 1400, 1240, NIGHT);
  b += path_("M700 0 V1240 M0 620 H1400", "#48597d", 4);
  const leo = figure(
    LEO,
    ["eps mu zet gam eta alp the bet del gam", "del the"],
    350,
    350,
    20,
  );
  b += leo.svg + white(350, 74, "Leo", 60);
  b += white(leo.at("alp")[0] - 10, leo.at("alp")[1] + 66, "Regulus", 46);
  const tau = figure(
    TAURUS,
    ["bet eps del gam the alp zet", "gam lam"],
    1070,
    360,
    20,
    { alp: orange },
  );
  b += tau.svg + white(1050, 74, "Taurus", 60);
  b += white(tau.at("alp")[0] - 20, tau.at("alp")[1] + 66, "Aldebaran", 46);
  for (const [x, y, mag] of PLEIADES)
    b += starDot(1070 + x * 20 + (x - 11.3) * 30, 360 + y * 20 + (y + 5.6) * 30, mag + 0.6);
  b += white(1260, 196, "Pleiades", 46);
  const gem = figure(
    GEMINI,
    ["alp tau eps mu eta", "bet ups del zet gam", "tau iot ups"],
    350,
    950,
    21,
    { bet: orange },
  );
  b += gem.svg + white(350, 694, "Gemini", 60);
  b += white(gem.at("alp")[0] + 24, gem.at("alp")[1] - 12, "Castor", 46, "start");
  b += white(gem.at("bet")[0] - 48, gem.at("bet")[1] + 60, "Pollux", 46);
  const sco = figure(
    SCORPIUS,
    ["bet del pi", "del sig alp tau eps mu zet eta the iot kap lam"],
    1040,
    955,
    19,
    { alp: "#ff8d5c" },
  );
  b += sco.svg + white(1050, 694, "Scorpius", 60);
  b += white(sco.at("alp")[0] - 30, sco.at("alp")[1] + 10, "Antares", 46, "end");
  return { width: 1400, height: 1240, body: b };
}

const WINTER: Stars = {
  bet: [8.22, -10.46, 0.45],
  rig: [18.37, 5.5, 0.18],
  bel: [15.82, -9.43, 1.64],
  b1: [14.08, -2.65, 2.25],
  b2: [13, -1.74, 1.69],
  b3: [11.85, -1, 1.74],
  sai: [9.98, 6.77, 2.07],
  sir: [-4.17, 13.81, -1.44],
  pro: [-17.99, -8.29, 0.4],
};
const SUMMER: Stars = {
  den: [-10.3, -17.18, 1.25],
  sad: [-7.36, -11.64, 2.23],
  alb: [2.93, 1, 3.05],
  eps: [-12.94, -5.9, 2.48],
  del: [-0.18, -16.24, 2.86],
  veg: [13.17, -10.89, 0.03],
  alt: [-1.73, 20.33, 0.76],
};
const SPRING: Stars = {
  alp: [15.08, -40.89, 1.81],
  bet: [17.49, -35.31, 2.34],
  gam: [10.41, -30.3, 2.41],
  del: [6.56, -33.33, 3.32],
  eps: [0.9, -31.74, 1.76],
  zet: [-3.68, -30.75, 2.23],
  eta: [-8.1, -25.21, 1.85],
  arc: [-18, 4.69, -0.05],
  spi: [-6.84, 37.36, 0.98],
};

function starHops(): Diagram {
  let b = rect(0, 0, 1400, 1300, NIGHT);
  b += path_("M700 0 V1300 M0 650 H700", "#48597d", 4);
  const dashed = (d: string) => path_(d, MARK, 6, `stroke-dasharray="18 16"`);
  const tri = (f: ReturnType<typeof figure>, ids: string[]) =>
    dashed("M" + ids.map(id => f.at(id).join(" ")).join(" L") + " Z");
  const w = figure(
    WINTER,
    ["bet bel b1 b2 b3 bet", "b1 rig sai b3"],
    338,
    345,
    15.5,
    { bet: "#ff9d68" },
  );
  b += tri(w, ["sir", "bet", "pro"]) + w.svg;
  b += white(350, 70, "Winter Triangle", 58);
  b += white(w.at("pro")[0] - 20, w.at("pro")[1] - 32, "Procyon", 46, "start");
  b += white(w.at("bet")[0] - 20, w.at("bet")[1] - 34, "Betelgeuse", 46);
  b += white(w.at("sir")[0] - 30, w.at("sir")[1] + 58, "Sirius", 46);
  b += white(w.at("b3")[0] - 26, w.at("b3")[1] + 40, "belt", 44, "end");
  const s = figure(SUMMER, ["den sad alb", "eps sad del"], 340, 1000, 13);
  b += tri(s, ["veg", "den", "alt"]) + s.svg;
  b += white(350, 716, "Summer Triangle", 58);
  b += white(s.at("den")[0] - 24, s.at("den")[1] + 8, "Deneb", 46, "end");
  b += white(s.at("veg")[0] + 28, s.at("veg")[1] + 16, "Vega", 46, "start");
  b += white(s.at("alt")[0] - 34, s.at("alt")[1] + 18, "Altair", 46, "end");
  const p = figure(
    SPRING,
    ["eta zet eps del alp bet gam del"],
    1060,
    690,
    12.6,
    { arc: "#ffb36b" },
  );
  b += p.svg + white(1050, 70, "Follow the arc", 58);
  const [e, a, v] = [p.at("eta"), p.at("arc"), p.at("spi")];
  b += path_(
    `M${e[0] - 14} ${e[1] + 26} Q${a[0] + 10} ${e[1] + 160} ${a[0]} ${a[1] - 44}`,
    ARROW,
    11,
    `marker-end="url(#head)"`,
  );
  b += path_(
    `M${a[0] + 4} ${a[1] + 34} Q${a[0] + 26} ${v[1] - 190} ${v[0] - 16} ${v[1] - 44}`,
    ARROW,
    11,
    `marker-end="url(#head)"`,
  );
  b += white(1180, p.at("gam")[1] + 78, "Big Dipper", 46);
  b += white(a[0] + 34, a[1] + 16, "Arcturus", 46, "start");
  b += white(v[0] + 30, v[1] + 16, "Spica", 46, "start");
  return { width: 1400, height: 1300, body: b };
}

/** 40° N, 90° W, March 1, 2027, at 8 and 11 p.m. Central. Degrees from the pole. */
function dipperTurns(): Diagram {
  const early = [
    [25.86, -11.36, 1.81],
    [30.67, -13.77, 2.34],
    [35.62, -7.04, 2.41],
    [32.8, -3.33, 3.32],
    [33.96, 2.29, 1.76],
    [34.39, 6.89, 2.23],
    [38.86, 12.06, 1.85],
  ];
  const late = [
    [10.2, -26.34, 1.81],
    [11.88, -31.45, 2.34],
    [20.14, -30.21, 2.41],
    [20.79, -25.59, 3.32],
    [25.59, -22.45, 1.76],
    [29.15, -19.51, 2.23],
    [35.96, -19.03, 1.85],
  ];
  const k = 12.5;
  const panel = (x0: number, time: string, stars: number[][]) => {
    const [px, py] = [x0 + 130, 520];
    const at = (i: number) =>
      `${(px + stars[i]![0]! * k).toFixed(1)} ${(py + stars[i]![1]! * k).toFixed(1)}`;
    let s = path_(`M${at(1)} L${at(0)}`, "#8fb3dd", 4);
    s += path_(
      `M${at(6)} L${at(5)} L${at(4)} L${at(3)} L${at(0)} L${at(1)} L${at(2)} L${at(3)}`,
      "#8fb3dd",
      4,
    );
    s += path_(`M${at(0)} L${px} ${py}`, MARK, 5, `stroke-dasharray="14 14"`);
    for (const [x, y, mag] of stars)
      s += starDot(px + x! * k, py + y! * k, mag! - 0.6);
    s += starDot(px, py, 1.2) + white(px + 6, py + 64, "Polaris", 48);
    // The same ground both times: the horizon is 40° below Polaris.
    const h = py + 40 * k;
    s += `<path d="M${x0} ${h} H${x0 + 690} V1140 H${x0} Z" fill="#33402f"/>`;
    s += `<path d="M${x0 + 60} ${h + 4} l50 -130 l50 130 Z M${x0 + 72} ${h - 50} l38 -120 l38 120 Z" fill="#33402f" stroke="#66785f" stroke-width="3"/>`;
    s += `<path d="M${x0 + 470} ${h + 4} v-60 l70 -46 l70 46 v60 Z" fill="#33402f" stroke="#66785f" stroke-width="3"/>`;
    return s + white(x0 + 345, 1106, time, 60);
  };
  let b = rect(0, 0, 1400, 1140, NIGHT);
  b += panel(0, "8 p.m.", early) + panel(710, "11 p.m.", late);
  b += rect(690, 0, 20, 1140, "#fff");
  b += path_(
    `M${840 + 330} ${520 + 60} A336 336 0 0 0 ${840 + 330 * Math.cos(0.68)} ${520 - 330 * Math.sin(0.68)}`,
    ARROW,
    11,
    `marker-end="url(#head)"`,
  );
  return { width: 1400, height: 1140, body: b };
}

// ---- The Moon
/** A disk lit from the right, turned so that the lit side faces `sun` degrees clockwise from up. */
const phase = (
  x: number,
  y: number,
  r: number,
  lit: number,
  sun = 90,
  bright = "#f4efdc",
) => {
  const w = r * (1 - 2 * lit);
  return `<g transform="translate(${x} ${y}) rotate(${sun - 90})"><circle r="${r}" fill="#4a5266"/><path d="M0 ${-r} A${r} ${r} 0 0 1 0 ${r} A${Math.abs(w)} ${r} 0 0 ${w > 0 ? 0 : 1} 0 ${-r} Z" fill="${bright}"/><circle r="${r}" fill="none" stroke="#aeb6c9" stroke-width="3"/></g>`;
};

/** 9 p.m. Central on June 6 to 9, 2027: azimuth, height, part lit, Sun side. */
function fourNights(): Diagram {
  const nights = [
    [286.9, 17.5, 0.07, 138],
    [275.0, 26.1, 0.15, 131],
    [261.4, 33.4, 0.24, 123],
    [245.8, 38.7, 0.35, 113],
  ];
  const k = 21;
  const x = (azimuth: number) => 1280 - (300 - azimuth) * k;
  const ground = 960;
  let b = rect(0, 0, 1400, 1110, "#27375e");
  nights.forEach(([az, high, lit, sun], i) => {
    const [mx, my] = [x(az!), ground - high! * k];
    b += phase(mx, my, 60, lit!, sun!);
    b += white(mx, my - 84, `Night ${i + 1}`, 52);
  });
  b += rect(0, ground, 1400, 150, "#2f3b2b");
  b += `<path d="M890 ${ground + 2} l60 -150 l60 150 Z M905 ${ground - 70} l45 -130 l45 130 Z" fill="#2f3b2b" stroke="#7f9276" stroke-width="3"/>`;
  b += `<path d="M330 ${ground + 2} v-90 l110 -70 l110 70 v90 Z" fill="#2f3b2b" stroke="#7f9276" stroke-width="3"/>`;
  b += white(x(270), 1064, "West", 54) + white(40, 1064, "← South", 54, "start");
  b += white(1360, 1064, "North →", 54, "end");
  return { width: 1400, height: 1110, body: b };
}

/** From above Earth's north pole: the Moon goes around counterclockwise. */
function moonPhases(): Diagram {
  const [cx, cy] = [660, 660];
  const names: [string, string, number][] = [
    ["New", "", 0],
    ["Waxing", "crescent", 0.146],
    ["First", "quarter", 0.5],
    ["Waxing", "gibbous", 0.854],
    ["Full", "", 1],
    ["Waning", "gibbous", 0.854],
    ["Last", "quarter", 0.5],
    ["Waning", "crescent", 0.146],
  ];
  let b = rect(0, 0, 1520, 1330, NIGHT);
  b += `<circle cx="${cx}" cy="${cy}" r="250" fill="none" stroke="#7a88a8" stroke-width="4" stroke-dasharray="12 12"/>`;
  names.forEach(([one, two, lit], i) => {
    const a = (i * Math.PI) / 4;
    const [ox, oy] = [cx + 250 * Math.cos(a), cy - 250 * Math.sin(a)];
    b += phase(ox, oy, 34, 0.5, 90);
    const [x, y] = [cx + 470 * Math.cos(a), cy - 470 * Math.sin(a) - 26];
    b += phase(x, y, 74, lit, i > 4 ? 270 : 90);
    b += white(x, y + 128, one, 46);
    if (two) b += white(x, y + 178, two, 46);
  });
  // Earth: day side toward the Sun.
  b += `<circle cx="${cx}" cy="${cy}" r="78" fill="#23415f"/><path d="M${cx} ${cy - 78} A78 78 0 0 1 ${cx} ${cy + 78} Z" fill="#5da3d6"/><circle cx="${cx}" cy="${cy}" r="78" fill="none" stroke="#fff" stroke-width="3"/>`;
  b += white(cx, cy + 128, "Earth", 46);
  b += path_(
    `M${cx + 170 * Math.cos(0.5)} ${cy - 170 * Math.sin(0.5)} A170 170 0 0 0 ${cx + 170 * Math.cos(1.25)} ${cy - 170 * Math.sin(1.25)}`,
    ARROW,
    11,
    `marker-end="url(#head)"`,
  );
  for (const y of [330, 560, 740, 970])
    b += `<path d="M1500 ${y} H1330" stroke="${SUN}" stroke-width="10"/><path d="M1330 ${y - 20} L1290 ${y} L1330 ${y + 20} Z" fill="${SUN}"/>`;
  b += label(1400, 660, "Sunlight", 50, "middle", SUN);
  return { width: 1520, height: 1330, body: b };
}

function moonOrbit(): Diagram {
  const [cx, cy, r] = [520, 700, 440];
  let b = rect(0, 0, 1300, 1190, NIGHT);
  b += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#7a88a8" stroke-width="5" stroke-dasharray="14 14"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="100" fill="#5da3d6" stroke="#fff" stroke-width="4"/>`;
  b += white(cx, cy + 16, "Earth", 50);
  const mx = cx + r;
  b += path_(`M${mx} ${cy - 440} V60`, "#c9d2e6", 5, `stroke-dasharray="6 16"`);
  b += arrow(mx, cy - 60, mx, cy - 400, 18);
  b += arrow(mx - 60, cy, cx + 190, cy, 18);
  b += `<circle cx="${mx}" cy="${cy}" r="50" fill="#d9d9d2" stroke="#fff" stroke-width="4"/>`;
  b += white(mx + 70, cy + 18, "Moon", 50, "start");
  b += white(mx + 36, 380, "Speed:", 50, "start");
  b += white(mx + 36, 440, "straight", 50, "start");
  b += white(mx + 36, 500, "ahead", 50, "start");
  b += white(760, 800, "Gravity:", 50);
  b += white(760, 860, "to Earth", 50);
  b += white(mx - 36, 100, "path with", 48, "end");
  b += white(mx - 36, 156, "no gravity", 48, "end");
  b += white(cx, 230, "real path", 48);
  return { width: 1300, height: 1190, body: b };
}

/**
 * NASA/USGS Lunar Reconnaissance Orbiter camera mosaic, turned into the view
 * from Earth. Names sit at their IAU latitude and longitude.
 */
function moonMap(): Diagram {
  const picture = readFileSync(
    path.join(import.meta.dir, "shared/moon-near-side.jpg"),
  ).toString("base64");
  const [cx, cy, r] = [800, 520, 450];
  let b = rect(0, 0, 1600, 1040, "#000");
  b += `<image href="data:image/jpeg;base64,${picture}" x="${cx - r}" y="${cy - r}" width="${2 * r}" height="${2 * r}"/>`;
  const spots: [string, string, number, number, number, -1 | 1, boolean][] = [
    ["Mare", "Imbrium", 32.8, -15.6, 110, -1, true],
    ["Aristarchus", "", 23.7, -47.5, 290, -1, false],
    ["Oceanus", "Procellarum", 18.4, -57.4, 410, -1, true],
    ["Kepler", "", 8.1, -38, 560, -1, false],
    ["Copernicus", "", 9.6, -20.1, 680, -1, false],
    ["Mare", "Nubium", -21.3, -16.6, 830, -1, true],
    ["Plato", "", 51.6, -9.4, 90, 1, false],
    ["Mare", "Serenitatis", 28, 17.5, 210, 1, true],
    ["Mare", "Crisium", 17, 59.1, 350, 1, true],
    ["Mare", "Tranquillitatis", 8.5, 31.4, 500, 1, true],
    ["Mare", "Fecunditatis", -7.8, 51.3, 660, 1, true],
    ["Tycho", "", -43.3, -11.4, 910, 1, false],
  ];
  const rad = Math.PI / 180;
  for (const [one, two, lat, lon, y, side, sea] of spots) {
    const x = cx + r * Math.cos(lat * rad) * Math.sin(lon * rad);
    const py = cy - r * Math.sin(lat * rad);
    const tx = side < 0 ? 20 : 1580;
    const anchor = side < 0 ? "start" : "end";
    const wide = Math.max(one.length, two.length) * 25 + 24;
    const near = tx - side * wide;
    const color = sea ? "#8fd0ff" : MARK;
    b += `<path d="M${near} ${y} L${x} ${py}" stroke="${color}" stroke-width="4"/>`;
    b += sea
      ? `<circle cx="${x}" cy="${py}" r="10" fill="${color}"/>`
      : `<circle cx="${x}" cy="${py}" r="22" fill="none" stroke="${color}" stroke-width="5"/>`;
    b += label(tx, two ? y - 8 : y + 16, one, 46, anchor, color);
    if (two) b += label(tx, y + 42, two, 46, anchor, color);
  }
  return { width: 1600, height: 1040, body: b };
}

// ---- Planets
/** Circular orbits, 1 and 1.524 AU. Earth passes Mars on day 0. */
function retrograde(): Diagram {
  const days = [-70, -36, 0, 36, 70];
  const [sx, sy, k] = [100, 640, 290];
  let b = rect(0, 0, 1400, 1280, NIGHT);
  const orbit = (r: number, a: number) => {
    const t = (a * Math.PI) / 180;
    return `M${sx + r * k * Math.cos(t)} ${sy + r * k * Math.sin(t)} A${r * k} ${r * k} 0 0 0 ${sx + r * k * Math.cos(t)} ${sy - r * k * Math.sin(t)}`;
  };
  b += path_(orbit(1, 84), "#5da3d6", 5) + path_(orbit(1.524, 58), "#d9704a", 5);
  b += `<circle cx="${sx}" cy="${sy}" r="56" fill="${SUN}"/>`;
  b += white(sx, sy + 110, "Sun", 48);
  const wall = 1190;
  const seen: number[] = [];
  days.forEach((day, i) => {
    const e = (2 * Math.PI * day) / 365.256;
    const m = (2 * Math.PI * day) / 686.98;
    const [ex, ey] = [sx + k * Math.cos(e), sy - k * Math.sin(e)];
    const [mx, my] = [
      sx + 1.524 * k * Math.cos(m),
      sy - 1.524 * k * Math.sin(m),
    ];
    // Direction only: the real stars are endlessly far away.
    const slope = (my - ey) / (mx - ex);
    const y = sy + slope * 3300;
    seen.push(y);
    b += `<path d="M${ex} ${ey} L${mx} ${my} L${mx + 210} ${my + slope * 210}" fill="none" stroke="#c9d2e6" stroke-width="4" stroke-dasharray="10 10"/>`;
    b += `<circle cx="${ex}" cy="${ey}" r="33" fill="#5da3d6" stroke="#fff" stroke-width="3"/><circle cx="${mx}" cy="${my}" r="33" fill="#d9704a" stroke="#fff" stroke-width="3"/>`;
    b += white(ex, ey + 15, String(i + 1), 42) + white(mx, my + 15, String(i + 1), 42);
  });
  b += rect(wall - 60, 90, 2, 1080, "#48597d");
  b += white(150, 320, "Earth", 50) + white(330, 230, "Mars", 50);
  b += white(1230, 60, "Mars in", 48) + white(1230, 114, "the sky", 48);
  b += white(1274, seen[1]! + 15, "east", 46, "start");
  b += white(1266, seen[3]! + 15, "west", 46, "end");
  // Columns keep the turn-back visible.
  const columns = [1190, 1230, 1270, 1310, 1350];
  let trail = "";
  seen.forEach((y, i) => (trail += `${i ? "L" : "M"}${columns[i]} ${y} `));
  b += path_(trail, "#d9704a", 6);
  seen.forEach((y, i) => {
    b += `<circle cx="${columns[i]}" cy="${y}" r="30" fill="#d9704a" stroke="#fff" stroke-width="3"/>`;
    b += white(columns[i]!, y + 15, String(i + 1), 42);
  });
  return { width: 1400, height: 1280, body: b };
}

/** Earth is at the bottom. Sizes in the row follow Venus's true distance. */
function venusPhases(): Diagram {
  const [sx, sy, k] = [420, 480, 400];
  const v = 0.723;
  let b = rect(0, 0, 1400, 1010, NIGHT);
  b += `<circle cx="${sx}" cy="${sy}" r="${v * k}" fill="none" stroke="#7a88a8" stroke-width="4" stroke-dasharray="12 12"/>`;
  b += `<circle cx="${sx}" cy="${sy}" r="54" fill="${SUN}"/>` + white(sx, sy + 104, "Sun", 46);
  b += `<circle cx="${sx}" cy="${sy + k}" r="40" fill="#5da3d6" stroke="#fff" stroke-width="3"/>` + white(sx + 64, sy + k + 16, "Earth", 46, "start");
  // Angle at the Sun from the far side, counterclockwise from above.
  [0, 65, 133.7, 160, 180].forEach((turn, i) => {
    const a = (turn * Math.PI) / 180;
    const [x, y] = [-v * Math.sin(a), v * Math.cos(a)];
    const distance = Math.hypot(x, y + 1);
    const [px, py] = [sx + x * k, sy - y * k];
    b += phase(px, py, 34, 0.5, 90 + (Math.atan2(y, -x) * 180) / Math.PI);
    b += white(px + (i === 0 ? 0 : i === 4 ? 54 : -54), py + (i === 0 ? -48 : 16), String(i + 1), 48, i === 0 ? "middle" : i === 4 ? "start" : "end");
    const cosine = (v * v + distance ** 2 - 1) / (2 * v * distance);
    const yy = [90, 240, 420, 640, 880][i]!;
    b += phase(1020, yy, 34 / distance, (1 + cosine) / 2, 90);
    b += white(850, yy + 18, String(i + 1), 54);
    b += white(1160, yy + 18, ["full", "gibbous", "half", "crescent", "new"][i]!, 48, "start");
  });
  return { width: 1400, height: 1030, body: b };
}

// ---- Light and the Sun
/** Wavelengths in nanometers, from the NIST line tables. */
function spectrum(): Diagram {
  const [from, to, left, wide] = [380, 700, 60, 1280];
  const x = (nm: number) => left + ((nm - from) / (to - from)) * wide;
  const stops: [number, string][] = [
    [380, "#3b0a63"],
    [420, "#4b16b5"],
    [450, "#1f3fe0"],
    [485, "#12a6d8"],
    [510, "#12b56a"],
    [550, "#7fd22a"],
    [580, "#f4e324"],
    [600, "#f7a51c"],
    [625, "#ee4a1c"],
    [660, "#cf1616"],
    [700, "#7d0b0b"],
  ];
  let b = `<defs><linearGradient id="light">${stops.map(([nm, c]) => `<stop offset="${(nm - from) / (to - from)}" stop-color="${c}"/>`).join("")}</linearGradient></defs>`;
  b += `<rect x="${left}" y="170" width="${wide}" height="250" fill="url(#light)" stroke="${INK}" stroke-width="4"/>`;
  const lines: [number, number][] = [
    [393.4, 10],
    [396.8, 10],
    [434.0, 5],
    [486.1, 8],
    [516.7, 4],
    [517.3, 4],
    [518.4, 5],
    [589.0, 5],
    [589.6, 5],
    [656.3, 8],
  ];
  for (const [nm, w] of lines)
    b += rect(x(nm) - w / 2, 172, w, 246, "#0b0b0b");
  const mark = (nm: number, up: boolean, name: string) =>
    path_(
      up ? `M${x(nm)} 160 V100` : `M${x(nm)} 430 V490`,
      INK,
      5,
    ) + label(x(nm), up ? 80 : 540, name, 50);
  b += mark(395.1, true, "Calcium").replace(/x="[\d.]+" y="80"/, `x="140" y="80"`);
  b += mark(434, false, "Hydrogen") + mark(517.5, true, "Magnesium");
  b += mark(486.1, false, "") + mark(589.3, true, "Sodium");
  b += mark(656.3, false, "Hydrogen");
  b = b.replace(`x="${x(434)}" y="540"`, `x="${(x(434) + x(486.1)) / 2}" y="540"`);
  return { width: 1400, height: 580, body: b };
}

function sunLayers(): Diagram {
  const [cx, cy, r] = [560, 560, 430];
  let b = `<defs><radialGradient id="corona"><stop offset="0.72" stop-color="#ffe9b0"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>`;
  b += `<circle cx="${cx}" cy="${cy}" r="558" fill="url(#corona)"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="${r + 13}" fill="#d9583b"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#ffd34d" stroke="${INK}" stroke-width="3"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="${r - 14}" fill="#f6a43a"/>`;
  for (let i = 0; i < 20; i++) {
    const a = (i * 2 * Math.PI) / 20;
    b += `<g transform="translate(${cx + 358 * Math.cos(a)} ${cy + 358 * Math.sin(a)}) rotate(${(a * 180) / Math.PI})"><ellipse rx="42" ry="36" fill="none" stroke="#a8431f" stroke-width="6"/></g>`;
  }
  b += `<circle cx="${cx}" cy="${cy}" r="${r * 0.7}" fill="#f8c95c" stroke="${INK}" stroke-width="3"/>`;
  b += `<circle cx="${cx}" cy="${cy}" r="${r * 0.25}" fill="#fff3cf" stroke="${INK}" stroke-width="3"/>`;
  b += label(cx, cy + 16, "Core", 54) + label(cx, cy - 190, "Radiative zone", 50);
  const names: [string, number, number, string][] = [
    ["Corona", 500, -48, "over 1 million °F"],
    ["Chromosphere", r + 7, -28, ""],
    ["Photosphere", r - 7, -8, "10,000 °F"],
    ["Convective zone", 358, 14, ""],
  ];
  names.forEach(([name, at, deg, heat], i) => {
    const a = (deg * Math.PI) / 180;
    const y = [130, 320, 470, 680][i]!;
    b += pointer(1100, y - 16, cx + at * Math.cos(a), cy + at * Math.sin(a));
    b += label(1116, y, name, 50, "start");
    if (heat) b += text(1116, y + 56, heat, { size: 46, anchor: "start" });
  });
  b += pointer(1100, 844, cx + 60, cy + 60) + text(1116, 860, "27 million °F", { size: 46, anchor: "start" });
  return { width: 1520, height: 1120, body: b };
}

// ---- Telescopes
const ray = (points: number[][]) =>
  path_("M" + points.map(p => p.join(" ")).join(" L"), ARROW, 5);
const lens = (x: number, y: number, h: number, w: number) =>
  shape(
    `M${x} ${y - h} Q${x + w} ${y} ${x} ${y + h} Q${x - w} ${y} ${x} ${y - h} Z`,
    LENS,
  );
const eyepiece = (x: number, y: number, turn: number) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})"><rect x="0" y="-22" width="46" height="44" fill="${INK}"/><rect x="6" y="-15" width="12" height="30" fill="${LENS}"/></g>`;

function telescopes(): Diagram {
  let b = "";
  // Refractor: the lens at 240 focuses at 1010.
  b += label(40, 60, "Refractor", 60, "start");
  let y = 210;
  b += path_(`M230 ${y - 84} H880 V${y - 30} H1040 M230 ${y + 84} H880 V${y + 30} H1040`, INK, 9);
  for (const s of [-1, 1])
    b += ray([[60, y + s * 62], [240, y + s * 62], [1010, y], [1050, y - s * 3.2]]);
  b += lens(240, y, 80, 34) + eyepiece(1040, y, 0);
  b += pointer(300, 350, 242, y + 60) + label(316, 366, "lens", 50, "start");
  b += pointer(1110, 330, 1066, y + 16) + label(1126, 346, "eyepiece", 50, "start");
  b += path_("M40 410 H1360", "#d9dcd3", 5);
  // Newtonian: primary at 1080, focal length 860; flat at 330 sends it up.
  b += label(40, 480, "Reflector", 60, "start");
  y = 690;
  b += path_(`M250 ${y - 100} H300 M372 ${y - 100} H1100 V${y + 100} H250`, INK, 9);
  const flat = 336;
  const across = (s: number) => {
    // The ray at (1066, y + 80s) heads for the focus 860 to the left.
    const slope = (80 * s) / 860;
    // Mirror line: y' = x' about (flat, y).
    const dx = (y + slope * (flat - 210) - y) / (1 - slope);
    return [flat + dx, y + dx];
  };
  for (const s of [-1, 1]) {
    const hit = across(s);
    const left = hit[0]! - 210;
    b += ray([[60, y + s * 80], [1066, y + s * 80], hit, [flat, hit[1]! - left]]);
  }
  b += shape(`M1062 ${y - 92} Q1094 ${y} 1062 ${y + 92} H1092 V${y - 92} Z`, LENS);
  b += `<path d="M${flat - 24} ${y - 24} L${flat + 24} ${y + 24}" stroke="${INK}" stroke-width="16"/><path d="M${flat - 22} ${y - 22} L${flat + 22} ${y + 22}" stroke="${LENS}" stroke-width="8"/>`;
  b += path_(`M300 ${y - 100} V${y - 128} M372 ${y - 100} V${y - 128}`, INK, 9);
  b += eyepiece(flat, y - 116, -90);
  b += label(430, 560, "eyepiece", 50, "start") + pointer(420, 545, flat + 18, 548);
  b += pointer(420, 850, flat + 12, y + 22) + label(436, 866, "small flat mirror", 50, "start");
  b += pointer(1130, 850, 1082, y + 70) + label(1000, 896, "curved mirror", 50, "start");
  b += path_("M40 930 H1360", "#d9dcd3", 5);
  // Compound: folded path through the hole in the main mirror.
  b += label(40, 1000, "Compound", 60, "start");
  y = 1190;
  b += path_(`M330 ${y - 118} H800 V${y - 26} H880 M330 ${y + 118} H800 V${y + 26} H880`, INK, 9);
  for (const s of [-1, 1])
    b += ray([[60, y + s * 90], [762, y + s * 90], [372, y + s * 30], [900, y]]);
  b += shape(`M326 ${y - 116} h12 v232 h-12 Z`, LENS);
  b += shape(`M756 ${y - 110} Q774 ${y - 66} 778 ${y - 24} H792 V${y - 110} Z`, LENS);
  b += shape(`M756 ${y + 110} Q774 ${y + 66} 778 ${y + 24} H792 V${y + 110} Z`, LENS);
  b += shape(`M340 ${y - 38} H368 Q386 ${y} 368 ${y + 38} H340 Z`, LENS);
  b += eyepiece(880, y, 0);
  b += pointer(250, 1350, 330, y + 100) + label(40, 1386, "thin lens", 50, "start");
  b += pointer(430, 1350, 360, y + 30) + label(370, 1386, "small mirror", 50, "start");
  b += pointer(860, 1350, 776, y + 90) + label(780, 1386, "curved mirror", 50, "start");
  b += pointer(970, 1150, 916, y - 8) + label(986, 1166, "eyepiece", 50, "start");
  return { width: 1400, height: 1410, body: b };
}

/** Eclipse glasses, a filtered telescope with the finder capped, a pinhole. */
function safeSun(): Diagram {
  const sun = (x: number, y: number) => {
    let s = "";
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      s += path_(`M${x + 66 * Math.cos(a)} ${y + 66 * Math.sin(a)} L${x + 88 * Math.cos(a)} ${y + 88 * Math.sin(a)}`, SUN, 9);
    }
    return s + `<circle cx="${x}" cy="${y}" r="52" fill="${SUN}"/>`;
  };
  let b = path_("M640 20 V640 M20 660 H1380", "#d9dcd3", 5);
  // 1. Glasses: head tipped back, looking up to the right.
  b += sun(530, 110) + label(30, 66, "Eclipse glasses", 54, "start");
  b += shape("M150 646 V560 Q160 500 240 496 Q318 500 326 560 V646 Z", SHIRT) + limb([[240, 500], [256, 440]], 54, SKIN);
  b += `<g transform="translate(270 360) rotate(-34)"><circle r="98" fill="${SKIN}" stroke="${INK}" stroke-width="4"/><path d="M-60 -78 A98 98 0 0 0 -92 34 L-40 20 L-30 -40 L62 -76 A98 98 0 0 0 -60 -78 Z" fill="#4a3423" stroke="${INK}" stroke-width="4"/><path d="M96 10 l22 26 l-28 6" fill="${SKIN}" stroke="${INK}" stroke-width="4"/><path d="M-36 -18 H70" stroke="${INK}" stroke-width="11"/><rect x="58" y="-34" width="50" height="42" rx="5" fill="${INK}"/><path d="M56 62 Q74 66 86 56" fill="none" stroke="${INK}" stroke-width="5"/></g>`;
  // 2. Telescope: filter over the front, finder capped.
  b += label(660, 66, "Filter on the front", 54, "start") + sun(1290, 160);
  b += path_("M940 440 L850 640 M940 440 L940 640 M940 440 L1040 640", INK, 13);
  b += `<g transform="translate(940 420) rotate(-30)">${shape("M-190 -44 H200 V44 H-190 Z", GRAY)}${shape("M-250 -20 H-190 V20 H-250 Z", GRAY)}${shape("M-290 -15 H-250 V15 H-290 Z", INK)}<rect x="196" y="-58" width="34" height="116" fill="${MARK}" stroke="${INK}" stroke-width="5"/>${shape("M-150 -92 H10 V-62 H-150 Z", GRAY)}<rect x="6" y="-98" width="22" height="42" fill="${ARROW}" stroke="${INK}" stroke-width="4"/><path d="M-120 -62 V-44 M-20 -62 V-44" stroke="${INK}" stroke-width="9"/></g>`;
  b += pointer(1190, 470, 1140, 330) + label(1130, 522, "solar filter", 50, "start");
  b += pointer(840, 246, 900, 336) + label(660, 176, "finder", 50, "start") + label(660, 230, "capped", 50, "start");
  // 3. Pinhole: the back is to the Sun and the eyes are on the screen.
  b += label(30, 740, "Pinhole projection", 54, "start") + sun(130, 850);
  b += shape("M330 1340 V1240 Q340 1166 424 1160 Q506 1166 514 1240 V1340 Z", SHIRT);
  b += limb([[424, 1150], [430, 1100]], 50, SKIN);
  b += `<g transform="translate(440 1024) rotate(6)"><circle r="86" fill="${SKIN}" stroke="${INK}" stroke-width="4"/><path d="M-10 -86 A86 86 0 0 0 -70 50 L-30 34 L-20 -30 L56 -66 A86 86 0 0 0 -10 -86 Z" fill="#4a3423" stroke="${INK}" stroke-width="4"/><path d="M84 8 l20 24 l-26 6" fill="${SKIN}" stroke="${INK}" stroke-width="4"/><circle cx="56" cy="2" r="7" fill="${INK}"/></g>`;
  b += path_("M218 866 L640 938 L1040 1006", SUN, 7, `stroke-dasharray="16 12"`);
  b += limb([[450, 1200], [560, 1190], [634, 1084]], 38, SHIRT);
  b += shape("M632 830 H650 V1100 H632 Z", "#b98d57");
  b += `<rect x="628" y="930" width="26" height="16" fill="#fff"/><circle cx="636" cy="1076" r="24" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
  b += shape("M1040 880 H1062 V1160 H1040 Z", "#fff");
  b += path_("M1051 1160 V1336 M1000 1336 H1102", INK, 9);
  b += `<ellipse cx="1040" cy="1006" rx="8" ry="20" fill="${SUN}" stroke="${INK}" stroke-width="3"/>`;
  b += label(690, 850, "card with", 50, "start") + label(690, 906, "a pinhole", 50, "start");
  b += pointer(1120, 990, 1050, 1006) + label(1134, 986, "image of", 50, "start") + label(1134, 1042, "the Sun", 50, "start");
  return { width: 1400, height: 1350, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "sun-three-safe-ways": safeSun,
  "telescope-light-paths": telescopes,
  "sunlight-dark-lines": spectrum,
  "zodiac-four-constellations": zodiac,
  "star-hops-three-patterns": starHops,
  "big-dipper-turns-around-polaris": dipperTurns,
  "venus-phases-from-earth": venusPhases,
  "mars-moves-backward": retrograde,
  "moon-map-seas-and-craters": moonMap,
  "moon-four-evenings": fourNights,
  "moon-orbit-speed-and-gravity": moonOrbit,
  "moon-phases-eight-places": moonPhases,
  "sun-layers-cut-open": sunLayers,
};
