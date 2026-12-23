import { ARROW, INK, line, type Diagram } from "./draw";
import {
  arrow,
  at,
  bar,
  big,
  box,
  dashed,
  divider,
  PALE_WOOD,
  shape,
  STEEL,
  stroke,
} from "./shared/shop";

const CHIP = "#d8b87c";

/** End view of the wood: two cuts lean opposite ways and meet at one point. */
function vCut(): Diagram {
  const W = 480;
  const [top, low, half] = [400, 550, 95];
  const lean = (Math.atan2(half, low - top) * 180) / Math.PI;
  // a blade cut across, its edge at (0, 0) and its spine straight up
  const blade = shape(
    "M0 0 L15 -70 L18 -300 Q0 -314 -18 -300 L-15 -70 Z",
    STEEL,
  );
  const wood = (surface: string) =>
    shape(`M40 ${top} ${surface} L440 ${top} L440 700 L40 700 Z`, PALE_WOOD, 6);
  let body = wood("") + dashed(`M240 ${low} L${240 + half} ${top}`, INK);
  body +=
    at(240, low, -lean, blade) + at(240, low, -lean, arrow(70, -300, 70, -200));
  body += at(
    W,
    0,
    0,
    wood("") +
      stroke(`M${240 - half} ${top} L240 ${low}`, 7) +
      at(240, low, lean, blade + arrow(-70, -300, -70, -200)),
  );
  body += at(
    2 * W,
    0,
    0,
    wood(`L${240 - half} ${top} L240 ${low} L${240 + half} ${top}`) +
      shape(`M${240 - half} 180 L${240 + half} 180 L240 330 Z`, CHIP) +
      arrow(400, 310, 400, 210),
  );
  body += big(240, 66, "1. First cut", "middle", 54);
  body += big(W + 240, 66, "2. Second cut", "middle", 54);
  body += big(2 * W + 240, 66, "3. Lift out", "middle", 54);
  body += divider(W, 30, W, 690) + divider(2 * W, 30, 2 * W, 690);
  return { width: 3 * W, height: 725, body };
}

/** Looking along the blade from its tip, with its edge to the right. */
function sharpeningAngle(): Diagram {
  const bevel = 14;
  const run = 110;
  const rise = run * Math.tan((bevel * Math.PI) / 180);
  // edge at (0, 0); each bevel is `bevel` degrees off the center line
  const blade = shape(
    `M0 0 L${-run} ${-rise} L-400 ${-rise - 5} Q-420 0 -400 ${rise + 5} L${-run} ${rise} Z`,
    STEEL,
  );
  const panel = (oy: number, turn: number, label: string, good: boolean) => {
    const y = oy + 270;
    // below the bevel angle the blade rests on its spine's lower corner
    const lift = Math.max(
      0,
      ...[
        [-run, rise],
        [-400, rise + 5],
      ].map(([px, py]) => {
        const t = (turn * Math.PI) / 180;
        return px! * Math.sin(t) + py! * Math.cos(t);
      }),
    );
    let out = box(60, y, 620, 70, "#8fa9b5", 4);
    out += at(560, y - 3 - lift, turn, blade);
    out += good
      ? stroke(`M745 ${oy + 200} l28 34 l62 -84`, 17, "#3d7a4a")
      : stroke(`M750 ${oy + 145} l80 80 m0 -80 l-80 80`, 17, ARROW);
    return out + big(870, oy + 208, label, "start", 54);
  };
  let body = panel(0, bevel, "Bevel flat", true);
  body += panel(330, 28, "Too steep", false);
  body += panel(660, 0, "Too flat", false);
  body += big(330, 66, "Spine") + line(280, 82, 185, 160);
  body += big(610, 170, "Edge") + line(604, 188, 566, 256);
  body += big(370, 322, "Stone", "middle", 48);
  body += divider(40, 362, 1140, 362) + divider(40, 692, 1140, 692);
  return { width: 1180, height: 1020, body };
}

function chipTriangle(): Diagram {
  const [W, H] = [580, 540];
  const corners = [
    [290, 85],
    [450, 362],
    [130, 362],
  ] as const;
  const edge = (i: number) => [corners[i]!, corners[(i + 1) % 3]!] as const;
  const path = (i: number) => {
    const [a, b] = edge(i);
    return `M${a.join(" ")} L${b.join(" ")}`;
  };
  let body = "";
  for (let i = 0; i < 3; i++) {
    let panel = box(40, 30, W - 80, 410, PALE_WOOD, 6);
    for (let k = 0; k < 3; k++)
      panel += k < i ? stroke(path(k), 8) : dashed(path(k), INK, 4);
    // this step's cut, with an arrow beside it
    const [a, b] = edge(i);
    const [ux, uy] = [(b[0] - a[0]) / 320, (b[1] - a[1]) / 320];
    const [nx, ny] = [uy * 42, -ux * 42];
    panel += stroke(path(i), 16, ARROW);
    panel += arrow(
      a[0] + ux * 80 + nx,
      a[1] + uy * 80 + ny,
      b[0] - ux * 90 + nx,
      b[1] - uy * 90 + ny,
    );
    body += at((i % 2) * W, Math.floor(i / 2) * H, 0, panel);
    body += big(
      ((i % 2) + 0.5) * W,
      Math.floor(i / 2) * H + 505,
      `Cut ${i + 1}`,
      "middle",
      56,
    );
  }
  // sliced through the wood: the walls slope in to one low point
  const side =
    shape(
      "M40 260 L140 260 L290 370 L440 260 L540 260 L540 440 L40 440 Z",
      PALE_WOOD,
      6,
    ) +
    shape("M140 100 L440 100 L290 210 Z", CHIP) +
    big(290, 150, "Chip", "middle", 46) +
    arrow(490, 220, 490, 120);
  body += at(W, H, 0, side) + big(W * 1.5, H + 505, "Side view", "middle", 56);
  body += divider(W, 20, W, 2 * H - 20) + divider(20, H, 2 * W - 20, H);
  return { width: 2 * W, height: 2 * H, body };
}

/** Skin sliced through, with a splinter lying at a slant just under it. */
function splinter(): Diagram {
  const y = 390;
  const tilt = -24;
  let body = `<rect x="40" y="${y}" width="1080" height="220" fill="#e9b793"/>`;
  // the splinter's center line crosses the skin at (430, y)
  body += at(
    430,
    y,
    tilt,
    shape("M-230 0 L-150 -9 L95 -9 L95 9 L-150 9 Z", "#a9713f"),
  );
  body += line(40, y, 408, y, `stroke-width="6"`);
  body += line(452, y, 1120, y, `stroke-width="6"`);
  // the tweezers' tips close on the end that sticks out
  body += at(
    430,
    y,
    tilt,
    bar("M50 -14 Q250 -100 560 -26", 13, STEEL) +
      bar("M50 14 Q250 100 560 26", 13, STEEL) +
      box(540, -38, 70, 76, STEEL, 10) +
      arrow(180, 0, 390, 0),
  );
  body += big(400, 560, "Splinter", "start") + line(392, 544, 320, y + 62);
  body += big(1090, 330, "Tweezers", "end") + line(960, 286, 890, 232);
  body += big(60, 360, "Skin", "start");
  body +=
    big(330, 200, "Pull along", "middle") +
    big(330, 256, "its own line", "middle");
  return { width: 1160, height: 640, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "v-cut-two-angles": vCut,
  "knife-bevel-on-stone": sharpeningAngle,
  "triangle-chip-three-cuts": chipTriangle,
  "splinter-pull-direction": splinter,
};
