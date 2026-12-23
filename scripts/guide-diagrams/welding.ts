import { ARROW, INK, line, MARK, type Diagram } from "./draw";
import {
  at,
  bar,
  big,
  box,
  circle,
  DARK_STEEL,
  divider,
  HOT,
  shape,
  STEEL,
  stroke,
} from "./shared/shop";

const GAS = "#cfe6f2";
const FLUX = "#c9b48a";
const SLAG = "#5b5148";
const LEATHER = "#b07a45";

/** The bright gap between an electrode and the pool. */
const arc = (x: number, y: number) =>
  `<path d="M${x} ${y - 34} L${x + 10} ${y - 12} L${x + 34} ${y - 18} L${x + 20} ${y + 2} L${x + 34} ${y + 20} L${x - 34} ${y + 20} L${x - 20} ${y + 2} L${x - 34} ${y - 18} L${x - 10} ${y - 12} Z" fill="${MARK}" stroke="${ARROW}" stroke-width="5" stroke-linejoin="round"/>`;

const cloud = (x: number, y: number, w: number, h: number) =>
  `<path d="M${x - w} ${y} Q${x - w} ${y - h} ${x - w * 0.4} ${y - h} Q${x} ${y - h * 1.2} ${x + w * 0.4} ${y - h} Q${x + w} ${y - h} ${x + w} ${y} Z" fill="${GAS}"/>`;

/** Base metal cut through along the weld: finished bead left, pool at x. */
function plate(x1: number, x2: number, x: number, y: number, slag: boolean) {
  let out = box(x1, y, x2 - x1, 130, STEEL);
  // the bead stands a little proud of the plate and goes down into it
  out += shape(
    `M${x1 + 40} ${y} Q${x1 + 50} ${y - 34} ${x1 + 90} ${y - 34} L${x - 60} ${y - 34} Q${x - 40} ${y - 30} ${x - 40} ${y} Q${x - 50} ${y + 60} ${x - 90} ${y + 60} L${x1 + 80} ${y + 60} Q${x1 + 44} ${y + 50} ${x1 + 40} ${y} Z`,
    DARK_STEEL,
  );
  if (slag)
    out += shape(
      `M${x1 + 40} ${y} Q${x1 + 46} ${y - 62} ${x1 + 90} ${y - 62} L${x - 90} ${y - 62} Q${x - 62} ${y - 58} ${x - 52} ${y - 32} L${x1 + 90} ${y - 34} Q${x1 + 54} ${y - 34} ${x1 + 40} ${y} Z`,
      SLAG,
    );
  out += shape(
    `M${x - 60} ${y - 30} Q${x - 20} ${y + 6} ${x + 62} ${y} Q${x + 50} ${y + 66} ${x - 10} ${y + 66} Q${x - 70} ${y + 64} ${x - 70} ${y + 20} Z`,
    HOT,
  );
  return out;
}

function shielding(): Diagram {
  const y = 470;
  let body = "";
  // stick
  let x = 330;
  body += cloud(x + 10, y, 190, 150);
  body += plate(40, 580, x, y, true);
  body += at(
    x + 14,
    y - 60,
    22,
    box(-26, -300, 52, 300, FLUX) +
      `<rect x="-11" y="-300" width="22" height="288" fill="${STEEL}" stroke="${INK}" stroke-width="4"/>`,
  );
  body += arc(x + 6, y - 22);
  body += big(310, 60, "Stick", "middle", 60);
  body += big(400, 130, "Flux", "end") + line(405, 118, 432, 150);
  body += big(110, 250, "Gas", "middle") + line(130, 268, 190, 370);
  body += big(90, 370, "Slag", "middle") + line(100, 384, 130, y - 52);
  // MIG
  x = 960;
  body += cloud(x + 10, y, 150, 130);
  body += plate(670, 1210, x, y, false);
  body += at(
    x + 14,
    y - 60,
    22,
    `<rect x="-7" y="-60" width="14" height="66" fill="#c8722c" stroke="${INK}" stroke-width="4"/>` +
      shape("M-52 -58 L-62 -150 L-62 -300 L62 -300 L62 -150 L52 -58 Z", MARK),
  );
  body += arc(x + 6, y - 22);
  body += big(940, 60, "MIG", "middle", 60);
  body += big(960, 170, "Nozzle", "end") + line(965, 160, 1000, 210);
  body += big(1128, 412, "Wire", "start", 46) + line(1120, 398, 988, 390);
  body += big(730, 300, "Gas", "middle") + line(750, 316, 850, 388);
  for (const ox of [0, 630]) {
    body += big(150 + ox, 680, "Bead") + line(150 + ox, 640, 150 + ox, y + 40);
    body += big(400 + ox, 680, "Weld pool");
    body += line(370 + ox, 640, 332 + ox, y + 45);
  }
  body += divider(625, 20, 625, 700);
  return { width: 1250, height: 715, body };
}

function processes(): Diagram {
  const [W, H] = [620, 560];
  const y = 400;
  const work = (x: number) =>
    box(x + 40, y, 540, 50, STEEL) +
    shape(
      `M${x + 230} ${y} Q${x + 290} ${y - 26} ${x + 350} ${y} Q${x + 330} ${y + 34} ${x + 290} ${y + 34} Q${x + 250} ${y + 34} ${x + 230} ${y} Z`,
      HOT,
    );
  let body = "";
  // stick: a holder grips the bare end of a coated rod
  body += cloud(294, y, 90, 80) + work(0) + arc(292, y - 38);
  body += at(
    300,
    y - 60,
    35,
    box(-14, -225, 28, 225, FLUX) +
      `<rect x="-7" y="-262" width="14" height="40" fill="${STEEL}" stroke="${INK}" stroke-width="4"/>`,
  );
  body += at(
    446,
    134,
    12,
    box(-30, -26, 60, 52, DARK_STEEL, 6) + box(26, -20, 130, 40, "#3c4447", 16),
  );
  body += big(285, 250, "Coated rod", "end") + line(290, 240, 352, 252);
  // MIG: wire comes out of the gun, gas flows around it
  body += cloud(W + 294, y, 90, 80) + work(W) + arc(W + 292, y - 38);
  body += at(
    W + 298,
    y - 60,
    30,
    `<rect x="-6" y="-40" width="12" height="44" fill="#c8722c" stroke="${INK}" stroke-width="4"/>` +
      shape("M-34 -36 L-40 -100 L-40 -170 L40 -170 L40 -100 L34 -36 Z", MARK) +
      box(-34, -290, 68, 120, "#3c4447", 14),
  );
  body +=
    big(W + 250, 210, "Wire", "end") + big(W + 250, 268, "and gas", "end");
  // TIG: a tungsten that isn't used up, with a separate filler rod
  body +=
    `<g transform="translate(0 ${H})">` +
    cloud(294, y, 90, 80) +
    work(0) +
    arc(292, y - 38);
  body += at(
    300,
    y - 58,
    25,
    `<path d="M-7 -60 L7 -60 L7 -14 L0 4 L-7 -14 Z" fill="${DARK_STEEL}" stroke="${INK}" stroke-width="4"/>` +
      shape("M-28 -50 L-34 -110 L34 -110 L28 -50 Z", "#f0c9b8") +
      box(-22, -270, 44, 160, "#3c4447", 14),
  );
  body += bar(`M60 ${y - 110} L248 ${y - 16}`, 9, "#c8722c");
  body += big(40, y - 150, "Filler rod", "start");
  body +=
    big(396, y - 52, "Tungsten", "start") + line(388, y - 68, 322, y - 86);
  body += "</g>";
  // oxy-fuel: a flame, no arc
  body += `<g transform="translate(${W} ${H})">` + work(0);
  body += at(
    300,
    y - 24,
    35,
    `<path d="M0 0 Q-34 -50 -16 -104 L16 -104 Q34 -50 0 0 Z" fill="${GAS}" stroke="#2b6cb0" stroke-width="5"/><path d="M0 -44 Q-12 -70 -9 -104 L9 -104 Q12 -70 0 -44 Z" fill="#fff" stroke="#2b6cb0" stroke-width="4"/>` +
      shape("M-12 -104 L-20 -170 L20 -170 L12 -104 Z", "#d9a441") +
      box(-14, -290, 28, 122, "#d9a441", 6),
  );
  body += bar(`M60 ${y - 110} L248 ${y - 16}`, 9, "#c8722c");
  body += big(40, y - 150, "Filler rod", "start");
  body += big(420, y - 60, "Flame", "start") + line(412, y - 74, 344, y - 74);
  body += "</g>";
  body +=
    big(W / 2, 520, "Stick", "middle", 60) +
    big(W * 1.5, 520, "MIG", "middle", 60) +
    big(W / 2, H + 520, "TIG", "middle", 60) +
    big(W * 1.5, H + 520, "Oxy-fuel", "middle", 60);
  body += divider(W, 20, W, H * 2 - 20) + divider(20, H, W * 2 - 20, H);
  return { width: W * 2, height: H * 2, body };
}

/** Someone from the front, helmet tipped up. */
function protectiveClothing(): Diagram {
  const x = 640;
  const skin = "#8a5a3c";
  let body = "";
  // boots first, so the pants come down over them
  for (const s of [-1, 1])
    body += shape(
      `M${x + s * 28} 1010 L${x + s * 112} 1010 L${x + s * 118} 1120 Q${x + s * 150} 1130 ${x + s * 152} 1165 L${x + s * 24} 1165 Z`,
      "#5a3d28",
      6,
    );
  body += shape(
    `M${x - 128} 660 L${x + 128} 660 L${x + 132} 1090 L${x + 20} 1090 L${x} 770 L${x - 20} 1090 L${x - 132} 1090 Z`,
    "#5a7698",
    6,
  );
  // arms, then the jacket, then the gloves over the cuffs
  for (const s of [-1, 1])
    body += shape(
      `M${x + s * 120} 330 Q${x + s * 200} 340 ${x + s * 214} 440 L${x + s * 232} 640 L${x + s * 160} 650 L${x + s * 128} 460 Z`,
      LEATHER,
      6,
    );
  body += shape(
    `M${x - 60} 300 L${x + 60} 300 Q${x + 150} 312 ${x + 150} 360 L${x + 144} 710 L${x - 144} 710 L${x - 150} 360 Q${x - 150} 312 ${x - 60} 300 Z`,
    LEATHER,
    6,
  );
  body += shape(
    `M${x - 58} 268 L${x + 58} 268 L${x + 66} 318 L${x - 66} 318 Z`,
    "#9a6838",
    6,
  );
  body += line(x, 318, x, 710);
  for (let y = 350; y < 700; y += 66) body += circle(x + 16, y, 8, "#eee");
  for (const s of [-1, 1])
    body += shape(
      `M${x + s * 146} 570 L${x + s * 244} 556 L${x + s * 248} 690 Q${x + s * 250} 770 ${x + s * 206} 776 Q${x + s * 166} 772 ${x + s * 168} 720 L${x + s * 140} 706 L${x + s * 146} 676 L${x + s * 158} 676 Z`,
      "#d9b26a",
      6,
    );
  // head, glasses, and the helmet tipped up above it
  body += `<ellipse cx="${x}" cy="206" rx="62" ry="76" fill="${skin}" stroke="${INK}" stroke-width="6"/>`;
  body +=
    box(x - 58, 180, 52, 36, "#eef8fb", 10) +
    box(x + 6, 180, 52, 36, "#eef8fb", 10);
  body += line(x - 8, 194, x + 8, 194);
  body += stroke(`M${x - 18} 246 Q${x} 256 ${x + 18} 246`, 5);
  body += shape(
    `M${x - 84} 168 Q${x} 118 ${x + 84} 168 L${x + 82} 146 Q${x} 96 ${x - 82} 146 Z`,
    "#59646a",
  );
  body += shape(
    `M${x - 92} 150 L${x - 84} 50 Q${x - 74} 20 ${x} 20 Q${x + 74} 20 ${x + 84} 50 L${x + 92} 150 Q${x} 118 ${x - 92} 150 Z`,
    "#3c4447",
    6,
  );
  body += box(x - 48, 48, 96, 46, "#1f5a3a", 6);
  body +=
    circle(x - 80, 156, 13, DARK_STEEL) + circle(x + 80, 156, 13, DARK_STEEL);
  const right = (ty: number, rows: string[], tx: number, py: number) => {
    rows.forEach((s, i) => (body += big(905, ty + i * 58, s, "start")));
    body += line(895, ty - 16, tx, py);
  };
  const left = (ty: number, rows: string[], tx: number, py: number) => {
    rows.forEach((s, i) => (body += big(340, ty + i * 58, s, "end")));
    body += line(350, ty - 16, tx, py);
  };
  right(90, ["Helmet"], x + 88, 78);
  left(210, ["Safety", "glasses"], x - 56, 200);
  right(380, ["Leather jacket,", "closed to the top"], x + 130, 370);
  left(620, ["Gloves over", "the cuffs"], x - 236, 640);
  right(890, ["Cotton pants,", "no cuffs"], x + 128, 880);
  left(1110, ["High leather", "boots"], x - 128, 1130);
  return { width: 1325, height: 1195, body };
}

function station(): Diagram {
  const G = 850;
  let body = line(20, G, 1330, G, `stroke-width="6"`);
  // wall with a rail for the chain
  body += `<rect x="20" y="60" width="26" height="${G - 60}" fill="#d9dcd3"/>`;
  // cylinder
  body +=
    box(90, 330, 130, G - 330, "#7fa98c", 40) + box(134, 268, 42, 66, MARK, 4);
  body +=
    box(168, 277, 22, 18, MARK) +
    circle(210, 286, 27, "#fff") +
    line(210, 286, 222, 272);
  body += bar("M46 480 L225 480", 9, STEEL);
  for (let cx = 66; cx < 225; cx += 26)
    body += `<ellipse cx="${cx}" cy="480" rx="15" ry="10" fill="none" stroke="${INK}" stroke-width="5"/>`;
  // machine with the wire spool inside
  body += box(330, 540, 260, G - 560, "#4f7f96", 12);
  body += circle(400, 610, 46, "#fff") + circle(400, 610, 16, "#c8722c");
  body +=
    circle(520, 600, 24, "#fff") +
    circle(370, G - 18, 18, INK) +
    circle(550, G - 18, 18, INK);
  // gas hose, regulator to machine
  body +=
    stroke("M236 296 Q300 300 300 420 Q300 520 352 540", 14, INK) +
    stroke("M236 296 Q300 300 300 420 Q300 520 352 540", 7, "#7fa98c");
  // table and plate
  body +=
    box(800, 520, 520, 34, DARK_STEEL) +
    box(830, 554, 30, G - 554, DARK_STEEL) +
    box(1260, 554, 30, G - 554, DARK_STEEL);
  body += box(745, 494, 400, 26, STEEL);
  // work lead: machine to the clamp on the plate
  const lead = (d: string) => stroke(d, 13, INK);
  body += lead("M590 740 Q700 840 745 700 Q760 610 728 508");
  // clamp jaws grip the plate where it hangs past the table
  const jaws = "M784 488 L726 474 L726 538 L784 526";
  body += stroke(jaws, 19) + stroke(jaws, 10, MARK);
  // the gun hangs on a hook on the machine, its lead looped below it
  body += lead("M590 690 Q690 740 700 660 Q704 620 690 596");
  body += stroke("M592 590 L652 590 L652 566", 9);
  body += at(
    660,
    558,
    35,
    box(-20, -20, 74, 40, "#3c4447", 12) +
      shape("M-20 -12 L-52 -14 L-74 -10 L-74 10 L-52 14 L-20 12 Z", MARK) +
      stroke("M8 20 L2 40", 9),
  );
  body += big(265, 170, "Regulator", "start") + line(300, 190, 226, 262);
  body += big(125, 170, "Gas") + line(112, 188, 118, 350);
  body += big(330, 485, "Chain", "start") + line(322, 472, 234, 480);
  body += big(625, 460, "MIG gun") + line(640, 476, 652, 530);
  body +=
    big(1010, 330, "Work clamp") +
    big(1010, 388, "on clean metal") +
    line(890, 404, 782, 476);
  return { width: 1350, height: 900, body };
}

function beads(): Diagram {
  const W = 420;
  const G = 330;
  let body = "";
  // low on top, and melted a little way into the plate below
  const mound = (x: number, y: number, w: number, h: number, fill: string) =>
    shape(
      `M${x - w} ${y} Q${x} ${y - 2 * h} ${x + w} ${y} Q${x} ${y + 36} ${x - w} ${y} Z`,
      fill,
    );
  const panel = (
    i: number,
    centers: number[],
    label: string,
    note: string,
    piled = false,
  ) => {
    const ox = i * W;
    let out = box(ox + 30, G, W - 60, 70, STEEL);
    // later beads lie over the edge of earlier ones
    centers.forEach((c, k) => {
      out += mound(
        ox + c,
        G,
        42,
        piled ? 26 + k * 34 : 24,
        k % 2 ? "#c3cacc" : DARK_STEEL,
      );
    });
    // from above: ripples show the direction of travel
    const top = 560;
    out += box(ox + 30, top, W - 60, 300, STEEL);
    centers.forEach((c, k) => {
      out += `<rect x="${ox + c - 42}" y="${top + 20}" width="84" height="260" rx="40" fill="${k % 2 ? "#c3cacc" : DARK_STEEL}" stroke="${INK}" stroke-width="5"/>`;
      for (let y = top + 70; y < top + 270; y += 26)
        out += stroke(
          `M${ox + c - 32} ${y} Q${ox + c} ${y + 22} ${ox + c + 32} ${y}`,
          3,
        );
    });
    return (
      out +
      big(ox + W / 2, 66, label, "middle", 58) +
      big(ox + W / 2, 470, note, "middle", 46)
    );
  };
  body += panel(0, [126, 182, 238, 294], "Good", "Even, no gaps");
  body += panel(1, [92, 210, 328], "Gaps", "Too far apart");
  body += panel(2, [186, 210, 234], "Piled up", "Too close", true);
  body += divider(W, 20, W, 880) + divider(2 * W, 20, 2 * W, 880);
  return { width: 3 * W, height: 890, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "weld-pool-shielding": shielding,
  "four-welding-processes": processes,
  "welding-clothing-front": protectiveClothing,
  "mig-station-layout": station,
  "practice-bead-spacing": beads,
};
