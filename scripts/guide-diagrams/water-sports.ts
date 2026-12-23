import { INK, type Diagram } from "./draw";
import {
  arrow,
  at,
  BLUE,
  CLOTH,
  HAIR,
  JACKET,
  label,
  leader,
  liftTest,
  limb,
  paddlerTop,
  SKIN,
  WATER,
  waves,
  WOOD,
  type Point,
} from "./shared/water";

/** Head, neck and life jacket from the front. y = 0 is the shoulders. */
const front = () =>
  `<path d="M-58 14 Q-42 -6 -19 -8 L0 32 L19 -8 Q42 -6 58 14 L54 170 H-54 Z" fill="${JACKET}" stroke="${INK}" stroke-width="5"/><path d="M0 32 V170" stroke="${INK}" stroke-width="4"/><rect x="-18" y="-40" width="36" height="48" fill="${SKIN}" stroke="${INK}" stroke-width="5"/><ellipse cx="0" cy="-76" rx="40" ry="48" fill="${SKIN}" stroke="${INK}" stroke-width="5"/><path d="M-44 -76 Q-48 -134 0 -134 Q48 -134 44 -76 Q26 -104 0 -106 Q-26 -104 -44 -76 Z" fill="${HAIR}" stroke="${INK}" stroke-width="4"/><circle cx="-14" cy="-74" r="5" fill="${INK}"/><circle cx="14" cy="-74" r="5" fill="${INK}"/>`;

function signals(): Diagram {
  const w = 440;
  const h = 520;
  const panel = (i: number, name: string, body: string) =>
    at(
      (i % 3) * w + (i > 5 ? w / 2 : 0) + w / 2,
      Math.floor(i / 3) * h,
      `<rect x="${-w / 2 + 8}" y="8" width="${w - 16}" height="${h - 16}" rx="18" fill="#f2efe2"/>` +
        label(0, 68, name, { size: 48, weight: 700 }) +
        at(0, 300, body),
    );
  // the other hand keeps hold of the tow handle
  const tow =
    `<path d="M28 116 L150 200" stroke="${INK}" stroke-width="6"/><path d="M4 128 L52 104" stroke="${INK}" stroke-width="15" stroke-linecap="round"/>` +
    limb(
      [
        [50, 16],
        [92, 90],
        [30, 114],
      ],
      24,
      SKIN,
    );
  const inWater = `<path d="M-200 96 H200 V202 H-200 Z" fill="${WATER}" stroke="none"/>${waves(-200, 200, 96)}`;
  const fist = (x: number, y: number, up: boolean) =>
    `<rect x="${x - 10}" y="${up ? y - 52 : y + 6}" width="20" height="46" rx="10" fill="${SKIN}" stroke="${INK}" stroke-width="5"/><rect x="${x - 25}" y="${y - 21}" width="50" height="42" rx="15" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>`;
  const arm = (...points: Point[]) => limb([[-50, 16], ...points], 24, SKIN);
  const body =
    panel(
      0,
      "Skier safe",
      front() +
        limb(
          [
            [-50, 16],
            [-104, -84],
            [-8, -172],
          ],
          24,
          SKIN,
        ) +
        limb(
          [
            [50, 16],
            [104, -84],
            [8, -172],
          ],
          24,
          SKIN,
        ) +
        inWater,
    ) +
    panel(
      1,
      "Skier in water",
      front() +
        `<path d="M-128 130 V-150 Q-124 -196 -108 -204 Q-92 -196 -88 -150 V130 Z" fill="${WOOD}" stroke="${INK}" stroke-width="6"/>` +
        arm([-90, 70], [-104, 20]) +
        inWater,
    ) +
    panel(2, "Back to dock", front() + arm([-134, -66], [-16, -136]) + tow) +
    panel(
      3,
      "Faster",
      front() + arm([-112, 60], [-124, -60]) + fist(-124, -66, true) + tow,
    ) +
    panel(
      4,
      "Slower",
      front() + arm([-128, -6], [-138, 90]) + fist(-138, 92, false) + tow,
    ) +
    panel(
      5,
      "Cut motor",
      front() + arm([-124, 30], [14, -20]) + tow + arrow("M60 -22 H128", 11),
    ) +
    panel(6, "Turn right", front() + tow + arm([-116, 6], [-186, 2])) +
    panel(
      7,
      "Turn left",
      front() +
        at(0, 0, tow + arm([-116, 6], [-186, 2]), 0, 1).replace(
          "scale(1)",
          "scale(-1 1)",
        ),
    );
  return { width: w * 3, height: h * 3, body };
}

function wakeCrossing(): Diagram {
  const body =
    `<rect width="1100" height="1150" fill="${WATER}"/>` +
    `<path d="M550 250 L170 1150 H930 Z" fill="#bcd9e6"/>` +
    `<path d="M535 250 L155 1150 M565 250 L945 1150" stroke="#fff" stroke-width="30"/><path d="M535 250 L155 1150 M565 250 L945 1150" stroke="${BLUE}" stroke-width="7" stroke-dasharray="4 12"/>` +
    at(
      550,
      150,
      `<path d="M0 -120 Q62 -50 56 96 H-56 Q-62 -50 0 -120 Z" fill="#f4efe2" stroke="${INK}" stroke-width="7"/><path d="M-36 -20 Q0 -44 36 -20 V76 H-36 Z" fill="#fff" stroke="${INK}" stroke-width="5"/>`,
    ) +
    arrow("M940 740 Q560 1010 160 745", 16) +
    arrow("M130 800 Q300 970 536 990", 16) +
    at(1000, 690, paddlerTop(), 0, 1.5) +
    `<path d="M550 246 L988 672" stroke="${INK}" stroke-width="5"/>` +
    label(1010, 800, "Start", { size: 56, weight: 700 }) +
    label(440, 810, "1", { size: 64, weight: 700 }) +
    label(350, 1040, "2", { size: 64, weight: 700 }) +
    label(690, 1010, "Center", { size: 56, weight: 700 }) +
    label(170, 540, "Wake", { size: 56, weight: 700 }) +
    leader(250, 540, 398, 574);
  return { width: 1100, height: 1150, body };
}

/** The heat escape lessening posture, from the side. */
function help(): Diagram {
  const body =
    `<rect y="330" width="1100" height="570" fill="${WATER}"/>` +
    // far arm and leg are hidden behind the near ones
    `<path d="M430 390 Q450 350 510 350 Q590 356 600 420 L590 660 Q500 700 440 660 Z" fill="${JACKET}" stroke="${INK}" stroke-width="7"/>` +
    limb(
      [
        [500, 640],
        [690, 500],
        [610, 745],
      ],
      74,
      CLOTH,
    ) +
    `<path d="M582 765 Q576 735 620 741 L676 765 Q682 791 660 793 H594 Q580 791 582 765 Z" fill="#3a4147" stroke="${INK}" stroke-width="6"/>` +
    limb(
      [
        [490, 420],
        [484, 550],
        [610, 500],
      ],
      46,
      SKIN,
    ) +
    `<rect x="484" y="290" width="56" height="70" fill="${SKIN}" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M448 372 Q520 336 590 384 L582 420 Q520 386 446 412 Z" fill="${JACKET}" stroke="${INK}" stroke-width="6"/>` +
    `<circle cx="524" cy="222" r="86" fill="${SKIN}" stroke="${INK}" stroke-width="7"/><path d="M438 232 Q424 124 530 128 Q606 132 612 186 Q530 178 508 262 Q458 292 438 232 Z" fill="${HAIR}" stroke="${INK}" stroke-width="6"/><circle cx="576" cy="222" r="8" fill="${INK}"/><path d="M570 266 L600 262" stroke="${INK}" stroke-width="6"/>` +
    waves(0, 430, 330) +
    waves(600, 1100, 330) +
    label(790, 190, "Head out", { anchor: "start", size: 58, weight: 700 }) +
    leader(780, 172, 606, 206) +
    label(790, 450, "Arms tight", { anchor: "start", size: 58, weight: 700 }) +
    leader(780, 436, 600, 502) +
    label(790, 640, "Knees up", { anchor: "start", size: 58, weight: 700 }) +
    leader(780, 622, 690, 520);
  return { width: 1100, height: 900, body };
}

/** Two skis, ready for the boat to pull. After the pamphlet's figure. */
function skiStart(): Diagram {
  const wl = 420;
  const ski = (dx: number, fill: string) =>
    `<path d="M${640 + dx} 770 L${868 + dx} 300 Q${884 + dx} 262 ${912 + dx} 250 Q${916 + dx} 282 ${900 + dx} 316 L${668 + dx} 784 Z" fill="${fill}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const body =
    `<rect y="${wl}" width="1500" height="480" fill="${WATER}"/>` +
    ski(54, "#e9b949") +
    limb(
      [
        [430, 640],
        [648, 480],
        [726, 640],
      ],
      66,
      CLOTH,
    ) +
    // rope from the handle to the boat, between the skis
    `<path d="M800 392 H1500" stroke="${INK}" stroke-width="8"/>` +
    ski(0, WOOD) +
    limb(
      [
        [420, 650],
        [622, 500],
        [700, 662],
      ],
      66,
      CLOTH,
    ) +
    `<path d="M684 640 L744 668 L722 712 L664 684 Z" fill="#3a4147" stroke="${INK}" stroke-width="6"/>` +
    `<g transform="rotate(-16 420 640)">` +
    `<path d="M330 400 Q360 352 420 362 Q470 372 474 430 L470 650 Q400 700 350 660 Z" fill="${JACKET}" stroke="${INK}" stroke-width="7"/>` +
    `<rect x="384" y="300" width="50" height="68" fill="${SKIN}" stroke="${INK}" stroke-width="6"/><circle cx="420" cy="232" r="78" fill="${SKIN}" stroke="${INK}" stroke-width="7"/><path d="M342 242 Q330 144 424 148 Q494 152 500 200 Q424 192 404 268 Q360 296 342 242 Z" fill="${HAIR}" stroke="${INK}" stroke-width="6"/><circle cx="466" cy="232" r="7" fill="${INK}"/>` +
    `</g>` +
    limb(
      [
        [360, 432],
        [570, 408],
        [778, 394],
      ],
      40,
      SKIN,
    ) +
    `<path d="M794 362 V428" stroke="${INK}" stroke-width="22" stroke-linecap="round"/>` +
    waves(0, 258, wl) +
    waves(930, 1500, wl) +
    arrow("M1190 330 H1380", 16) +
    label(1285, 285, "Boat pulls", { size: 56, weight: 700 }) +
    label(1000, 180, "Tips out", { size: 56, weight: 700 }) +
    leader(960, 200, 900, 276) +
    label(660, 320, "Arms straight", { size: 56, weight: 700 }) +
    label(360, 830, "Knees bent", { size: 56, weight: 700 }) +
    leader(440, 780, 606, 528);
  return { width: 1500, height: 900, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "skier-signals-drawn": signals,
  "wake-crossing-drawn": wakeCrossing,
  "help-position-drawn": help,
  "deepwater-ski-start": skiStart,
  "water-sports-life-jacket-lift-test": liftTest,
};
