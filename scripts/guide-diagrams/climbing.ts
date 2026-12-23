import { INK, LINE, text, type Diagram } from "./draw";
import {
  arrow,
  at,
  dot,
  GEAR,
  helmetHead,
  label,
  limb,
  PANTS,
  pointer,
  profile,
  reach,
  rope,
  SHIRT,
  SKIN,
  type Point,
} from "./shared/figure";

const ROCK = "#d5d0c0";
const BRAKE = "#f1b6a3";
const GLOVE = "#8a5a35";
const GUIDE = "#dfe6d3";

/** Taking in slack: pull, brake, under, slide. */
function belayCycle(): Diagram {
  const [w, h] = [600, 800];
  const device: Point = [275, 470];
  const shoulder: Point = [400, 260];
  const panel = (
    i: number,
    title: string,
    guide: Point,
    brake: Point,
    strand: string,
    extra: string,
    guideArm = 150,
  ) => {
    const arms = [
      reach(shoulder, guide, guideArm, guideArm, -1, 34, GUIDE),
      dot(guide, 25),
      reach(shoulder, brake, 165, 165, -1, 34, BRAKE),
      dot(brake, 25),
    ];
    return at(
      (i % 2) * w,
      Math.floor(i / 2) * h,
      `<rect x="8" y="8" width="${w - 16}" height="${h - 16}" fill="none" stroke="${LINE}" stroke-width="3"/>` +
        text(36, 70, title, { size: 54, weight: 700, anchor: "start" }) +
        `<g transform="translate(100 0)">` +
        limb(
          [
            [415, 500],
            [420, 745],
          ],
          80,
          PANTS,
        ) +
        limb(
          [
            [405, 270],
            [410, 470],
          ],
          90,
          SHIRT,
        ) +
        helmetHead([395, 170], 48, -1, -12) +
        limb(
          [
            [365, 482],
            [455, 482],
          ],
          16,
          GEAR,
        ) +
        limb(
          [
            [360, 484],
            [322, 478],
          ],
          9,
          GEAR,
        ) +
        `<rect x="284" y="462" width="44" height="28" rx="14" fill="none" stroke="${INK}" stroke-width="7"/>` +
        rope(`M150 110 L${device[0]} ${device[1]}`) +
        rope(strand) +
        `<rect x="${device[0] - 26}" y="${device[1] - 17}" width="42" height="36" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>` +
        arms.join("") +
        extra +
        "</g>",
    );
  };
  const body =
    panel(
      0,
      "1. Pull",
      [222, 330],
      [135, 520],
      "M275 470 L135 520 Q105 600 100 740",
      arrow("M125 200 L160 300") +
        arrow("M300 540 L215 568") +
        label(150, 385, "Guide", 44, "end") +
        label(150, 435, "hand", 44, "end") +
        pointer(95, 345, 205, 332) +
        label(230, 690, "Brake hand", 44, "middle") +
        pointer(165, 650, 142, 536),
    ) +
    panel(
      1,
      "2. Brake",
      [240, 380],
      [280, 610],
      "M275 470 L280 610 L275 745",
      arrow("M195 480 L195 610") +
        label(165, 590, "Brake", 44, "end") +
        label(165, 640, "hand", 44, "end") +
        label(190, 385, "Guide hand", 44, "end"),
    ) +
    panel(
      2,
      "3. Under",
      [277, 712],
      [279, 628],
      "M275 470 L280 590 L275 745",
      label(238, 642, "Brake hand", 44, "end") +
        label(238, 728, "Guide hand", 44, "end"),
      240,
    ) +
    panel(
      3,
      "4. Slide",
      [277, 712],
      [279, 572],
      "M275 470 L280 590 L275 745",
      arrow("M205 650 L205 560") +
        label(170, 580, "Brake", 44, "end") +
        label(170, 628, "hand", 44, "end") +
        label(238, 728, "Guide hand", 44, "end"),
      240,
    );
  return { width: 2 * w, height: 2 * h, body };
}

function helmetAndHarness(): Diagram {
  const helmet = `
    <path d="M-20 5 L30 160 M75 5 L30 160 L-60 228 Q-110 262 -140 240" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>
    <path d="M-195 5 C-190 -120 -100 -178 -10 -178 C100 -178 180 -110 182 5 Z" fill="${GEAR}" stroke="${INK}" stroke-width="6"/>
    <rect x="150" y="12" width="46" height="34" rx="8" fill="#fff" stroke="${INK}" stroke-width="6"/>`;
  const left = at(
    400,
    420,
    profile(helmet) +
      limb(
        [
          [-300, 25],
          [-186, 25],
        ],
        24,
        SKIN,
      ) +
      limb(
        [
          [-235, 330],
          [-128, 252],
        ],
        24,
        SKIN,
      ),
  );
  const hip = 1090;
  const harness =
    `<path d="M${hip - 135} 190 C${hip - 118} 330 ${hip - 118} 380 ${hip - 150} 470 L${hip - 168} 830 L${hip - 18} 830 L${hip} 600 L${hip + 18} 830 L${hip + 168} 830 L${hip + 150} 470 C${hip + 118} 380 ${hip + 118} 330 ${hip + 135} 190 Z" fill="${PANTS}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>
    <path d="M${hip - 135} 190 C${hip - 118} 330 ${hip - 118} 370 ${hip - 132} 410 L${hip + 132} 410 C${hip + 118} 370 ${hip + 118} 330 ${hip + 135} 190 Z" fill="${SHIRT}" stroke="${INK}" stroke-width="6"/>
    <path d="M${hip - 142} 462 q26 -26 52 0 M${hip + 142} 462 q-26 -26 -52 0" fill="none" stroke="${INK}" stroke-width="6"/>` +
    limb(
      [
        [hip - 128, 385],
        [hip + 128, 385],
      ],
      36,
      GEAR,
    ) +
    limb(
      [
        [hip - 156, 640],
        [hip - 40, 640],
        [hip - 8, 590],
      ],
      26,
      GEAR,
    ) +
    limb(
      [
        [hip + 156, 640],
        [hip + 40, 640],
        [hip + 8, 590],
      ],
      26,
      GEAR,
    ) +
    `<rect x="${hip - 17}" y="375" width="34" height="222" rx="17" fill="#fff" fill-opacity=".85" stroke="${INK}" stroke-width="9"/>`;
  const body =
    left +
    harness +
    label(390, 80, "Helmet", 60, "middle", 700) +
    label(hip, 80, "Harness", 60, "middle", 700) +
    label(390, 200, "Level", 46) +
    label(24, 385, "1 finger", 46, "start") +
    label(24, 790, "1 finger", 46, "start") +
    label(735, 330, "Belt above", 46) +
    label(735, 382, "hip bones", 46) +
    pointer(850, 365, hip - 115, 385) +
    label(735, 530, "Belay loop", 46) +
    pointer(860, 515, hip - 4, 500) +
    label(735, 690, "Snug leg", 46) +
    label(735, 742, "loops", 46) +
    pointer(840, 675, hip - 130, 642);
  return { width: 1290, height: 860, body };
}

function climbingPosition(): Diagram {
  const wall = (x: number, holds: Point[]) =>
    `<rect x="${x}" y="110" width="70" height="790" fill="${ROCK}" stroke="${INK}" stroke-width="4"/>` +
    holds
      .map(
        ([hx, hy]) =>
          `<path d="M${hx + 22} ${hy - 20} L${hx - 26} ${hy - 8} L${hx + 22} ${hy + 22} Z" fill="#8a7a5c" stroke="${INK}" stroke-width="4"/>`,
      )
      .join("");
  const climber = (
    hip: Point,
    shoulder: Point,
    hand: Point,
    foot: Point,
    armBend: 1 | -1,
    arm: number,
    knee: 1 | -1,
    leg: number,
  ) =>
    rope(`M${hip[0] + 34} ${hip[1] - 14} L${hip[0] + 40} 118`) +
    reach(hip, foot, leg, leg, knee, 44, PANTS) +
    limb([shoulder, hip], 72, SHIRT) +
    limb(
      [
        [hip[0] - 32, hip[1] - 12],
        [hip[0] + 32, hip[1] - 12],
      ],
      14,
      GEAR,
    ) +
    limb(
      [
        [foot[0] - 14, foot[1] + 8],
        [foot[0] + 34, foot[1] + 6],
      ],
      24,
      "#5b5b5b",
    ) +
    helmetHead([shoulder[0] + 6, shoulder[1] - 88], 44, 1, -25) +
    reach(shoulder, hand, arm, arm, armBend, 30, SKIN) +
    dot(hand, 20);
  const body =
    wall(470, [
      [470, 250],
      [470, 780],
    ]) +
    climber([392, 560], [368, 400], [448, 248], [430, 742], -1, 86, -1, 100) +
    text(300, 70, "Hips close", { size: 58, weight: 700 }) +
    label(20, 330, "Arm", 46, "start") +
    label(20, 382, "straight", 46, "start") +
    pointer(205, 350, 395, 330) +
    label(20, 560, "Weight", 46, "start") +
    label(20, 612, "on feet", 46, "start") +
    arrow("M250 580 L250 760") +
    wall(1060, [
      [1060, 350],
      [1060, 780],
    ]) +
    climber([800, 660], [820, 470], [1038, 348], [1020, 742], 1, 135, -1, 128) +
    text(870, 70, "Hips out", { size: 58, weight: 700 }) +
    label(950, 230, "Arm bent", 46) +
    pointer(935, 250, 920, 470) +
    label(640, 590, "Weight", 46) +
    label(640, 642, "on arms", 46);
  return { width: 1170, height: 930, body };
}

/** A small standing helper, facing right, feet at (0, 0). */
const stander = (hands: Point[]) =>
  limb(
    [
      [-6, -112],
      [-22, 0],
    ],
    22,
    PANTS,
  ) +
  limb(
    [
      [6, -112],
      [20, 0],
    ],
    22,
    PANTS,
  ) +
  limb(
    [
      [0, -190],
      [0, -122],
    ],
    40,
    SHIRT,
  ) +
  helmetHead([4, -240], 25, 1, -20) +
  hands
    .map(p => reach([2, -188], p, 52, 52, -1, 15, SKIN) + dot(p, 10))
    .join("");

/** A small climber facing right, hips at (0, 0), hands on the wall at x = 60. */
const wallClimber = () =>
  reach([0, 0], [52, 92], 62, 62, -1, 22, PANTS) +
  reach([0, 0], [52, 40], 48, 48, 1, 22, PANTS) +
  limb(
    [
      [-8, -72],
      [0, -8],
    ],
    38,
    SHIRT,
  ) +
  helmetHead([-2, -122], 25, 1, -25) +
  reach([-6, -72], [54, -150], 50, 50, 1, 15, SKIN) +
  dot([54, -150], 10);

function threeStyles(): Diagram {
  const [w, ground] = [480, 960];
  const cliff = (x: number, top: number) =>
    `<path d="M${x} ${ground} L${x} ${top} L${w - 12} ${top} L${w - 12} ${ground} Z" fill="${ROCK}" stroke="${INK}" stroke-width="4"/>`;
  const frame = (i: number, title: string, body: string) =>
    at(
      i * w,
      0,
      `<rect x="6" y="6" width="${w - 12}" height="1010" fill="none" stroke="${LINE}" stroke-width="3"/><rect x="8" y="${ground}" width="${w - 16}" height="54" fill="#b9c7a0"/>` +
        text(w / 2, 72, title, { size: 56, weight: 700 }) +
        body,
    );
  const wall = 330;
  const device: Point = [118, ground - 112];
  const top =
    cliff(wall, 190) +
    `<path d="M${wall - 4} 200 L${wall + 50} 200" stroke="${INK}" stroke-width="8"/>` +
    rope(
      `M${device[0]} ${device[1]} L${wall - 42} 200 A16 16 0 0 1 ${wall - 10} 200 L${wall - 40} 572`,
    ) +
    `<circle cx="${wall - 26}" cy="200" r="22" fill="none" stroke="${INK}" stroke-width="8"/>` +
    at(wall - 60, 580, wallClimber()) +
    at(
      92,
      ground,
      stander([
        [44, -178],
        [36, -78],
      ]),
    ) +
    rope(
      `M${device[0]} ${device[1]} L128 ${ground - 78} Q135 ${ground - 20} 175 ${ground - 8} L215 ${ground - 8}`,
    ) +
    dot([128, ground - 80], 10) +
    label(200, 145, "Anchor at top", 44) +
    label(26, 1006, "Belayer", 44, "start");
  const clip = (y: number) =>
    `<path d="M${wall} ${y} L${wall - 26} ${y + 12}" stroke="${INK}" stroke-width="8"/><circle cx="${wall}" cy="${y}" r="8" fill="${INK}"/><circle cx="${wall - 32}" cy="${y + 16}" r="11" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  const lead =
    cliff(wall, 130) +
    rope(
      `M${device[0]} ${device[1]} L${wall - 32} 706 L${wall - 32} 536 L${wall - 44} 372`,
    ) +
    clip(690) +
    clip(520) +
    at(wall - 60, 370, wallClimber()) +
    at(
      92,
      ground,
      stander([
        [58, -138],
        [36, -78],
      ]),
    ) +
    rope(
      `M${device[0]} ${device[1]} L128 ${ground - 78} Q135 ${ground - 20} 175 ${ground - 8} L215 ${ground - 8}`,
    ) +
    dot([128, ground - 80], 10) +
    arrow(`M190 372 L190 700`) +
    label(165, 520, "Long", 44, "end") +
    label(165, 570, "fall", 44, "end") +
    label(26, 1006, "Belayer", 44, "start");
  const boulder =
    `<path d="M${wall} ${ground} L${wall} 560 Q${wall + 20} 470 ${w - 12} 460 L${w - 12} ${ground} Z" fill="${ROCK}" stroke="${INK}" stroke-width="4"/>` +
    at(
      188,
      ground - 14,
      stander([
        [58, -150],
        [62, -192],
      ]),
    ) +
    `<rect x="150" y="${ground - 42}" width="178" height="42" rx="8" fill="${GEAR}" stroke="${INK}" stroke-width="5"/>` +
    at(wall - 60, 740, wallClimber()) +
    at(
      54,
      ground,
      stander([
        [62, -152],
        [66, -194],
      ]),
    ) +
    label(170, 400, "No rope", 44) +
    label(26, 1006, "Spotters", 44, "start") +
    label(330, 1006, "Pad", 44);
  return {
    width: 3 * w,
    height: 1030,
    body:
      frame(0, "Top rope", top) +
      frame(1, "Lead", lead) +
      frame(2, "Bouldering", boulder),
  };
}

function rappelPosition(): Diagram {
  const hip: Point = [470, 640];
  const shoulder: Point = [440, 420];
  const device: Point = [560, 610];
  const brake: Point = [380, 740];
  const guide: Point = [572, 370];
  const body =
    `<path d="M880 0 L872 300 L842 640 L842 1000 L960 1000 L960 0 Z" fill="${ROCK}" stroke="${INK}" stroke-width="5"/>` +
    rope(`M590 0 L${device[0]} ${device[1]}`) +
    reach(shoulder, guide, 118, 118, 1, 36, SKIN) +
    dot(guide, 28, GLOVE) +
    limb([hip, [655, 625], [800, 660]], 56, PANTS) +
    limb([hip, [660, 660], [800, 730]], 56, PANTS) +
    limb(
      [
        [822, 612],
        [826, 676],
      ],
      26,
      "#5b5b5b",
    ) +
    limb(
      [
        [822, 700],
        [822, 762],
      ],
      26,
      "#5b5b5b",
    ) +
    limb([shoulder, hip], 96, SHIRT) +
    helmetHead([452, 300], 60, 1, 8) +
    limb(
      [
        [424, 628],
        [514, 622],
      ],
      18,
      GEAR,
    ) +
    limb(
      [
        [514, 622],
        [542, 614],
      ],
      10,
      GEAR,
    ) +
    rope(
      `M${device[0]} ${device[1]} Q540 690 ${brake[0]} ${brake[1]} Q330 780 325 1000`,
    ) +
    `<rect x="${device[0] - 24}" y="${device[1] - 22}" width="42" height="44" rx="9" fill="#fff" stroke="${INK}" stroke-width="7"/>` +
    reach(shoulder, brake, 168, 168, 1, 36, SKIN) +
    dot(brake, 29, GLOVE) +
    label(625, 190, "Guide hand", 44, "start") +
    label(625, 240, "above", 44, "start") +
    pointer(690, 258, 582, 362) +
    label(20, 470, "Torso", 48, "start") +
    label(20, 524, "upright", 48, "start") +
    label(20, 860, "Brake hand", 48, "start") +
    label(20, 914, "behind hip", 48, "start") +
    pointer(200, 810, 362, 752) +
    label(600, 850, "Feet flat", 48) +
    pointer(650, 800, 808, 735);
  return { width: 960, height: 1000, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "belay-pull-brake-under-slide": belayCycle,
  "helmet-and-harness-fit": helmetAndHarness,
  "hips-close-or-out": climbingPosition,
  "top-rope-lead-boulder-spotters": threeStyles,
  "rappel-position": rappelPosition,
};
