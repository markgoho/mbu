/**
 * Declination is from the World Magnetic Model (WMM2025) for December 2026.
 * Control symbols follow the IOF Specification for Control Descriptions 2024,
 * and topographic symbols follow the USGS symbol sheet.
 */
import { INK, SHIRT, SKIN, limb, shape, text, type Diagram } from "./draw";
import { contour, loopPath, type Surface } from "./shared/contours";

const BROWN = "#a8703c";
const BLUE = "#1f86c4";
const PURPLE = "#a3219b";
const RED = "#d3302f";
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
const lead = (x1: number, y1: number, x2: number, y2: number) =>
  draw(`M${x1} ${y1}L${x2} ${y2}`, INK, 5) + circle(x2, y2, 9, INK);
const at = (x: number, y: number, turn: number, inside: string, scale = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">${inside}</g>`;
const route = (d: string) =>
  draw(d, RED, 10, `stroke-dasharray="4 22" marker-end="url(#head)"`);

// ---- Compass
/** Drawn with the travel arrow up. `dial` turns the housing, `needle` the needle. */
function compass(dial: number, needle?: number) {
  let b = rect(
    -160,
    -340,
    320,
    560,
    "#e3f0f6",
    `rx="22" fill-opacity="0.82" stroke="${INK}" stroke-width="6"`,
  );
  b += draw("M0 -110V-262", INK, 9) + shape("M-26 -254L0 -316L26 -254Z", INK);
  let d = circle(0, 50, 136, "#fff", `stroke="${INK}" stroke-width="6"`);
  let inner = "";
  for (let i = 0; i < 36; i++) {
    const long = i % 9 === 0 ? 0 : i % 3 === 0 ? 20 : 11;
    if (long)
      inner += `<path d="M0 -133V${-133 + long}" transform="rotate(${i * 10})" stroke="${INK}" stroke-width="4"/>`;
  }
  ["N", "E", "S", "W"].forEach((s, i) => {
    inner += `<g transform="rotate(${i * 90})">${label(0, -99, s, 38)}</g>`;
  });
  for (const x of [-60, -36, 36, 60]) {
    const h = Math.sqrt(90 * 90 - x * x);
    inner += draw(`M${x} ${-h}V${h}`, "#8a99a0", 3);
  }
  inner += draw("M-20 82V-50L0 -84L20 -50V82", RED, 6);
  d += at(0, 50, dial, inner);
  if (needle !== undefined)
    d += at(
      0,
      50,
      needle,
      shape("M-11 0L0 -74L11 0Z", RED) +
        shape("M-11 0L0 74L11 0Z", "#fff") +
        circle(0, 0, 8, INK),
    );
  b += d + draw("M0 -112V-80", INK, 9);
  return b;
}

function compassParts(): Diagram {
  let b = at(620, 640, 0, compass(-40, 25), 1.75);
  // A ruler down the left edge.
  for (let i = 0; i < 36; i++)
    b += draw(`M343 ${80 + i * 26}h${i % 5 === 0 ? 40 : 22}`, INK, 4);
  const names: [string[], number, number, number, number, "start" | "end"][] = [
    [["direction-", "of-travel", "arrow"], 960, 150, 624, 190, "start"],
    [["index line:", "read the", "bearing here"], 960, 400, 624, 470, "start"],
    [["turning dial", "(bezel)"], 960, 640, 846, 660, "start"],
    [["needle: red", "end points", "to north"], 960, 800, 674, 624, "start"],
    [["orienting", "arrow", "(the shed)"], 290, 480, 540, 636, "end"],
    [["orienting", "lines"], 290, 780, 517, 768, "end"],
    [["ruler"], 290, 260, 350, 262, "end"],
    [["clear", "baseplate"], 290, 960, 440, 990, "end"],
  ];
  for (const [lines, x, y, tx, ty, side] of names) {
    b += lead(side === "start" ? x - 14 : x + 14, y - 16, tx, ty);
    lines.forEach((s, i) => (b += label(x, y + i * 56, s, 48, side)));
  }
  return { width: 1300, height: 1080, body: b };
}

function bearingSteps(): Diagram {
  const sheet = (y: number) => {
    let s = rect(
      40,
      y,
      780,
      500,
      "#f3f1dc",
      `stroke="${INK}" stroke-width="5"`,
    );
    for (const x of [140, 300, 460, 620, 780])
      s += draw(`M${x} ${y + 4}V${y + 496}`, "#8a99a0", 4);
    s +=
      halo(90, y + 60, "N", 46) +
      draw(
        `M90 ${y + 150}V${y + 84}`,
        INK,
        6,
        `marker-end="url(#head)"`,
      ).replace("url(#head)", "");
    s += shape(`M74 ${y + 100}L90 ${y + 72}L106 ${y + 100}Z`, INK);
    return s;
  };
  // A to B runs 60 degrees from north. The baseplate edge lies along it.
  const on = (y: number, dial: number) => {
    const [ax, ay, bx, by] = [
      170,
      y + 356,
      170 + 560 * Math.sin(Math.PI / 3),
      y + 76,
    ];
    const s = 0.74;
    const [mx, my] = [(ax + bx) / 2, (ay + by) / 2];
    // The left edge of the plate is 160 from its center line.
    const [cx, cy] = [
      mx + 160 * s * Math.cos(Math.PI / 3),
      my + 160 * s * Math.sin(Math.PI / 3),
    ];
    const back = 75 * s;
    return (
      draw(`M${ax} ${ay}L${bx} ${by}`, RED, 7) +
      at(
        cx - back * Math.sin(Math.PI / 3),
        cy + back * Math.cos(Math.PI / 3),
        60,
        compass(dial),
        s,
      ) +
      circle(ax, ay, 15, RED) +
      circle(bx, by, 15, RED) +
      halo(ax - 40, ay + 18, "A", 50) +
      halo(bx + 8, by - 28, "B", 50)
    );
  };
  let b = sheet(20) + on(20, 0) + sheet(560) + on(560, -60);
  const say = (y: number, n: string, lines: string[]) => {
    b += circle(900, y - 18, 40, INK) + label(900, y, n, 50, "middle", "#fff");
    lines.forEach((s, i) => (b += label(860, y + 86 + i * 60, s, 50, "start")));
  };
  say(120, "1", ["Edge on the", "line from A", "to B"]);
  say(660, "2", ["Turn the dial", "until its N is", "map north.", "Read 60°"]);
  // Step 3, seen from above: the arrow points away from the walker.
  b += at(420, 1450, 0, compass(-60, -60), 0.98);
  b +=
    limb(
      [
        [180, 1690],
        [250, 1600],
        [292, 1560],
      ],
      60,
      SKIN,
    ) +
    limb(
      [
        [660, 1690],
        [590, 1600],
        [548, 1560],
      ],
      60,
      SKIN,
    );
  b +=
    limb(
      [
        [120, 1740],
        [180, 1690],
      ],
      84,
      SHIRT,
    ) +
    limb(
      [
        [720, 1740],
        [660, 1690],
      ],
      84,
      SHIRT,
    );
  say(1220, "3", [
    "Turn your body",
    "until red is in",
    "the shed. Walk",
    "where the",
    "arrow points",
  ]);
  return { width: 1300, height: 1760, body: b };
}

// ---- Declination
const US =
  "M128 61L132 56L143 66L159 70L163 77L166 74L167 82L152 94L157 94L153 93L169 82L163 99L160 97L159 103L157 98L159 104L168 99L175 81L170 65L177 62L173 49L320 85L472 110L681 124L717 124L717 112L721 113L727 131L744 138L760 134L773 145L779 141L790 150L803 143L806 148L832 149L805 164L781 187L784 191L805 182L804 193L809 189L815 193L864 162L869 164L859 171L855 184L861 178L859 182L868 179L879 190L890 191L923 178L928 177L927 186L945 182L944 193L953 197L958 194L960 198L936 198L935 204L918 198L903 205L897 215L898 207L889 214L888 209L870 244L872 250L890 225L876 289L880 317L893 336L906 329L913 312L914 297L904 262L911 235L921 225L922 239L924 223L933 218L930 207L966 217L970 245L959 264L966 268L970 258L980 252L987 258L995 294L992 298L992 293L989 294L978 324L1001 331L1017 325L1068 284L1074 276L1066 263L1081 257L1111 254L1125 243L1122 234L1125 232L1119 229L1119 224L1142 195L1214 176L1216 167L1225 166L1232 144L1231 119L1240 93L1248 99L1260 90L1271 96L1283 136L1291 136L1293 145L1301 147L1307 155L1298 170L1294 168L1287 175L1288 180L1280 176L1281 189L1274 176L1270 179L1272 193L1252 208L1246 220L1245 235L1251 240L1245 253L1252 254L1262 265L1270 262L1263 255L1268 255L1273 269L1272 265L1264 268L1253 278L1258 273L1256 267L1248 278L1245 274L1244 279L1246 272L1241 270L1242 282L1212 293L1198 305L1196 312L1226 293L1231 297L1236 293L1210 314L1194 320L1191 317L1187 323L1194 323L1196 344L1185 372L1183 366L1166 360L1165 353L1165 360L1180 377L1184 389L1172 432L1169 426L1173 405L1168 408L1166 394L1162 399L1157 397L1155 389L1161 389L1153 387L1155 379L1151 382L1156 359L1147 372L1144 371L1157 406L1139 397L1134 400L1136 392L1133 401L1139 399L1142 404L1160 410L1159 419L1144 411L1161 420L1163 428L1159 425L1158 430L1164 437L1148 433L1154 433L1161 441L1172 438L1190 469L1175 449L1182 462L1172 457L1175 461L1166 462L1170 464L1164 468L1160 460L1162 470L1176 466L1179 475L1183 465L1186 475L1179 486L1170 486L1170 481L1168 486L1156 484L1171 489L1165 500L1161 499L1177 496L1170 507L1174 508L1183 493L1174 510L1161 510L1150 520L1144 538L1124 545L1114 570L1089 590L1090 595L1083 596L1086 599L1075 616L1071 639L1074 653L1129 756L1131 787L1127 801L1131 796L1123 813L1125 805L1109 810L1100 795L1089 791L1072 769L1074 760L1069 768L1053 746L1061 734L1053 731L1056 737L1053 743L1049 737L1049 705L1021 679L1004 675L1002 681L983 689L994 686L985 693L950 673L907 681L913 679L906 667L903 679L873 679L859 691L865 695L869 688L872 693L876 691L871 701L865 702L883 715L873 723L876 715L861 712L852 720L842 713L835 721L808 699L799 702L804 706L798 709L766 703L733 715L739 711L732 710L732 703L728 706L729 717L722 723L733 716L681 752L668 768L663 784L669 814L663 799L664 776L671 759L689 744L680 744L675 753L669 752L673 755L668 761L660 761L667 765L662 777L656 778L662 778L661 798L669 817L661 820L617 803L607 784L606 768L586 746L577 721L559 700L535 695L526 698L513 720L505 718L478 698L470 668L435 629L391 623L389 637L316 626L229 575L233 569L173 561L169 536L157 521L150 519L149 509L135 504L127 492L103 481L107 465L87 423L93 404L83 393L85 375L93 388L89 370L93 367L88 366L85 374L76 365L79 359L68 333L73 307L66 285L82 259L84 215L102 187L126 121L135 123L124 120L128 109L128 117L133 108L129 101L135 101L130 97L128 100L128 61Z";

function declinationMap(): Diagram {
  const lines: [number, string, string][] = [
    [
      -10,
      "1275 812 1207 644 1162 530 1117 415 1072 301 1026 186 980 73",
      "10° W",
    ],
    [
      -15,
      "1504 369 1443 327 1385 283 1332 237 1282 189 1234 140 1189 90 1146 40",
      "15° W",
    ],
    [
      -5,
      "1038 854 1005 738 975 621 948 502 922 383 896 264 869 146 856 88",
      "5° W",
    ],
    [0, "810 873 794 755 783 635 774 514 765 393 756 273 746 153 741 94", "0°"],
    [
      5,
      "536 870 550 752 566 633 582 512 596 392 607 271 616 152 619 92",
      "5° E",
    ],
    [10, "77 740 197 645 281 538 345 426 396 312 438 196 473 80", "10° E"],
    [15, "84 115 166 78 225 33", "15° E"],
  ];
  const name: Record<string, [number, number]> = {
    "10° W": [984, 60],
    "15° W": [1130, 30],
    "5° W": [830, 70],
    "0°": [738, 78],
    "5° E": [620, 74],
    "10° E": [474, 62],
    "15° E": [252, 24],
  };
  let b = `<g transform="translate(0 40)"><path d="${US}" fill="#eef1e6" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  for (const [value, points, s] of lines) {
    const p = points.split(" ").map(Number);
    let d = "";
    for (let i = 0; i < p.length; i += 2)
      d += `${i ? "L" : "M"}${p[i]} ${p[i + 1]}`;
    b += draw(
      d,
      value === 0 ? RED : BLUE,
      value === 0 ? 12 : 5,
      value === 0 ? "" : `stroke-dasharray="18 12"`,
    );
    b += halo(...name[s]!, s, 44, "middle", value === 0 ? RED : INK);
  }
  b += halo(205, 430, "Subtract", 56) + halo(1000, 430, "Add", 60);
  b += "</g>";
  const dial = (x: number, turn: number, city: string, s: string) => {
    let d = circle(x, 1150, 180, "#fff", `stroke="${INK}" stroke-width="6"`);
    d +=
      draw(`M${x} 1300V1010`, INK, 8) +
      shape(`M${x - 22} 1030L${x} 978L${x + 22} 1030Z`, INK);
    d += at(
      x,
      1150,
      turn,
      shape("M-15 0L0 -150L15 0Z", RED) +
        shape("M-15 0L0 150L15 0Z", "#fff") +
        circle(0, 0, 10, INK),
    );
    d += label(x, 950, "true north", 46);
    return d + label(x, 1394, city, 54) + label(x, 1456, s, 50);
  };
  b +=
    dial(330, 11.3, "Los Angeles", "11° east") +
    dial(1000, -12.5, "New York", "12° west");
  b +=
    label(665, 1130, "red needle:", 46) +
    label(665, 1186, "magnetic", 46) +
    label(665, 1242, "north", 46);
  return { width: 1330, height: 1480, body: b };
}

/** Two sheets with lines at the New York and Los Angeles angles. */
function northLines(): Diagram {
  let b = "";
  const sheet = (
    x: number,
    tilt: number,
    title: string,
    where: string,
    id: string,
  ) => {
    const [y, w, h] = [170, 600, 800];
    let s = label(x + w / 2, 66, title, 54) + label(x + w / 2, 128, where, 48);
    s += rect(x, y, w, h, "#f6f4e2", `stroke="${INK}" stroke-width="6"`);
    s += `<clipPath id="${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}"/></clipPath>`;
    for (const g of [100, 300, 500])
      s += draw(`M${x + g} ${y + 3}V${y + h - 3}`, "#8a99a0", 5);
    const run = Math.tan((tilt * Math.PI) / 180) * h;
    let lines = "";
    for (let i = -2; i <= 6; i++) {
      const start = x + 300 + (i - 2) * 140;
      lines += draw(`M${start} ${y + h}L${start + run} ${y}`, RED, 7);
    }
    s += `<g clip-path="url(#${id})">${lines}</g>`;
    // The angle at the starting point.
    const [px, py] = [x + 300, y + h];
    const r = 440;
    const t = (tilt * Math.PI) / 180;
    s += draw(
      `M${px} ${py - r}A${r} ${r} 0 0 ${tilt > 0 ? 1 : 0} ${px + r * Math.sin(t)} ${py - r * Math.cos(t)}`,
      INK,
      9,
    );
    s += circle(px, py, 16, INK);
    s += halo(
      px + (tilt > 0 ? 100 : -100),
      py - r - 34,
      `${Math.floor(Math.abs(tilt))}°`,
      60,
    );
    const [ex, ey] = [px + run * 0.93, y + h * 0.07];
    s += at(ex, ey, tilt, shape("M-20 26L0 -22L20 26Z", RED));
    s += halo(ex + (tilt > 0 ? -76 : 76), ey + 34, "MN", 54, "middle", RED);
    return s;
  };
  b += sheet(30, -12.5, "West declination", "tilt lines left", "w");
  b += sheet(690, 11.3, "East declination", "tilt lines right", "e");
  b += label(330, 1036, "start here", 48) + label(990, 1036, "start here", 48);
  return { width: 1320, height: 1060, body: b };
}

// ---- Terrain
const bump = (
  x: number,
  y: number,
  cx: number,
  cy: number,
  sx: number,
  sy = sx,
) => Math.exp(-(((x - cx) / sx) ** 2) - ((y - cy) / sy) ** 2);
/** A long rounded crest from one point to another. */
const crest = (
  x: number,
  y: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  w: number,
) => {
  const [dx, dy] = [x2 - x1, y2 - y1];
  const t = Math.max(
    0,
    Math.min(1, ((x - x1) * dx + (y - y1) * dy) / (dx * dx + dy * dy)),
  );
  return (
    Math.exp(-(((x - x1 - t * dx) ** 2 + (y - y1 - t * dy) ** 2) / w ** 2)) *
    (1 - 0.55 * t)
  );
};
const land: Surface = (x, y) =>
  8 +
  62 * bump(x, y, 330, 300, 150, 135) +
  58 * bump(x, y, 830, 290, 150, 130) +
  34 * crest(x, y, 330, 300, 830, 290, 170) +
  52 * crest(x, y, 330, 300, 250, 800, 125) +
  44 * crest(x, y, 830, 290, 640, 800, 115) +
  30 * bump(x, y, 1080, 690, 230, 190) -
  34 * bump(x, y, 1070, 700, 90, 75);

function terrain(): Diagram {
  const [w, h] = [1300, 900];
  const box: [number, number, number, number] = [0, 0, w, h];
  const framed: Surface = (x, y) =>
    x <= 0 || y <= 0 || x >= w || y >= h ? -1 : land(x, y);
  // Stacked layers: each contour is lifted by its height, back to front.
  const lift =
    (z: number) =>
    (x: number, y: number): [number, number] => [
      x * 0.86 + y * 0.14 + 0,
      150 + y * 0.52 - z * 1.7 + 60,
    ];
  let b = "";
  const tones = [
    "#cfdcb9",
    "#c3d3a8",
    "#d3d6a2",
    "#e0d8a4",
    "#e6cf9b",
    "#e3bf8b",
    "#d9ab78",
    "#cd9867",
    "#bf8658",
    "#b0764b",
    "#a3693f",
  ];
  for (let z = 0; z <= 100; z += 10) {
    const loops = contour(
      z === 0
        ? (x, y) => (x <= 0 || y <= 0 || x >= w || y >= h ? -1 : 1)
        : framed,
      z === 0 ? 0 : z,
      box,
    );
    if (!loops.length) break;
    for (const down of [10, 0]) {
      const d = loops
        .map(l => loopPath(l, lift(z - down * (z ? 0.9 : 0))))
        .join("");
      b += `<path d="${d}" fill="${tones[z / 10]}" fill-rule="evenodd" stroke="${down ? "none" : "#7b4f28"}" stroke-width="3" ${down ? `style="filter:brightness(.8)"` : ""}/>`;
    }
  }
  const top = 770;
  b +=
    `<g transform="translate(0 ${top})">` +
    rect(0, 0, w, h, "#fbfaf0", `stroke="${INK}" stroke-width="5"`);
  for (let z = 10; z <= 100; z += 10)
    for (const loop of contour(land, z, box)) {
      b += `<path d="${loopPath(loop)}" fill="none" stroke="${BROWN}" stroke-width="${z % 50 === 0 ? 9 : 4}"/>`;
      if (!loop.closed) continue;
      // Tick marks where the ground inside the loop is lower.
      const n = loop.points.length;
      const mx = loop.points.reduce((s, p) => s + p[0], 0) / n;
      const my = loop.points.reduce((s, p) => s + p[1], 0) / n;
      if (land(mx, my) > z || Math.hypot(mx - 1070, my - 700) > 60) continue;
      for (let i = 0; i < n; i += Math.max(3, Math.round(n / 12))) {
        const [x, y] = loop.points[i]!;
        const r = Math.hypot(mx - x, my - y);
        b += draw(
          `M${x} ${y}L${x + ((mx - x) / r) * 20} ${y + ((my - y) / r) * 20}`,
          BROWN,
          5,
        );
      }
    }
  b += "</g>";
  const names: [string, number, number, number][] = [
    ["Hill", 330, 300, 0],
    ["Hill", 830, 290, -34],
    ["Saddle", 585, 300, 0],
    ["Ridge", 255, 690, 0],
    ["Valley", 465, 640, 0],
    ["Depression", 1070, 700, 78],
  ];
  for (const [s, x, y, drop] of names) {
    const [ax, ay] = lift(land(x, y))(x, y);
    b +=
      halo(ax, ay + 14 + drop, s, 50) +
      halo(x, top + y + 16 + (drop > 0 ? 120 : 0), s, 50);
  }
  return { width: w, height: top + h + 6, body: b };
}

// ---- USGS symbols
function topoSymbols(): Diagram {
  const [w, h] = [440, 300];
  const wave = (y: number, k = 1) =>
    `M40 ${y}C120 ${y - 40 * k} 180 ${y + 36 * k} 250 ${y}S360 ${y - 30 * k} 400 ${y - 4}`;
  const tuft = (x: number, y: number) =>
    draw(
      `M${x - 24} ${y}H${x + 24}M${x} ${y}V${y - 24}M${x - 10} ${y}L${x - 18} ${y - 18}M${x + 10} ${y}L${x + 18} ${y - 18}`,
      BLUE,
      4,
    );
  const cells: [string[], string][] = [
    [
      ["Contour lines", "(heavy: index)"],
      draw(wave(48), BROWN, 4) +
        draw(wave(84), BROWN, 4) +
        draw(wave(120), BROWN, 10) +
        draw(wave(156), BROWN, 4),
    ],
    [["Stream, all year"], draw(wave(100, 1.4), BLUE, 8)],
    [
      ["Stream, part of", "the year"],
      draw(wave(100, 1.4), BLUE, 7, `stroke-dasharray="44 16 1 16 1 16"`),
    ],
    [
      ["Lake or pond"],
      `<path d="M110 100C100 40 200 30 250 50S350 70 330 120S230 170 180 156S116 140 110 100Z" fill="#cfe8f3" stroke="${BLUE}" stroke-width="6"/>`,
    ],
    [
      ["Marsh or swamp"],
      [
        [90, 70],
        [210, 60],
        [330, 74],
        [140, 130],
        [270, 130],
        [370, 140],
      ]
        .map(([x, y]) => tuft(x!, y!))
        .join(""),
    ],
    [["Woodland"], rect(70, 30, 300, 130, "#cfe5c4")],
    [["Building"], rect(196, 72, 48, 48, INK)],
    [
      ["Railroad"],
      draw("M40 96H400", INK, 7) +
        [80, 150, 220, 290, 360]
          .map(x => draw(`M${x} 78V114`, INK, 6))
          .join(""),
    ],
    [
      ["Unimproved", "road"],
      draw("M44 84H400M44 110H400", INK, 6, `stroke-dasharray="34 20"`).replace(
        'stroke-linecap="round"',
        "",
      ),
    ],
    [
      ["Trail"],
      draw("M44 96H400", INK, 5, `stroke-dasharray="26 16"`).replace(
        'stroke-linecap="round"',
        "",
      ),
    ],
    [
      ["Power line"],
      draw("M40 120L220 96L400 66", INK, 4) +
        circle(100, 112, 8, INK) +
        circle(220, 96, 8, INK) +
        rect(326, 66, 22, 22, "#fff", `stroke="${INK}" stroke-width="5"`),
    ],
    [
      ["Benchmark"],
      draw("M196 78L240 122M240 78L196 122", INK, 6) +
        label(150, 84, "BM", 44) +
        label(312, 140, "5280", 44),
    ],
  ];
  let b = "";
  cells.forEach(([lines, inside], i) => {
    const [x, y] = [(i % 3) * w, Math.floor(i / 3) * h];
    b += `<g transform="translate(${x} ${y})">${rect(12, 12, w - 24, h - 24, "#fff", `rx="12" stroke="#c9ccc3" stroke-width="4"`)}${inside}`;
    lines.forEach(
      (s, j) =>
        (b += label(w / 2, (lines.length > 1 ? 214 : 236) + j * 50, s, 46)),
    );
    b += "</g>";
  });
  return { width: w * 3, height: h * 4, body: b };
}

// ---- IOF symbols, each in a box 100 wide with its middle at 0, 0
const s_ = (d: string, w = 6) => draw(d, INK, w);
const IOF = {
  boulder: shape("M-30 24L0 -26L30 24Z", INK),
  knoll: circle(0, 0, 18, INK),
  reentrant: s_("M-32 30C-14 28 -18 -30 0 -30S14 28 32 30"),
  spur: s_(
    "M-24 -32C-16 -6 -16 8 -24 32M-12 -32C-10 -8 12 -14 28 -10C38 -6 38 6 28 10C12 14 -10 8 -12 32",
  ),
  cliff: s_("M-34 18V-14H34V18M-12 -14V18M12 -14V18"),
  depression: s_("M-36 0A36 22 0 1 0 36 0A36 22 0 1 0 -36 0M-36 0H-12M36 0H12"),
  marsh: s_("M-14 -26H14M-28 -13H28M-36 0H36M-28 13H28M-14 26H14", 5),
  tree: s_("M0 34V16M-20 16L0 -32L20 16Z"),
  bank: s_(
    "M-36 -8C-16 8 16 8 36 -8M-26 -2L-34 14M-9 3L-12 20M9 3L12 20M26 -2L34 14",
  ),
  edge: `<path d="M-24 -30L22 0L-24 30" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round" stroke-dasharray="0.1 13.6"/>`,
  path: `<path d="M-30 30L30 -30" stroke="${INK}" stroke-width="6" stroke-dasharray="22 9.4"/>`,
  stream: s_(
    "M-34 -26C-28 -36 -18 -30 -22 -20S-18 -4 -8 -12S6 -8 2 2S6 18 16 10S30 14 26 24S32 36 36 32",
  ),
  crossing: s_("M-26 -28L26 28M26 -28L-26 28"),
  junction: s_("M-22 -30L0 0L22 -30M0 0L-20 32"),
  south: s_("M0 -32V32M-16 14L0 32L16 14"),
  east: s_("M-32 0H32M14 -16L32 0L14 16"),
  shallow: s_("M-30 -8C-16 12 16 12 30 -8"),
  overgrown: s_(
    "M-30 -12H30M-30 0H30M-30 12H30M-12 -30V30M0 -30V30M12 -30V30",
    4,
  ),
  cup: s_(
    "M-20 -24L-14 28H14L20 -24M-20 -24A20 7 0 1 0 20 -24A20 7 0 1 0 -20 -24",
  ),
  upper: s_("M-20 -32V32M20 -32V32") + circle(0, -22, 8, INK),
  /** A circle with a dot outside it (side) or inside it (part). */
  side: (turn: number) =>
    circle(0, 0, 20, "none", `stroke="${INK}" stroke-width="6"`) +
    at(0, 0, turn, circle(0, -34, 8, INK)),
  part: (turn: number) =>
    circle(0, 0, 26, "none", `stroke="${INK}" stroke-width="6"`) +
    at(0, 0, turn, circle(0, -13, 7, INK)),
};

function controlSymbols(): Diagram {
  const [w, h] = [330, 270];
  const cells: [string[], string[]][] = [
    [["Boulder"], [IOF.boulder]],
    [["Knoll"], [IOF.knoll]],
    [["Cliff"], [IOF.cliff]],
    [["Depression"], [IOF.depression]],
    [["Re-entrant"], [IOF.reentrant]],
    [["Spur"], [IOF.spur]],
    [["Earth bank"], [IOF.bank]],
    [["Marsh"], [IOF.marsh]],
    [["Prominent", "tree"], [IOF.tree]],
    [["Vegetation", "boundary"], [IOF.edge]],
    [
      ["Path", "crossing"],
      [IOF.path, IOF.path, IOF.crossing],
    ],
    [
      ["Stream", "junction"],
      [IOF.stream, IOF.stream, IOF.junction],
    ],
  ];
  let b = "";
  cells.forEach(([lines, symbols], i) => {
    const row = Math.floor(i / 4);
    const [x, y] = [(i % 4) * w, row * h];
    const size = symbols.length > 1 ? 100 : 130;
    symbols.forEach((s, j) => {
      const cx = x + w / 2 + (j - (symbols.length - 1) / 2) * size;
      b += rect(
        cx - size / 2,
        y + 82 - size / 2,
        size,
        size,
        "#fff",
        `stroke="${INK}" stroke-width="4"`,
      );
      b += at(cx, y + 82, 0, s, size / 100);
    });
    lines.forEach((s, j) => (b += label(x + w / 2, y + 202 + j * 50, s, 46)));
  });
  return { width: w * 4, height: h * 3 + 40, body: b };
}

function controlSheet(): Diagram {
  const [c, r, x0, y0] = [156, 128, 26, 76];
  let b = "";
  const box = (col: number, row: number, span = 1) =>
    rect(
      x0 + col * c,
      y0 + row * r,
      c * span,
      r,
      "#fff",
      `stroke="${INK}" stroke-width="4"`,
    );
  const mid = (col: number, row: number) =>
    [x0 + (col + 0.5) * c, y0 + (row + 0.5) * r] as const;
  "ABCDEFGH"
    .split("")
    .forEach((s, i) => (b += label(mid(i, 0)[0], 56, s, 50, "middle", RED)));
  b += box(0, 0, 3) + box(3, 0, 3) + box(6, 0, 2);
  b +=
    label(x0 + 1.5 * c, y0 + 82, "Orange", 54) +
    label(x0 + 4.5 * c, y0 + 82, "3.1 km", 54) +
    label(x0 + 7 * c, y0 + 82, "90 m", 54);
  const rows: (string | null)[][] = [
    ["△", null, null, IOF.path, IOF.path, IOF.junction, null, null],
    ["1", "101", null, IOF.boulder, null, "3", IOF.side(0), null],
    ["2", "205", IOF.east, IOF.reentrant, IOF.shallow, null, IOF.upper, null],
    ["3", "117", IOF.south, IOF.knoll, null, "2", IOF.side(-45), null],
    ["4", "47", null, IOF.path, IOF.path, IOF.crossing, null, IOF.cup],
    ["5", "133", null, IOF.marsh, null, null, IOF.part(-90), null],
  ];
  rows.forEach((row, i) =>
    row.forEach((cell, j) => {
      b += box(j, i + 1);
      const [x, y] = mid(j, i + 1);
      if (cell === "△")
        b += draw(
          `M${x - 38} ${y + 30}L${x} ${y - 36}L${x + 38} ${y + 30}Z`,
          INK,
          6,
        );
      else if (cell?.startsWith("<")) b += at(x, y, 0, cell, 1.2);
      else if (cell) b += label(x, y + 19, cell, 54);
    }),
  );
  b += box(0, 7, 8);
  const y = y0 + 7.5 * r;
  b +=
    circle(x0 + 90, y, 30, "none", `stroke="${INK}" stroke-width="6"`) +
    draw(
      `M${x0 + 130} ${y}H${x0 + 480}M${x0 + 780} ${y}H${x0 + 1090}`,
      INK,
      6,
      `stroke-dasharray="46 28"`,
    );
  b +=
    draw(
      `M${x0 + 1080} ${y - 26}L${x0 + 1112} ${y}L${x0 + 1080} ${y + 26}`,
      INK,
      6,
    ) + label(x0 + 630, y + 19, "150 m", 54);
  b +=
    circle(x0 + 1156, y, 32, "none", `stroke="${INK}" stroke-width="6"`) +
    circle(x0 + 1156, y, 20, "none", `stroke="${INK}" stroke-width="6"`);
  // Thick lines: after the start, after every third control, and between C and D, F and G.
  for (const row of [1, 2, 5, 7])
    b += draw(`M${x0} ${y0 + row * r}H${x0 + 8 * c}`, INK, 10);
  for (const col of [3, 6])
    b += draw(`M${x0 + col * c} ${y0}V${y0 + 7 * r}`, INK, 10);
  return { width: x0 * 2 + 8 * c, height: y0 + 8 * r + 14, body: b };
}

// ---- Orienteering maps
const control = (x: number, y: number, n?: string, dx = 74, dy = -30) =>
  circle(x, y, 46, "none", `stroke="${PURPLE}" stroke-width="8"`) +
  (n ? halo(x + dx, y + dy, n, 58, "middle", PURPLE) : "");
/** The course line between two places, stopping short of each. */
const leg = (a: number[], b: number[], from = 46, to = 46) => {
  const d = Math.hypot(b[0]! - a[0]!, b[1]! - a[1]!);
  const [ux, uy] = [(b[0]! - a[0]!) / d, (b[1]! - a[1]!) / d];
  return draw(
    `M${a[0]! + ux * (from + 6)} ${a[1]! + uy * (from + 6)}L${b[0]! - ux * (to + 6)} ${b[1]! - uy * (to + 6)}`,
    PURPLE,
    7,
  );
};
const PATH = `stroke-dasharray="34 14"`;

function courseMap(): Diagram {
  const [w, h] = [1300, 1000];
  const ground: Surface = (x, y) =>
    70 * bump(x, y, 430, 380, 260, 220) +
    59 * bump(x, y, 960, 330, 230, 200) +
    34 * crest(x, y, 430, 380, 960, 330, 160) +
    40 * crest(x, y, 430, 380, 620, 800, 120) +
    0.012 * (1000 - y);
  let b = rect(0, 0, w, h, "#fff");
  b += `<path d="M880 640C960 590 1130 600 1200 660S1230 840 1130 880S900 880 870 800S820 680 880 640Z" fill="#ffd45e"/>`;
  b += `<path d="M60 560C150 520 230 580 250 650S210 800 140 810S30 760 30 690S20 590 60 560Z" fill="#8fd19a"/>`;
  for (let z = 10; z <= 110; z += 10)
    for (const l of contour(ground, z, [0, 0, w, h]))
      b += `<path d="${loopPath(l)}" fill="none" stroke="${BROWN}" stroke-width="${z % 50 === 0 ? 7 : 3.5}"/>`;
  b += draw("M706 440C716 560 790 640 800 760S770 920 790 1000", BLUE, 8);
  b +=
    draw(
      "M0 900C200 860 330 930 480 900S700 900 780 880S1010 930 1300 930",
      INK,
      6,
      PATH,
    ) + draw("M480 900C440 800 330 720 300 600S180 380 170 0", INK, 6, PATH);
  for (const [x, y] of [
    [560, 180],
    [1070, 470],
    [1096, 500],
    [380, 640],
  ])
    b += circle(x!, y!, 10, INK);
  b += rect(1010, 700, 34, 26, INK);
  const start = [300, 905],
    one = [380, 640],
    two = [430, 372],
    three = [706, 440],
    four = [960, 326],
    five = [1027, 713],
    end = [1190, 930];
  // The start triangle points at the first control.
  const turn =
    (Math.atan2(one[0]! - start[0]!, start[1]! - one[1]!) * 180) / Math.PI;
  b += at(start[0]!, start[1]!, turn, draw("M0 -56L48 28L-48 28Z", PURPLE, 8));
  b +=
    leg(start, one, 58) +
    leg(one, two) +
    leg(two, three) +
    leg(three, four) +
    leg(four, five) +
    leg(five, end, 46, 50);
  b +=
    control(one[0]!, one[1]!, "1", 76, 34) +
    control(two[0]!, two[1]!, "2", -76, 0) +
    control(three[0]!, three[1]!, "3", 10, -64) +
    control(four[0]!, four[1]!, "4", 78, -20) +
    control(five[0]!, five[1]!, "5", 80, 0);
  b +=
    circle(
      end[0]!,
      end[1]!,
      48,
      "none",
      `stroke="${PURPLE}" stroke-width="8"`,
    ) +
    circle(end[0]!, end[1]!, 32, "none", `stroke="${PURPLE}" stroke-width="8"`);
  b +=
    halo(160, 966, "Start", 54, "middle", PURPLE) +
    halo(1050, 976, "Finish", 54, "middle", PURPLE);
  b +=
    halo(1010, 850, "clearing", 48) +
    halo(150, 700, "thick", 48) +
    halo(765, 972, "stream", 48, "end", BLUE) +
    halo(206, 130, "path", 48, "start");
  b += rect(2, 2, w - 4, h - 4, "none", `stroke="${INK}" stroke-width="5"`);
  return { width: w, height: h, body: b };
}

function techniques(): Diagram {
  const [w, h] = [690, 640];
  const panel = (i: number, title: string, inside: string) =>
    `<svg x="${(i % 2) * (w + 20)}" y="${Math.floor(i / 2) * (h + 20)}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${rect(0, 0, w, h, "#fff")}${rect(0, 0, w, 90, "#eef0ea")}${label(w / 2, 64, title, 56)}${inside}${rect(3, 3, w - 6, h - 6, "none", `stroke="${INK}" stroke-width="6"`)}</svg>`;
  const here = (x: number, y: number) =>
    draw(`M${x} ${y - 34}L${x + 32} ${y + 22}H${x - 32}Z`, PURPLE, 8);
  let b = "";
  b += panel(
    0,
    "Attack point",
    draw(
      "M0 470C180 440 300 420 420 330S560 180 690 170M420 330C340 260 250 180 230 90",
      INK,
      6,
      PATH,
    ) +
      here(70, 540) +
      route("M110 500C250 480 340 440 412 370") +
      route("M452 344L546 416") +
      circle(590, 450, 12, INK) +
      control(590, 450) +
      halo(300, 300, "trail", 46, "end") +
      halo(300, 350, "junction", 46, "end") +
      halo(560, 560, "boulder", 46),
  );
  b += panel(
    1,
    "Catching feature",
    draw("M0 190C200 160 460 220 690 180", INK, 14) +
      circle(350, 330, 12, INK) +
      control(350, 330) +
      here(350, 590) +
      route("M350 540V396") +
      halo(345, 262, "road: too far!", 46),
  );
  b += panel(
    2,
    "Aiming off",
    draw("M0 220C160 190 300 250 440 220S600 190 690 210", BLUE, 9) +
      draw("M530 90V210", INK, 6, PATH) +
      control(530, 210) +
      here(400, 590) +
      draw("M424 540L516 268", "#8a99a0", 6, `stroke-dasharray="14 14"`) +
      route("M384 540L294 280") +
      route("M310 268C370 282 420 268 466 252") +
      halo(60, 180, "stream", 46, "start", BLUE) +
      halo(30, 420, "aim left,", 46, "start") +
      halo(30, 476, "turn right", 46, "start"),
  );
  b += panel(
    3,
    "Handrail",
    draw("M130 640C110 500 200 420 180 300S240 140 220 90", INK, 6, PATH) +
      circle(520, 210, 12, INK) +
      control(520, 210) +
      here(260, 580) +
      route("M214 560C180 480 246 400 232 290") +
      route("M252 262L454 220") +
      halo(60, 250, "trail", 46) +
      halo(300, 430, "follow it,", 46, "start") +
      halo(300, 486, "then cut in", 46, "start"),
  );
  return { width: w * 2 + 20, height: h * 2 + 20, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "orienteering-course-on-map": courseMap,
  "baseplate-compass-parts": compassParts,
  "map-bearing-three-steps": bearingSteps,
  "five-landforms-as-contours": terrain,
  "usgs-symbols-twelve": topoSymbols,
  "declination-us-map-2026": declinationMap,
  "magnetic-north-lines-on-map": northLines,
  "iof-control-symbols-twelve": controlSymbols,
  "control-sheet-five-controls": controlSheet,
  "four-navigation-techniques": techniques,
};
