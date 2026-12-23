import {
  ARROW,
  arrow,
  INK,
  LIGHT,
  limb,
  limbs,
  line,
  MARK,
  PANTS,
  shape,
  SHIRT,
  SKIN,
  text,
  type Diagram,
} from "./draw";

const CLOTH = "#f4f1e6";
const BONE = "#f3ead2";
const start = { anchor: "start" } as const;

/** Where the hands go, then how to push. Sources: American Red Cross, AHA. */
function cprHands(): Diagram {
  // 11.5 px to a centimetre: shoulders 40 cm, breastbone 19 cm
  let body = shape(
    "M425 20 L425 95 Q420 125 330 145 Q255 165 245 250 L225 600 L330 600 L330 430 Q345 520 335 600 L665 600 Q655 520 670 430 L670 600 L775 600 L755 250 Q745 165 670 145 Q580 125 575 95 L575 20 Z",
    SKIN,
  );
  for (const [y, w] of [
    [215, 105],
    [260, 120],
    [305, 128],
    [350, 130],
  ] as const)
    body += `<path d="M485 ${y} Q${500 - w} ${y - 10} ${500 - w} ${y + 38} M515 ${y} Q${500 + w} ${y - 10} ${500 + w} ${y + 38}" fill="none" stroke="#a97c58" stroke-width="5"/>`;
  body += shape(
    "M470 160 L530 160 L522 215 L526 350 L508 378 L500 398 L492 378 L474 350 L478 215 Z",
    BONE,
  );
  for (const x of [385, 615])
    body += `<circle cx="${x}" cy="296" r="11" fill="#9c6a4a"/>`;
  body += `<ellipse cx="500" cy="318" rx="62" ry="40" fill="${ARROW}" fill-opacity=".85" stroke="${INK}" stroke-width="4"/>`;
  body += text(20, 80, "Breastbone", { ...start, size: 48, weight: 700 });
  body += line(200, 95, 474, 190);
  body += text(790, 300, "Heel of", { ...start, size: 48, weight: 700 });
  body += text(790, 355, "hand", { ...start, size: 48, weight: 700 });
  body += line(780, 315, 562, 318);

  // The push: the rescuer kneels on the far side, facing us.
  const g = 1240;
  body += `<rect x="20" y="${g}" width="960" height="16" fill="${INK}" opacity=".25"/>`;
  // rescuer's body, knees and head, behind the patient
  body += limb(
    [
      [395, 1200],
      [440, 1060],
    ],
    80,
    PANTS,
  );
  body += limb(
    [
      [585, 1200],
      [540, 1060],
    ],
    80,
    PANTS,
  );
  body += shape("M395 800 Q490 770 585 800 L560 1070 L420 1070 Z", SHIRT);
  body += limb(
    [
      [490, 760],
      [490, 800],
    ],
    40,
    SKIN,
  );
  body += `<circle cx="490" cy="715" r="58" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
  body += `<path d="M432 712 Q434 655 490 655 Q546 655 548 712 Q490 680 432 712 Z" fill="${INK}"/>`;
  // patient on their back, head to the left
  body += `<g transform="translate(26 0)">`;
  body += limbs(
    [
      [
        [660, 1188],
        [1020, 1200],
      ],
      74,
      PANTS,
    ],
    [
      [
        [370, 1168],
        [650, 1180],
      ],
      112,
      "#c9d6b4",
    ],
    [
      [
        [270, 1186],
        [340, 1180],
      ],
      46,
      SKIN,
    ],
  );
  body += `<circle cx="225" cy="1172" r="58" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
  body += shape("M212 1116 L222 1096 L240 1115", SKIN);
  body += `<path d="M168 1172 Q166 1226 222 1230 Q180 1200 190 1140 Q172 1150 168 1172 Z" fill="${INK}"/>`;
  body += "</g>";
  // straight arms, hands stacked on the lower half of the breastbone
  body += limb(
    [
      [408, 830],
      [474, 1082],
    ],
    42,
    SKIN,
  );
  body += limb(
    [
      [572, 830],
      [500, 1082],
    ],
    42,
    SKIN,
  );
  body += shape(
    "M442 1080 Q487 1062 534 1080 L540 1104 Q487 1116 436 1104 Z",
    SKIN,
  );
  body += shape(
    "M410 1100 Q470 1086 520 1098 L522 1116 Q470 1124 408 1116 Z",
    SKIN,
  );
  body += text(600, 850, "Arms straight", {
    ...start,
    size: 48,
    weight: 700,
  });
  body += line(595, 850, 562, 900);
  body += arrow(690, 960, 690, 1085, 16);
  body += text(725, 1010, "At least", { ...start, size: 48, weight: 700 });
  body += text(725, 1065, "2 inches", { ...start, size: 48, weight: 700 });
  body += arrow(290, 1080, 290, 960, 16);
  body += text(260, 1000, "Let it rise", {
    anchor: "end",
    size: 48,
    weight: 700,
  });
  body += text(260, 1055, "all the way", {
    anchor: "end",
    size: 48,
    weight: 700,
  });
  return { width: 1000, height: 1275, body };
}

function tourniquet(x: number, y: number, h: number): string {
  // band across the limb, with the rod that tightens it
  return (
    `<rect x="${x}" y="${y - h / 2 - 8}" width="72" height="${h + 16}" rx="8" fill="${INK}"/>` +
    `<rect x="${x + 10}" y="${y - 14}" width="150" height="26" rx="13" transform="rotate(-62 ${x + 36} ${y})" fill="${MARK}" stroke="${INK}" stroke-width="4"/>`
  );
}

const wound = (x: number, y: number) =>
  `<path d="M${x - 26} ${y - 8} Q${x} ${y - 44} ${x + 24} ${y - 6} Q${x + 34} ${y + 30} ${x} ${y + 26} Q${x - 36} ${y + 28} ${x - 26} ${y - 8} Z" fill="#a3271c" stroke="${INK}" stroke-width="4"/>`;

const noGo = (x: number, y: number, r: number) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" fill-opacity=".55" stroke="${ARROW}" stroke-width="10" stroke-dasharray="20 14"/><path d="M${x - r * 0.45} ${y - r * 0.45} L${x + r * 0.45} ${y + r * 0.45} M${x + r * 0.45} ${y - r * 0.45} L${x - r * 0.45} ${y + r * 0.45}" stroke="${ARROW}" stroke-width="12"/>`;

/** 48 px to an inch along the arm. Source: American Red Cross. */
function tourniquetPlacement(): Diagram {
  // arm: shoulder on the left, elbow at 420, wrist at 900
  const y = 250;
  let body = limbs(
    [
      [
        [20, y],
        [420, y],
      ],
      124,
      SKIN,
    ],
    [
      [
        [420, y],
        [900, y],
      ],
      96,
      SKIN,
    ],
    [
      [
        [900, y],
        [990, y],
      ],
      84,
      SKIN,
    ],
    [
      [
        [990, y - 24],
        [1060, y - 26],
      ],
      24,
      SKIN,
    ],
    [
      [
        [990, y + 2],
        [1070, y + 2],
      ],
      24,
      SKIN,
    ],
    [
      [
        [985, y + 28],
        [1055, y + 30],
      ],
      24,
      SKIN,
    ],
    [
      [
        [930, y - 34],
        [985, y - 66],
      ],
      24,
      SKIN,
    ],
  );
  body += noGo(420, y, 66);
  body += tourniquet(548, y, 104);
  body += wound(775, y);
  body += `<path d="M622 ${y + 74} L622 ${y + 100} L748 ${y + 100} L748 ${y + 74}" fill="none" stroke="${INK}" stroke-width="6"/>`;
  body += text(685, y + 160, "2–3 inches", { size: 52, weight: 700 });
  body += text(800, 130, "Wound", { ...start, size: 52, weight: 700 });
  body += line(825, 145, 785, 220);
  body += text(420, 130, "Never on a joint", { size: 52, weight: 700 });
  body += arrow(190, 130 + 250, 60, 130 + 250, 14);
  body += text(210, 398, "To heart", { ...start, size: 52, weight: 700 });

  // leg: hip on the left, knee at 520
  const k = 640;
  body += limbs(
    [
      [
        [20, k],
        [520, k],
      ],
      170,
      SKIN,
    ],
    [
      [
        [520, k],
        [1000, k],
      ],
      124,
      SKIN,
    ],
    [
      [
        [1010, k + 10],
        [1010, k - 95],
      ],
      74,
      SKIN,
    ],
  );
  body += noGo(520, k, 78);
  body += tourniquet(290, k, 178);
  body += wound(655, k);
  body += text(540, 800, "Wound close to a joint? Go above the joint.", {
    size: 50,
    weight: 700,
  });
  return { width: 1100, height: 830, body };
}

/** Seen from above. Source: First Aid pamphlet, page 72; Red Cross. */
function recoveryPosition(): Diagram {
  let body = `<rect x="20" y="20" width="1160" height="650" rx="20" fill="${LIGHT}"/>`;
  // lower arm, stretched out past the head
  body += limb(
    [
      [420, 300],
      [120, 238],
    ],
    46,
    SKIN,
  );
  body += `<ellipse cx="100" cy="234" rx="36" ry="24" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
  // lower leg, straight
  body += limbs(
    [
      [
        [740, 262],
        [930, 268],
        [1100, 262],
      ],
      70,
      PANTS,
    ],
    [
      [
        [1112, 262],
        [1118, 318],
      ],
      40,
      INK,
    ],
  );
  // body
  body += limb(
    [
      [430, 262],
      [720, 262],
    ],
    132,
    SHIRT,
  );
  // top leg, hip and knee bent, knee on the ground in front
  body += limbs(
    [
      [
        [735, 268],
        [760, 460],
        [935, 480],
      ],
      76,
      PANTS,
    ],
    [
      [
        [955, 482],
        [950, 540],
      ],
      40,
      INK,
    ],
  );
  // head in profile: the face looks the same way as the chest, tilted back
  body += limb(
    [
      [350, 262],
      [400, 262],
    ],
    52,
    SKIN,
  );
  body += `<g transform="translate(296 254) rotate(22)">
    ${shape("M-9 58 L-2 86 L16 60 Z", SKIN)}
    <circle r="66" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>
    <path d="M-66 10 A66 66 0 1 1 62 -22 Q20 -34 -4 -4 Q-30 -10 -66 10 Z" fill="${INK}"/>
    <path d="M-38 34 L-18 34 M22 44 L30 56" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>
  </g>`;
  // top arm, bent, hand flat on the ground in front
  body += limb(
    [
      [440, 262],
      [530, 390],
      [420, 450],
    ],
    46,
    SKIN,
  );
  body += `<ellipse cx="398" cy="462" rx="36" ry="24" transform="rotate(-25 398 462)" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
  body += text(60, 110, "Head on lower arm", {
    ...start,
    size: 52,
    weight: 700,
  });
  body += line(190, 125, 190, 215);
  body += text(60, 635, "Top hand in front", {
    ...start,
    size: 52,
    weight: 700,
  });
  body += line(330, 590, 385, 488);
  body += text(690, 635, "Top knee bent", { ...start, size: 52, weight: 700 });
  body += line(770, 590, 766, 506);
  return { width: 1200, height: 690, body };
}

/** Seen from above. Source: First Aid pamphlet, page 51. */
function femurSplint(): Diagram {
  const splint = (x1: number, x2: number, y: number) =>
    `<rect x="${x1}" y="${y}" width="${x2 - x1}" height="34" rx="8" fill="#c89b62" stroke="${INK}" stroke-width="4"/>`;
  const tie = (x: number, y1: number, y2: number) =>
    `<rect x="${x - 15}" y="${y1}" width="30" height="${y2 - y1}" rx="8" fill="${CLOTH}" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M${x} ${y2 - 14} l-24 -16 v32 Z M${x} ${y2 - 14} l24 -16 v32 Z" fill="${CLOTH}" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  let body = "";
  // arms: far one down, near one lifted out of the way of the splint
  body += limb(
    [
      [300, 185],
      [430, 130],
      [560, 140],
    ],
    42,
    SKIN,
  );
  body += limb(
    [
      [300, 335],
      [230, 450],
      [110, 430],
    ],
    42,
    SKIN,
  );
  // good leg, then injured leg
  body += limbs(
    [
      [
        [640, 215],
        [900, 170],
        [1170, 130],
      ],
      78,
      PANTS,
    ],
    [
      [
        [1190, 128],
        [1206, 78],
      ],
      44,
      INK,
    ],
  );
  body += limbs(
    [
      [
        [640, 315],
        [1170, 335],
      ],
      82,
      PANTS,
    ],
    [
      [
        [1188, 338],
        [1196, 290],
      ],
      44,
      INK,
    ],
  );
  body += shape(
    "M285 165 Q290 150 330 155 L600 172 Q650 180 655 260 Q650 345 600 352 L330 365 Q290 368 285 350 Z",
    SHIRT,
  );
  body += limb(
    [
      [240, 260],
      [280, 260],
    ],
    44,
    SKIN,
  );
  body += `<circle cx="180" cy="260" r="66" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
  body += `<path d="M190 195 Q112 190 112 260 Q112 330 190 325 Q150 300 150 260 Q150 220 190 195 Z" fill="${INK}"/>`;
  // splints
  body += splint(335, 1230, 384);
  body += splint(690, 1230, 244);
  // the break
  body += `<path d="M780 300 l24 24 l-26 10 l28 26" fill="none" stroke="#fff" stroke-width="18"/><path d="M780 300 l24 24 l-26 10 l28 26" fill="none" stroke="#a3271c" stroke-width="10"/>`;
  // ties: chest, hip, above and below the break, knee, ankle
  body += tie(400, 146, 426);
  body += tie(590, 160, 426);
  body += tie(728, 232, 426);
  body += tie(858, 232, 426);
  body += tie(930, 232, 426);
  body += tie(1130, 232, 426);
  body += text(400, 550, "Outer splint: armpit to heel", {
    size: 52,
    weight: 700,
  });
  body += line(660, 505, 660, 420);
  body += text(300, 60, "Inner splint: crotch to heel", {
    ...start,
    size: 52,
    weight: 700,
  });
  body += line(720, 76, 720, 242);
  body += text(930, 625, "Break: no tie on it", { size: 52, weight: 700 });
  body += line(792, 580, 792, 370);
  return { width: 1260, height: 650, body };
}

/** A bent elbow, from the side. */
function jointTissues(): Diagram {
  // skin
  let body = shape(
    "M250 20 Q235 300 262 470 Q250 640 300 690 Q360 735 520 722 L960 690 L960 545 L690 520 Q600 500 580 420 Q625 220 560 20 Z",
    "#f3dcc8",
  );
  // forearm bone and upper-arm bone
  body += shape(
    "M352 610 Q300 600 318 560 Q332 540 362 556 Q372 600 420 600 Q440 575 480 585 L960 592 L960 648 L480 660 Q380 675 352 610 Z",
    BONE,
  );
  body += shape(
    "M335 20 L330 430 Q305 470 340 520 Q372 560 420 566 Q470 560 462 510 Q440 470 395 430 L398 20 Z",
    BONE,
  );
  // muscle and its tendon to the forearm bone
  body += shape(
    "M462 330 Q492 440 520 594 L560 596 Q540 440 508 330 Z",
    "#fff",
  );
  body += shape(
    "M440 20 Q418 180 452 330 Q482 372 518 330 Q590 180 530 20 Z",
    "#c2604f",
  );
  // ligament, bone to bone across the joint
  body += shape("M368 470 L410 470 L425 632 L380 632 Z", MARK);
  const label = (
    x: number,
    y: number,
    s: string,
    tx: number,
    ty: number,
    left: boolean,
  ) =>
    line(x + (left ? 12 : -12), y - 18, tx, ty) +
    text(x, y, s, {
      anchor: left ? "end" : "start",
      size: 56,
      weight: 700,
    });
  body += label(205, 160, "Bone", 340, 142, true);
  body += label(205, 560, "Joint", 345, 542, true);
  body += label(690, 170, "Muscle", 540, 152, false);
  body += label(690, 400, "Tendon", 528, 460, false);
  body += line(402, 600, 402, 780);
  body += text(402, 830, "Ligament", { size: 56, weight: 700 });
  return { width: 980, height: 860, body };
}

/** Source: First Aid pamphlet, pages 52 and 54. */
function armSling(): Diagram {
  const person = (x: number) =>
    shape(
      `M${x - 45} 190 Q${x - 60} 235 ${x - 160} 255 Q${x - 195} 270 ${x - 200} 330 L${x - 190} 760 L${x + 190} 760 L${x + 200} 330 Q${x + 195} 270 ${x + 160} 255 Q${x + 60} 235 ${x + 45} 190 Z`,
      SHIRT,
    ) +
    shape(
      `M${x - 42} 175 L${x - 46} 222 Q${x} 262 ${x + 46} 222 L${x + 42} 175 Z`,
      SKIN,
    ) +
    `<circle cx="${x}" cy="125" r="78" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M${x - 78} 122 Q${x - 74} 45 ${x} 45 Q${x + 74} 45 ${x + 78} 122 Q${x} 72 ${x - 78} 122 Z" fill="${INK}"/>`;
  const goodArm = (x: number) =>
    limb(
      [
        [x + 200, 320],
        [x + 225, 540],
        [x + 215, 735],
      ],
      56,
      SKIN,
    );
  const arm = (x: number) =>
    limbs(
      [
        [
          [x - 188, 320],
          [x - 195, 560],
        ],
        62,
        SKIN,
      ],
      [
        [
          [x - 195, 560],
          [x + 85, 505],
        ],
        58,
        SKIN,
      ],
      [
        [
          [x + 85, 505],
          [x + 145, 490],
        ],
        46,
        SKIN,
      ],
    );
  const a = 330;
  const b = 1000;
  let body = person(a) + goodArm(a);
  // open cloth under the forearm: point past the elbow, long edge down
  body += shape(
    `M${a + 62} 190 L${a + 140} 262 L${a + 165} 760 L${a + 130} 790 L${a - 315} 560 Z`,
    CLOTH,
  );
  body += arm(a);
  body += arrow(a + 60, 745, a - 10, 610, 14);
  body += text(12, 720, "Point", { ...start, size: 52, weight: 700 });
  body += line(62, 672, 50, 578);
  body += text(a, 870, "1. Cloth under the arm", { size: 52, weight: 700 });

  body += person(b) + goodArm(b);
  // back layer: from the hand up to the good shoulder
  body += shape(
    `M${b + 40} 205 L${b + 80} 232 L${b + 128} 535 L${b - 60} 560 Z`,
    CLOTH,
  );
  body += arm(b);
  // front layer: over the forearm, up to the neck on the injured side
  body += shape(
    `M${b - 42} 196 L${b - 92} 236 L${b - 235} 540 Q${b - 245} 605 ${b - 190} 612 L${b + 112} 548 L${b + 122} 456 Z`,
    CLOTH,
  );
  // knot at the side of the neck
  body += shape(
    `M${b - 66} 205 l-46 -34 l-12 40 Z M${b - 66} 205 l-60 26 l22 32 Z`,
    CLOTH,
  );
  body += `<circle cx="${b - 64}" cy="206" r="17" fill="${CLOTH}" stroke="${INK}" stroke-width="4"/>`;
  body += text(b - 150, 150, "Knot", { anchor: "end", size: 52, weight: 700 });
  body += line(b - 142, 145, b - 100, 185);
  body += text(b, 870, "2. Hand above elbow", { size: 52, weight: 700 });
  return { width: 1300, height: 900, body };
}

function strokeSigns(): Diagram {
  const x = 300;
  let body = `<ellipse cx="${x}" cy="270" rx="185" ry="225" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>`;
  body += `<path d="M${x - 186} 250 Q${x - 170} 40 ${x} 40 Q${x + 170} 40 ${x + 186} 250 Q${x + 150} 120 ${x} 120 Q${x - 150} 120 ${x - 186} 250 Z" fill="${INK}"/>`;
  const eye = (ex: number, ey: number, lid: number) =>
    `<ellipse cx="${ex}" cy="${ey}" rx="38" ry="22" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="${ex}" cy="${ey + 2}" r="13" fill="${INK}"/>` +
    (lid
      ? `<path d="M${ex - 40} ${ey + 2} Q${ex} ${ey - 24} ${ex + 40} ${ey + 8} L${ex + 40} ${ey - 26} L${ex - 40} ${ey - 26} Z" fill="${SKIN}"/><path d="M${ex - 40} ${ey - 2} Q${ex} ${ey - 10} ${ex + 40} ${ey + 8}" fill="none" stroke="${INK}" stroke-width="6"/>`
      : "");
  body += eye(x - 78, 235, 0) + eye(x + 78, 245, 1);
  body += `<path d="M${x - 118} 192 Q${x - 78} 168 ${x - 38} 190 M${x + 38} 200 Q${x + 78} 194 ${x + 118} 216" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  body += `<path d="M${x - 6} 250 L${x - 20} 318 L${x + 10} 322" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  // smile up on one side, sagging on the other
  body += `<path d="M${x - 92} 360 Q${x - 60} 408 ${x} 402 Q${x + 60} 396 ${x + 92} 436" fill="none" stroke="#8c2f24" stroke-width="15" stroke-linecap="round"/>`;
  body += arrow(x + 230, 330, x + 125, 415, 14);
  body += text(x, 590, "Face droops", { size: 60, weight: 700 });

  const p = 960;
  body += limb(
    [
      [p - 85, 250],
      [p - 290, 245],
    ],
    48,
    SKIN,
  );
  body += limb(
    [
      [p + 85, 250],
      [p + 235, 390],
    ],
    48,
    SKIN,
  );
  body += shape(
    `M${p - 40} 185 Q${p - 110} 200 ${p - 112} 270 L${p - 95} 510 L${p + 95} 510 L${p + 112} 270 Q${p + 110} 200 ${p + 40} 185 Z`,
    SHIRT,
  );
  body += `<circle cx="${p}" cy="115" r="75" fill="${SKIN}" stroke="${INK}" stroke-width="4"/>`;
  body += `<path d="M${p - 75} 112 Q${p - 70} 38 ${p} 38 Q${p + 70} 38 ${p + 75} 112 Q${p} 66 ${p - 75} 112 Z" fill="${INK}"/>`;
  body += `<line x1="${p + 120}" x2="${p + 300}" y1="235" y2="235" stroke="${INK}" stroke-width="6" stroke-dasharray="16 14"/>`;
  body += arrow(p + 265, 255, p + 265, 345, 14);
  body += text(p, 590, "One arm drifts", { size: 60, weight: 700 });
  return { width: 1290, height: 620, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "cpr-hands-and-push": cprHands,
  "tourniquet-above-wound": tourniquetPlacement,
  "recovery-position-from-above": recoveryPosition,
  "femur-splint-two-boards": femurSplint,
  "elbow-tissues": jointTissues,
  "arm-sling-two-steps": armSling,
  "stroke-face-and-arm-signs": strokeSigns,
};
