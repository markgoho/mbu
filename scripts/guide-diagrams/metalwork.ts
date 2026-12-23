import { ARROW, INK, line, MARK, MUTED, type Diagram } from "./draw";
import {
  arrow,
  at,
  bar,
  big,
  box,
  circle,
  COPPER,
  curvedArrow,
  DARK_STEEL,
  dashed,
  divider,
  HOT,
  shape,
  size,
  STEEL,
  stroke,
  WOOD,
} from "./shared/shop";

const PALE = "#e3e7e8";

/** A hammer head whose face rests on (0, 0), striking down. */
function hammer(kind: "ball" | "flat", handle = 0): string {
  const grip = handle ? box(-handle, -92, handle - 10, 26, WOOD, 10) : "";
  if (kind === "flat")
    return (
      grip +
      shape(
        "M-34 0 L34 0 L34 -34 L26 -50 L26 -104 L6 -152 L-6 -152 L-26 -104 L-26 -50 L-34 -34 Z",
        DARK_STEEL,
      )
    );
  return (
    grip +
    circle(0, -26, 26, DARK_STEEL) +
    shape(
      "M-14 -48 L14 -48 L26 -62 L26 -108 L32 -118 L32 -154 L-32 -154 L-32 -118 L-26 -108 L-26 -62 Z",
      DARK_STEEL,
    )
  );
}

function workHardening(): Diagram {
  const G = 400;
  let body = "";
  // the strip seen edge-on: flat, bent, then peened on an anvil
  body += bar(`M60 ${G - 20} L340 ${G - 20}`, 13, COPPER);
  body += bar(`M430 ${G - 20} L580 ${G - 20} L686 ${G - 126}`, 13, COPPER);
  body += dashed(`M590 ${G - 20} L745 ${G - 20}`);
  body +=
    stroke(`M650 ${G - 20} A70 70 0 0 0 629 ${G - 69}`, 5, MUTED) +
    big(664, G - 34, "45°", "start", 44);
  body += box(840, G, 180, 60, DARK_STEEL, 6);
  body += bar(`M840 ${G - 10} L1000 ${G - 10} L1106 ${G - 116}`, 13, COPPER);
  body += at(985, G - 18, 0, hammer("ball", 220));
  body += arrow(985, 100, 985, 190);
  body += big(200, 530, "Flat") + big(560, 530, "Bend");
  body += big(950, 530, "Peen the bend");
  // the strip from above, with the dents in a row on the bend line
  body += box(140, 620, 420, 150, COPPER, 4);
  body += dashed("M350 620 L350 770", INK);
  for (let y = 642; y < 765; y += 26) body += circle(350, y, 12, "#b56d3c");
  body +=
    big(610, 685, "Dents along", "start") +
    big(610, 745, "the bend line", "start");
  return { width: 1200, height: 800, body };
}

/** Tools, three to a row, each with its name under it. */
function toolGrid(tools: [string, string][]): Diagram {
  const [W, H] = [440, 440];
  let body = "";
  tools.forEach(([name, drawing], i) => {
    const [x, y] = [(i % 3) * W, Math.floor(i / 3) * H];
    body += at(x + W / 2, y + 195, 0, drawing);
    body += big(x + W / 2, y + 415, name, "middle", 46);
  });
  const rows = Math.ceil(tools.length / 3);
  for (let i = 1; i < 3; i++) body += divider(i * W, 20, i * W, rows * H - 20);
  for (let i = 1; i < rows; i++) body += divider(20, i * H, 3 * W - 20, i * H);
  return { width: 3 * W, height: rows * H, body };
}

function tinsmithTools(): Diagram {
  const red = "#c4553c";
  const scribe =
    shape("M-180 0 L-40 -8 L-40 8 Z", STEEL) + box(-42, -20, 210, 40, red, 20);
  let ticks = "";
  for (let i = 0; i < 15; i++)
    ticks += line(-172 + i * 24, -40, -172 + i * 24, i % 2 ? -26 : -14);
  const square =
    shape("M10 0 L150 0 L150 34 L96 34 L10 120 Z", DARK_STEEL) +
    box(-185, -40, 370, 42, "#e6eaeb") +
    ticks;
  // blades above the pivot, handles below it
  const snips =
    shape("M-14 0 Q-40 -70 -14 -165 Q6 -80 10 0 Z", STEEL) +
    shape("M14 0 Q40 -70 30 -165 Q-2 -80 -10 0 Z", STEEL) +
    bar("M-6 10 Q-74 70 -50 172", 20, red) +
    bar("M6 10 Q74 70 50 172", 20, red) +
    circle(0, 0, 17, DARK_STEEL);
  const seamer =
    box(-120, -160, 240, 70, STEEL, 4) +
    line(-120, -125, 120, -125) +
    shape("M-46 -90 L46 -90 L22 -20 L-22 -20 Z", DARK_STEEL) +
    bar("M-8 -10 Q-62 60 -46 170", 22, red) +
    bar("M8 -10 Q62 60 46 170", 22, red) +
    circle(0, -24, 17, DARK_STEEL);
  const mallet =
    box(-13, -70, 26, 245, WOOD, 10) + box(-105, -165, 210, 115, "#e3cfa6", 14);
  const ballPeen =
    box(-13, -100, 26, 275, WOOD, 10) +
    circle(78, -110, 30, DARK_STEEL) +
    shape(
      "M-110 -146 L-70 -146 L-58 -136 L30 -136 L52 -124 L52 -96 L30 -84 L-58 -84 L-70 -74 L-110 -74 Z",
      DARK_STEEL,
    );
  // a T-shaped stake, its shank through a hole in the bench
  const stake =
    shape("M-150 92 L150 92 L150 132 L-150 132 Z", WOOD) +
    shape(
      "M-170 -92 L150 -112 Q176 -100 150 -84 L32 -56 L20 90 L12 160 L-12 160 L-20 90 L-34 -56 L-170 -72 Z",
      DARK_STEEL,
    );
  let teeth = "";
  for (let x = -174; x < 66; x += 16) teeth += line(x, -19, x + 16, 19);
  const file =
    shape("M84 -8 L112 -4 L112 4 L84 8 Z", STEEL) +
    box(-180, -22, 264, 44, STEEL, 3) +
    teeth +
    box(106, -24, 90, 48, WOOD, 20);
  // a steel punch with a cup in its end, above the head it shapes
  // its cup forms the second head; the first head sits on the block below
  const rivetSet =
    box(-150, 122, 300, 40, DARK_STEEL, 4) +
    shape("M-30 122 Q0 156 30 122 Z", MARK) +
    box(-120, 82, 107, 20, STEEL) +
    box(13, 82, 107, 20, STEEL) +
    box(-120, 102, 107, 20, "#d3d9db") +
    box(13, 102, 107, 20, "#d3d9db") +
    box(-13, 46, 26, 76, MARK) +
    shape(
      "M-34 -165 L34 -165 L34 22 L24 22 Q0 -18 -24 22 L-34 22 Z",
      DARK_STEEL,
    );
  return toolGrid([
    ["Scribe", at(0, 0, -35, scribe)],
    ["Combination square", square],
    ["Tin snips", snips],
    ["Hand seamer", seamer],
    ["Mallet", mallet],
    ["Ball-peen hammer", ballPeen],
    ["Stake", stake],
    ["File", at(0, 0, -35, file)],
    ["Rivet set", rivetSet],
  ]);
}

function silversmithTools(): Diagram {
  const frame = "M-20 -150 L110 -150 L110 60 L-20 60";
  const saw =
    bar(frame, 13, STEEL) +
    line(-20, -150, -20, 60) +
    box(-34, -164, 28, 28, MARK) +
    box(-34, 46, 28, 28, MARK) +
    box(-38, 76, 36, 95, WOOD, 16);
  // from above: a wood tongue with a V cut in it, fixed to the bench
  const pin =
    box(-190, -160, 380, 80, "#b39a6f") +
    shape("M-80 -80 L80 -80 L80 150 L56 150 L0 10 L-56 150 L-80 150 Z", WOOD);
  // a broad, smooth face on one side and a small ball on the other
  const chasing =
    box(-9, -110, 18, 190, WOOD, 8) +
    `<ellipse cx="0" cy="115" rx="21" ry="58" fill="${WOOD}" stroke="${INK}" stroke-width="5"/>` +
    circle(56, -110, 22, DARK_STEEL) +
    shape(
      "M-98 -152 L-78 -152 L-66 -124 L40 -118 L40 -102 L-66 -96 L-78 -68 L-98 -68 Z",
      DARK_STEEL,
    );
  const cup = (x: number, y: number, r: number) =>
    `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.6}" fill="#59646a" stroke="${INK}" stroke-width="5"/>`;
  const dapping =
    shape("M-140 -30 L-70 -120 L170 -120 L100 -30 Z", STEEL) +
    shape("M-140 -30 L100 -30 L100 120 L-140 120 Z", DARK_STEEL) +
    shape("M100 -30 L170 -120 L170 30 L100 120 Z", "#8f999d") +
    cup(-52, -72, 36) +
    cup(38, -74, 26) +
    cup(106, -88, 17);
  // joined at the top, open at the tips
  const tweezers =
    bar("M-3 -160 Q-46 -20 -15 165", 9, STEEL) +
    bar("M3 -160 Q46 -20 15 165", 9, STEEL) +
    box(-10, -168, 20, 44, STEEL, 6);
  const brush =
    box(-11, -165, 22, 205, WOOD, 8) +
    shape("M-19 80 Q-26 130 0 168 Q26 130 19 80 Z", "#5a4632") +
    box(-19, 36, 38, 46, STEEL);
  return toolGrid([
    ["Jeweler’s saw", saw],
    ["Bench pin", pin],
    ["Chasing hammer", chasing],
    ["Dapping block", dapping],
    ["Tweezers", at(0, 0, 25, tweezers)],
    ["Flux brush", at(0, 0, 25, brush)],
  ]);
}

/** 90 units to the inch: a 9 by 6 base, 1-inch sides and half-inch tabs. */
function traySketch(): Diagram {
  const u = 90;
  const [x, y, w, h, t] = [170, 130, 9 * u, 6 * u, u / 2];
  const [r, b] = [x + w, y + h];
  let body = shape(
    `M${x} ${y - u} L${r} ${y - u} L${r + t} ${y - u + 14} L${r + t} ${y - 14} L${r} ${y} L${r + u} ${y} L${r + u} ${b} L${r} ${b} L${r + t} ${b + 14} L${r + t} ${b + u - 14} L${r} ${b + u} L${x} ${b + u} L${x - t} ${b + u - 14} L${x - t} ${b + 14} L${x} ${b} L${x - u} ${b} L${x - u} ${y} L${x} ${y} L${x - t} ${y - 14} L${x - t} ${y - u + 14} Z`,
    "#eef0ef",
    7,
  );
  body += dashed(
    `M${x} ${y - u} L${x} ${b + u} M${r} ${y - u} L${r} ${b + u} M${x} ${y} L${r} ${y} M${x} ${b} L${r} ${b}`,
    ARROW,
  );
  body += big(x + w / 2, y + h / 2 - 20, "Base", "middle", 60);
  body += big(x + w / 2, y - 28, "Side") + big(x + w / 2, b + 62, "Side");
  body +=
    at(x - 28, y + h / 2, -90, big(0, 0, "Side")) +
    at(r + 62, y + h / 2, -90, big(0, 0, "Side"));
  body += size(x + 8, b - 55, r - 8, b - 55);
  body += big(x + w / 2, b - 80, "9 in");
  body += size(x + 60, y + 8, x + 60, b - 8);
  body += big(x + 85, y + h / 2 - 100, "6 in", "start");
  body += size(r + 135, y - u, r + 135, y);
  body += big(r + 160, y - 28, "1 in", "start");
  body += big(r + 75, b + 82, "Tab, ½ in", "start", 46);
  body += line(r + 68, b + 64, r + 28, b + 48);
  return { width: 1290, height: b + u + 30, body };
}

function silverSketch(): Diagram {
  let body = "";
  // the pendant, from the front, 300 units to the inch
  const [px, py] = [400, 360];
  body += bar(
    `M${px - 27} ${py - 256} a27 27 0 1 0 54 0 a27 27 0 1 0 -54 0 Z`,
    13,
    STEEL,
  );
  body += `<ellipse cx="${px}" cy="${py}" rx="150" ry="225" fill="${PALE}" stroke="${INK}" stroke-width="6"/>`;
  body += shape(
    `M${px + 55} ${py - 112} A114 114 0 1 0 ${px + 55} ${py + 112} A150 150 0 0 1 ${px + 55} ${py - 112} Z`,
    "#fff",
  );
  body += stroke(`M${px - 18} ${py - 225} L${px + 18} ${py - 225}`, 13, ARROW);
  body +=
    big(px + 120, py - 265, "Ring, ¼ in", "start") +
    line(px + 112, py - 280, px + 38, py - 262) +
    big(px + 120, py - 195, "Solder joint", "start");
  body += line(px + 112, py - 212, px + 28, py - 225);
  body +=
    big(px + 190, py + 30, "Sawed cutout,", "start") +
    big(px + 190, py + 88, "¾ in high", "start");
  body += line(px + 182, py + 14, px - 40, py + 6);
  body += size(px - 195, py - 225, px - 195, py + 225);
  body += big(px - 220, py + 16, "1½ in", "end");
  body += size(px - 150, py + 265, px + 150, py + 265);
  body += big(px, py + 325, "1 in");
  body += divider(40, 735, 1180, 735);
  // the dish, from above and cut through the middle, 140 units to the inch
  const [cx, cy, sx, sy] = [280, 985, 810, 960];
  body += circle(cx, cy, 210, PALE);
  body += `<circle cx="${cx}" cy="${cy}" r="140" fill="#cfd5d7" stroke="${ARROW}" stroke-width="5" stroke-dasharray="16 12"/>`;
  body += big(cx, cy - 4, "Sunken") + big(cx, cy + 50, "2 in");
  body += size(cx - 210, cy + 245, cx + 210, cy + 245);
  body += big(cx, cy + 305, "3 in");
  body += bar(
    `M${sx - 210} ${sy} L${sx - 140} ${sy} Q${sx - 125} ${sy + 65} ${sx - 70} ${sy + 65} L${sx + 70} ${sy + 65} Q${sx + 125} ${sy + 65} ${sx + 140} ${sy} L${sx + 210} ${sy}`,
    9,
    STEEL,
  );
  // a ring of strip soldered under the dish for it to stand on
  for (const s of [-1, 1])
    body +=
      box(sx + s * 62 - 6, sy + 74, 12, 24, STEEL) +
      stroke(
        `M${sx + s * 62 - 14} ${sy + 73} L${sx + s * 62 + 14} ${sy + 73}`,
        9,
        ARROW,
      );
  body +=
    big(sx, sy + 215, "Foot ring, 1 in,") + big(sx, sy + 273, "soldered on");
  body += line(sx - 40, sy + 172, sx - 60, sy + 104);
  body += big(sx, sy - 60, "Side view");
  body += size(sx + 245, sy - 5, sx + 245, sy + 70);
  body += big(sx + 270, sy + 50, "½ in", "start");
  return { width: 1220, height: 1320, body };
}

/** Cut through the middle: sheet over a hollow, a mallet driving it down. */
function sinking(): Diagram {
  const panel = (ox: number, deep: number, label: string) => {
    const y = 420;
    let out = shape(
      `M${ox + 40} ${y} L${ox + 150} ${y} Q${ox + 190} ${y + 125} ${ox + 300} ${y + 125} Q${ox + 410} ${y + 125} ${ox + 450} ${y} L${ox + 560} ${y} L${ox + 560} ${y + 230} L${ox + 40} ${y + 230} Z`,
      WOOD,
      6,
    );
    const s = y - 11;
    out += bar(
      `M${ox + 90} ${s} L${ox + 150} ${s} Q${ox + 200} ${s + deep} ${ox + 300} ${s + deep} Q${ox + 400} ${s + deep} ${ox + 450} ${s} L${ox + 510} ${s}`,
      11,
      COPPER,
    );
    // the rounded face meets the inside of the hollow
    const m = s + deep - 10;
    out += box(ox + 90, m - 168, 160, 28, WOOD, 10);
    out += shape(
      `M${ox + 240} ${m - 190} L${ox + 360} ${m - 190} L${ox + 360} ${m - 40} Q${ox + 340} ${m} ${ox + 300} ${m} Q${ox + 260} ${m} ${ox + 240} ${m - 40} Z`,
      "#e3cfa6",
    );
    return out + big(ox + 300, y + 300, label);
  };
  let body = panel(0, 40, "First blows") + panel(620, 105, "Later blows");
  body += arrow(300, 90, 300, 190) + arrow(920, 150, 920, 250);
  body += big(560, 330, "Sheet", "end") + line(500, 345, 490, 398);
  body += big(300, 615, "Hollow in wood", "middle", 48);
  return { width: 1220, height: 750, body };
}

function castingSketch(): Diagram {
  const [cx, cy] = [410, 520];
  const mold = "#efe6d2";
  let body = box(80, 110, 660, 780, mold, 8);
  // everything that metal or air can fill is white
  body += circle(cx, cy, 215, "#fff");
  for (const s of [-1, 1])
    body += bar(
      `M${cx + s * 158} ${cy - 134} L${cx + s * 240} 112`,
      11,
      "#fff",
    );
  body += `<path d="M${cx - 95} 106 L${cx - 38} 235 L${cx - 38} ${cy - 205} L${cx + 38} ${cy - 205} L${cx + 38} 235 L${cx + 95} 106 Z" fill="#fff"/>`;
  body += stroke(
    `M${cx - 95} 110 L${cx - 38} 235 L${cx - 38} ${cy - 212} M${cx + 95} 110 L${cx + 38} 235 L${cx + 38} ${cy - 212}`,
    5,
  );
  body += shape(
    `M${cx} ${cy - 120} L${cx + 32} ${cy - 40} L${cx + 116} ${cy - 36} L${cx + 50} ${cy + 16} L${cx + 72} ${cy + 98} L${cx} ${cy + 52} L${cx - 72} ${cy + 98} L${cx - 50} ${cy + 16} L${cx - 116} ${cy - 36} L${cx - 32} ${cy - 40} Z`,
    PALE,
  );
  body += arrow(cx, 20, cx, 180);
  body += big(cx - 40, 72, "Gate: metal in", "end", 48);
  body += arrow(cx + 246, 90, cx + 256, 40);
  body += big(cx + 300, 72, "Vents: air out", "start", 48);
  body += big(cx, 850, "Mold");
  body += size(cx - 215, 930, cx + 215, 930) + big(cx, 990, "2 in");
  body += box(900, 305, 54, 430, PALE);
  body += size(900, 780, 954, 780) + big(927, 840, "¼ in");
  body += big(985, 505, "Side", "start") + big(985, 563, "view", "start");
  return { width: 1130, height: 1015, body };
}

/** From the side, horn to the left. (0, 0) is the middle of the face. */
const anvil =
  shape(
    "M-230 0 L330 0 L330 60 Q210 78 130 110 Q96 150 110 220 L190 262 L190 300 L-190 300 L-190 262 L-110 220 Q-96 150 -140 116 Q-190 100 -230 86 Z",
    DARK_STEEL,
    6,
  ) +
  shape("M-230 0 L-205 -36 L305 -36 L330 0 Z", "#c3cacc", 6) +
  shape("M262 -10 L292 -10 L288 -27 L260 -27 Z", INK, 3) +
  shape("M-230 12 Q-400 4 -500 26 Q-420 78 -230 86 Z", STEEL, 6);

function anvilAndTools(): Diagram {
  let body = at(640, 210, 0, anvil);
  body += big(230, 120, "Horn") + line(230, 140, 250, 214);
  body += big(600, 120, "Face") + line(600, 140, 600, 190);
  body += big(900, 120, "Hardy hole") + line(905, 140, 914, 188);
  body += big(1030, 330, "Edge", "start") + line(1022, 312, 870, 211);
  // the wedge of the peen lies across the handle, so its end is a line here
  body += at(
    250,
    760,
    0,
    box(-14, -60, 28, 270, WOOD, 10) +
      shape(
        "M-120 -134 L-78 -134 L-66 -124 L40 -124 L136 -90 L136 -80 L40 -46 L-66 -46 L-78 -36 L-120 -36 Z",
        DARK_STEEL,
      ),
  );
  body += big(250, 1035, "Cross-peen") + big(250, 1091, "hammer");
  body += big(330, 600, "Peen", "start") + line(385, 615, 384, 664);
  const half = (s: number) =>
    bar(
      `M-300 ${s * 40} L-30 ${s * 8} Q0 ${s * -4} 40 ${s * -34} L90 ${s * -24} L160 ${s * -24}`,
      15,
      DARK_STEEL,
    );
  body += at(
    860,
    690,
    0,
    box(60, -12, 210, 24, HOT) + half(1) + half(-1) + circle(0, 0, 15, STEEL),
  );
  body += big(840, 820, "Tongs");
  let bristles = "";
  for (let x = -60; x <= 130; x += 19) bristles += line(x, 20, x, 66);
  body += at(870, 950, 0, bristles + box(-250, -18, 400, 40, WOOD, 14));
  body += big(840, 1091, "Wire brush");
  return { width: 1200, height: 1125, body };
}

/** 110 units to the inch. */
function hookSketch(): Diagram {
  let body = "";
  // from the side, its back against the wall
  const x = 250;
  body += box(x - 62, 90, 40, 640, "#e5e7e0") + big(x - 80, 180, "Wall", "end");
  body += shape(
    `M${x - 20} 104 L${x - 8} 104 L${x - 8} 262 L${x + 8} 306 L${x + 8} 560 A74 74 0 0 0 ${x + 156} 560 L${x + 156} 480 Q${x + 160} 424 ${x + 200} 408 Q${x + 186} 450 ${x + 184} 490 L${x + 184} 560 A102 102 0 0 1 ${x - 20} 560 Z`,
    STEEL,
  );
  for (let y = 322; y < 410; y += 20)
    body += line(x - 20, y + 12, x + 8, y - 8);
  body += big(x + 225, 450, "Taper", "start");
  body += size(x - 20, 710, x + 200, 710) + big(x + 90, 770, "2 in");
  // from the front
  const f = 800;
  body += shape(
    `M${f - 28} 104 L${f + 28} 104 L${f + 28} 270 L${f + 14} 306 L${f + 14} 660 L${f - 14} 660 L${f - 14} 306 L${f - 28} 270 Z`,
    STEEL,
  );
  for (const y of [140, 236]) body += circle(f, y, 9, "#fff");
  for (let y = 322; y < 410; y += 20)
    body += line(f - 14, y + 12, f + 14, y - 8);
  // the upturned end stands in front of the bar
  body += shape(
    `M${f - 14} 660 L${f - 14} 500 L${f - 6} 424 L${f + 6} 424 L${f + 14} 500 L${f + 14} 660 Z`,
    "#c3cacc",
  );
  body += big(f + 55, 165, "½ in wide,", "start");
  body += big(f + 55, 225, "two holes", "start");
  body += big(f + 55, 400, "1 in twist", "start");
  body += big(f + 55, 580, "¼ in square", "start");
  body += size(f - 75, 104, f - 75, 660) + big(f - 100, 400, "5 in", "end");
  body += big(x + 80, 56, "Side") + big(f, 56, "Front");
  return { width: 1170, height: 800, body };
}

function forgingExercises(): Diagram {
  const W = 640;
  let body = "";
  const face = (l: number, r: number, y: number) =>
    shape(
      `M${l} ${y} L${r} ${y} L${r} ${y + 56} L${r - 50} ${y + 120} L${l} ${y + 120} Z`,
      DARK_STEEL,
      6,
    );
  // 1. taper: the underside of the taper lies on the face, under the blow
  body += face(80, 560, 430);
  const flat = (Math.atan2(17, 190) * 180) / Math.PI;
  body += at(
    500,
    446,
    flat,
    shape("M-470 -44 L-190 -44 L-190 0 L-470 0 Z", STEEL) +
      shape("M-190 -44 L0 -27 L0 -17 L-190 0 Z", HOT),
  );
  body += at(400, 397, flat * 2, hammer("flat"));
  body += arrow(428, 130, 418, 195);
  // 2. U-bend, looking at the horn from its end
  const [hx, hy] = [W + 270, 390];
  body += circle(hx, hy, 105, DARK_STEEL) + big(hx, hy + 18, "Horn");
  body += bar(`M${W + 40} ${hy - 122} L${hx - 60} ${hy - 122}`, 24, STEEL);
  body += bar(
    `M${hx - 62} ${hy - 122} L${hx} ${hy - 122} A122 122 0 0 1 ${hx + 115} ${hy - 42} L${hx + 150} ${hy + 50}`,
    24,
    HOT,
  );
  body += at(hx + 148, hy - 6, 69, hammer("flat"));
  body += curvedArrow(
    `M${hx + 320} ${hy + 10} Q${hx + 300} ${hy + 90} ${hx + 235} ${hy + 130}`,
  );
  // 3. twist: the bar stands in the vise, a wrench turns its top
  const [vx, vy] = [260, W + 440];
  body += bar(`M${vx} ${vy + 60} L${vx} ${vy - 90}`, 34, STEEL);
  body += bar(`M${vx} ${vy - 90} L${vx} ${vy - 254}`, 34, HOT);
  for (let y = vy - 226; y < vy - 96; y += 26)
    body += line(vx - 19, y + 12, vx + 19, y - 12);
  body += bar(`M${vx} ${vy - 254} L${vx} ${vy - 340}`, 34, STEEL);
  body += box(vx - 34, vy - 325, 300, 36, STEEL, 12);
  body += box(vx - 40, vy - 338, 80, 62, STEEL, 8);
  body += box(vx - 130, vy - 40, 112, 110, DARK_STEEL, 6);
  body += box(vx + 18, vy - 40, 112, 110, DARK_STEEL, 6);
  body += big(vx + 150, vy + 30, "Vise", "start");
  body += big(vx + 90, vy - 215, "Wrench", "start");
  body += curvedArrow(
    `M${vx - 50} ${vy - 424} A120 30 0 1 0 ${vx + 62} ${vy - 423}`,
  );
  // 4. L-bend: the end hangs past the edge and is driven down over it
  const [ex, ey] = [W + 330, W + 370];
  body += face(W + 60, ex, ey);
  body += dashed(
    `M${ex + 6} ${ey + 60} L${ex + 6} ${ey + 165} L${ex + 38} ${ey + 165} L${ex + 38} ${ey + 60}`,
    INK,
    4,
  );
  body += bar(`M${W + 30} ${ey - 18} L${ex - 60} ${ey - 18}`, 24, STEEL);
  body += bar(
    `M${ex - 62} ${ey - 18} L${ex - 4} ${ey - 18} Q${ex + 12} ${ey - 16} ${ex + 22} ${ey - 4} L${ex + 112} ${ey + 92}`,
    24,
    HOT,
  );
  body += at(ex + 88, ey + 40, 47, hammer("flat"));
  body += curvedArrow(
    `M${ex + 245} ${ey - 50} Q${ex + 270} ${ey + 40} ${ex + 225} ${ey + 110}`,
  );
  body += big(300, 605, "Taper") + big(W + 300, 605, "U-bend");
  body += big(260, W + 605, "Twist") + big(W + 300, W + 605, "L-bend");
  body += divider(W, 20, W, 1260) + divider(20, W, 1260, W);
  return { width: 1280, height: 1280, body };
}

/** Two bars and a rivet, cut through the middle. */
function rivetedJoint(): Diagram {
  const G = 420;
  const panel = (x: number, step: 1 | 2 | 3) => {
    let out = box(x - 170, G, 340, 80, DARK_STEEL, 6);
    // a hollow in the block keeps the first head round
    if (step > 1)
      out += shape(`M${x - 48} ${G} Q${x} ${G + 54} ${x + 48} ${G} Z`, "#fff");
    for (const [top, fill] of [
      [G - 52, STEEL],
      [G - 104, "#d3d9db"],
    ] as const)
      out += box(x - 150, top, 130, 52, fill) + box(x + 20, top, 130, 52, fill);
    if (step === 1) out += dashed(`M${x} ${G - 170} L${x} ${G - 4}`, ARROW);
    else {
      const top = step === 2 ? G - 158 : G - 106;
      out += shape(
        `M${x - 42} ${G} Q${x} ${G + 48} ${x + 42} ${G} L${x + 18} ${G} L${x + 18} ${top} L${x - 18} ${top} L${x - 18} ${G} Z`,
        MARK,
      );
      if (step === 3) {
        out += shape(
          `M${x - 46} ${top} Q${x} ${top - 64} ${x + 46} ${top} Z`,
          MARK,
        );
        out += at(x, top - 34, 0, hammer("ball", 190));
        out += arrow(x + 90, 90, x + 90, 175);
      }
    }
    return out;
  };
  let body = panel(210, 1) + panel(620, 2) + panel(1030, 3);
  const label = (x: number, a: string, b: string) =>
    big(x, 570, a, "middle", 48) + big(x, 628, b, "middle", 48);
  body += label(210, "1. Line up", "the holes");
  body += label(620, "2. Put the", "rivet through");
  body += label(1030, "3. Hammer", "a new head");
  return { width: 1240, height: 660, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "peening-a-bend-line": workHardening,
  "sheet-metal-tools": tinsmithTools,
  "tray-flat-pattern": traySketch,
  "silversmith-tools": silversmithTools,
  "pendant-and-dish-sketch": silverSketch,
  "sinking-over-a-hollow": sinking,
  "medallion-casting-sketch": castingSketch,
  "anvil-parts-and-tools": anvilAndTools,
  "wall-hook-sketch": hookSketch,
  "four-forging-moves": forgingExercises,
  "hammer-riveted-joint": rivetedJoint,
};
