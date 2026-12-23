import { bump, contours } from "./backpacking";
import { plate } from "./camping";
import { ARROW, INK, LIGHT, MARK, text, type Diagram } from "./draw";

/** A tick in side view. The head is where the tweezers close, at the skin. */
export function tickRemoval(): Diagram {
  const s = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;
  const skin = 600;
  const x = 520;
  let b = "";
  b += `<path d="M0 ${skin} H1000 V860 H0 Z" fill="#f0c9ae"/><path d="M0 ${skin} H1000" stroke="${INK}" stroke-width="6"/>`;
  // mouthparts in the skin
  b += `<path d="M${x} ${skin - 26} L${x + 6} ${skin + 26}" stroke="${INK}" stroke-width="11" stroke-linecap="round"/>`;
  // body behind the head, tipped up off the skin
  b += `<g transform="translate(${x} ${skin - 26}) rotate(28)"><path d="M-40 6 L-70 70 M-66 10 L-112 78 M-92 14 L-150 74" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round"/><ellipse cx="-104" cy="-6" rx="92" ry="52" fill="#7b4a35" ${s}/><path d="M-34 -30 Q0 -22 4 0 Q0 16 -34 22 Q-50 -4 -34 -30 Z" fill="#4d2e22" ${s}/></g>`;
  // tweezers: two arms that meet on the head
  b += `<g fill="#c3cacc" ${s}><path d="M${x - 8} ${skin - 12} L${x + 10} ${skin - 16} Q760 380 900 60 L850 40 Q700 330 ${x - 8} ${skin - 12} Z"/><path d="M${x + 6} ${skin - 8} L${x + 18} ${skin - 22} Q810 420 960 90 L912 66 Q770 380 ${x + 6} ${skin - 8} Z"/></g>`;
  // pull
  b += `<rect x="${x - 82}" y="180" width="26" height="230" fill="${ARROW}"/><path d="M${x - 124} 190 L${x - 69} 96 L${x - 14} 190 Z" fill="${ARROW}"/>`;
  b += text(40, 200, "Pull", { anchor: "start", size: 64, weight: 700 });
  b += text(40, 272, "straight up", { anchor: "start", size: 64, weight: 700 });
  b += `<path d="M706 526 L${x + 24} ${skin - 14}" stroke="${INK}" stroke-width="5"/>`;
  b += text(716, 500, "Grip at", { anchor: "start", size: 64, weight: 700 });
  b += text(716, 568, "the skin", { anchor: "start", size: 64, weight: 700 });
  return { width: 1000, height: 740, body: b };
}

function containment(): Diagram {
  const ridge = (x: number) => 190 + 40 * Math.sin(x / 210);
  const streamX = (y: number) => 170 + 34 * Math.sin(y / 95);
  const h = (x: number, y: number) =>
    100 -
    (70 * Math.exp(-(((x - streamX(y)) / 60) ** 2))) /
      (1 + Math.exp((330 - y) / 25)) +
    260 * Math.exp(-(((y - ridge(x)) / 170) ** 2)) +
    60 * bump(x, y, 760, 190, 220, 120) +
    0.1 * (1000 - y);
  const roadX = (y: number) => 1010 + 0.09 * (y - 200);
  const trailY = (x: number) => 850 + 26 * Math.sin(x / 130);
  // the shaded area runs along the four features themselves
  const edge: string[] = [];
  const x1 = streamX(200);
  const top = Array.from({ length: 43 }, (_, i) => x1 + i * 20).filter(
    x => x < 1010,
  );
  for (const x of top) edge.push(`${x} ${ridge(x)}`);
  for (let y = 220; y <= 830; y += 20) edge.push(`${roadX(y)} ${y}`);
  for (let x = 1060; x >= 175; x -= 20) edge.push(`${x} ${trailY(x)}`);
  for (let y = 840; y >= 240; y -= 20) edge.push(`${streamX(y)} ${y}`);
  const path = (f: (t: number) => string, from: number, to: number) => {
    let d = "";
    for (let t = from; t <= to; t += 10) d += `${d ? "L" : "M"}${f(t)}`;
    return d;
  };
  let b = `<rect width="1240" height="1000" fill="${LIGHT}"/>`;
  b += contours(h, 1240, 1000, 25, "#cfae8a");
  b += `<path d="M${edge.join("L")}Z" fill="${MARK}" opacity="0.42"/>`;
  b += `<path d="${path(x => `${x} ${ridge(x)}`, 0, 1240)}" fill="none" stroke="#7a5230" stroke-width="16" stroke-dasharray="4 26" stroke-linecap="round"/>`;
  b += `<path d="${path(y => `${streamX(y)} ${y}`, 230, 1000)}" fill="none" stroke="#2b6cb0" stroke-width="14"/>`;
  const road = path(y => `${roadX(y)} ${y}`, 0, 1000);
  b += `<path d="${road}" fill="none" stroke="${INK}" stroke-width="26"/><path d="${road}" fill="none" stroke="#fff" stroke-width="14"/>`;
  b += `<path d="${path(x => `${x} ${trailY(x)}`, 0, 1240)}" fill="none" stroke="${INK}" stroke-width="9" stroke-dasharray="30 18"/>`;
  b += `<circle cx="600" cy="540" r="270" fill="none" stroke="${ARROW}" stroke-width="8" stroke-dasharray="22 16"/>`;
  b += `<circle cx="600" cy="540" r="24" fill="${ARROW}" stroke="${INK}" stroke-width="6"/>`;
  b += plate(600, 634, "Last seen here", 52);
  b += plate(560, 110, "Ridge", 54) + plate(180, 560, "Stream", 54);
  b += plate(1060, 560, "Road", 54) + plate(600, 940, "Trail", 54);
  return { width: 1240, height: 1000, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "tick-tweezers-side-view": tickRemoval,
  "containment-four-edges": containment,
};
