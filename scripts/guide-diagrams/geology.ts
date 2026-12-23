/**
 * Ages are from the International Chronostratigraphic Chart, version 2026/06,
 * and test objects from the National Park Service Mohs scale. The buried dome
 * and its wells come from one surface, so every contour fits every well.
 */
import { ARROW, INK, arrow, shape, text, type Diagram } from "./draw";
import { contour, loopPath, type Surface } from "./shared/contours";

const WATER = "#9fcfe6";
const SAND = "#eed9a0";
const MUD = "#b99a72";
const ROCK = "#9aa3a6";
const HALO = `paint-order="stroke" stroke="#fff" stroke-width="12" stroke-linejoin="round"`;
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
const halo = (
  x: number,
  y: number,
  s: string,
  size = 50,
  anchor = "middle",
  fill = INK,
) => label(x, y, s, size, anchor, fill).replace("<text ", `<text ${HALO} `);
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
const lead = (x1: number, y1: number, x2: number, y2: number) =>
  draw(`M${x1} ${y1}L${x2} ${y2}`, INK, 5) + circle(x2, y2, 9, INK);
const EDGE = `stroke="${INK}" stroke-width="4"`;

/** Three close side views. Water ran from left to right in all of them. */
function dryStream(): Diagram {
  let b =
    label(300, 66, "Water flowed this way", 54, "start") +
    arrow(920, 48, 1200, 48, 24);
  const row = (y: number, one: string, two: string) => {
    b +=
      rect(20, y, 1260, 290, "#f4f1e4") +
      label(44, y + 60, one, 52, "start") +
      plain(44, y + 116, two, 48, "start");
  };
  row(110, "Ripples", "steep side faces downstream");
  let d = "M20 400V350";
  for (let i = 0; i < 6; i++)
    d += `L${20 + i * 210} 350Q${120 + i * 210} 336 ${170 + i * 210} 288L${230 + i * 210} 350`;
  b += shape(d + "L1280 350V400Z", SAND);
  row(420, "Flat pebbles", "lean over, tops pointing downstream");
  b += rect(20, 672, 1260, 38, SAND, EDGE);
  for (let i = 0; i < 9; i++)
    b += `<g transform="translate(${130 + i * 128} 632) rotate(-32)"><ellipse rx="86" ry="22" fill="${i % 2 ? "#b8bfc1" : ROCK}" ${EDGE}/></g>`;
  row(730, "Sticks and leaves", "pile up on the upstream side");
  b += rect(20, 982, 1260, 38, SAND, EDGE);
  b += shape("M620 986C610 900 660 856 740 860S860 920 850 986Z", ROCK);
  for (const [x1, y1, x2, y2] of [
    [420, 974, 640, 890],
    [470, 976, 610, 976],
    [500, 900, 626, 966],
    [540, 976, 650, 868],
    [450, 940, 630, 930],
    [560, 880, 600, 976],
  ])
    b += draw(`M${x1} ${y1}L${x2} ${y2}`, "#6d4c2c", 13);
  b += halo(740, 940, "rock", 48);
  return { width: 1300, height: 1040, body: b };
}

function moldAndCast(): Diagram {
  const [w, h] = [690, 520];
  const shell = (fill: string, stroke = INK) => {
    let s = `<path d="M-130 40C-150 -60 -70 -120 0 -120S150 -60 130 40C80 74 -80 74 -130 40Z" fill="${fill}" stroke="${stroke}" stroke-width="6"/>`;
    for (const x of [-84, -42, 0, 42, 84])
      s += draw(
        `M${x} ${58 - Math.abs(x) * 0.12}Q${x * 0.8} -40 ${x * 0.55} ${-112 + Math.abs(x) * 0.18}`,
        stroke,
        5,
      );
    return s;
  };
  const panel = (
    i: number,
    n: string,
    lines: string[],
    ground: string,
    inside: string,
  ) => {
    const [x, y] = [(i % 2) * (w + 20), Math.floor(i / 2) * (h + 20)];
    let s =
      rect(4, 4, w - 8, h - 8, "#fff", EDGE) +
      rect(6, 130, w - 12, h - 138, ground);
    for (const yy of [220, 420])
      s += draw(
        `M20 ${yy}H120M${w - 130} ${yy + 30}H${w - 30}`,
        "#00000033",
        5,
      );
    s += circle(52, 66, 36, INK) + label(52, 84, n, 48, "middle", "#fff");
    lines.forEach(
      (t, j) =>
        (s += label(
          108,
          (lines.length > 1 ? 56 : 82) + j * 54,
          t,
          48,
          "start",
        )),
    );
    return `<g transform="translate(${x} ${y})">${s}<g transform="translate(${w / 2} 340)">${inside}</g></g>`;
  };
  let b = panel(0, "1", ["Mud buries a shell"], MUD, shell("#fff6e6"));
  b += panel(1, "2", ["Mud turns to rock"], ROCK, shell("#fff6e6"));
  b += panel(
    2,
    "3",
    ["The shell dissolves:", "a mold"],
    ROCK,
    shell("#39424a", "#1b2125") + label(0, 130, "empty space", 48),
  );
  b += panel(
    3,
    "4",
    ["Minerals fill it:", "a cast"],
    ROCK,
    shell("#d9a45b") + label(0, 130, "new mineral", 48),
  );
  return { width: w * 2 + 20, height: h * 2 + 20, body: b };
}

const UNITS = {
  shale: "#b9c98f",
  lime: "#9cc3dd",
  sand: "#ecc873",
  granite: "#e58f86",
};

/** An arch worn flat, so its oldest rock is in the middle, then cut by a fault. */
function geologicMap(): Diagram {
  const [w, top, cut, bottom] = [900, 20, 400, 720];
  const strip = (y: number, h: number, c: number) =>
    rect(20, y, w, h, UNITS.shale) +
    rect(c - 290, y, 580, h, UNITS.lime) +
    rect(c - 110, y, 220, h, UNITS.sand) +
    [c - 290, c - 110, c + 110, c + 290]
      .map(x => draw(`M${x} ${y}V${y + h}`, INK, 4))
      .join("");
  let b = strip(top, cut - top, 430) + strip(cut, bottom - cut, 540);
  // Strike and dip: the long line runs along the layers, the tick points down the slope.
  const dip = (x: number, y: number, way: number) =>
    draw(`M${x} ${y - 46}V${y + 46}M${x} ${y}H${x + way * 32}`, INK, 8) +
    halo(x + way * 66, y + 16, "30", 44);
  b +=
    dip(230, 200, -1) + dip(640, 130, 1) + dip(330, 620, -1) + dip(770, 620, 1);
  b += draw(`M20 ${cut}H${20 + w}`, INK, 13);
  b +=
    draw(
      `M700 ${cut - 34}H560M560 ${cut - 34}l26 -18M560 ${cut - 34}l26 18`,
      INK,
      7,
    ) +
    draw(
      `M200 ${cut + 38}H340M340 ${cut + 38}l-26 -18M340 ${cut + 38}l-26 18`,
      INK,
      7,
    );
  b += shape(
    "M640 230C700 190 800 190 850 250S870 350 780 350S600 300 640 230Z",
    UNITS.granite,
  );
  b += halo(120, cut - 24, "fault", 50) + halo(430, 330, "oldest", 48);
  b += rect(
    20,
    top,
    w,
    bottom - top,
    "none",
    `stroke="${INK}" stroke-width="6"`,
  );
  b +=
    draw("M868 130V54", INK, 7) +
    shape("M850 70L868 36L886 70Z", INK) +
    halo(868, 176, "N", 46);
  // The cut below the map lines up with its lower edge.
  const [y0, y1, c] = [760, 1010, 540];
  b +=
    `<clipPath id="side"><rect x="20" y="${y0}" width="${w}" height="${y1 - y0}"/></clipPath><g clip-path="url(#side)">` +
    rect(20, y0, w, y1 - y0, UNITS.shale);
  const arch = (half: number, fill: string) => {
    let d = "";
    for (let x = -620; x <= 620; x += 20) {
      // Equal slope where each contact meets the surface.
      const y =
        y0 +
        (0.577 / (2 * 200)) *
          (x * x - half * half) *
          (200 / Math.max(half, 200));
      d += `${d ? "L" : "M"}${c + x} ${y}`;
    }
    return shape(`${d}L${c + 620} ${y1 + 200}H${c - 620}Z`, fill);
  };
  b +=
    arch(290, UNITS.lime) +
    arch(110, UNITS.sand) +
    "</g>" +
    rect(20, y0, w, y1 - y0, "none", `stroke="${INK}" stroke-width="6"`);
  b += halo(540, 900, "arch (anticline)", 48);
  const key: [string, string, string][] = [
    [UNITS.granite, "Granite", "Jurassic"],
    [UNITS.shale, "Shale", "Permian"],
    [UNITS.lime, "Limestone", "Mississippian"],
    [UNITS.sand, "Sandstone", "Devonian"],
  ];
  b += label(960, 66, "Youngest", 48, "start");
  key.forEach(([fill, name, age], i) => {
    const y = 100 + i * 140;
    b +=
      rect(960, y, 80, 96, fill, EDGE) +
      label(1060, y + 42, name, 50, "start") +
      plain(1060, y + 94, age, 46, "start");
  });
  b += label(960, 712, "Oldest", 48, "start");
  b +=
    draw("M1000 770V862M1000 816H1034", INK, 8) +
    plain(1060, 806, "tilt: layers go", 46, "start") +
    plain(1060, 860, "down 30° here", 46, "start");
  return { width: 1400, height: 1030, body: b };
}

/** Bars to scale from 538.8 million years ago to now. */
function timescale(): Diagram {
  const [top, tall] = [90, 1300];
  const y = (age: number) => top + (age / 538.8) * tall;
  const periods: [string, number, number, string][] = [
    ["Quaternary", 0, 2.58, "#fbf0a0"],
    ["Neogene", 2.58, 23.04, "#fbe36e"],
    ["Paleogene", 23.04, 66, "#f7b56a"],
    ["Cretaceous", 66, 143.1, "#a5d08b"],
    ["Jurassic", 143.1, 201.4, "#7fc7dc"],
    ["Triassic", 201.4, 251.9, "#b99bcb"],
    ["Permian", 251.9, 298.9, "#ec9379"],
    ["Pennsylvanian", 298.9, 323.4, "#a9cfc4"],
    ["Mississippian", 323.4, 358.9, "#8fb99a"],
    ["Devonian", 358.9, 419.6, "#d9ab6a"],
    ["Silurian", 419.6, 443.1, "#bfe0cd"],
    ["Ordovician", 443.1, 486.9, "#79c2ab"],
    ["Cambrian", 486.9, 538.8, "#a5bd80"],
  ];
  const eras: [string, number, number, string][] = [
    ["Cenozoic", 0, 66, "#fdf3b5"],
    ["Mesozoic", 66, 251.9, "#bfe0e6"],
    ["Paleozoic", 251.9, 538.8, "#cfdcb4"],
  ];
  let b =
    label(150, 56, "Era", 50) +
    label(560, 56, "Period", 50) +
    label(1010, 56, "Millions of years ago", 48);
  for (const [name, from, to, fill] of eras) {
    b += rect(20, y(from), 260, y(to) - y(from), fill, EDGE);
    b +=
      from === 0
        ? label(150, y(33) + 18, name, 50)
        : label(150, y((from + to) / 2) + 18, name, 54);
  }
  for (const [name, from, to, fill] of periods) {
    b += rect(280, y(from), 540, y(to) - y(from), fill, EDGE);
    if (name === "Quaternary") b += "";
    else b += label(550, y((from + to) / 2) + 17, name, 48);
    if (to > 3)
      b +=
        draw(`M820 ${y(to)}H850`, INK, 4) +
        label(866, y(to) + 16, String(Math.round(to)), 46, "start");
  }
  b +=
    draw(`M820 ${y(1.3)}L900 ${y(1.3) + 4}`, INK, 5) +
    label(914, y(0) + 22, "Quaternary: 2.6 to now", 46, "start");
  b +=
    rect(20, top + tall, 800, 120, "#e3b3bf", EDGE) +
    label(420, top + tall + 78, "Precambrian", 54) +
    label(866, top + tall + 126, "about 4,600", 46, "start");
  b += plain(960, y(66) + 16, "dinosaurs die out", 46, "start");
  return { width: 1480, height: top + tall + 140, body: b };
}

function mohs(): Diagram {
  const minerals = [
    "Talc",
    "Gypsum",
    "Calcite",
    "Fluorite",
    "Apatite",
    "Orthoclase",
    "Quartz",
    "Topaz",
    "Corundum",
    "Diamond",
  ];
  const things: [number, string][] = [
    [2.5, "Fingernail"],
    [3.5, "Copper penny"],
    [5.5, "Glass, knife"],
    [6.5, "Steel nail"],
    [8.5, "Masonry drill bit"],
  ];
  const y = (n: number) => 1010 - (n - 1) * 100;
  let b = "";
  minerals.forEach((name, i) => {
    const n = i + 1;
    b +=
      rect(150, y(n) - 46, 480, 92, `hsl(205 45% ${92 - i * 4.4}%)`, EDGE) +
      label(196, y(n) + 18, String(n), 54) +
      label(250, y(n) + 18, name, 52, "start");
  });
  for (const [n, name] of things)
    b +=
      draw(`M650 ${y(n)}H760`, ARROW, 9) +
      circle(650, y(n), 13, ARROW) +
      label(780, y(n) + 18, `${name} ${n}`, 52, "start");
  b += arrow(74, 1040, 74, 90, 22) + label(10, 44, "Harder", 46, "start");
  return { width: 1340, height: 1076, body: b };
}

function plates(): Diagram {
  const [CRUST, OCEAN, MANTLE] = ["#b48d5e", "#6f7d86", "#f0b184"];
  const [w, h] = [1300, 430];
  let b = "";
  const panel = (i: number, title: string, note: string, inside: string) => {
    b += `<svg x="0" y="${i * (h + 24)}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${rect(0, 0, w, h, "#fff")}${inside}${label(24, 62, title, 56, "start")}${text(w - 24, 60, note, { size: 48, anchor: "end" })}${rect(3, 3, w - 6, h - 6, "none", `stroke="${INK}" stroke-width="6"`)}</svg>`;
  };
  panel(
    0,
    "Divergent",
    "ridges, volcanoes, small quakes",
    rect(0, 320, w, 110, MANTLE) +
      rect(0, 170, w, 60, WATER) +
      shape("M0 230H470C560 226 600 200 636 184V330L560 340H0Z", OCEAN) +
      shape("M1300 230H830C740 226 700 200 664 184V330L740 340H1300Z", OCEAN) +
      shape(
        "M560 430C600 360 628 300 636 186H664C672 300 700 360 740 430Z",
        "#e4572e",
      ) +
      arrow(420, 286, 190, 286, 24) +
      arrow(880, 286, 1110, 286, 24) +
      halo(800, 160, "ridge", 48) +
      halo(650, 412, "magma", 46),
  );
  panel(
    1,
    "Convergent",
    "trenches, volcanoes, big quakes",
    rect(0, 200, w, 230, MANTLE) +
      rect(0, 180, 720, 60, WATER) +
      shape(
        "M560 236C620 230 640 190 720 180L800 110L870 176H1300V330H800L706 366C620 280 580 244 520 232Z",
        CRUST,
      ) +
      shape(
        "M0 230H470C560 236 620 280 700 360L770 430H640L590 380C540 336 500 316 440 312H0Z",
        OCEAN,
      ) +
      draw("M800 116C796 220 780 300 770 360", "#e4572e", 16) +
      arrow(110, 272, 340, 272, 24) +
      arrow(1200, 256, 980, 256, 24) +
      halo(920, 134, "volcano", 48, "start") +
      halo(470, 160, "trench", 48) +
      lead(510, 170, 545, 236),
  );
  panel(
    2,
    "Transform (from above)",
    "earthquakes",
    rect(0, 90, w, 170, "#cbd8ae") +
      rect(0, 260, w, 170, "#e2d3a4") +
      draw(`M0 260H${w}`, INK, 12) +
      draw("M520 92V254", "#fff", 34) +
      draw("M700 266V428", "#fff", 34) +
      draw("M520 92V254M700 266V428", INK, 5, `stroke-dasharray="20 16"`) +
      arrow(400, 176, 160, 176, 24) +
      arrow(840, 346, 1090, 346, 24) +
      halo(1130, 244, "fault", 48) +
      halo(740, 190, "broken road", 48),
  );
  return { width: w, height: h * 3 + 48, body: b };
}

/** A winding channel, with each deposit placed by the bend it belongs to. */
function streamFeatures(): Diagram {
  const [w, h] = [1400, 1000];
  const width = 104;
  const line = (t: number): [number, number] => [
    40 + 960 * t,
    510 - 225 * Math.sin(t * Math.PI * 2),
  ];
  const side = (t: number, off: number): [number, number] => {
    const [x, y] = line(t);
    const [a, c] = [line(t - 0.004), line(t + 0.004)];
    const [dx, dy] = [c[0] - a[0], c[1] - a[1]];
    const n = Math.hypot(dx, dy);
    return [x - (dy / n) * off, y + (dx / n) * off];
  };
  const run = (from: number, to: number, off: (u: number) => number) => {
    const p: string[] = [];
    for (let i = 0; i <= 40; i++)
      p.push(
        side(from + ((to - from) * i) / 40, off(i / 40))
          .map(v => v.toFixed(1))
          .join(" "),
      );
    return p;
  };
  let b = rect(0, 0, w, h, "#dfe8cd");
  b += `<path d="M1010 0C960 160 1090 300 1030 520S960 860 1040 1000H1400V0Z" fill="${WATER}" stroke="${INK}" stroke-width="5"/>`;
  const all = run(0.0, 1.0, () => 0);
  b +=
    draw("M-20 580L" + all.join("L") + "L1090 440", INK, width + 10) +
    draw("M-20 580L" + all.join("L") + "L1100 436", WATER, width);
  // First bend swings up, so its inside is below. Second swings down.
  const bar = (from: number, to: number, sign: number) => {
    const outer = run(from, to, () => sign * (width / 2 + 3));
    const inner = run(
      from,
      to,
      u => sign * (width / 2 - 46 * Math.sin(u * Math.PI)),
    );
    return `<path d="M${outer.join("L")}L${inner.reverse().join("L")}Z" fill="${SAND}" stroke="${INK}" stroke-width="4"/>`;
  };
  b += bar(0.12, 0.4, 1) + bar(0.58, 0.82, -1);
  const bank = (from: number, to: number, sign: number) => {
    let s = draw(
      "M" + run(from, to, () => sign * (width / 2 + 4)).join("L"),
      "#7a4a21",
      16,
    );
    for (let i = 0; i <= 10; i++) {
      const t = from + ((to - from) * i) / 10;
      s += draw(
        `M${side(t, sign * (width / 2 + 8)).join(" ")}L${side(t, sign * (width / 2 + 36)).join(" ")}`,
        "#7a4a21",
        7,
      );
    }
    return s;
  };
  b += bank(0.14, 0.37, -1) + bank(0.6, 0.8, 1);
  // The delta fans into the lake, coarse near the mouth and fine outside.
  b += `<path d="M1016 430C1120 300 1300 330 1310 440S1180 620 1030 520" fill="#e6dcc0" stroke="${INK}" stroke-width="4"/><path d="M1020 440C1090 370 1190 380 1200 440S1130 550 1032 508" fill="${SAND}" stroke="${INK}" stroke-width="4"/>`;
  for (const [x, y] of [
    [1070, 430],
    [1100, 408],
    [1080, 500],
    [1130, 500],
    [1160, 450],
    [1150, 410],
    [1110, 466],
  ])
    b += circle(x!, y!, 7, "#a67c3d");
  b += draw(
    "M1010 478L1070 456L1190 440M1070 456L1150 392M1070 456L1140 520",
    "#5aa9cf",
    9,
  );
  // A bar in the middle of the straight reach between the bends.
  const [mx, my] = line(0.5);
  const lean =
    (Math.atan2(line(0.51)[1] - line(0.49)[1], line(0.51)[0] - line(0.49)[0]) *
      180) /
    Math.PI;
  b += `<g transform="translate(${mx} ${my}) rotate(${lean})"><ellipse rx="70" ry="20" fill="${SAND}" stroke="${INK}" stroke-width="4"/></g>`;
  b += halo(130, 680, "flow", 50) + arrow(24, 560, 110, 440, 18);
  const tag = (
    x: number,
    y: number,
    s: string,
    to: [number, number],
    anchor = "middle",
    dx = 0,
    dy = -50,
  ) => lead(x + dx, y + dy, to[0], to[1]) + halo(x, y, s, 52, anchor);
  b +=
    tag(290, 120, "cut bank", side(0.25, -72), "middle", 0, 16) +
    tag(790, 936, "cut bank", side(0.74, 74), "middle", 0, -50);
  b +=
    tag(290, 560, "point bar", side(0.26, 36), "middle", 0, -48) +
    tag(790, 460, "point bar", side(0.75, -34), "middle", 0, 16);
  b += tag(660, 250, "medial bar", [mx + 14, my - 26], "middle", -30, 16);
  b +=
    tag(1260, 280, "delta", [1240, 420], "middle", 0, 16) +
    label(1220, 860, "lake", 56);
  b +=
    tag(1130, 680, "coarse", [1130, 496]) + tag(1310, 680, "fine", [1264, 490]);
  return { width: w, height: h, body: b };
}

function streamPatterns(): Diagram {
  const [w, h] = [640, 520];
  const S = "#1f86c4";
  const panel = (i: number, title: string, note: string, inside: string) =>
    `<g transform="translate(${(i % 2) * (w + 20)} ${Math.floor(i / 2) * (h + 20)})">${rect(3, 3, w - 6, h - 6, "#f6f5ea", EDGE)}${label(24, 62, title, 56, "start")}${plain(24, h - 26, note, 46, "start")}${inside}</g>`;
  let b = panel(
    0,
    "Straight",
    "one direct channel",
    draw("M60 170C180 200 280 210 380 260S520 330 590 350", S, 16),
  );
  b += panel(
    1,
    "Meandering",
    "wide loops",
    draw(
      "M50 250C90 90 190 100 190 250S290 420 320 260S400 90 440 240S540 400 590 260",
      S,
      16,
    ),
  );
  b += panel(
    2,
    "Dendritic",
    "branches like a tree",
    draw("M340 440V330", S, 18) +
      draw(
        "M340 330C330 280 270 250 220 200M340 330C360 270 420 250 460 190",
        S,
        12,
      ) +
      draw(
        "M220 200C190 170 160 160 110 150M220 200C220 160 240 130 250 96M280 252C250 262 190 270 140 260M460 190C460 150 440 120 420 96M460 190C500 170 540 160 580 130M404 250C450 270 510 260 560 250M320 296C260 330 200 340 150 330M356 296C420 330 480 340 530 330",
        S,
        7,
      ),
  );
  b += panel(
    3,
    "Trellis",
    "side streams at right angles",
    draw("M330 96V440", S, 17) +
      [150, 260, 370].map(y => draw(`M60 ${y}H600`, S, 11)).join("") +
      [
        [120, 150],
        [210, 150],
        [450, 150],
        [540, 150],
        [120, 260],
        [230, 260],
        [430, 260],
        [530, 260],
        [150, 370],
        [240, 370],
        [420, 370],
        [510, 370],
      ]
        .map(([x, y]) => draw(`M${x} ${y! - 38}V${y! + 38}`, S, 6))
        .join(""),
  );
  return { width: w * 2 + 20, height: h * 2 + 20, body: b };
}

/** Depth in feet to the top of a buried dome. */
const depth: Surface = (x, y) =>
  2500 - 470 * Math.exp(-(((x - 350) / 250) ** 2) - ((y - 330) / 190) ** 2);
function structureMap(): Diagram {
  const [w, h] = [680, 640];
  const wells = [
    [350, 330],
    [170, 200],
    [520, 190],
    [150, 440],
    [540, 450],
    [340, 110],
    [350, 560],
    [80, 320],
    [610, 320],
  ];
  const sheet = (x: number, title: string, lines: boolean) => {
    let s =
      label(w / 2, 56, title, 54) +
      `<g transform="translate(0 80)">` +
      rect(3, 3, w - 6, h - 6, "#fbfaf0", EDGE);
    if (lines)
      for (let z = 2050; z < 2500; z += 50)
        for (const l of contour(depth, z, [4, 4, w - 8, h - 8], 8))
          s += `<path d="${loopPath(l)}" fill="${z === 2050 ? "#f6c9a0" : "none"}" stroke="#a8703c" stroke-width="${z % 250 === 0 ? 10 : 5}"/>`;
    for (const [px, py] of wells as [number, number][]) {
      s +=
        circle(px, py, 11, INK) +
        halo(
          px,
          py - 24,
          Math.round(depth(px, py)).toLocaleString("en-US"),
          44,
        );
    }
    if (lines) s += halo(350, 194, "2,250", 40, "middle", "#8a5524");
    return `<g transform="translate(${x} 0)">${s}</g></g>`;
  };
  return {
    width: w * 2 + 20,
    height: h + 86,
    body:
      sheet(0, "Depths from wells", false) +
      sheet(w + 20, "Contours drawn", true),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "geologic-map-arch-and-fault": geologicMap,
  "stream-patterns-four": streamPatterns,
  "stream-bend-bars-and-delta": streamFeatures,
  "dry-stream-three-clues": dryStream,
  "structure-map-buried-dome": structureMap,
  "mohs-scale-common-objects": mohs,
  "geologic-time-to-scale": timescale,
  "plate-boundaries-three-kinds": plates,
  "fossil-mold-and-cast": moldAndCast,
};
