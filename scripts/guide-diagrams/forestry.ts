import { INK, type Diagram } from "./draw";
import {
  BARK,
  big,
  CHAR,
  DUFF,
  GRASS,
  lead,
  move,
  path,
  SOIL,
  stroke,
  tree,
  wobble,
} from "./shared/field";
import { leafClues } from "./shared/leaves";

const start = "start";
const WATER = "#8fc3e2";
const FLOW = "#2c6ea3";

/** Three cut trunks. Each number is one year's growth, from the center out. */
function treeRings(): Diagram {
  const disc = (widths: number[], seed: number, scarAfter?: number) => {
    const total = widths.reduce((a, w) => a + w, 0);
    const ring = (r: number, close = true, year = 0) => {
      let d = "";
      for (let i = 0; i <= 90; i++) {
        const a = (i / 90) * 2 * Math.PI - Math.PI / 2;
        // after the fire, new wood rolls in from both sides of the wound
        const near = Math.abs(
          ((a + Math.PI / 2 + Math.PI) % (2 * Math.PI)) - Math.PI,
        );
        const gap =
          scarAfter !== undefined && year > scarAfter
            ? Math.max(0, 1 - near / 0.34)
            : 0;
        const rr = r + wobble(a, seed) * r * 0.035 - gap * (r - scarR) * 0.96;
        d += `${i ? "L" : "M"}${(rr * Math.cos(a)).toFixed(1)} ${(rr * Math.sin(a)).toFixed(1)} `;
      }
      return d + (close ? "Z" : "");
    };
    let scarR = 0;
    if (scarAfter !== undefined)
      scarR = widths.slice(0, scarAfter + 1).reduce((a, w) => a + w, 0);
    const last = widths.length;
    let b = path(ring(total + 16, true, last), BARK, 6);
    b += path(ring(total, true, last), "#ecd6ab", 3);
    let r = 0;
    widths.forEach((w, i) => {
      r += w;
      b += stroke(ring(r, true, i), "#a9814f", 4);
    });
    if (scarAfter !== undefined) {
      const half = 0.3;
      const at = (a: number, rr: number) =>
        `${(rr * Math.sin(a)).toFixed(1)} ${(-rr * Math.cos(a)).toFixed(1)}`;
      b += stroke(
        `M${at(-half, scarR + 2)} Q0 ${-scarR - 8} ${at(half, scarR + 2)}`,
        CHAR,
        15,
      );
    }
    return b + `<circle r="5" fill="${INK}"/>`;
  };
  const slow = Array.from({ length: 24 }, (_, i) => 7.3 + (i % 3) * 0.5);
  const release = [
    ...Array.from({ length: 11 }, () => 6),
    ...Array.from({ length: 6 }, () => 20),
  ];
  const scar = Array.from({ length: 13 }, () => 14.4);
  let b = "";
  b += move(240, 270, disc(slow, 1));
  b += move(720, 270, disc(release, 2));
  b += move(1200, 270, disc(scar, 3, 7));
  b += big(240, 560, "Slow growth");
  b += big(720, 560, "Released");
  b += big(1200, 560, "Fire scar");
  b += big(240, 640, "All narrow rings", "middle", 44);
  b += big(720, 640, "Narrow, then wide", "middle", 44);
  b += big(1200, 640, "New wood grows over it", "middle", 44);
  return { width: 1460, height: 680, body: b };
}

function forestStands(): Diagram {
  const W = 1320;
  let b = "";
  const row = (
    y: number,
    name: string,
    trees: [number, number, number?][],
    stumps: number[] = [],
  ) => {
    b += path(`M0 ${y} H${W} V${y + 26} H0 Z`, "#cdb48b", 0);
    b += stroke(`M0 ${y} H${W}`, INK, 5);
    for (const x of stumps)
      b += path(
        `M${x - 17} ${y} L${x - 13} ${y - 36} H${x + 13} L${x + 17} ${y} Z`,
        "#e4cfa2",
      );
    for (const [x, h, w] of trees) b += tree(x, y, h, w);
    b += big(W / 2, y + 88, name, "middle", 56);
  };
  row(
    400,
    "Even-aged: one age, one height",
    [100, 212, 324, 436, 548, 660, 772, 884, 996, 1108, 1220].map((x, i) => [
      x,
      345 + (i % 3) * 8,
      118,
    ]),
  );
  row(920, "Uneven-aged: old, middle and young", [
    [120, 385, 190],
    [260, 120, 60],
    [360, 230, 115],
    [470, 80, 42],
    [590, 390, 195],
    [735, 190, 95],
    [830, 65, 36],
    [900, 125, 64],
    [1030, 380, 190],
    [1170, 90, 46],
    [1255, 235, 110],
  ]);
  row(
    1440,
    "Thinned: fewer trees, more room",
    [
      [130, 350, 165],
      [440, 356, 170],
      [760, 348, 165],
      [1090, 354, 170],
    ],
    [285, 600, 925, 1240],
  );
  return { width: W, height: 1560, body: b };
}

function forestWatershed(): Diagram {
  const ground =
    "M0 420 C180 430 340 520 520 640 C640 720 740 790 840 800 L860 905 Q960 960 1060 905 L1080 800 C1180 790 1290 770 1400 740";
  let b = `<rect width="1400" height="1200" fill="#eaf3f8"/>`;
  b += path(`${ground} V1200 H0 Z`, SOIL);
  // the ground water, which meets the stream bed
  b += `<path d="M0 700 C260 726 600 800 842 824 L860 905 Q960 960 1060 905 L1078 824 C1180 818 1290 806 1400 800 V1200 H0 Z" fill="#8fb7cf" opacity=".85"/>`;
  b += path("M842 822 H1078 L1060 905 Q960 960 860 905 Z", WATER);
  b += move(
    955,
    885,
    path(
      "M-52 0 Q-10 -30 34 -4 L60 -22 V22 L34 4 Q-10 30 -52 0 Z",
      "#7d8f98",
      4,
    ),
  );
  // litter on the slope
  b +=
    stroke("M0 412 C180 422 340 512 505 622", DUFF, 24) +
    stroke("M0 402 C180 412 340 502 505 612", "#b9824a", 9);
  b += stroke(
    "M850 796 L835 760 M835 798 L812 768 M1080 796 L1100 756 M1098 796 L1124 762",
    "#6b8f4a",
    9,
  );
  // roots, then trees
  const roots = (x: number, y: number) =>
    stroke(
      `M${x} ${y} C${x - 10} ${y + 50} ${x - 80} ${y + 60} ${x - 110} ${y + 110} M${x} ${y} C${x} ${y + 60} ${x - 20} ${y + 100} ${x - 24} ${y + 150} M${x} ${y} C${x + 10} ${y + 50} ${x + 60} ${y + 80} ${x + 90} ${y + 130}`,
      "#5a3f28",
      11,
    );
  b += roots(165, 424) + roots(400, 556) + roots(1180, 782);
  b +=
    tree(165, 424, 370, 230) +
    tree(400, 562, 400, 240) +
    tree(1180, 790, 470, 290);
  for (const [x, y] of [
    [40, 40],
    [150, 20],
    [270, 60],
    [390, 30],
    [510, 70],
    [570, 150],
  ] as const)
    b += stroke(`M${x} ${y} l-14 46`, FLOW, 8);
  const flow = (d: string) =>
    stroke(d, "#fff", 22) +
    `<path d="${d}" fill="none" stroke="${FLOW}" stroke-width="14" marker-end="url(#blue)"/>`;
  b =
    `<defs><marker id="blue" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="${FLOW}"/></marker></defs>` +
    b;
  b +=
    flow("M600 712 V782") +
    flow("M300 540 V712") +
    flow("M480 1010 C600 1010 740 990 835 945");
  b +=
    big(660, 130, "Leaves slow the rain", start, 48) +
    lead([650, 118], [500, 240]);
  b +=
    big(640, 400, "Litter soaks", start, 48) +
    big(640, 456, "it up", start, 48) +
    lead([630, 410], [480, 598]);
  b += big(30, 620, "Roots hold", start, 48);
  b += big(30, 676, "the soil", start, 48) + lead([90, 574], [84, 526]);
  b +=
    big(960, 230, "Shade keeps", start, 48) +
    big(960, 286, "the stream cool", start, 48);
  b += big(690, 1110, "Clean water seeps to the stream", "middle", 48);
  b += big(30, 1030, "Groundwater", start, 48);
  return { width: 1400, height: 1200, body: b };
}

/** The signs in Requirement 6a, on one tree, with something it could hit. */
function hazardTree(): Diagram {
  const g = 1240;
  let b = `<path d="M0 ${g} H470 Q560 ${g - 60} 640 ${g - 4} H1300 V1360 H0 Z" fill="${GRASS}"/>`;
  b += stroke(
    `M0 ${g} H470 Q560 ${g - 60} 610 ${g - 14} M770 ${g} H1300`,
    INK,
    5,
  );
  // lifted roots on the left
  b += path(
    `M600 ${g - 40} C560 ${g - 70} 500 ${g - 74} 440 ${g - 10} L462 ${g + 6} C520 ${g - 40} 560 ${g - 30} 620 ${g - 4} Z`,
    BARK,
  );
  // trunk with a dead, bare top
  b += path(
    `M600 ${g} C615 900 612 600 622 300 L640 110 L652 170 L668 90 L684 300 C694 600 720 900 770 ${g} Z`,
    BARK,
  );
  b +=
    stroke(
      "M632 240 L560 130 M600 190 L590 120 M674 270 L750 150 M720 196 L770 190",
      INK,
      21,
    ) +
    stroke(
      "M632 240 L560 130 M600 190 L590 120 M674 270 L750 150 M720 196 L770 190",
      BARK,
      13,
    );
  // living branches
  const clump = (x: number, y: number, s: number) =>
    move(
      x,
      y,
      path(
        "M-120 40 C-170 0 -120 -70 -60 -60 C-40 -110 50 -110 66 -60 C130 -70 160 0 116 40 Q0 80 -120 40 Z",
        "#7fa35a",
      ),
      s,
    );
  b +=
    stroke("M620 520 L440 430", INK, 33) +
    stroke("M620 520 L440 430", BARK, 25);
  b += clump(390, 400, 1.05);
  b +=
    stroke("M700 480 L850 400", INK, 30) +
    stroke("M700 480 L850 400", BARK, 22) +
    clump(890, 370, 1);
  // a broken limb that hangs from a strip of bark
  b +=
    stroke("M704 640 L860 600", INK, 35) +
    stroke("M704 640 L860 600", "#9a7c5c", 27);
  b += stroke("M864 604 L880 640", BARK, 9);
  b +=
    stroke("M880 640 L930 880 M905 760 L970 800 M915 810 L870 870", INK, 27) +
    stroke(
      "M880 640 L930 880 M905 760 L970 800 M915 810 L870 870",
      "#9a7c5c",
      19,
    );
  // crack, conks
  b += path(
    "M664 700 C640 780 676 830 656 900 C650 960 672 990 668 1040 C692 980 676 940 686 890 C700 830 676 780 664 700 Z",
    "#2f2620",
    3,
  );
  for (const [x, y, s] of [
    [745, 1120, 1],
    [752, 1180, 1.2],
  ] as const)
    b += move(
      x,
      y,
      path("M-40 0 Q-20 -40 40 -20 Q66 -6 60 8 Z", "#d8a25e", 4),
      s,
    );
  // the target: a picnic table under the hanging limb
  b += path(`M860 ${g - 110} H1180 V${g - 86} H860 Z`, "#cdb489");
  b += path(
    `M830 ${g - 56} H900 V${g - 38} H830 Z M1140 ${g - 56} H1210 V${g - 38} H1140 Z`,
    "#cdb489",
  );
  b += stroke(`M920 ${g - 84} L870 ${g} M1120 ${g - 84} L1170 ${g}`, INK, 14);
  b += big(330, 130, "Dead top", "end") + lead([342, 114], [566, 140]);
  b +=
    big(980, 660, "Hanging", start) +
    big(980, 716, "limb", start) +
    lead([968, 664], [898, 700]);
  b += big(330, 780, "Deep crack", "end") + lead([342, 764], [656, 800]);
  b +=
    big(1010, 1010, "Decay at", start) +
    big(1010, 1066, "the base", start) +
    lead([998, 1020], [780, 1112]);
  b += big(330, 1080, "Lifted roots", "end") + lead([330, 1096], [500, 1180]);
  b += big(1020, 1320, "Target: a picnic table");
  return { width: 1300, height: 1360, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "leaf-clues": () =>
    leafClues([
      "opposite",
      "alternate",
      "compound",
      "toothed",
      "lobed",
      "needles",
    ]),
  "tree-ring-stories": treeRings,
  "stand-structures": forestStands,
  "forest-protects-stream": forestWatershed,
  "hazard-tree-signs": hazardTree,
};
