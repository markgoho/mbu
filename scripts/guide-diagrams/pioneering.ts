import { INK, LINE, text, type Diagram } from "./draw";
import { arrow, label, pointer, rope, type Point } from "./shared/figure";

const WOOD = "#d9b98a";
const CORD = "#a8642a";
const SOIL = "#e6dfcd";
const LEAN = (20 * Math.PI) / 180;

/** A point on a stake, `up` px along it from the ground. The load is right. */
const on = (x: number, ground: number, up: number): Point => [
  x - Math.sin(LEAN) * up,
  ground - Math.cos(LEAN) * up,
];

const stake = (x: number, ground: number, above: number, below: number) => {
  const [tx, ty] = on(x, ground, above);
  const [bx, by] = on(x, ground, -below);
  return `<path d="M${tx} ${ty} L${bx} ${by}" stroke="${INK}" stroke-width="42"/><path d="M${tx} ${ty + 5} L${bx} ${by - 5}" stroke="${WOOD}" stroke-width="33"/>`;
};

/** Two strands twisted around each other from a to b. */
function twist(a: Point, b: Point): string {
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [(b[0] - a[0]) / length, (b[1] - a[1]) / length];
  const strand = (phase: number) =>
    Array.from({ length: 61 }, (_, i) => {
      const t = i / 60;
      const off = 9 * Math.sin(t * Math.round(length / 34) * Math.PI + phase);
      return `${i ? "L" : "M"}${(a[0] + ux * t * length - uy * off).toFixed(1)} ${(a[1] + uy * t * length + ux * off).toFixed(1)}`;
    }).join(" ");
  return [0, Math.PI].map(p => rope(strand(p), CORD, 7)).join("");
}

/** A turn of rope around a stake. */
const band = (p: Point) =>
  `<path d="M${p[0] - 22} ${p[1] - 8} L${p[0] + 22} ${p[1] + 8} M${p[0] - 22} ${p[1] + 2} L${p[0] + 22} ${p[1] + 18}" stroke="${CORD}" stroke-width="8" stroke-linecap="round"/>`;

/** The small stick that twists the rope, pushed into the ground. */
const stick = (p: Point, ground: number) =>
  `<path d="M${p[0] + 6} ${p[1] - 34} L${p[0] - 6} ${ground + 34}" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M${p[0] + 6} ${p[1] - 34} L${p[0] - 6} ${ground + 34}" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`;

const mid = (a: Point, b: Point): Point => [
  (a[0] + b[0]) / 2,
  (a[1] + b[1]) / 2,
];

const soil = (width: number, y: number, depth: number) =>
  `<rect x="0" y="${y}" width="${width}" height="${depth}" fill="${SOIL}"/><path d="M0 ${y} H${width}" stroke="${INK}" stroke-width="5"/>`;

const end = (x: number, y: number) =>
  `<circle cx="${x}" cy="${y}" r="20" fill="${WOOD}" stroke="${INK}" stroke-width="5"/>`;

const span = (x1: number, x2: number, y: number, s: string) =>
  `<path d="M${x1} ${y - 18} V${y + 18} M${x2} ${y - 18} V${y + 18} M${x1} ${y} H${x2}" stroke="${INK}" stroke-width="4"/>` +
  label((x1 + x2) / 2, y + 62, s, 50);

/** A twisted loop between two sets of stakes, from above. */
const loop = (front: Point[], back: Point[]) => {
  const m: Point = [(front[0][0] + back[0][0]) / 2, 0];
  const y = (p: Point[]) => [p[0][1], p.at(-1)![1]];
  const [f1, f2] = y(front);
  const [b1, b2] = y(back);
  const cy = (f1 + f2) / 2;
  const [fx, bx] = [front[0][0], back[0][0]];
  return (
    rope(
      `M${m[0] + 40} ${cy} L${fx} ${f1 - 27} A27 27 0 0 1 ${fx + 27} ${f1} L${fx + 27} ${f2} A27 27 0 0 1 ${fx} ${f2 + 27} Z`,
      CORD,
      7,
    ) +
    rope(
      `M${m[0] - 40} ${cy} L${bx} ${b1 - 27} A27 27 0 0 0 ${bx - 27} ${b1} L${bx - 27} ${b2} A27 27 0 0 0 ${bx} ${b2 + 27} Z`,
      CORD,
      7,
    ) +
    twist([m[0] + 42, cy], [m[0] - 42, cy])
  );
};

function threeTwoOne(): Diagram {
  // 12 px to an inch: 24 in between three and two, 12 in between two and one
  const g = 420;
  const [x3, x2, x1] = [820, 532, 388];
  const tie = (from: number, to: number) => {
    const a = on(from, g, 165);
    const b = on(to, g, 32);
    return { a, b, m: mid(a, b) };
  };
  const [front, back] = [tie(x3, x2), tie(x2, x1)];
  const low = on(x3, g, 22);
  const cy = 960;
  const three: Point[] = [
    [x3, cy - 62],
    [x3, cy],
    [x3, cy + 62],
  ];
  const two: Point[] = [
    [x2, cy - 31],
    [x2, cy + 31],
  ];
  const one: Point[] = [[x1, cy]];
  const body =
    soil(1240, g, 230) +
    stake(x1, g, 205, 205) +
    stake(x2, g, 205, 205) +
    stake(x3, g, 205, 205) +
    twist(front.a, front.b) +
    twist(back.a, back.b) +
    band(front.a) +
    band(front.b) +
    band(back.a) +
    band(back.b) +
    stick(front.m, g) +
    stick(back.m, g) +
    rope(`M${low[0] - 20} ${low[1]} L${low[0] + 22} ${low[1]} L1130 330`) +
    arrow("M1010 290 L1150 243") +
    label(1080, 215, "Load", 54, "middle", 700) +
    label(24, 70, "Side", 54, "start", 700) +
    label(640, 170, "Top", 50) +
    pointer(690, 172, front.a[0] - 14, front.a[1] - 12) +
    label(690, 545, "Bottom", 50) +
    pointer(640, 500, front.b[0] + 12, front.b[1] + 18) +
    `<path d="M0 700 H1240" stroke="${LINE}" stroke-width="3"/>` +
    label(24, 770, "From above", 54, "start", 700) +
    rope(
      `M1130 ${cy} L${x3} ${cy - 92} A30 30 0 0 0 ${x3 - 30} ${cy - 62} L${x3 - 30} ${cy + 62} A30 30 0 0 0 ${x3} ${cy + 92} Z`,
    ) +
    rope(`M1130 ${cy} L1230 ${cy}`) +
    loop(three, two) +
    loop(two, one) +
    [...three, ...two, ...one].map(p => end(...p)).join("") +
    span(x2, x3, 1100, "24 in") +
    span(x1, x2, 1100, "12 in");
  return { width: 1240, height: 1190, body };
}

function logAndStake(): Diagram {
  const g = 420;
  const [front, rear] = [720, 432];
  const a = on(front, g, 165);
  const b = on(rear, g, 32);
  const m = mid(a, b);
  const log: Point = [668, g - 30];
  const rows = [800, 900, 1020, 1120];
  const body =
    soil(1240, g, 230) +
    stake(rear, g, 205, 205) +
    twist(a, b) +
    band(b) +
    rope(
      `M1130 345 L${log[0]} ${log[1] - 36} A36 36 0 0 0 ${log[0]} ${log[1] + 30} L1130 345`,
    ) +
    `<circle cx="${log[0]}" cy="${log[1]}" r="30" fill="${WOOD}" stroke="${INK}" stroke-width="6"/><circle cx="${log[0]}" cy="${log[1]}" r="15" fill="none" stroke="${INK}" stroke-width="3"/>` +
    stake(front, g, 205, 205) +
    band(a) +
    stick(m, g) +
    arrow("M1010 290 L1150 252") +
    label(1080, 225, "Load", 54, "middle", 700) +
    label(24, 70, "Side", 54, "start", 700) +
    label(580, 545, "Log", 50) +
    pointer(600, 500, log[0] - 8, log[1] + 12) +
    `<path d="M0 670 H1240" stroke="${LINE}" stroke-width="3"/>` +
    label(24, 740, "From above", 54, "start", 700) +
    rope(`M1000 960 L${log[0]} 935 M1000 960 L${log[0]} 985`) +
    `<rect x="${log[0] - 28}" y="740" width="56" height="440" rx="12" fill="${WOOD}" stroke="${INK}" stroke-width="6"/>` +
    rope(
      `M${log[0] - 30} 935 L${log[0] + 32} 936 M${log[0] - 30} 985 L${log[0] + 32} 984`,
    ) +
    rope("M1036 960 L1200 960") +
    `<circle cx="1016" cy="960" r="20" fill="none" stroke="${INK}" stroke-width="10"/>` +
    rows
      .map(y => {
        const f: Point = [front, y];
        const r: Point = [rear, y];
        return (
          rope(
            `M${front + 8} ${y - 26} A26 26 0 0 1 ${front + 8} ${y + 26} L${front - 20} ${y + 8} M${front + 8} ${y - 26} L${front - 20} ${y - 8}`,
            CORD,
            7,
          ) +
          rope(
            `M${rear - 4} ${y - 26} A26 26 0 0 0 ${rear - 4} ${y + 26} L${rear + 40} ${y} Z`,
            CORD,
            7,
          ) +
          twist([front - 22, y], [rear + 40, y]) +
          end(...f) +
          end(...r)
        );
      })
      .join("") +
    span(rear, front, 1215, "24 in");
  return { width: 1240, height: 1300, body };
}

function trestle(): Diagram {
  const pole = (a: Point, b: Point, w = 34) =>
    `<path d="M${a} L${b}" stroke="${INK}" stroke-width="${w + 9}" stroke-linecap="round"/><path d="M${a} L${b}" stroke="${WOOD}" stroke-width="${w}" stroke-linecap="round"/>`;
  // wraps across the front pole, on both sides of the pole behind it
  const square = (x: number, y: number, turn = 0) =>
    `<g transform="translate(${x} ${y}) rotate(${turn})" stroke="${CORD}" stroke-width="7" stroke-linecap="round">${[
      -44, -34, -24, 24, 34, 44,
    ]
      .map(d => `<path d="M${d} -22 V22"/>`)
      .join("")}</g>`;
  const cross = (x: number, y: number) =>
    `<g transform="translate(${x} ${y})" stroke="${CORD}" stroke-width="7" stroke-linecap="round">${[
      -11, 0, 11,
    ]
      .map(d => `<path d="M${d} -36 V36 M-40 ${d} H40"/>`)
      .join("")}</g>`;
  const leg = (y: number, side: number) =>
    640 + side * (250 + (y - 150) * 0.09);
  const [top, bottom, foot] = [260, 850, 990];
  const [bt, bb] = [395, 725];
  const slope = (Math.atan2(bb - bt, leg(bb, 1) - leg(bt, -1)) * 180) / Math.PI;
  const brace = (s: number) => {
    const [a, b]: Point[] = [
      [leg(bt, -s), bt],
      [leg(bb, s), bb],
    ];
    const [dx, dy] = [(b[0] - a[0]) * 0.13, (b[1] - a[1]) * 0.13];
    return pole([a[0] - dx, a[1] - dy], [b[0] + dx, b[1] + dy]);
  };
  const body =
    `<rect x="0" y="${foot}" width="1310" height="70" fill="${SOIL}"/><path d="M0 ${foot} H1310" stroke="${INK}" stroke-width="5"/>` +
    // the braces go on the back of the legs, but one end goes on the front
    brace(1) +
    brace(-1) +
    [-1, 1]
      .map(s => pole([leg(150, s), 150], [leg(foot - 20, s), foot - 20], 40))
      .join("") +
    `<clipPath id="front-end"><rect x="${leg(bt, 1) - 60}" y="${bt - 120}" width="260" height="200"/></clipPath><g clip-path="url(#front-end)">${brace(-1)}</g>` +
    pole([leg(top, -1) - 90, top], [leg(top, 1) + 90, top]) +
    pole([leg(bottom, -1) - 90, bottom], [leg(bottom, 1) + 90, bottom]) +
    [-1, 1]
      .map(
        s =>
          square(leg(top, s), top) +
          square(leg(bottom, s), bottom) +
          square(leg(bt, s), bt, s === 1 ? -slope : 85) +
          square(leg(bb, s), bb, s === 1 ? 85 : 95),
      )
      .join("") +
    cross(640, (bt + bb) / 2) +
    arrow(`M${leg(150, -1)} 20 V115`) +
    arrow(`M${leg(150, 1)} 20 V115`) +
    label(640, 90, "Load", 50, "middle", 700) +
    arrow("M60 330 H255") +
    label(20, 440, "Sideways", 50, "start") +
    label(20, 498, "push", 50, "start") +
    label(640, 430, "X brace", 50) +
    label(1100, 480, "Square", 50, "start") +
    label(1100, 538, "lashings", 50, "start") +
    pointer(1140, 430, leg(top, 1) + 40, top + 18) +
    label(640, 720, "Diagonal lashing", 50) +
    pointer(640, 675, 640, 600);
  return { width: 1310, height: 1060, body };
}

function ropeTwist(): Diagram {
  // Vertical, so that S-twist leans like \ and Z-twist leans like /
  const [top, bottom] = [170, 900];
  const colors = ["#dba35a", "#8fae8b", "#8db1cf"];
  const strandTube = (cx: number, w: number, fill: string, id: string) =>
    `<clipPath id="${id}"><rect x="${cx - w / 2}" y="${top}" width="${w}" height="${bottom - top}" rx="${w / 2}"/></clipPath><g clip-path="url(#${id})"><rect x="${cx - w / 2}" y="${top}" width="${w}" height="${bottom - top}" fill="${fill}"/>${Array.from(
      { length: 26 },
      (_, i) =>
        `<path d="M${cx - w / 2 - 6} ${top - 60 + i * 34} L${cx + w / 2 + 6} ${top + 10 + i * 34}" stroke="${INK}" stroke-width="5"/>`,
    ).join(
      "",
    )}</g><rect x="${cx - w / 2}" y="${top}" width="${w}" height="${bottom - top}" rx="${w / 2}" fill="none" stroke="${INK}" stroke-width="6"/>`;
  const w = 170;
  const cx = 880;
  const pitch = 92;
  const laid = Array.from({ length: 14 }, (_, i) => {
    const y = top - 150 + i * pitch;
    return `<path d="M${cx - w / 2 - 10} ${y + 150} L${cx + w / 2 + 10} ${y} L${cx + w / 2 + 10} ${y + pitch} L${cx - w / 2 - 10} ${y + 150 + pitch} Z" fill="${colors[i % 3]}" stroke="${INK}" stroke-width="6"/>`;
  }).join("");
  const body =
    [150, 260, 370]
      .map((x, i) => strandTube(x, 74, colors[i], `strand-${i}`))
      .join("") +
    `<clipPath id="laid"><rect x="${cx - w / 2}" y="${top}" width="${w}" height="${bottom - top}" rx="40"/></clipPath><g clip-path="url(#laid)">${laid}</g><rect x="${cx - w / 2}" y="${top}" width="${w}" height="${bottom - top}" rx="40" fill="none" stroke="${INK}" stroke-width="6"/>` +
    text(260, 90, "3 strands", { size: 60, weight: 700 }) +
    text(cx, 90, "1 rope", { size: 60, weight: 700 }) +
    arrow("M480 540 H690", 16) +
    label(260, 985, "Yarns twist", 54) +
    label(260, 1047, "one way", 54) +
    label(cx, 985, "Strands twist", 54) +
    label(cx, 1047, "the other way", 54);
  return { width: 1120, height: 1090, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "anchor-3-2-1-side-and-top": threeTwoOne,
  "log-and-stake-side-and-top": logAndStake,
  "trestle-lashings-and-loads": trestle,
  "strands-and-rope-twist": ropeTwist,
};
