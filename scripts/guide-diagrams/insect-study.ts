import { INK, type Diagram } from "./draw";
import {
  BARK,
  big,
  GRASS,
  lead,
  LEAF,
  move,
  path,
  stroke,
} from "./shared/field";
import { label } from "./shared/figure";
import { northAmerica } from "./shared/north-america";

const start = "start";
const HONEY = "#f2c84b";
const ANT = "#a5563a";
const SPIDER = "#8a6f57";
const MILLIPEDE = "#7a5038";

/** From above: bees come and go through the front, so leave that side open. */
function hiveFlightPath(): Diagram {
  const person = (x: number, y: number) =>
    `<ellipse cx="${x}" cy="${y}" rx="46" ry="28" fill="#8fb0cc" stroke="${INK}" stroke-width="5"/><circle cx="${x}" cy="${y}" r="24" fill="#6b4a30" stroke="${INK}" stroke-width="5"/>`;
  let b = `<rect width="1360" height="1000" fill="${GRASS}"/>`;
  b += `<path d="M560 500 L1360 170 V830 Z" fill="#f3b79f"/>`;
  b += stroke(
    "M560 500 L1360 170 M560 500 L1360 830",
    "#b4472e",
    7,
    `stroke-dasharray="24 16"`,
  );
  b += path("M330 380 H560 V620 H330 Z", "#f4efe0");
  b += path("M552 440 H574 V560 H552 Z", INK, 2);
  const bee = (x: number, y: number, turn: number) =>
    move(
      x,
      y,
      `<ellipse cx="-4" cy="-17" rx="12" ry="20" fill="#fff" stroke="${INK}" stroke-width="3"/><ellipse cx="-4" cy="17" rx="12" ry="20" fill="#fff" stroke="${INK}" stroke-width="3"/><ellipse rx="25" ry="13" fill="${HONEY}" stroke="${INK}" stroke-width="4"/><path d="M-12 -11 V11 M-2 -13 V13" stroke="${INK}" stroke-width="5"/>`,
      1.1,
      turn,
    );
  b +=
    bee(660, 480, 0) +
    bee(760, 560, 190) +
    bee(850, 420, -14) +
    bee(960, 610, 12) +
    bee(1250, 380, 184) +
    bee(1160, 690, 20);
  b +=
    person(110, 470) + person(110, 570) + person(420, 860) + person(530, 860);
  b += big(445, 515, "Hive", "middle", 54);
  b += big(1090, 510, "Bee flight path:") + big(1090, 572, "keep out");
  b += big(700, 290, "Entrance") + lead([660, 306], [564, 446]);
  b +=
    big(30, 345, "People: good", start) + big(620, 878, "People: good", start);
  return { width: 1360, height: 1000, body: b };
}

function legCount(): Diagram {
  const legs = (list: string[], color: string, w = 13) =>
    stroke(list.join(" "), INK, w + 7) + stroke(list.join(" "), color, w);
  const both = (d: [number, number][]) =>
    [1, -1].map(s => "M" + d.map(([x, y]) => `${x * s} ${y}`).join(" L"));
  const ant =
    legs(
      [
        ...both([
          [20, -50],
          [90, -110],
          [130, -190],
        ]),
        ...both([
          [24, -10],
          [120, -10],
          [180, 30],
        ]),
        ...both([
          [20, 30],
          [100, 90],
          [140, 200],
        ]),
      ],
      ANT,
    ) +
    legs(
      [
        ...both([
          [14, -190],
          [70, -240],
          [46, -320],
        ]),
      ],
      ANT,
      8,
    ) +
    path(
      "M0 -215 C50 -215 60 -170 46 -130 C30 -96 -30 -96 -46 -130 C-60 -170 -50 -215 0 -215 Z",
      ANT,
    ) +
    path(
      "M0 -100 C40 -96 40 -40 28 0 C24 50 -24 50 -28 0 C-40 -40 -40 -96 0 -100 Z",
      ANT,
    ) +
    `<circle cy="58" r="13" fill="${ANT}" stroke="${INK}" stroke-width="5"/>` +
    path("M0 68 C80 80 84 180 0 236 C-84 180 -80 80 0 68 Z", ANT) +
    `<circle cx="-34" cy="-160" r="8" fill="${INK}"/><circle cx="34" cy="-160" r="8" fill="${INK}"/>`;
  const spider =
    legs(
      [
        ...both([
          [30, -80],
          [110, -190],
          [90, -310],
        ]),
        ...both([
          [38, -60],
          [160, -110],
          [200, -200],
        ]),
        ...both([
          [38, -36],
          [165, -10],
          [205, 80],
        ]),
        ...both([
          [28, -16],
          [120, 90],
          [120, 220],
        ]),
      ],
      SPIDER,
    ) +
    path("M0 -120 C54 -116 56 -20 0 -8 C-56 -20 -54 -116 0 -120 Z", SPIDER) +
    path("M0 0 C96 6 100 170 0 200 C-100 170 -96 6 0 0 Z", SPIDER) +
    [-24, -8, 8, 24]
      .map(x => `<circle cx="${x}" cy="-98" r="6" fill="${INK}"/>`)
      .join("");
  let milli = "";
  const n = 14;
  for (let i = 1; i < n; i++) {
    const y = -210 + i * 32;
    for (const dy of [-7, 7])
      milli += stroke(
        `M-40 ${y + dy} L-88 ${y + dy + 12} M40 ${y + dy} L88 ${y + dy + 12}`,
        INK,
        7,
      );
  }
  milli += legs(
    both([
      [14, -240],
      [44, -282],
      [40, -316],
    ]),
    MILLIPEDE,
    8,
  );
  for (let i = n - 1; i >= 0; i--)
    milli += `<rect x="-48" y="${-228 + i * 32}" width="96" height="36" rx="13" fill="${MILLIPEDE}" stroke="${INK}" stroke-width="5"/>`;
  milli += path("M-44 -214 Q-44 -262 0 -262 Q44 -262 44 -214 Z", MILLIPEDE);
  let b = "";
  const col = (
    x: number,
    body: string,
    name: string,
    one: string,
    two: string,
    three: string,
  ) =>
    move(x, 360, body) +
    big(x, 690, name, "middle", 58) +
    [one, two, three]
      .map((s, i) => big(x, 760 + i * 62, s, "middle", 46))
      .join("");
  b += col(240, ant, "Insect", "3 body sections", "6 legs", "Antennae");
  b += col(720, spider, "Spider", "2 body sections", "8 legs", "No antennae");
  b += col(
    1200,
    milli,
    "Millipede",
    "Many segments",
    "2 leg pairs on most",
    "Antennae",
  );
  return { width: 1440, height: 930, body: b };
}

function lifeCycles(): Diagram {
  const egg = (y: number) =>
    path("M-110 60 C-60 -40 60 -50 130 -20 C80 60 -20 100 -110 60 Z", LEAF) +
    stroke("M-110 60 Q10 30 116 -14", INK, 4) +
    path(
      `M-20 ${y} C-44 ${y - 20} -34 ${y - 70} -8 ${y - 76} C20 ${y - 70} 30 ${y - 20} 6 ${y} Z`,
      "#f7f1d2",
      4,
    );
  const caterpillar = (() => {
    let c = "";
    const seg = [-100, -72, -44, -16, 12, 40, 68, 96];
    // true legs behind the head, then the stubby prolegs
    c += stroke("M96 26 l8 26 M80 28 l6 26 M64 28 l4 26", INK, 7);
    for (const x of [-16, -42, -68, -98])
      c += path(`M${x - 10} 24 V50 H${x + 10} V24 Z`, "#9cbf62", 4);
    for (const x of seg)
      c += `<ellipse cx="${x}" cy="0" rx="22" ry="34" fill="#9cbf62" stroke="${INK}" stroke-width="5"/>`;
    return (
      c +
      `<circle cx="122" cy="-4" r="26" fill="#5c7d3a" stroke="${INK}" stroke-width="5"/><circle cx="130" cy="-8" r="5" fill="#fff"/>` +
      stroke("M-120 54 H160", BARK, 11)
    );
  })();
  const chrysalis =
    stroke("M-110 -110 H110", BARK, 17) +
    stroke("M0 -102 V-84", INK, 9) +
    path(
      "M0 -88 C34 -80 50 -40 46 0 C40 50 20 86 0 104 C-20 86 -40 50 -46 0 C-50 -40 -34 -80 0 -88 Z",
      "#a9cfa3",
    ) +
    stroke("M-44 -26 Q0 -10 44 -26 M-40 24 C-20 0 -10 60 0 100", INK, 4);
  const butterfly =
    [1, -1]
      .map(s =>
        move(
          0,
          0,
          `<g transform="scale(${s} 1)">${path("M8 -20 C40 -110 120 -130 146 -104 C150 -50 110 0 10 6 Z", "#e58a35")}${path("M8 6 C80 0 116 40 96 84 C60 116 20 80 8 30 Z", "#eda75c")}${stroke("M4 -48 C14 -80 26 -100 40 -112", INK, 5)}<circle cx="42" cy="-114" r="7" fill="${INK}"/></g>`,
        ),
      )
      .join("") + `<ellipse rx="11" ry="56" fill="${INK}"/>`;
  const pod =
    path("M-120 -40 H120 V90 H-120 Z", "#c9a77a", 4) +
    stroke("M-120 -40 H120", INK, 6) +
    path("M-30 -36 C-46 10 -30 60 0 66 C30 60 46 10 30 -36 Z", "#a5835a", 4) +
    [
      [-10, 0],
      [12, 6],
      [-8, 24],
      [12, 32],
      [0, 48],
    ]
      .map(
        ([x, y]) =>
          `<ellipse cx="${x}" cy="${y}" rx="8" ry="15" fill="#f4e6b8" stroke="${INK}" stroke-width="3" transform="rotate(20 ${x} ${y})"/>`,
      )
      .join("");
  /** A grasshopper that looks right. wing: how far back the wing reaches. */
  const hopper = (scale: number, wing: number) => {
    const g = "#9db55c";
    const leg = (d: string, w: number, c = g) =>
      stroke(d, INK, w + 6) + stroke(d, c, w);
    let h = leg("M40 20 L64 52 L82 92 M4 24 L14 58 L-2 92", 7, "#7c9145");
    h += path(
      "M96 -20 C110 6 90 26 60 28 L-60 26 C-110 22 -146 10 -150 4 C-140 -8 -100 -18 -40 -26 L50 -32 Z",
      g,
      5 / scale + 1,
    );
    if (wing > 0)
      h += path(
        `M56 -32 C20 -50 ${-wing * 0.5} -44 ${-wing} -14 C${-wing * 0.6} 6 10 2 56 -4 Z`,
        "#cfd9a0",
        5 / scale,
      );
    h += path(
      "M36 -34 H78 Q92 -10 80 14 H40 Q30 -10 36 -34 Z",
      "#8aa24b",
      5 / scale,
    );
    h += path(
      "M78 -34 C110 -40 122 -16 112 26 C104 38 90 34 84 24 Z",
      g,
      5 / scale,
    );
    h +=
      `<circle cx="102" cy="-14" r="9" fill="${INK}"/>` +
      stroke("M108 -34 L140 -74 M102 -36 L124 -82", INK, 5);
    h += leg("M58 20 L86 50 L100 92 M24 24 L30 60 L22 92", 7);
    h += leg("M-10 14 L-74 -74", 19) + leg("M-74 -74 L-112 84 L-86 94", 8);
    return move(0, 92 - 92 * scale, h, scale);
  };
  let b = "";
  const X = [190, 540, 890, 1240];
  const row = (y: number, title: string, items: string[], names: string[]) => {
    b += big(40, y - 200, title, start, 54);
    items.forEach((body, i) => {
      b += move(X[i]!, y, body) + big(X[i]!, y + 180, names[i]!, "middle", 48);
      if (i < 3)
        b += `<line x1="${X[i]! + 146}" y1="${y}" x2="${X[i]! + 190}" y2="${y}" stroke="#b4472e" stroke-width="13" marker-end="url(#head)"/>`;
    });
  };
  row(
    290,
    "Butterfly: complete",
    [egg(20), move(-10, 10, caterpillar, 0.95), chrysalis, butterfly],
    ["Egg", "Larva", "Pupa", "Adult"],
  );
  row(
    790,
    "Grasshopper: incomplete",
    [pod, hopper(0.5, 0), hopper(0.72, 28), move(16, 0, hopper(0.9, 170))],
    ["Eggs", "Nymph", "Older nymph", "Adult"],
  );
  return { width: 1430, height: 1010, body: b };
}

/** What a beekeeper reads on one brood frame. */
function hiveFrame(): Diagram {
  const R = 27;
  const W = Math.sqrt(3) * R;
  let b = path("M60 90 H1340 V140 H1290 V940 H110 V140 H60 Z", "#cdb489");
  b +=
    path("M150 140 H1250 V895 H150 Z", "#fff") +
    path("M150 140 H1250 V748 H150 Z", "#7d5c33");
  for (let r = 0; r < 15; r++)
    for (let c = 0; c < 23; c++) {
      const x = 176 + c * W + (r % 2 ? W / 2 : 0);
      const y = 170 + r * R * 1.5;
      if (x > 1232 || y > 740) continue;
      // honey arches over the pollen, and the pollen over the brood
      const d = Math.hypot((x - 700) / 1.35, y - 780);
      let fill = "#f7dc8a";
      let dot = "";
      if (d > 500) fill = "#f7dc8a";
      else if (d > 440) fill = (r * 5 + c * 3) % 4 ? "#d9772c" : "#e9a63a";
      else if (d > 270) fill = "#b98a55";
      else {
        fill = "#5f4526";
        dot = `<path d="M${x - 11} ${y + 7} A12 12 0 1 1 ${x + 11} ${y + 7}" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
      }
      const hex = Array.from({ length: 6 }, (_, i) => {
        const a = Math.PI / 6 + (i * Math.PI) / 3;
        return `${(x + (R - 1.5) * Math.cos(a)).toFixed(1)} ${(y + (R - 1.5) * Math.sin(a)).toFixed(1)}`;
      });
      b += `<path d="M${hex.join("L")}Z" fill="${fill}" stroke="#4a3820" stroke-width="2.5"/>${dot}`;
    }
  // queen cells hang from the bottom of the comb like peanuts
  const queenCell = (x: number) =>
    path(
      `M${x - 32} 735 C${x - 40} 790 ${x - 34} 850 ${x} 872 C${x + 34} 850 ${x + 40} 790 ${x + 32} 735 Z`,
      "#c79552",
    ) +
    stroke(
      `M${x - 22} 770 q12 10 22 0 q12 10 22 0 M${x - 22} 805 q12 10 22 0 q12 10 22 0`,
      "#8a6232",
      4,
    );
  b += queenCell(420) + queenCell(520);
  b +=
    big(700, 60, "Capped honey: smooth, pale caps", "middle", 48) +
    lead([700, 74], [700, 205]);
  b += big(1370, 330, "Pollen", start, 48) + lead([1360, 314], [1104, 378]);
  b +=
    big(1370, 560, "Capped", start, 48) +
    big(1370, 616, "brood", start, 48) +
    lead([1360, 560], [1056, 610]);
  b += big(800, 1010, "Larvae", "middle", 48) + lead([800, 964], [800, 700]);
  b +=
    big(470, 1010, "Queen cells", "middle", 48) + lead([470, 964], [430, 840]);
  return { width: 1580, height: 1040, body: b };
}

/** Fall routes. Source: Monarch Watch, US Forest Service. */
function monarchFall(): Diagram {
  let b = `<rect width="1300" height="1180" fill="#d5e8f2"/>`;
  b += `<g transform="translate(600 540) scale(1.72)">${northAmerica()}</g>`;
  const at = (x: number, y: number): [number, number] => [
    600 + x * 1.72,
    540 + y * 1.72,
  ];
  // each part is start, bend, end
  const flow = (...parts: [number, number][][]) => {
    const s = parts
      .map((part, i) => {
        const [a, c, d] = part.map(p => at(...p)) as [number, number][];
        return `${i ? "" : `M${a!.join(" ")} `}Q${c!.join(" ")} ${d!.join(" ")}`;
      })
      .join(" ");
    return (
      stroke(s, "#fff", 24) +
      `<path d="${s}" fill="none" stroke="#c4581d" stroke-width="15" marker-end="url(#head)"/>`
    );
  };
  // the Rockies, as a broken line
  b += stroke(
    `M${at(-172, -232).join(" ")} L${at(-150, -190).join(" ")} L${at(-112, -110).join(" ")} L${at(-86, -30).join(" ")} L${at(-84, 40).join(" ")}`,
    "#7a6a55",
    12,
    `stroke-dasharray="3 26"`,
  );
  b += flow(
    [
      [290, -150],
      [150, 20],
      [0, 110],
    ],
    [
      [0, 110],
      [-14, 200],
      [-8, 274],
    ],
  );
  b += flow([
    [60, -150],
    [-10, 60],
    [-44, 264],
  ]);
  b += flow(
    [
      [180, -110],
      [60, 40],
      [-18, 108],
    ],
    [
      [-18, 108],
      [-34, 190],
      [-26, 266],
    ],
  );
  b += flow([
    [-190, -170],
    [-230, -110],
    [-272, -34],
  ]);
  b += flow([
    [-150, -70],
    [-200, -10],
    [-248, 30],
  ]);
  const [mx, my] = at(-34, 299);
  b += `<circle cx="${mx}" cy="${my}" r="30" fill="#e9b949" stroke="${INK}" stroke-width="6"/>`;
  b +=
    stroke(
      `M${at(-284, -14).join(" ")} L${at(-262, 32).join(" ")} L${at(-242, 58).join(" ")}`,
      INK,
      32,
    ) +
    stroke(
      `M${at(-284, -14).join(" ")} L${at(-262, 32).join(" ")} L${at(-242, 58).join(" ")}`,
      "#e9b949",
      21,
    );
  b +=
    label(190, 1150, "Winter: mountains of central Mexico", 48, start, 700) +
    lead([mx, 1104], [mx, my + 8]);
  b +=
    label(20, 770, "Winter:", 48, start, 700) +
    label(20, 826, "California", 48, start, 700) +
    label(20, 882, "coast", 48, start, 700);
  b += lead([110, 722], [at(-262, 36)[0] - 10, at(-262, 36)[1] + 12]);
  b +=
    big(400, 90, "Rocky Mountains", "middle", 48) +
    lead([380, 106], at(-164, -214));
  return { width: 1300, height: 1180, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "hive-flight-path": hiveFlightPath,
  "insect-spider-millipede": legCount,
  "two-metamorphoses": lifeCycles,
  "brood-frame-map": hiveFrame,
  "monarch-fall-routes": monarchFall,
};
