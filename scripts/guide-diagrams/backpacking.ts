import { campMap, packFit, plate } from "./camping";
import { ARROW, INK, LIGHT, text, type Diagram } from "./draw";

type Height = (x: number, y: number) => number;

/** Real contour lines: the curves where the height is a multiple of `step`. */
export function contours(
  h: Height,
  width: number,
  height: number,
  step: number,
  color = "#a9713f",
): string {
  const cell = 5;
  const thin: string[] = [];
  const thick: string[] = [];
  for (let y = 0; y < height; y += cell)
    for (let x = 0; x < width; x += cell) {
      const v = [
        h(x, y),
        h(x + cell, y),
        h(x + cell, y + cell),
        h(x, y + cell),
      ];
      const low = Math.ceil(Math.min(...v) / step);
      const high = Math.floor(Math.max(...v) / step);
      for (let k = low; k <= high; k++) {
        const level = k * step;
        const cuts: string[] = [];
        const corner = [
          [x, y],
          [x + cell, y],
          [x + cell, y + cell],
          [x, y + cell],
        ] as const;
        for (let i = 0; i < 4; i++) {
          const j = (i + 1) % 4;
          if (v[i]! < level === v[j]! < level) continue;
          const t = (level - v[i]!) / (v[j]! - v[i]!);
          const px = corner[i]![0] + t * (corner[j]![0] - corner[i]![0]);
          const py = corner[i]![1] + t * (corner[j]![1] - corner[i]![1]);
          cuts.push(`${px.toFixed(1)} ${py.toFixed(1)}`);
        }
        for (let i = 0; i + 1 < cuts.length; i += 2)
          (k % 5 === 0 ? thick : thin).push(`M${cuts[i]} L${cuts[i + 1]}`);
      }
    }
  return `<g fill="none" stroke="${color}" stroke-linecap="round"><path d="${thin.join("")}" stroke-width="3"/><path d="${thick.join("")}" stroke-width="7"/></g>`;
}

export const bump = (
  x: number,
  y: number,
  cx: number,
  cy: number,
  sx: number,
  sy: number,
) => Math.exp(-(((x - cx) / sx) ** 2) - ((y - cy) / sy) ** 2);

const tag = (x: number, y: number, s: string, tx: number, ty: number) =>
  `<path d="M${x} ${y - 14} L${tx} ${ty}" stroke="${INK}" stroke-width="5"/><circle cx="${tx}" cy="${ty}" r="11" fill="${INK}"/>${plate(x, y, s, 50)}`;

function topoFeatures(): Diagram {
  // Two hills with a saddle between them, a spur running down from the left
  // hill, and a valley with a stream that starts below the saddle.
  const valley = (y: number) => 610 + 26 * Math.sin(y / 110);
  const h: Height = (x, y) =>
    60 +
    0.16 * (1000 - y) +
    300 * bump(x, y, 330, 300, 200, 170) +
    330 * bump(x, y, 890, 290, x > 890 ? 125 : 205, 160) +
    150 * bump(x, y, 320, 560, 95, 230) -
    75 *
      Math.exp(-(((x - valley(y)) / 62) ** 2)) *
      (1 / (1 + Math.exp((470 - y) / 40)));
  let stream = "";
  for (let y = 520; y <= 1000; y += 10)
    stream += `${stream ? "L" : "M"}${valley(y).toFixed(1)} ${y}`;
  let b = `<rect width="1200" height="1000" fill="${LIGHT}"/>`;
  b += contours(h, 1200, 1000, 20);
  b += `<path d="${stream}" fill="none" stroke="#2b6cb0" stroke-width="11" stroke-linecap="round"/>`;
  b += tag(230, 130, "Hilltop", 330, 312);
  b += tag(610, 110, "Saddle", 612, 300);
  b += tag(1060, 120, "Steep", 1000, 330);
  b += tag(140, 900, "Ridge", 320, 740);
  b += tag(820, 910, "Stream", 628, 770);
  b += tag(1010, 700, "Gentle", 1050, 820);
  b += `<rect x="4" y="4" width="1192" height="992" fill="none" stroke="${INK}" stroke-width="8"/>`;
  return { width: 1200, height: 1000, body: b };
}

function pumpFilter(): Diagram {
  const s = `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`;
  const hose = (d: string, fill: string) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="14" stroke-linecap="round"/>`;
  const dirty = "#b08d57";
  const clean = "#8fc1e3";
  let b = "";
  // bank and stream
  b += `<path d="M0 850 H470 Q520 860 540 900 L560 1080 H0 Z" fill="#a9c6cf"/>`;
  b += `<path d="M0 850 H470" stroke="#3c6e9f" stroke-width="8"/>`;
  b += `<path d="M430 1080 Q480 1000 486 900 Q494 824 580 818 L1320 814 V1080 Z" fill="#cdb98f" ${s}/>`;
  // intake: strainer under the surface, hung from a float
  b += hose("M190 965 Q330 1000 420 850 Q500 690 640 480", dirty);
  b += `<g transform="translate(0 208)">`;
  b += `<rect x="140" y="734" width="70" height="48" rx="10" fill="#9aa3a6" ${s}/><path d="M156 744 V772 M174 744 V772 M192 744 V772" stroke="${INK}" stroke-width="5"/>`;
  b += `<path d="M176 734 V654" stroke="${INK}" stroke-width="5"/><ellipse cx="176" cy="636" rx="50" ry="24" fill="${ARROW}" ${s}/>`;
  b += "</g>";
  // pump
  b += `<rect x="636" y="330" width="110" height="250" rx="24" fill="#dfe6e8" ${s}/>`;
  b += `<path d="M691 330 V230" stroke="${INK}" stroke-width="20"/><rect x="616" y="196" width="150" height="40" rx="18" fill="${INK}"/>`;
  // outlet to the bottle
  b += hose("M744 380 Q900 330 930 400 V470", clean);
  b += `<path d="M880 480 H980 V520 Q1020 530 1020 570 V790 Q1020 814 996 814 H864 Q840 814 840 790 V570 Q840 530 880 520 Z" fill="#fff" ${s}/>`;
  b += `<path d="M843 640 H1017 V790 Q1017 811 996 811 H864 Q843 811 843 790 Z" fill="${clean}"/>`;
  b += `<path d="M930 480 V640" stroke="${clean}" stroke-width="12"/>`;
  // motion and flow
  b += `<path d="M826 300 V170 M826 170 V300" stroke="${ARROW}" stroke-width="12"/><path d="M804 176 L826 140 L848 176 Z M804 294 L826 330 L848 294 Z" fill="${ARROW}"/>`;
  b += text(870, 236, "Pump", { anchor: "start", size: 56, weight: 700 });
  b += text(40, 420, "Stream water in", {
    anchor: "start",
    size: 56,
    weight: 700,
  });
  b += `<path d="M330 446 L452 772" stroke="${INK}" stroke-width="5"/>`;
  b += text(60, 790, "Float", { anchor: "start", size: 50 });
  b += text(1036, 650, "Clean", { anchor: "start", size: 56, weight: 700 });
  b += text(1036, 716, "water out", { anchor: "start", size: 56, weight: 700 });
  return { width: 1320, height: 1080, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "contour-map-features": topoFeatures,
  "pump-filter-two-hoses": pumpFilter,
  "backcountry-camp-plan": () => campMap("Cathole"),
  "pack-fit-side-view": packFit,
};
