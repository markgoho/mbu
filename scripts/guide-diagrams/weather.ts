import { ARROW, INK, arrow, shape, text, type Diagram } from "./draw";

const HALO = `paint-order="stroke" stroke="#fff" stroke-width="12" stroke-linejoin="round"`;
const label = (
  x: number,
  y: number,
  s: string,
  size = 50,
  anchor = "middle",
  fill = INK,
) => text(x, y, s, { size, weight: 700, anchor, fill });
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
const EDGE = `stroke="${INK}" stroke-width="5"`;
const RAIN = "#2f74b5";
/** Heights in feet, drawn on one even scale. */
const cloud = (x: number, y: number, s: number, fill = "#fff") =>
  `<path transform="translate(${x} ${y}) scale(${s})" d="M-90 30C-130 30 -130 -20 -92 -22C-96 -66 -34 -80 -18 -48C4 -84 66 -70 60 -30C106 -36 116 30 74 30Z" fill="${fill}" stroke="${INK}" stroke-width="${4 / s}"/>`;

/** Usual heights in the middle latitudes, from the National Weather Service. */
function clouds(): Diagram {
  const [ground, k] = [1330, 1240 / 45000];
  const y = (feet: number) => ground - feet * k;
  let b =
    rect(0, 0, 1400, ground, "#cfe6f4") +
    rect(0, y(45000), 1400, y(20000) - y(45000), "#9cc8e6") +
    rect(0, y(20000), 1400, y(6500) - y(20000), "#b7d8ec") +
    rect(0, ground, 1400, 60, "#8fae74");
  for (const f of [6500, 20000])
    b += draw(`M0 ${y(f)}H1400`, INK, 4, `stroke-dasharray="16 14"`);
  b +=
    halo(20, y(20000) - 20, "20,000 ft", 46, "start") +
    halo(20, y(6500) - 18, "6,500 ft", 46, "start");
  b +=
    halo(20, 150, "HIGH", 56, "start") +
    halo(20, y(20000) + 64, "MIDDLE", 56, "start") +
    halo(20, y(6500) + 60, "LOW", 56, "start");
  // High: ice clouds.
  for (const [x, yy] of [
    [330, 150],
    [420, 120],
    [380, 200],
  ])
    b += draw(
      `M${x} ${yy}C${x! + 50} ${yy! - 40} ${x! + 90} ${yy! - 10} ${x! + 150} ${yy! - 50}M${x! + 20} ${yy! + 14}C${x! + 70} ${yy! - 16} ${x! + 100} ${yy! + 10} ${x! + 160} ${yy! - 22}`,
      "#fff",
      9,
    );
  b += halo(450, 270, "cirrus", 48);
  for (let i = 0; i < 12; i++)
    b += circle(220 + (i % 6) * 56, 380 + Math.floor(i / 6) * 48, 18, "#fff");
  b += halo(360, 502, "cirrocumulus", 48);
  b +=
    rect(640, 390, 340, 40, "#fff", `rx="20" opacity="0.75"`) +
    halo(810, 500, "cirrostratus", 48);
  // Middle.
  for (let i = 0; i < 6; i++)
    b += cloud(
      330 + (i % 3) * 110,
      820 + Math.floor(i / 3) * 70,
      0.42,
      i % 2 ? "#e4e8ea" : "#fff",
    );
  b += halo(440, 966, "altocumulus", 48);
  b +=
    rect(660, 806, 330, 60, "#aab4ba", `rx="24"`) +
    halo(825, 926, "altostratus", 48);
  // Low.
  b +=
    rect(60, 1252, 200, 34, "#b9c1c5", `rx="17"`) +
    halo(150, 1326, "stratus", 46);
  for (let i = 0; i < 4; i++) b += cloud(350 + i * 62, 1206, 0.4, "#d3d9dc");
  b += halo(446, 1290, "stratocumulus", 46);
  b += cloud(690, 1196, 0.46) + halo(690, 1268, "cumulus", 46);
  b += rect(790, 1000, 230, 210, "#7c878d", `rx="30"`);
  for (let i = 0; i < 6; i++)
    b += draw(`M${822 + i * 36} 1222l-14 40`, RAIN, 6);
  b += halo(900, 1322, "nimbostratus", 46);
  // One cloud runs through every level.
  b += shape(
    "M1110 1240C1060 1200 1080 1110 1120 1090C1080 1000 1110 900 1140 860C1100 760 1130 620 1150 560C1130 460 1140 360 1130 260C1060 250 1030 200 1050 170H1370C1390 210 1360 250 1310 262C1320 380 1310 470 1330 560C1350 640 1330 760 1330 860C1370 940 1360 1020 1330 1090C1380 1130 1370 1210 1330 1240Z",
    "#e9edf0",
  );
  for (let i = 0; i < 6; i++)
    b += draw(`M${1140 + i * 36} 1254l-14 50`, RAIN, 7);
  b += shape(
    "M1230 1240L1196 1290H1220L1204 1328L1250 1276H1226L1246 1240Z",
    "#f4b52e",
  );
  b += halo(1236, 720, "cumulo-", 44) + halo(1236, 770, "nimbus", 44);
  return { width: 1400, height: 1390, body: b };
}

/** Side views, both moving left to right. Slopes are far steeper than in nature. */
function fronts(): Diagram {
  const [w, h] = [1400, 600];
  const [COLD, WARM] = ["#a9cdea", "#f8d9b8"];
  const drops = (
    from: number,
    to: number,
    y: number,
    to_y: (x: number) => number,
  ) => {
    let s = "";
    for (let x = from; x <= to; x += 44)
      s += draw(
        `M${x} ${y}L${x - 16} ${Math.min(to_y(x), 520)}`,
        RAIN,
        6,
        `stroke-dasharray="26 22"`,
      );
    return s;
  };
  const panel = (y: number, title: string, inside: string) =>
    `<svg x="0" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${rect(0, 0, w, h, WARM)}${inside}${rect(0, 530, w, 70, "#8fae74")}${halo(24, 66, title, 60, "start")}${rect(3, 3, w - 6, h - 6, "none", `stroke="${INK}" stroke-width="6"`)}</svg>`;
  let cold = shape(
    "M0 200C260 206 520 230 640 340C700 400 716 470 720 530H0Z",
    COLD,
  );
  cold += drops(720, 940, 330, () => 520);
  cold += shape(
    "M690 330C640 300 660 250 700 240C680 190 720 150 750 146C740 110 700 110 690 80H1040C1030 120 980 120 960 146C1000 170 990 220 960 240C1010 260 1000 320 950 330Z",
    "#dfe5e8",
  );
  cold += halo(830, 230, "tall storm", 48) + halo(830, 284, "clouds", 48);
  cold += arrow(180, 440, 470, 440, 26) + halo(320, 390, "cold air pushes", 50);
  cold +=
    draw(
      "M1180 480C1080 480 1060 420 1040 360",
      ARROW,
      12,
      `marker-end="url(#head)"`,
    ) +
    halo(1200, 400, "warm air", 50) +
    halo(1200, 454, "lifts fast", 50);
  let warm = shape("M250 530C600 470 1000 330 1400 200V530Z", COLD);
  const under = (x: number) => 530 - ((x - 250) / 1150) ** 1.15 * 330;
  warm += drops(640, 1060, 306, x => (under(x) > 0 ? 520 : 520));
  warm +=
    shape(
      "M560 316C540 270 580 250 640 250L1080 180C1130 176 1130 220 1090 236L1060 310Z",
      "#98a4aa",
    ) +
    shape(
      "M1130 150C1180 120 1300 104 1350 110C1370 130 1330 146 1290 150L1150 172Z",
      "#e6ebee",
    );
  warm += halo(800, 278, "rain clouds", 48) + halo(1240, 84, "thin, high", 48);
  warm +=
    arrow(60, 470, 330, 470, 26) +
    halo(40, 420, "warm air", 50, "start") +
    draw(
      "M400 440C500 420 540 390 560 340",
      ARROW,
      12,
      `marker-end="url(#head)"`,
    ) +
    halo(330, 330, "slides up", 50);
  warm += halo(1210, 440, "cold air", 50);
  return {
    width: w,
    height: h * 2 + 24,
    body: panel(0, "Cold front", cold) + panel(h + 24, "Warm front", warm),
  };
}

function waterCycle(): Diagram {
  let b = rect(0, 0, 1400, 1100, "#dceef7");
  for (const [x, y] of [
    [560, 604],
    [620, 634],
    [680, 660],
  ])
    b +=
      rect(x! - 7, y! - 30, 14, 40, "#7a5530") +
      circle(x!, y! - 56, 38, "#6d9a4e", EDGE);
  // Rock and soil from the hills down to the sea.
  b += shape(
    "M0 380L150 280L300 400L460 560L700 680L900 760L1010 850C1100 930 1250 960 1400 970V1100H0Z",
    "#c5a878",
  );
  b += shape(
    "M0 530C260 580 560 690 884 764L1030 862C1130 950 1260 975 1400 985V1100H0Z",
    "#8fb7cc",
  );
  b += shape("M880 760H1400V985C1260 975 1130 950 1030 860Z", "#6fb1d6");
  b += draw("M460 562L700 682L900 764", "#2f86c0", 14);
  b += circle(1270, 110, 66, "#f4b52e");
  b += shape("M130 296L150 280L300 400L270 392Z", "#fff");
  b += cloud(300, 130, 1.5, "#cdd6db") + cloud(700, 130, 1.2);
  for (let i = 0; i < 6; i++) b += draw(`M${190 + i * 42} 190l-18 60`, RAIN, 8);
  for (const x of [1080, 1170, 1260])
    b += draw(
      `M${x} 730C${x - 24} 690 ${x + 24} 660 ${x} 610S${x + 10} 560 ${x} 520`,
      ARROW,
      9,
      `marker-end="url(#head)"`,
    );
  b += draw(
    "M1080 420C1040 320 960 230 850 160",
    ARROW,
    9,
    `marker-end="url(#head)"`,
  );
  b += draw("M620 520V400", ARROW, 9, `marker-end="url(#head)"`);
  b +=
    draw("M250 430V556", ARROW, 9, `marker-end="url(#head)"`) +
    draw(
      "M440 800C600 850 780 880 990 872",
      ARROW,
      9,
      `marker-end="url(#head)"`,
    );
  b +=
    halo(1010, 70, "condensation", 50) +
    halo(440, 300, "precipitation", 50) +
    halo(1180, 480, "evaporation", 50);
  b +=
    halo(640, 380, "transpiration", 50) +
    halo(760, 660, "stream flow", 50, "start") +
    draw("M770 676L740 706", INK, 5) +
    halo(20, 490, "soaks in", 50, "start");
  b +=
    halo(250, 790, "groundwater", 50) +
    halo(1230, 860, "ocean", 54) +
    halo(420, 480, "runoff", 50, "start") +
    draw("M330 410L432 512", ARROW, 9, `marker-end="url(#head)"`);
  return { width: 1400, height: 1100, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "cloud-types-by-height": clouds,
  "cold-and-warm-front-side-views": fronts,
  "water-cycle-hills-to-sea": waterCycle,
};
