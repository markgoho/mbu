import { INK, LINE, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import {
  arrow,
  big,
  box,
  circle,
  shape,
  STEEL,
  stroke,
  WOOD,
} from "./shared/shop";
import { plain, weave } from "./shared/weave";

const WARP = "#d9b77c";
const WEFT = "#6f93b5";
const LILAC = "#8d6bb0";

const strand = (d: string, width: number, fill: string) =>
  stroke(d, width + 7) + stroke(d, width, fill);

function cardboardLoom(): Diagram {
  const n = 9;
  const x = (i: number) => 330 + i * 62;
  const [top, bottom] = [100, 900];
  const notches = (y: number, up: 1 | -1) =>
    Array.from({ length: n }, (_, i) =>
      shape(
        `M${x(i) - 13} ${y} L${x(i)} ${y + 34 * up} L${x(i) + 13} ${y}`,
        "#fff",
      ),
    ).join("");
  const rows = 7;
  const y = (r: number) => 800 - r * 42;
  let weft = `M${x(0) - 80} ${y(0)} `;
  for (let r = 0; r < rows; r++) {
    const right = r % 2 === 0;
    weft += `L${right ? x(n - 1) + 20 : x(0) - 20} ${y(r)} `;
    if (r < rows - 1) {
      const e = right ? x(n - 1) + 20 : x(0) - 20;
      weft += `C${e + (right ? 34 : -34)} ${y(r)} ${e + (right ? 34 : -34)} ${y(r + 1)} ${e} ${y(r + 1)} `;
    }
  }
  const over = Array.from({ length: rows * n }, (_, k) => {
    const [r, i] = [Math.floor(k / n), k % n];
    return plain(r, i)
      ? ""
      : strand(`M${x(i)} ${y(r) - 13} V${y(r) + 13}`, 12, WARP).replaceAll(
          'stroke-linecap="round"',
          'stroke-linecap="butt"',
        );
  }).join("");
  const needle = `<g transform="translate(${x(n - 1) + 20} ${y(rows - 1)})">${shape("M0 -10 H110 L150 0 L110 10 H0 Z", STEEL)}</g>`;
  const body =
    box(270, top, 616, bottom - top, "#c9a878", 6) +
    notches(top, 1) +
    notches(bottom, -1) +
    Array.from({ length: n }, (_, i) =>
      strand(`M${x(i)} ${top + 30} V${bottom - 30}`, 12, WARP),
    ).join("") +
    strand(weft, 20, WEFT) +
    over +
    needle +
    label(200, 330, "Warp", 60, "end", 700) +
    label(200, 392, "stays tight", 48, "end") +
    pointer(210, 312, x(0), 312) +
    label(200, 640, "Weft", 60, "end", 700) +
    label(200, 702, "over, under", 48, "end") +
    pointer(210, 622, x(0) - 32, 652) +
    label(578, 62, "Notches in cardboard", 54);
  return {
    width: 1170,
    height: 940,
    body: `<g transform="translate(100 0)">${body}</g>`,
  };
}

/** Three fibers as a microscope shows them. Shapes only, not to scale. */
function fibers(): Diagram {
  // Cotton: a flat ribbon that twists. One edge crosses over at each turn.
  const [cx, turns, high] = [260, 3, 440];
  const edge = (t: number, side: 1 | -1): [number, number] => [
    cx + side * 52 * Math.cos(t * turns * Math.PI) + 14 * Math.sin(t * 9),
    60 + high * t,
  ];
  let cotton = "";
  for (let i = 0; i < turns + 1; i++) {
    const from = Math.max(0, (i - 0.5) / turns);
    const to = Math.min(1, (i + 0.5) / turns);
    const side = (s: 1 | -1) =>
      Array.from({ length: 21 }, (_, k) =>
        edge(from + ((to - from) * k) / 20, s),
      );
    const all = [...side(1), ...side(-1).reverse()];
    cotton += `<path d="M${all.map(p => p.map(n => n.toFixed(1)).join(" ")).join(" L")} Z" fill="${i % 2 ? "#d9cfae" : "#f6f1de"}"/>`;
  }
  // The two edges run the whole length, so the ribbon reads as one strip.
  for (const s of [1, -1] as const)
    cotton += stroke(
      `M${Array.from({ length: 81 }, (_, k) =>
        edge(k / 80, s)
          .map(n => n.toFixed(1))
          .join(" "),
      ).join(" L")}`,
      5,
    );
  cotton += stroke(`M${edge(0, 1).join(" ")} L${edge(0, -1).join(" ")}`, 5);
  cotton += stroke(`M${edge(1, 1).join(" ")} L${edge(1, -1).join(" ")}`, 5);
  // Wool: overlapping scales like roof tiles.
  const wool = Array.from({ length: 8 }, (_, i) => {
    const y = 445 - i * 55;
    return shape(
      `M740 ${y + 60} V${y + 16} Q768 ${y - 14} 795 ${y + 10} Q826 ${y - 16} 860 ${y + 14} V${y + 60} Z`,
      i % 2 ? "#e3cfae" : "#eedfc4",
    );
  }).join("");
  const polyester = [1255, 1345]
    .map(
      x =>
        box(x - 28, 60, 56, 440, "#c9dbe6", 6) +
        stroke(`M${x - 10} 74 V486`, 6, "#fff"),
    )
    .join("");
  const body =
    cotton +
    wool +
    polyester +
    big(260, 590, "Cotton", "middle", 60) +
    label(260, 652, "twisted ribbon", 50) +
    big(800, 590, "Wool", "middle", 60) +
    label(800, 652, "scales", 50) +
    big(1300, 590, "Polyester", "middle", 60) +
    label(1300, 652, "smooth, even rods", 50) +
    stroke("M530 40 V670 M1060 40 V670", 4, LINE);
  return { width: 1560, height: 690, body };
}

/** Side view of a loom. The weaver sits at the left. */
function loomSide(): Diagram {
  const [cloth, back] = [330, 1240];
  const [h1, h2] = [780, 900];
  const mid = 430;
  const [up, down] = [330, 530];
  const thread = (d: string) => stroke(d, 8, "#a97b43");
  const heddle = (x: number, eye: number) =>
    box(x - 26, eye - 210, 52, 26, WOOD) +
    box(x - 26, eye + 184, 52, 26, WOOD) +
    stroke(
      `M${x} ${eye - 184} V${eye - 16} M${x} ${eye + 16} V${eye + 184}`,
      6,
    ) +
    `<ellipse cx="${x}" cy="${eye}" rx="9" ry="17" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  const body =
    circle(back + 60, mid + 60, 66, WOOD) +
    circle(back + 60, mid + 60, 42, "#d9b77c") +
    circle(130, mid + 60, 66, WOOD) +
    circle(130, mid + 60, 46, WEFT) +
    stroke(`M130 ${mid + 14} L${cloth} ${mid}`, 14, WEFT) +
    stroke(`M130 ${mid + 14} L${cloth + 60} ${mid}`, 16, WEFT) +
    heddle(h1, up) +
    heddle(h2, down) +
    thread(`M${cloth + 60} ${mid} L${h1} ${up} L${back + 60} ${mid + 18}`) +
    thread(`M${cloth + 60} ${mid} L${h2} ${down} L${back + 60} ${mid + 18}`) +
    shape(`M590 ${mid + 4} q50 -34 100 0 q-50 34 -100 0 Z`, "#c8553d") +
    label(1140, 330, "Warp", 56, "start", 700) +
    pointer(1200, 348, 1140, 424) +
    label(130, 340, "Cloth", 56, "middle", 700) +
    label(860, 90, "Harnesses", 56, "middle", 700) +
    label(1010, 660, "Heddle", 56, "start", 700) +
    pointer(1000, 642, 906, 610) +
    label(560, 300, "Shed", 56, "middle", 700) +
    pointer(570, 316, 612, 400) +
    label(560, 640, "Weft goes", 52) +
    label(560, 698, "through here", 52) +
    pointer(600, 590, 636, 450) +
    label(1300, 620, "Warp", 50) +
    label(1300, 675, "beam", 50);
  return { width: 1420, height: 800, body };
}

function waterTest(): Diagram {
  const cloth = (x: number, fill: string) =>
    Array.from({ length: 11 }, (_, i) =>
      circle(x - 250 + i * 50, 330, 24, fill),
    ).join("");
  const wet = "#5f88a3";
  const dry = "#d9b77c";
  const body =
    cloth(330, dry) +
    Array.from({ length: 7 }, (_, i) =>
      circle(180 + i * 50, 330, 24, wet),
    ).join("") +
    shape("M190 304 Q330 262 470 304 Z", "#a9d3ea") +
    arrow(330, 372, 330, 440) +
    arrow(250, 372, 190, 425) +
    arrow(410, 372, 470, 425) +
    cloth(1000, dry) +
    shape(
      "M955 304 C880 280 880 160 1000 160 C1120 160 1120 280 1045 304 Z",
      "#a9d3ea",
    ) +
    stroke("M945 215 Q960 188 990 184", 9, "#fff") +
    big(330, 540, "Untreated", "middle", 60) +
    label(330, 604, "water soaks in", 50) +
    big(1000, 540, "Treated", "middle", 60) +
    label(1000, 604, "water beads up", 50) +
    label(330, 110, "Side view of the cloth", 50) +
    stroke("M665 40 V620", 4, LINE);
  return { width: 1330, height: 640, body };
}

/** Knit face: each new loop comes up through the loop below it. */
function knit(x0: number, y0: number, wales: number, courses: number): string {
  const [w, h, b, a] = [86, 74, 62, 27];
  const at = (t: number, k: number) =>
    [
      x0 + (t / (2 * Math.PI)) * w + a * Math.sin(2 * t),
      y0 - k * h - b * Math.cos(t),
    ]
      .map(n => n.toFixed(1))
      .join(" ");
  const piece = (k: number, from: number, to: number) => {
    let d = "";
    for (let t = from; t <= to + 1e-6; t += (to - from) / 30)
      d += `${d ? "L" : "M"}${at(t, k)} `;
    return d;
  };
  const colors = ["#e9b949", "#e0933c"];
  const butt = (s: string) =>
    s.replaceAll('stroke-linecap="round"', 'stroke-linecap="butt"');
  const [head, split] = [2 * Math.PI, 1.95];
  const sinkers = (k: number) =>
    Array.from({ length: wales + 1 }, (_, i) =>
      butt(
        strand(
          piece(k, (i - 1) * head + split - 0.12, i * head - split + 0.12),
          17,
          colors[k % 2]!,
        ),
      ),
    ).join("");
  const loops = (k: number) =>
    Array.from({ length: wales }, (_, i) =>
      butt(
        strand(
          piece(k, i * head - split, i * head + split),
          17,
          colors[k % 2]!,
        ),
      ),
    ).join("");
  let out = sinkers(0);
  for (let k = 0; k < courses; k++)
    out += (k + 1 < courses ? sinkers(k + 1) : "") + loops(k);
  return out;
}

function structures(): Diagram {
  // A fixed scatter, so the picture is the same every time.
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const felt = Array.from({ length: 95 }, () => {
    const [x, y, a] = [
      1090 + random() * 370,
      60 + random() * 380,
      random() * 6.3,
    ];
    const [dx, dy] = [Math.cos(a) * 75, Math.sin(a) * 75];
    const bend = (random() - 0.5) * 90;
    return strand(
      `M${(x - dx).toFixed(0)} ${(y - dy).toFixed(0)} Q${(x + bend).toFixed(0)} ${(y - bend).toFixed(0)} ${(x + dx).toFixed(0)} ${(y + dy).toFixed(0)}`,
      6,
      random() > 0.5 ? LILAC : "#c3aad8",
    );
  }).join("");
  const body =
    weave({
      x: 70,
      y: 65,
      stakes: 8,
      gap: 50,
      width: 30,
      rows: 8,
      rowGap: 50,
      rowWidth: 30,
      over: plain,
      stakeFill: WARP,
      rowFill: WEFT,
      tail: 22,
    }) +
    `<defs><clipPath id="knit"><rect x="550" y="40" width="440" height="420"/></clipPath><clipPath id="felt"><rect x="1075" y="40" width="430" height="420"/></clipPath></defs>` +
    `<g clip-path="url(#knit)">${knit(545, 480, 7, 8)}</g>` +
    `<g clip-path="url(#felt)">${felt}</g>` +
    big(260, 550, "Woven", "middle", 60) +
    label(260, 612, "over and under", 50) +
    big(770, 550, "Knitted", "middle", 60) +
    label(770, 612, "loops in loops", 50) +
    big(1290, 550, "Nonwoven", "middle", 60) +
    label(1290, 612, "tangled fibers", 50);
  return { width: 1540, height: 640, body };
}

export const diagrams = {
  "cardboard-loom-warp-weft": cardboardLoom,
  "fibers-under-a-microscope": fibers,
  "loom-parts-side-view": loomSide,
  "water-soaks-or-beads": waterTest,
  "woven-knit-nonwoven": structures,
};
