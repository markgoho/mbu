/** Boats, paddlers and water, shared by the boating badges' diagrams. */
import { ARROW, INK, text } from "../draw";

export const WATER = "#d5e8f0";
export const DEEP = "#8fbdd3";
export const JACKET = "#ee7d2b";
export const SKIN = "#c98d63";
export const HAIR = "#3a2a20";
export const WOOD = "#c79a5b";
export const CLOTH = "#5b6f86";
export const RED = "#c8453a";
export const BLUE = "#3f7fb5";
export const SAND = "#e6d6a8";

export type Point = [number, number];

const pts = (points: Point[]) => points.map(p => p.join(" ")).join(" L");

/** Arrow along any path. The head sits just past the end. */
export const arrow = (d: string, width = 12, o = "") =>
  `<path d="${d}" fill="none" stroke="${ARROW}" stroke-width="${width}" stroke-linecap="butt" marker-end="url(#head)" ${o}/>`;

/** A leader line from a label to the part it names, with a dot on the part. */
export const leader = (x1: number, y1: number, x2: number, y2: number) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" stroke-width="4"/><circle cx="${x2}" cy="${y2}" r="9" fill="${INK}"/>`;

/** An arm or leg through its joints, drawn as an outlined tube. */
export const limb = (points: Point[], width: number, fill: string) =>
  [
    [width + 7, INK],
    [width, fill],
  ]
    .map(
      ([w, c]) =>
        `<path d="M${pts(points)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
    )
    .join("");

export const at = (x: number, y: number, body: string, turn = 0, scale = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${turn}) scale(${scale})">${body}</g>`;

export const label = (x: number, y: number, s: string, o = {}) =>
  text(x, y, s, { size: 48, weight: 600, ...o });

/** Outline of a canoe or kayak from above, bow up, centered on 0 0. */
export const hull = (length: number, beam: number) => {
  const l = length / 2;
  const b = (beam / 2) * 1.33;
  return `M0 ${-l} C${b} ${-l * 0.55} ${b} ${l * 0.55} 0 ${l} C${-b} ${l * 0.55} ${-b} ${-l * 0.55} 0 ${-l} Z`;
};

/** A paddler from above, facing up. Hands are where the arms end. */
export function paddlerTop(
  o: { hands?: Point[]; faded?: boolean; turn?: number } = {},
): string {
  const hands = o.hands ?? [];
  const arms = hands
    .map((h, i) =>
      limb([[hands.length > 1 && i === 0 ? -22 : 22, 0], h], 13, SKIN),
    )
    .join("");
  return `<g ${o.faded ? 'opacity=".45"' : ""}><g transform="rotate(${o.turn ?? 0})">${arms}<rect x="-34" y="-17" width="68" height="34" rx="16" fill="${JACKET}" stroke="${INK}" stroke-width="4"/><circle r="17" fill="${HAIR}" stroke="${INK}" stroke-width="4"/><path d="M-9 -15 Q0 -24 9 -15" fill="${SKIN}" stroke="${INK}" stroke-width="3"/></g></g>`;
}

/** A single-blade paddle from the grip to the tip of the blade, from above. */
export function paddle(
  [gx, gy]: Point,
  [bx, by]: Point,
  bladeAngle: number,
  ghost = false,
): string {
  const blade = `<ellipse cx="${bx}" cy="${by}" rx="29" ry="9" transform="rotate(${bladeAngle} ${bx} ${by})" fill="${ghost ? "none" : WOOD}" stroke="${INK}" stroke-width="4" ${ghost ? 'stroke-dasharray="8 7"' : ""}/>`;
  if (ghost) return blade;
  return (
    `<line x1="${gx}" y1="${gy}" x2="${bx}" y2="${by}" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><line x1="${gx}" y1="${gy}" x2="${bx}" y2="${by}" stroke="${WOOD}" stroke-width="6" stroke-linecap="round"/>` +
    blade
  );
}

/** Wavy line, for the surface of the water seen from the side. */
export function waves(x1: number, x2: number, y: number, step = 40): string {
  let d = `M${x1} ${y}`;
  for (let x = x1; x < x2 - 1; x += step)
    d += ` q${step / 4} -9 ${step / 2} 0 t${step / 2} 0`;
  return `<path d="${d}" fill="none" stroke="${BLUE}" stroke-width="5"/>`;
}

/**
 * The lift test, from the front. A buddy lifts both shoulders of the jacket,
 * and it stays below the chin.
 */
export function liftTest() {
  const w = 1200;
  const chin = 372;
  // the buddy stands behind; each hand closes over a shoulder of the jacket
  const buddyArm = (shoulder: Point, elbow: Point, s: 1 | -1) =>
    limb([shoulder, elbow, [600 + s * 100, 402]], 46, SKIN);
  const hand = (s: 1 | -1) =>
    `<ellipse cx="${600 + s * 92}" cy="408" rx="36" ry="27" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>` +
    [-15, 0, 15]
      .map(
        d =>
          `<line x1="${600 + s * 92 + d}" y1="412" x2="${600 + s * 92 + d}" y2="432" stroke="${INK}" stroke-width="4"/>`,
      )
      .join("");
  const strap = (y: number) =>
    `<rect x="455" y="${y}" width="290" height="24" fill="#2c2f33"/><rect x="563" y="${y - 9}" width="74" height="42" rx="8" fill="#d9dde0" stroke="${INK}" stroke-width="5"/>`;
  const body =
    `<path d="M668 200 Q664 330 752 330 Q840 330 836 200 Q832 100 752 100 Q672 100 668 200 Z" fill="${SKIN}" stroke="${INK}" stroke-width="6"/><path d="M662 215 Q655 78 752 78 Q850 78 842 215 Q825 150 752 148 Z" fill="${HAIR}" stroke="${INK}" stroke-width="5"/><circle cx="790" cy="218" r="7" fill="${INK}"/><path d="M720 310 h64 v60 h-64 Z" fill="${SKIN}" stroke="${INK}" stroke-width="6"/><path d="M640 480 Q660 370 752 356 Q880 366 892 450 V900 H640 Z" fill="${JACKET}" stroke="${INK}" stroke-width="6"/>` +
    limb(
      [
        [450, 490],
        [395, 660],
        [410, 830],
      ],
      62,
      CLOTH,
    ) +
    limb(
      [
        [750, 490],
        [805, 660],
        [790, 830],
      ],
      62,
      CLOTH,
    ) +
    buddyArm([862, 440], [912, 540], 1) +
    buddyArm([650, 440], [385, 520], -1) +
    `<path d="M450 800 H750 V900 H450 Z" fill="${CLOTH}" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M555 330 h90 v110 h-90 Z" fill="${SKIN}" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M448 470 Q458 415 548 398 L600 520 L652 398 Q742 415 752 470 L760 810 Q600 842 440 810 Z" fill="${JACKET}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    `<line x1="600" y1="520" x2="600" y2="822" stroke="${INK}" stroke-width="7"/>` +
    strap(600) +
    strap(695) +
    strap(775) +
    `<path d="M505 235 Q500 372 600 ${chin} Q700 372 695 235 Q690 130 600 130 Q510 130 505 235 Z" fill="${SKIN}" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M500 250 Q490 105 600 105 Q710 105 700 250 Q680 185 600 180 Q520 185 500 250 Z" fill="${HAIR}" stroke="${INK}" stroke-width="5"/>` +
    `<circle cx="562" cy="258" r="8" fill="${INK}"/><circle cx="638" cy="258" r="8" fill="${INK}"/><path d="M570 318 Q600 338 630 318" fill="none" stroke="${INK}" stroke-width="6"/>` +
    hand(1) +
    hand(-1) +
    arrow("M250 300 V160", 18) +
    arrow("M950 300 V160", 18) +
    label(250, 110, "Lift") +
    label(950, 110, "Lift");
  return { width: w, height: 900, body };
}

/** A kayak from above, bow up, 400 long. */
export const kayakTop = (fill = "#e9b949") =>
  `<path d="${hull(400, 84)}" fill="${fill}" stroke="${INK}" stroke-width="5"/><path d="M0 -192 V-62 M0 78 V192" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="12" rx="30" ry="66" fill="#3a4147" stroke="${INK}" stroke-width="5"/>`;

/** A figure-eight course around two buoys. `boat` is about 400 long, bow up. */
export function figureEight(boat: string) {
  const r = 200;
  const d = 860;
  const A: Point = [340, 330];
  const B: Point = [340 + d, 330];
  const sin = (2 * r) / d;
  const cos = Math.sqrt(1 - sin * sin);
  const up: Point = [A[0] + r * sin, A[1] - r * cos];
  const upEnd: Point = [B[0] - r * sin, B[1] + r * cos];
  const back: Point = [B[0] - r * sin, B[1] - r * cos];
  const backEnd: Point = [A[0] + r * sin, A[1] + r * cos];
  const path = `M${up} L${upEnd} A${r} ${r} 0 1 0 ${back} L${backEnd} A${r} ${r} 0 1 1 ${up}`;
  const mix = (p: Point, q: Point, t: number): Point => [
    p[0] + (q[0] - p[0]) * t,
    p[1] + (q[1] - p[1]) * t,
  ];
  const straight = (p: Point, q: Point, t: number) =>
    arrow(`M${mix(p, q, t)} L${mix(p, q, t + 0.12)}`, 16);
  const buoy = ([x, y]: Point) =>
    `<circle cx="${x}" cy="${y}" r="36" fill="${JACKET}" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="10" fill="${INK}"/>`;
  const step = (x: number, y: number, n: string) =>
    `<circle cx="${x}" cy="${y}" r="34" fill="#fff" stroke="${INK}" stroke-width="5"/>` +
    text(x, y + 17, n, { size: 48, weight: 700 });
  const angle =
    (Math.atan2(upEnd[1] - up[1], upEnd[0] - up[0]) * 180) / Math.PI;
  const start = mix(up, upEnd, 0.02);
  const body =
    `<rect width="1540" height="760" fill="${WATER}"/>` +
    `<path d="${path}" fill="none" stroke="${INK}" stroke-width="7" stroke-dasharray="20 14"/>` +
    straight(up, upEnd, 0.28) +
    arrow(`M${B[0] + r - 6} ${B[1] + 30} L${B[0] + r - 2} ${B[1] - 20}`, 16) +
    straight(back, backEnd, 0.28) +
    arrow(`M${A[0] - r + 6} ${A[1] + 30} L${A[0] - r + 2} ${A[1] - 20}`, 16) +
    buoy(A) +
    buoy(B) +
    step(715, 225, "1") +
    step(B[0] + r + 60, B[1], "2") +
    step(1000, 150, "3") +
    step(A[0] - r - 60, A[1], "4") +
    at(...start, boat, angle + 90, 0.58) +
    label(start[0] + 30, 62, "Start", { size: 52, weight: 700 }) +
    `<path d="M${A[0]} 620 V660 H${B[0]} V620" fill="none" stroke="${INK}" stroke-width="5"/>` +
    label((A[0] + B[0]) / 2, 722, "3 to 4 boat lengths", { size: 52 });
  return { width: 1540, height: 760, body };
}
