import { arrow, INK, LIGHT, type Diagram } from "./draw";
import {
  BARK,
  big,
  CHAR,
  DUFF,
  flame,
  GRASS,
  lead,
  move,
  path,
  SOIL,
  stroke,
} from "./shared/field";

const YELLOW = "#f0c64a";
const GREEN = "#7f9468";
const LEATHER = "#b98a55";
const STEEL = "#aab2b5";
const DIRT = "#d8b98a";
const WATER = "#9cc9e3";
const start = "start";

const windArrow = (x: number, y: number) =>
  `<path d="M${x - 14} ${y} V${y - 170} H${x - 48} L${x} ${y - 240} L${x + 48} ${y - 170} H${x + 14} V${y} Z" fill="#3c6e9f"/>${big(x, y + 60, "Wind", "middle", 54, "#2c5478")}`;

/** Requirement 5c. The terms are NWCG's. */
function partsOfAWildfire(): Diagram {
  const edge =
    "M610 1190 C500 1180 430 1060 415 930 C400 790 380 690 415 570 C430 460 490 385 570 380 C640 378 690 420 715 480 C735 520 760 510 800 470 L905 365 C945 330 985 370 955 415 L850 560 C820 610 830 640 880 640 L1000 640 C1050 645 1050 710 1000 716 L850 740 C800 750 800 830 785 920 C770 1060 720 1190 610 1190 Z";
  let b = `<rect width="1400" height="1340" fill="${GRASS}"/>`;
  b += path(edge, CHAR, 0) + stroke(edge, "#e8762c", 18);
  for (const [x, y, s] of [
    [450, 480, 0.7],
    [515, 415, 0.9],
    [585, 400, 1],
    [655, 425, 0.9],
    [940, 385, 0.7],
  ] as const)
    b += flame(x, y, s);
  b += path(
    "M520 760 C500 700 560 670 610 690 C660 700 670 770 630 800 C590 830 530 820 520 760 Z",
    GRASS,
  );
  b += flame(500, 175, 0.75) + flame(640, 135, 0.75);
  b += `<circle cx="610" cy="1140" r="17" fill="${YELLOW}" stroke="${INK}" stroke-width="5"/>`;
  b += windArrow(140, 480);
  b += big(735, 125, "Spot fires", start) + lead([725, 110], [672, 105]);
  b += big(735, 300, "Head", start) + lead([725, 285], [610, 372]);
  b += big(1060, 330, "Fingers", start);
  b += lead([1050, 325], [955, 385]) + lead([1110, 350], [1030, 660]);
  b += big(1090, 540, "Pocket", start) + lead([1080, 525], [905, 560]);
  b += big(730, 900, "Island", "end", 46, "#fff");
  b += stroke("M660 855 L610 770", "#fff", 5);
  b += big(600, 1020, "Black", "middle", 58, "#fff");
  b += big(1160, 1130, "Green", "middle", 58);
  b += big(45, 800, "Left", start) + big(45, 860, "flank", start);
  b += lead([190, 820], [398, 800]);
  b += big(960, 900, "Right flank", start) + lead([950, 885], [796, 885]);
  b += big(45, 1040, "Perimeter", start) + lead([290, 1025], [428, 1005]);
  b += big(760, 1290, "Rear", start) + lead([750, 1275], [645, 1190]);
  b += big(110, 1230, "Origin", start) + lead([275, 1212], [590, 1143]);
  return { width: 1400, height: 1340, body: b };
}

const person = (x: number, y: number, s = 1) =>
  move(
    x,
    y,
    `<circle r="30" fill="${YELLOW}" stroke="${INK}" stroke-width="6"/><circle r="11" fill="${INK}"/>`,
    s,
  );

/** Seen from above: the crew works from an anchor, with two ways out. */
function lcesMap(): Diagram {
  let b = `<rect width="1400" height="1240" fill="${GRASS}"/>`;
  b += `<rect y="1070" width="1400" height="80" fill="#d5d3ca"/><path d="M0 1110 H1400" stroke="#fff" stroke-width="7" stroke-dasharray="46 34"/>`;
  b += path(
    "M90 1070 C60 900 70 620 130 440 C190 280 470 270 560 430 C610 560 620 860 600 1070 Z",
    CHAR,
    0,
  );
  b += stroke(
    "M80 760 C80 640 95 540 130 440 C190 280 470 270 560 430 C585 500 600 580 606 660",
    "#e8762c",
    18,
  );
  for (const [x, y, s] of [
    [125, 470, 0.8],
    [185, 370, 1],
    [270, 330, 1.15],
    [365, 322, 1.2],
    [455, 350, 1.1],
    [530, 415, 0.9],
  ] as const)
    b += flame(x, y, s);
  b += windArrow(700, 330);
  // the line, from the road up the flank to the crew
  b += stroke("M665 1070 C675 950 682 850 676 740", INK, 34);
  b += stroke("M665 1070 C675 950 682 850 676 740", DIRT, 24);
  b += person(676, 720) + person(690, 800) + person(686, 880);
  // the hill the lookout stands on
  for (const [rx, ry] of [
    [190, 150],
    [130, 100],
    [70, 52],
  ] as const)
    b += `<ellipse cx="1130" cy="350" rx="${rx}" ry="${ry}" fill="#a7bf82" stroke="#7e955c" stroke-width="4"/>`;
  b += stroke("M1095 350 L580 470", "#2c5478", 6, `stroke-dasharray="16 14"`);
  b += stroke("M1100 370 L715 700", "#2c5478", 6, `stroke-dasharray="16 14"`);
  b += person(1130, 350);
  b += big(1130, 170, "Lookout");
  b += big(925, 610, "Radio link", start, 48);
  b += big(745, 735, "Crew", start);
  // safety zones
  b += path(
    "M150 820 Q160 740 300 740 Q440 740 440 830 Q440 930 300 930 Q150 930 150 820 Z",
    "#77726b",
    5,
    `stroke-dasharray="18 12"`,
  );
  b += big(295, 825, "Safety", "middle", 48, "#fff");
  b += big(295, 880, "zone 1", "middle", 48, "#fff");
  b += path(
    "M960 800 Q970 700 1160 700 Q1350 700 1350 820 Q1350 960 1160 960 Q960 960 960 800 Z",
    "#e9e4d4",
    5,
    `stroke-dasharray="18 12"`,
  );
  b += big(1155, 820, "Safety", "middle", 48);
  b += big(1155, 875, "zone 2", "middle", 48);
  // ways out
  b += stroke("M640 950 C580 985 520 960 458 895", "#fff", 24);
  b += `<path d="M640 950 C580 985 520 960 458 895" fill="none" stroke="#b4472e" stroke-width="14" marker-end="url(#head)"/>`;
  b += stroke("M712 900 C770 960 850 930 940 865", "#fff", 24);
  b += `<path d="M712 900 C770 960 850 930 940 865" fill="none" stroke="#b4472e" stroke-width="14" marker-end="url(#head)"/>`;
  b += big(760, 1030, "Escape routes", start, 48);
  b += big(700, 1215, "Road: the line starts here");
  b += big(300, 620, "The black", "middle", 48, "#fff");
  return { width: 1400, height: 1240, body: b };
}

function handTools(): Diagram {
  const wood = "#cdb489";
  const handle = (x: number, y: number) =>
    path(
      `M${x - 19} ${y} V850 L${x - 6} 830 L${x + 6} 862 L${x + 19} 842 V${y} Z`,
      wood,
    );
  let b = "";
  // Pulaski from the side: the axe edge is upright, the adze lies flat.
  b += handle(280, 150);
  b += path(
    "M250 190 H312 V290 H250 C200 290 170 305 128 350 C105 290 105 190 128 128 C170 175 200 190 250 190 Z",
    STEEL,
  );
  b += path(
    "M312 200 C390 196 440 222 474 300 L462 306 C420 262 380 262 312 272 Z",
    STEEL,
  );
  b += path("M252 150 H308 V190 H252 Z", wood);
  b += big(110, 100, "Axe") + lead([110, 118], [118, 175]);
  b += big(445, 130, "Adze") + lead([445, 148], [452, 255]);
  b += big(290, 940, "Pulaski", "middle", 60);
  // McLeod from the front
  b += handle(760, 250);
  b += path(
    "M630 225 L640 130 L660 130 L668 215 L690 215 L698 130 L718 130 L726 215 L748 215 L752 130 L772 130 L776 215 L798 215 L804 130 L824 130 L830 215 L852 215 L860 130 L880 130 L890 225 V345 H630 Z",
    STEEL,
  );
  b += path("M740 250 H780 V310 H740 Z", "#7d868a");
  b += stroke("M632 334 H888", "#eef2f3", 9);
  b += big(760, 90, "Rake teeth") + lead([660, 104], [650, 150]);
  b += big(985, 420, "Hoe edge") + lead([950, 375], [872, 345]);
  b += big(770, 940, "McLeod", "middle", 60);
  // Shovel from the front, blade up to match the other two
  b += handle(1230, 360);
  b += path(
    "M1230 110 C1300 160 1325 230 1322 330 L1262 372 L1250 440 H1210 L1198 372 L1138 330 C1135 230 1160 160 1230 110 Z",
    STEEL,
  );
  b += stroke(
    "M1310 318 C1312 235 1290 172 1230 124 C1170 172 1148 235 1150 318",
    "#eef2f3",
    9,
  );
  b += stroke("M1230 190 V370", "#7d868a", 7);
  b += big(1240, 70, "Sharp edge") + lead([1240, 84], [1240, 124]);
  b += big(1230, 940, "Fire shovel", "middle", 60);
  return { width: 1440, height: 980, body: b };
}

function firelineTrench(): Diagram {
  // The slope falls from the fire on the left to the green on the right.
  const y = (x: number) => 330 + 0.36 * x;
  let b = `<rect width="1400" height="1120" fill="#fff"/>`;
  const p = (x: number, dy = 0) => `${x} ${y(x) + dy}`;
  b += path(
    `M${p(0, 78)} L${p(520, 78)} L${p(800, 82)} C${p(830, 170)} ${p(900, 170)} ${p(925, 90)} C${p(945, -10)} ${p(1000, 0)} ${p(1030, 78)} L${p(1400, 78)} V1120 H0 Z`,
    SOIL,
  );
  b += path(`M${p(0)} L${p(500)} L${p(520, 78)} L${p(0, 78)} Z`, DUFF);
  b += path(`M${p(1010)} L${p(1400)} L${p(1400, 78)} L${p(1030, 78)} Z`, DUFF);
  b += stroke(`M${p(0)} L${p(495)} M${p(1015)} L${p(1400)}`, "#7fa35a", 16);
  for (const [x, s] of [
    [90, 1.3],
    [190, 1.6],
    [300, 1.35],
    [400, 1],
  ] as const)
    b += flame(x, y(x), s);
  // a burning cone caught in the trench
  const cx = 862;
  const cy = y(862) + 98;
  b += `<circle cx="${cx}" cy="${cy}" r="42" fill="#e8762c" stroke="${INK}" stroke-width="5"/>`;
  b += stroke(
    `M${cx - 28} ${cy - 12} L${cx} ${cy - 26} L${cx + 28} ${cy - 12} M${cx - 32} ${cy + 8} L${cx} ${cy - 6} L${cx + 32} ${cy + 8} M${cx - 20} ${cy + 26} L${cx} ${cy + 14} L${cx + 20} ${cy + 26}`,
    DUFF,
    7,
  );
  b += arrow(570, y(570) - 6, 760, y(760) - 6, 13);
  // cut brush on the green side
  const bx = 1230;
  const by = y(1230);
  b += stroke(
    `M${bx - 90} ${by - 40} L${bx + 90} ${by + 6} M${bx - 80} ${by - 6} L${bx + 70} ${by - 62} M${bx - 30} ${by - 80} L${bx + 40} ${by + 4} M${bx - 100} ${by - 70} L${bx + 20} ${by - 12}`,
    BARK,
    13,
  );
  b += big(60, 80, "Fire side, uphill", start);
  b += big(1370, 460, "Green side,", "end") + big(1370, 520, "downhill", "end");
  b += big(560, 380, "Bare soil") + lead([560, 396], [620, y(620) + 74]);
  b += big(860, 270, "Rolling cone,") + big(860, 330, "caught");
  b += lead([862, 346], [862, cy - 42]);
  b += big(1010, 1050, "Trench") + lead([1000, 1002], [875, y(875) + 158]);
  b += big(1240, 1000, "Lip") + lead([1210, 970], [985, y(985) + 52]);
  b += big(60, 660, "Duff", start, 50) + lead([110, 612], [130, y(130) + 45]);
  b += big(60, 860, "Mineral soil", start);
  return { width: 1400, height: 1120, body: b };
}

function gear(): Diagram {
  let b = "";
  const c = 620;
  // pack behind the shoulders
  b += path(
    `M${c - 150} 420 Q${c - 160} 340 ${c - 90} 330 H${c + 90} Q${c + 160} 340 ${c + 150} 420 V640 H${c - 150} Z`,
    "#5b6b76",
  );
  // boots
  for (const s of [-1, 1])
    b +=
      path(
        `M${c + s * 44} 1130 H${c + s * 124} L${c + s * 128} 1260 Q${c + s * 150} 1300 ${c + s * 146} 1330 H${c + s * 34} L${c + s * 40} 1260 Z`,
        "#6f4a2c",
      ) +
      stroke(
        `M${c + s * 56} 1170 H${c + s * 112} M${c + s * 56} 1205 H${c + s * 112} M${c + s * 56} 1240 H${c + s * 112}`,
        "#e8dcc6",
        6,
      );
  // pants, loose, over the boot tops
  b += path(
    `M${c - 122} 740 H${c + 122} L${c + 142} 1160 H${c + 34} L${c} 850 L${c - 34} 1160 H${c - 142} Z`,
    GREEN,
  );
  // sleeves, then gloves
  for (const s of [-1, 1]) {
    b += path(
      `M${c + s * 104} 380 C${c + s * 190} 390 ${c + s * 215} 480 ${c + s * 226} 600 L${c + s * 238} 730 H${c + s * 158} L${c + s * 146} 610 L${c + s * 120} 520 Z`,
      YELLOW,
    );
    b += path(
      `M${c + s * 152} 724 H${c + s * 244} L${c + s * 252} 810 Q${c + s * 240} 860 ${c + s * 200} 858 Q${c + s * 168} 852 ${c + s * 164} 810 L${c + s * 140} 790 Q${c + s * 134} 770 ${c + s * 154} 768 Z`,
      LEATHER,
    );
  }
  b += path(
    `M${c - 122} 384 Q${c} 350 ${c + 122} 384 L${c + 130} 760 H${c - 130} Z`,
    YELLOW,
  );
  b += stroke(`M${c} 440 V758`, INK, 4);
  // straps, belt, radio and shelter case
  b += stroke(
    `M${c - 82} 376 L${c - 88} 716 M${c + 82} 376 L${c + 88} 716`,
    "#3f4c55",
    24,
  );
  b += path(`M${c - 134} 706 H${c + 134} V752 H${c - 134} Z`, "#3f4c55");
  b += path(`M${c + 60} 470 H${c + 116} V570 H${c + 60} Z`, "#2f3437");
  b += stroke(`M${c + 72} 470 V410`, "#2f3437", 9);
  b += path(`M${c - 186} 690 H${c - 100} V830 H${c - 186} Z`, "#3e6fa0");
  // head: shroud, face, goggles, hat, chin strap
  b += path(
    `M${c - 88} 210 L${c - 108} 400 Q${c} 440 ${c + 108} 400 L${c + 88} 210 Z`,
    "#e3cf8c",
  );
  b += path(
    `M${c - 62} 200 V280 Q${c - 50} 350 ${c} 352 Q${c + 50} 350 ${c + 62} 280 V200 Z`,
    "#d9a77f",
  );
  b += stroke(
    `M${c - 62} 220 Q${c - 52} 352 ${c} 356 Q${c + 52} 352 ${c + 62} 220`,
    "#2f3437",
    9,
  );
  b += path(
    `M${c - 66} 222 H${c + 66} V276 Q${c + 20} 284 ${c} 266 Q${c - 20} 284 ${c - 66} 276 Z`,
    "#bcd9e6",
  );
  b += stroke(`M${c - 18} 322 Q${c} 330 ${c + 18} 322`, INK, 5);
  b += path(
    `M${c - 122} 214 Q${c - 120} 192 ${c - 92} 190 C${c - 90} 80 ${c + 90} 80 ${c + 92} 190 Q${c + 120} 192 ${c + 122} 214 Z`,
    "#e8a93a",
  );
  b += path(`M${c - 24} 140 H${c + 24} V178 H${c - 24} Z`, "#fff");
  const L = 330;
  const R = 910;
  const left = (y: number, s: string, to: [number, number]) =>
    big(L, y, s, "end") + lead([L + 12, y - 16], to);
  const right = (y: number, s: string, to: [number, number]) =>
    big(R, y, s, start) + lead([R - 12, y - 16], to);
  b += left(150, "Hard hat", [c - 80, 150]);
  b += left(270, "Goggles", [c - 52, 248]);
  b += left(440, "Loose shirt", [c - 150, 450]);
  b += left(650, "Pack", [c - 139, 622]);
  b += left(800, "Fire shelter", [c - 160, 770]);
  b += left(1040, "Loose pants", [c - 100, 1000]);
  b += right(150, "Headlamp", [c + 14, 160]);
  b += right(300, "Chin strap", [c + 50, 300]);
  b += right(400, "Neck shroud", [c + 86, 380]);
  b += right(540, "Radio", [c + 92, 530]);
  b += right(830, "Leather gloves", [c + 216, 800]);
  b += right(1220, "Leather boots", [c + 112, 1262]);
  return { width: 1280, height: 1370, body: b };
}

function campfireOut(): Diagram {
  const ring = (wet: boolean) => {
    let r = `<ellipse cx="0" cy="0" rx="210" ry="86" fill="${wet ? "#5b5650" : "#77706a"}" stroke="${INK}" stroke-width="5"/>`;
    if (!wet)
      for (const [x, y] of [
        [-90, -10],
        [-20, 24],
        [60, -4],
        [110, 26],
      ] as const)
        r += `<ellipse cx="${x}" cy="${y}" rx="26" ry="13" fill="#e8762c"/>`;
    return r;
  };
  const stones = () => {
    let r = "";
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 2 * Math.PI;
      r += `<ellipse cx="${232 * Math.cos(a)}" cy="${100 * Math.sin(a)}" rx="43" ry="28" fill="#c9c5ba" stroke="${INK}" stroke-width="5"/>`;
    }
    return r;
  };
  const sticks =
    path("M-120 -20 L70 26 L66 44 L-126 0 Z", DUFF) +
    path("M-60 40 L110 -34 L118 -18 L-52 56 Z", DUFF);
  const bucket =
    stroke("M62 -196 C24 -150 16 -90 10 -8", WATER, 40) +
    `<g transform="translate(130 -230) rotate(-68)">${path("M-68 -62 H68 L50 78 H-50 Z", "#b8c0c2")}<ellipse cx="0" cy="-62" rx="68" ry="17" fill="${WATER}" stroke="${INK}" stroke-width="5"/></g>`;
  const shovel = `<g transform="translate(20 10) rotate(32)">${path("M-14 -330 H14 V-90 H-14 Z", "#cdb489")}${path("M-48 -96 H48 V-20 Q30 30 0 40 Q-30 30 -48 -20 Z", "#aab2b5")}</g>${stroke("M-120 -50 A130 46 0 0 1 -30 -78", "#b4472e", 12, `marker-end="url(#head)"`)}`;
  // back of the hand toward the ash: palm and curled fingers face up
  const hand = `<g transform="translate(20 -150)">${path("M270 -96 L110 -44 L118 26 L290 -10 Z", "#8fb0cc")}${path("M34 -44 C24 -84 -4 -104 -26 -94 C-38 -82 -26 -66 -16 -40 Z", "#d9a77f")}${path("M118 -46 C60 -50 0 -46 -60 -34 C-104 -26 -142 -20 -144 -4 C-144 12 -110 18 -60 26 C0 34 60 36 124 24 Z", "#d9a77f")}${stroke("M-20 -30 L-128 -8 M-14 -14 L-112 6", INK, 4)}</g>${stroke("M-70 -90 V-20 M0 -90 V-20 M70 -90 V-20", "#b4472e", 9, `stroke-dasharray="4 16"`)}`;
  const cell = (
    x: number,
    y: number,
    n: string,
    wet: boolean,
    extra: string,
    bits = "",
  ) =>
    move(x, y, stones() + ring(wet) + bits + extra) +
    big(x, y + 210, n, "middle", 58);
  let b = `<rect width="1300" height="1330" fill="${LIGHT}"/>`;
  b += cell(330, 390, "1. Drown", false, bucket, sticks);
  b += cell(960, 390, "2. Stir", true, shovel, sticks);
  b += cell(330, 1050, "3. Drown again", true, bucket, sticks);
  b += cell(960, 1050, "4. Feel for heat", true, hand);
  return { width: 1300, height: 1330, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "wildfire-parts-map": partsOfAWildfire,
  "lces-crew-map": lcesMap,
  "pulaski-mcleod-shovel": handTools,
  "fireline-downhill-trench": firelineTrench,
  "wildland-gear-labels": gear,
  "campfire-drown-stir-feel": campfireOut,
};
