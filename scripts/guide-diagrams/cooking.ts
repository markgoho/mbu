import { bearHang } from "./camping";
import { ARROW, INK, MARK, text, type Diagram } from "./draw";

/** FDA daily values: fat 78 g, saturated 20 g, sodium 2,300 mg,
 * carbohydrate 275 g, fiber 28 g, added sugars 50 g. */
function nutritionLabel(): Diagram {
  const X = 40;
  const R = 1040;
  let b = `<rect x="12" y="12" width="1056" height="1396" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  const bar = (y: number, h: number) =>
    `<rect x="${X}" y="${y}" width="${R - X}" height="${h}" fill="${INK}"/>`;
  b += text(X, 120, "Nutrition Facts", {
    anchor: "start",
    size: 118,
    weight: 900,
  });
  b += bar(148, 4);
  b += text(X, 208, "8 servings per container", { anchor: "start", size: 50 });
  b += `<rect x="24" y="224" width="1032" height="70" fill="${MARK}"/>`;
  b += text(X, 276, "Serving size", { anchor: "start", size: 54, weight: 800 });
  b += text(R, 276, "1 cup (55 g)", { anchor: "end", size: 54, weight: 800 });
  b += bar(306, 22);
  b += text(X, 424, "Calories", { anchor: "start", size: 92, weight: 900 });
  b += text(R, 424, "230", { anchor: "end", size: 118, weight: 900 });
  b += bar(446, 12);
  b += text(R, 508, "% Daily Value", { anchor: "end", size: 48, weight: 800 });
  const rows: [string, string, string, number][] = [
    ["Total Fat", "8 g", "10%", 0],
    ["Saturated Fat", "1 g", "5%", 1],
    ["Trans Fat", "0 g", "", 1],
    ["Cholesterol", "0 mg", "0%", 0],
    ["Sodium", "160 mg", "7%", 0],
    ["Total Carbohydrate", "37 g", "13%", 0],
    ["Dietary Fiber", "4 g", "14%", 1],
    ["Total Sugars", "12 g", "", 1],
    ["Includes 10 g", "Added Sugars", "20%", 2],
    ["Protein", "3 g", "", 0],
  ];
  rows.forEach(([name, amount, dv, indent], i) => {
    const y = 526 + i * 86;
    b += bar(y, 4);
    const w = indent ? 500 : 800;
    b += `<text x="${X + indent * 48}" y="${y + 63}" font-size="56" fill="${INK}"><tspan font-weight="${w}">${name}</tspan> ${amount}</text>`;
    b += text(R, y + 63, dv, { anchor: "end", size: 56, weight: 800 });
  });
  b += bar(1388, 16);
  return { width: 1080, height: 1420, body: b };
}

/** One cube is one teaspoon, about 4 g of sugar. */
function sodaSugar(): Diagram {
  const cube = (x: number, y: number) =>
    `<g stroke="${INK}" stroke-width="4" stroke-linejoin="round"><rect x="${x}" y="${y}" width="78" height="78" fill="#fff"/><path d="M${x} ${y} l20 -18 h78 l-20 18 Z" fill="#f3f1ea"/><path d="M${x + 78} ${y} l20 -18 v78 l-20 18 Z" fill="#dcd8ca"/></g>`;
  const stack = (x: number, n: number) => {
    // two wide, bottom row first
    let s = "";
    for (let i = 0; i < n; i++)
      s += cube(x + (i % 2) * 78, 640 - Math.floor(i / 2) * 78);
    return s;
  };
  let b = `<rect x="40" y="718" width="1080" height="12" fill="${INK}"/>`;
  // can
  b += `<path d="M90 380 L116 340 H264 L290 380 V690 L264 718 H116 L90 690 Z" fill="${ARROW}" stroke="${INK}" stroke-width="6"/>`;
  b += `<path d="M116 340 H264" stroke="#aab2b5" stroke-width="16"/>`;
  b += text(190, 530, "12 oz", { size: 58, weight: 700, fill: "#fff" });
  b += text(190, 590, "soda", { size: 58, weight: 700, fill: "#fff" });
  b += stack(360, 10);
  b += stack(830, 6);
  b += text(450, 270, "10 tsp", { size: 64, weight: 700 });
  b += text(920, 426, "6 tsp", { size: 64, weight: 700 });
  b += text(330, 800, "One can of soda", { size: 54, weight: 700 });
  b += text(900, 800, "Most for a day", { size: 54, weight: 700 });
  return {
    width: 1160,
    height: 640,
    body: `<g transform="translate(0 -195)">${b}</g>`,
  };
}

function fridge(): Diagram {
  const s = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`;
  const L = (y: number, a: string, c: string) =>
    text(700, y, a, { anchor: "start", size: 56, weight: 700 }) +
    text(700, y + 56, c, { anchor: "start", size: 46 }) +
    `<path d="M626 ${y - 4} H684" stroke="${INK}" stroke-width="5"/>`;
  let b = `<rect x="30" y="30" width="600" height="1140" rx="34" fill="#dfe6e8" stroke="${INK}" stroke-width="9"/>`;
  b += `<rect x="70" y="70" width="520" height="1060" rx="14" fill="#fff" ${s}/>`;
  for (const y of [330, 580, 860])
    b += `<rect x="70" y="${y}" width="520" height="14" fill="#9fb4bb"/>`;
  // top shelf: ready-to-eat food in a lidded box
  b += `<rect x="130" y="240" width="190" height="90" rx="10" fill="#f1dfa7" ${s}/><rect x="120" y="218" width="210" height="26" rx="8" fill="#3c6e9f" ${s}/>`;
  b += `<path d="M390 330 L400 250 H510 L520 330 Z" fill="#e39a5c" ${s}/><path d="M392 250 Q455 206 518 250 Z" fill="#c98a5a" ${s}/>`;
  // middle shelf: milk, eggs in the carton
  b += `<path d="M120 580 V440 L150 396 H210 L240 440 V580 Z" fill="#cfe3ef" ${s}/><path d="M120 440 H240" ${s}/>`;
  b += text(180, 530, "Milk", { size: 44, weight: 700 });
  b += `<path d="M300 520 H550 L532 580 H318 Z" fill="#b8bfae" ${s}/><g fill="#fff8ec" ${s}><circle cx="335" cy="504" r="22"/><circle cx="395" cy="504" r="22"/><circle cx="455" cy="504" r="22"/><circle cx="515" cy="504" r="22"/></g><path d="M300 520 H550 L532 580 H318 Z" fill="#b8bfae" ${s}/>`;
  // bottom shelf: sealed raw meat
  b += `<rect x="120" y="752" width="190" height="108" rx="10" fill="#d98880" ${s}/><rect x="110" y="726" width="210" height="28" rx="8" fill="#8a9388" ${s}/>`;
  b += `<rect x="360" y="752" width="190" height="108" rx="10" fill="#d98880" ${s}/><rect x="350" y="726" width="210" height="28" rx="8" fill="#8a9388" ${s}/>`;
  // drawer
  b += `<rect x="86" y="900" width="488" height="214" rx="12" fill="#eef4e6" ${s}/><rect x="270" y="918" width="120" height="16" rx="8" fill="${INK}"/>`;
  b += `<g ${s}><circle cx="180" cy="1040" r="46" fill="#7f9a63"/><path d="M290 1010 L400 1040 L290 1070 Z" fill="#e39a5c"/><path d="M432 1020 Q440 992 480 1006 Q520 992 528 1020 Q534 1084 500 1090 Q480 1080 460 1090 Q426 1084 432 1020 Z" fill="#d9534a"/><path d="M480 1006 V978" stroke-width="12"/></g>`;
  b += L(280, "Ready-to-eat food", "above raw meat");
  b += L(490, "Milk and eggs", "eggs in the carton");
  b += L(800, "Raw meat, sealed", "on the lowest shelf");
  b += L(1010, "Vegetables", "in the drawer");
  return { width: 1240, height: 1200, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "bear-bag-pct-hang": () =>
    bearHang({ up: 12, trunk: 6, below: 5, toggle: true }),
  "nutrition-facts-example": nutritionLabel,
  "soda-sugar-cubes": sodaSugar,
  "fridge-shelf-order": fridge,
};
