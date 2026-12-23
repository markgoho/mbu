import { INK, LINE, text, type Diagram } from "./draw";
import { arrow, dot, GEAR, label, limb, pointer, SKIN } from "./shared/figure";
import {
  arm,
  face,
  floor,
  head,
  leg,
  neck,
  SHORTS,
  TOP,
  torso,
} from "./shared/person";

/** High school half court to scale: 18 px to a foot. Lines from the NFHS court. */
function shootingSpots(): Diagram {
  const X = (ft: number) => 500 + ft * 18;
  const Y = (ft: number) => 50 + ft * 18;
  const s = `fill="none" stroke="${INK}" stroke-width="5"`;
  let body = `<rect x="${X(-25)}" y="${Y(0)}" width="900" height="${31 * 18}" fill="#f3e3c3"/><path d="M${X(-25)} ${Y(31)} V${Y(0)} H${X(25)} V${Y(31)}" ${s}/>`;
  body += `<rect x="${X(-6)}" y="${Y(0)}" width="216" height="${19 * 18}" fill="#e9cf9f" stroke="${INK}" stroke-width="5"/>`;
  body += `<circle cx="${X(0)}" cy="${Y(19)}" r="108" ${s}/>`;
  body += `<path d="M${X(-19.75)} ${Y(0)} V${Y(5.25)} A${19.75 * 18} ${19.75 * 18} 0 0 0 ${X(19.75)} ${Y(5.25)} V${Y(0)}" ${s}/>`;
  body += `<line x1="${X(-3)}" x2="${X(3)}" y1="${Y(4)}" y2="${Y(4)}" stroke="${INK}" stroke-width="9"/><circle cx="${X(0)}" cy="${Y(5.25)}" r="15" fill="#fff" stroke="#b4472e" stroke-width="7"/>`;
  const spots: [number, number][] = [
    [-3.6, 7],
    [3.6, 7],
    [-7, 12.5],
    [7, 12.5],
    [-6, 19],
    [6, 19],
    [0, 25],
    [19.75 * Math.cos(Math.PI / 5), 5.25 + 19.75 * Math.sin(Math.PI / 5)],
  ];
  spots.forEach(([x, y], i) => {
    body +=
      `<circle cx="${X(x)}" cy="${Y(y)}" r="32" fill="#fff" stroke="${INK}" stroke-width="5"/>` +
      text(X(x), Y(y) + 17, String(i + 1), { size: 48, weight: 700 });
  });
  return { width: 1000, height: 640, body };
}

/** Where to measure a long jump: World Athletics rule 30. */
function longJumpMeasure(): Diagram {
  const print = (x: number, y: number) =>
    `<path d="M${x - 40} ${y} q0 -20 26 -18 q30 -10 50 2 q12 16 0 32 q-20 12 -50 2 q-26 2 -26 -18 Z" fill="#a98a55" stroke="${INK}" stroke-width="4"/>`;
  let body = `<rect x="20" y="180" width="330" height="200" fill="#d98a6b" stroke="${INK}" stroke-width="5"/>`;
  body += `<rect x="292" y="180" width="58" height="200" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  body += `<rect x="440" y="120" width="740" height="320" fill="#ecd9a8" stroke="${INK}" stroke-width="5"/>`;
  body += `<line x1="350" x2="350" y1="90" y2="620" stroke="#b4472e" stroke-width="7" stroke-dasharray="20 14"/>`;
  body += print(1040, 240) + print(1040, 310);
  // the hand that went down behind the feet
  body += `<g stroke="#8a6d3c" stroke-width="13" stroke-linecap="round"><ellipse cx="905" cy="345" rx="24" ry="22" fill="#a98a55" stroke="${INK}" stroke-width="4"/><path d="M932 330 l32 -10 M936 341 l36 -3 M935 352 l34 5 M928 363 l28 11 M900 320 l12 -20"/></g>`;
  body += `<line x1="880" x2="880" y1="360" y2="620" stroke="#b4472e" stroke-width="7" stroke-dasharray="20 14"/>`;
  body += `<g>${arrow("M600 570 L372 570")}${arrow("M600 570 L858 570")}</g>`;
  body += text(615, 640, "Measure this", { size: 54, weight: 700 });
  body += text(330, 66, "Takeoff line", { size: 50, weight: 700 });
  body +=
    text(1052, 66, "Feet", { size: 50, weight: 700 }) +
    pointer(1052, 82, 1045, 212);
  body +=
    text(925, 520, "Hand", { size: 50, weight: 700, anchor: "start" }) +
    pointer(970, 474, 914, 362);
  body += text(160, 296, "Runway", { size: 48 });
  body += text(600, 296, "Sand", { size: 48 });
  return { width: 1200, height: 670, body };
}

/** Rest, ice, compression and elevation together, for a sprained ankle. */
function riceAnkle(): Diagram {
  let body = floor(20, 1180, 560);
  // pillows
  for (const y of [500, 430, 364])
    body += `<rect x="780" y="${y}" width="300" height="62" rx="30" fill="#c4d6e4" stroke="${INK}" stroke-width="5"/>`;
  body += `<line x1="30" x2="1180" y1="470" y2="470" stroke="#b4472e" stroke-width="6" stroke-dasharray="18 14"/>`;
  // the other leg, bent with the foot on the floor
  body += limb(
    [
      [560, 505],
      [700, 390],
      [745, 530],
    ],
    46,
    "#c99a74",
  );
  body += limb(
    [
      [745, 540],
      [790, 546],
    ],
    28,
    "#f4f1e6",
  );
  body += limb(
    [
      [560, 510],
      [760, 400],
      [980, 318],
    ],
    50,
    SKIN,
  );
  body += limb(
    [
      [560, 510],
      [690, 438],
    ],
    62,
    SHORTS,
  );
  body += limb(
    [
      [270, 500],
      [560, 512],
    ],
    92,
    TOP,
  );
  body += limb(
    [
      [270, 498],
      [190, 500],
    ],
    34,
    SKIN,
  );
  body += head([150, 492], 52, 1, -88);
  body += limb(
    [
      [290, 520],
      [390, 536],
      [480, 534],
    ],
    34,
    SKIN,
  );
  // foot, wrap and cold pack
  body += limb(
    [
      [985, 316],
      [1016, 196],
    ],
    44,
    SKIN,
  );
  body += `<path d="M914 320 Q940 270 984 262 L1034 286 Q1036 346 1000 352 L936 376 Z" fill="#efe2c4" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M940 300 L962 366 M966 278 L994 352 M976 266 L1034 310" stroke="${INK}" stroke-width="4"/>`;
  body += `<rect x="902" y="246" width="96" height="62" rx="16" transform="rotate(-48 950 277)" fill="#9cc6e0" stroke="${INK}" stroke-width="5"/>`;
  body += `<circle cx="352" cy="470" r="14" fill="#b4472e" stroke="${INK}" stroke-width="4"/>`;
  body +=
    text(352, 380, "Heart", { size: 52, weight: 700 }) +
    pointer(352, 396, 352, 452);
  body +=
    text(690, 130, "Cold pack", { size: 52, weight: 700 }) +
    text(690, 186, "in a cloth", { size: 52, weight: 700 }) +
    pointer(812, 164, 932, 262);
  body +=
    text(1050, 130, "Wrap", { size: 52, weight: 700 }) +
    pointer(1072, 148, 1018, 312);
  return { width: 1200, height: 590, body };
}

/** A right-footed soccer kick from above. */
function plantFoot(): Diagram {
  const shoe = (x: number, y: number, turn: number, fill: string, o = "") =>
    `<path transform="translate(${x} ${y}) rotate(${turn})" d="M0 -78 C34 -78 40 -30 32 4 C28 30 32 74 0 76 C-32 74 -26 30 -30 4 C-38 -30 -30 -78 0 -78 Z" fill="${fill}" stroke="${INK}" stroke-width="5" ${o}/>`;
  let body = `<rect width="900" height="1000" fill="#e3edd6"/>`;
  body += `<path d="M250 40 H790" stroke="${INK}" stroke-width="16"/>`;
  body += text(520, 104, "Goal", { size: 50, weight: 700 });
  body += `<path d="M520 470 V130" stroke="${INK}" stroke-width="6" stroke-dasharray="18 14"/>`;
  body += `<path d="M350 420 V210" stroke="${INK}" stroke-width="6" stroke-dasharray="18 14"/>`;
  body += `<circle cx="520" cy="520" r="54" fill="#fff" stroke="${INK}" stroke-width="6"/><path d="M520 500 l20 14 l-8 24 h-24 l-8 -24 Z M520 500 V468 M540 514 L570 504 M532 538 L550 564 M508 538 L490 564 M500 514 L470 504" fill="${INK}" stroke="${INK}" stroke-width="4"/>`;
  body += shoe(350, 510, 0, GEAR);
  // approach at about 30 degrees to the line of the kick
  body += shoe(395, 760, 30, "#fff", 'stroke-dasharray="14 10"');
  body += shoe(238, 910, 30, "#fff", 'stroke-dasharray="14 10"');
  body += arrow("M452 706 Q500 664 512 604");
  body +=
    text(30, 400, "Plant foot", { size: 52, weight: 700, anchor: "start" }) +
    pointer(200, 418, 318, 488);
  body += text(612, 540, "Ball", { size: 52, weight: 700, anchor: "start" });
  body += text(480, 780, "Kicking foot", {
    size: 52,
    weight: 700,
    anchor: "start",
  });
  return { width: 900, height: 1000, body };
}

/** Bench press from the side and from above, with a spotter and light plates. */
function benchPress(): Diagram {
  let body = floor(30, 1070, 500);
  // spotter, behind the bench
  body += leg([262, 296], [268, 388], [262, 480], [304, 488]);
  body +=
    torso([282, 170], [262, 288]) +
    neck([282, 170], [300, 122]) +
    head([304, 108], 38, 1, 22);
  // rack
  body += `<path d="M420 496 V196 m0 0 h24 v-26" fill="none" stroke="${INK}" stroke-width="13"/>`;
  // bench and lifter
  body += `<path d="M400 378 V496 M700 378 V496" stroke="${INK}" stroke-width="14"/><rect x="372" y="352" width="370" height="32" rx="10" fill="#8c4a3c" stroke="${INK}" stroke-width="5"/>`;
  body += leg([668, 324], [786, 338], [790, 478], [832, 488]);
  body +=
    torso([510, 322], [664, 324]) +
    neck([510, 322], [450, 324]) +
    head([434, 316], 34, 1, -90);
  body += arm([282, 180], [372, 232], [500, 200]);
  body += `<circle cx="532" cy="172" r="52" fill="#6b7680" stroke="${INK}" stroke-width="6"/><circle cx="532" cy="172" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  body += arm([514, 318], [540, 248], [532, 182]);
  body += dot([532, 184], 15) + dot([500, 202], 14);
  body +=
    text(120, 60, "Spotter", { size: 52, weight: 700 }) +
    pointer(180, 76, 262, 104);
  body +=
    text(660, 60, "Bar over chest", {
      size: 52,
      weight: 700,
      anchor: "start",
    }) + pointer(700, 80, 568, 140);
  body +=
    text(860, 440, "Feet flat", { size: 52, weight: 700, anchor: "start" }) +
    pointer(910, 454, 840, 484);

  // from above: head at the top, elbows 45 degrees from the body
  const [cx, sy] = [430, 740];
  body += `<line x1="0" x2="1100" y1="560" y2="560" stroke="${LINE}" stroke-width="3"/>`;
  body += `<rect x="${cx - 66}" y="600" width="132" height="420" rx="12" fill="#8c4a3c" stroke="${INK}" stroke-width="5"/>`;
  body += `<path d="M${cx - 86} ${sy - 12} Q${cx} ${sy - 40} ${cx + 86} ${sy - 12} L${cx + 70} 1012 H${cx - 70} Z" fill="${TOP}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  body +=
    limb(
      [
        [cx, sy - 24],
        [cx, sy - 50],
      ],
      34,
      SKIN,
    ) + face([cx, 666], 44);
  for (const s of [-1, 1])
    body +=
      limb(
        [
          [cx + s * 80, sy + 8],
          [cx + s * 176, sy + 104],
        ],
        40,
        SKIN,
      ) +
      limb(
        [
          [cx + s * 80, sy + 8],
          [cx + s * 120, sy + 48],
        ],
        48,
        TOP,
      );
  body += `<path d="M${cx - 330} ${sy + 104} H${cx + 330}" stroke="${INK}" stroke-width="20"/><path d="M${cx - 330} ${sy + 104} H${cx + 330}" stroke="#cfd4d8" stroke-width="10"/>`;
  for (const s of [-1, 1])
    body +=
      `<rect x="${cx + s * 288 - 12}" y="${sy + 34}" width="24" height="140" rx="6" fill="#6b7680" stroke="${INK}" stroke-width="5"/>` +
      `<rect x="${cx + s * 314 - 9}" y="${sy + 84}" width="18" height="40" fill="${GEAR}" stroke="${INK}" stroke-width="5"/>` +
      `<rect x="${cx + s * 176 - 22}" y="${sy + 84}" width="44" height="40" rx="16" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>`;
  body += `<path d="M${cx + 92} ${sy + 190} A170 170 0 0 0 ${cx + 172} ${sy + 146}" fill="none" stroke="#b4472e" stroke-width="8"/>`;
  body += label(cx + 200, sy + 226, "45°", 56, "middle", 700);
  body +=
    text(830, 720, "Collar", { size: 52, weight: 700, anchor: "start" }) +
    pointer(850, 736, cx + 320, sy + 92);
  return { width: 1100, height: 1040, body };
}

export const diagrams = {
  "eight-shooting-spots": shootingSpots,
  "long-jump-measure": longJumpMeasure,
  "ankle-rice-position": riceAnkle,
  "soccer-plant-foot": plantFoot,
  "bench-press-form": benchPress,
};
