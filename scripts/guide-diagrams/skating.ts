import { ARROW, INK, LINE, text, WATER, type Diagram } from "./draw";
import {
  at,
  dot,
  limb,
  pointer,
  rope,
  SKIN,
  type Point,
} from "./shared/figure";
import { head, neck, SHORTS, TOP, torso } from "./shared/person";

const WOOD = "#d9b27a";
const BOOT = "#5c4a3d";

const winterLeg = (hip: Point, knee: Point, ankle: Point, toe: Point) =>
  limb([hip, knee, ankle], 40, SHORTS) + limb([ankle, toe], 24, BOOT);

/** Reach, then throw, both from shore. Source: Minnesota DNR. */
function iceRescue(): Diagram {
  const [w, h] = [1300, 600];
  const scene = (name: string, who: string) =>
    `<rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="#fff" stroke="${LINE}" stroke-width="3"/>` +
    `<rect x="9" y="470" width="${w - 18}" height="${h - 480}" fill="${WATER}"/>` +
    // ice, with a hole
    `<path d="M430 440 H880 L862 476 H430 Z M1130 440 H1291 V476 H1146 Z" fill="#f4fafd" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M9 430 H470 Q500 520 600 591 H9 Z" fill="${WOOD}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    text(w - 40, 84, name, { size: 60, weight: 700, anchor: "end" }) +
    text(250, 545, "Shore", { size: 52, weight: 700 }) +
    text(700, 556, "Ice", { size: 52, weight: 700 }) +
    `<line x1="700" y1="510" x2="700" y2="460" stroke="${INK}" stroke-width="4"/>` +
    // the person in the water
    limb(
      [
        [1000, 540],
        [968, 470],
      ],
      60,
      TOP,
    ) +
    head([966, 412], 38, -1, 0) +
    who;
  const reach = scene(
    "1. Reach",
    `<g transform="rotate(-1 640 424)"><rect x="440" y="412" width="480" height="24" rx="4" fill="${WOOD}" stroke="${INK}" stroke-width="5"/><path d="M480 412 v24 M540 412 v24 M600 412 v24 M660 412 v24 M720 412 v24 M780 412 v24 M840 412 v24" stroke="${INK}" stroke-width="5"/></g>` +
      limb(
        [
          [966, 480],
          [930, 444],
          [906, 428],
        ],
        28,
        TOP,
      ) +
      dot([896, 422], 14) +
      // lying on shore, holding the ladder
      limb(
        [
          [236, 402],
          [150, 406],
          [66, 410],
        ],
        40,
        SHORTS,
      ) +
      limb(
        [
          [56, 410],
          [40, 396],
        ],
        24,
        BOOT,
      ) +
      limb(
        [
          [250, 398],
          [360, 384],
        ],
        58,
        TOP,
      ) +
      limb(
        [
          [360, 376],
          [388, 350],
        ],
        22,
        SKIN,
      ) +
      head([404, 334], 38, 1, 8) +
      limb(
        [
          [366, 392],
          [420, 412],
          [450, 416],
        ],
        28,
        TOP,
      ) +
      dot([458, 418], 14) +
      text(780, 300, "Ladder or long branch", { size: 50, weight: 700 }) +
      `<line x1="780" y1="318" x2="780" y2="404" stroke="${INK}" stroke-width="4"/>`,
  );
  const thrower = scene(
    "2. Throw",
    // standing on shore, holding the end of the rope
    rope(
      "M345 262 C300 330 360 420 420 424 C560 432 700 432 852 428",
      "#2b6cb0",
      9,
    ) +
      `<ellipse cx="900" cy="430" rx="54" ry="19" fill="none" stroke="#fff" stroke-width="22"/><ellipse cx="900" cy="430" rx="54" ry="19" fill="none" stroke="${INK}" stroke-width="30"/><ellipse cx="900" cy="430" rx="54" ry="19" fill="none" stroke="${ARROW}" stroke-width="21"/>` +
      limb(
        [
          [966, 480],
          [936, 454],
          [924, 438],
        ],
        28,
        TOP,
      ) +
      dot([914, 428], 14) +
      winterLeg([232, 262], [196, 336], [160, 400], [196, 412]) +
      winterLeg([232, 262], [280, 330], [292, 400], [330, 412]) +
      torso([252, 144], [234, 254]) +
      neck([252, 144], [262, 104]) +
      head([266, 88], 36) +
      limb(
        [
          [252, 148],
          [310, 200],
          [340, 248],
        ],
        28,
        TOP,
      ) +
      dot([346, 256], 14) +
      limb(
        [
          [252, 148],
          [288, 214],
          [334, 262],
        ],
        28,
        TOP,
      ) +
      dot([342, 268], 14) +
      text(760, 310, "Rope with a ring buoy", { size: 50, weight: 700 }) +
      `<line x1="680" y1="328" x2="680" y2="420" stroke="${INK}" stroke-width="4"/>`,
  );
  return { width: w, height: 2 * h, body: at(0, 0, reach) + at(0, h, thrower) };
}

/** The three skates from the side, and a blade seen end on. */
function skateTypes(): Diagram {
  const [w, h] = [1100, 480];
  const steel = "#cfd6da";
  const lace = (pts: [number, number][]) =>
    pts
      .map(
        ([x, y]) =>
          `<path d="M${x} ${y} l34 16" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
      )
      .join("");
  const boot = (d: string, fill: string) =>
    `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const name = (s: string) =>
    text(36, 72, s, { size: 58, weight: 700, anchor: "start" });
  const tag = (x: number, y: number, s: string) =>
    text(x, y, s, { size: 48, weight: 600, anchor: "start" });
  const figure =
    name("Figure") +
    // high boot with a heel
    boot(
      "M250 96 L372 82 Q382 190 420 222 Q520 246 552 296 Q560 322 548 330 L250 330 Q232 220 250 96 Z",
      "#e8edf0",
    ) +
    lace([
      [360, 130],
      [364, 166],
      [376, 202],
      [410, 226],
    ]) +
    boot("M252 330 L330 330 L326 366 L256 366 Z", "#8c5a3c") +
    boot("M330 330 L548 330 L540 344 L330 346 Z", "#8c5a3c") +
    // blade: long tail, stanchions, picks at the toe
    boot(
      "M262 366 H318 L312 400 H470 L462 344 H520 L532 392 L580 372 L574 388 L584 392 L574 402 L582 410 L570 416 L572 426 Q400 446 216 426 L214 406 L270 402 Z",
      steel,
    ) +
    tag(660, 150, "High, stiff boot") +
    pointer(645, 135, 400, 150) +
    tag(660, 300, "Toe picks") +
    pointer(690, 316, 586, 392) +
    tag(660, 460, "Curved blade") +
    `<path d="M645 446 L400 446 V434" fill="none" stroke="${INK}" stroke-width="4"/>`;
  const hockey =
    name("Hockey") +
    boot(
      "M262 170 L268 96 L302 92 L312 156 L372 136 Q388 206 424 226 Q520 238 552 290 Q560 322 548 330 L254 330 Q236 250 262 170 Z",
      "#4d5a64",
    ) +
    lace([
      [368, 176],
      [384, 206],
      [416, 228],
    ]) +
    boot(
      "M462 238 Q530 252 552 294 Q560 322 548 330 L486 330 Q500 280 462 238 Z",
      "#8a96a0",
    ) +
    boot(
      "M258 330 L546 330 L534 392 L452 394 L436 358 L364 358 L346 394 L252 392 Z",
      "#f7f7f4",
    ) +
    boot(
      "M232 390 Q250 396 300 394 L510 394 Q548 392 566 372 Q572 404 540 420 Q400 430 262 420 Q234 412 232 390 Z",
      steel,
    ) +
    tag(660, 170, "Lower boot") +
    pointer(645, 155, 384, 170) +
    tag(660, 280, "Hard toe cap") +
    pointer(645, 266, 540, 284) +
    tag(660, 420, "No toe picks") +
    pointer(645, 404, 568, 400);
  const speed =
    name("Speed") +
    boot(
      "M266 226 Q300 206 346 214 Q400 252 470 262 Q540 278 552 312 L548 330 L254 330 Q246 270 266 226 Z",
      "#4d5a64",
    ) +
    lace([
      [372, 238],
      [410, 258],
    ]) +
    boot(
      "M276 330 H336 L330 390 H284 Z M470 330 H530 L524 390 H476 Z",
      "#8a96a0",
    ) +
    boot("M150 390 H668 L662 414 H156 Z", steel) +
    tag(660, 230, "Very low boot") +
    pointer(645, 220, 470, 264) +
    tag(560, 470, "Long, flat blade") +
    pointer(610, 432, 600, 404);
  const edges =
    name("Blade, end on") +
    `<path d="M430 120 H610 V392 Q520 330 430 392 Z" fill="${steel}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    `<path d="M200 398 H840" stroke="#9ccbe0" stroke-width="12"/>` +
    tag(690, 300, "Outside edge") +
    pointer(720, 316, 612, 388) +
    text(360, 300, "Inside edge", { size: 48, weight: 600, anchor: "end" }) +
    pointer(330, 316, 428, 388) +
    text(520, 456, "Hollow", { size: 48, weight: 600 }) +
    pointer(520, 420, 520, 362);
  const body = [figure, hockey, speed, edges]
    .map(
      (d, i) =>
        at(0, i * h, d) +
        (i
          ? `<line x1="0" x2="${w}" y1="${i * h + 4}" y2="${i * h + 4}" stroke="${LINE}" stroke-width="3"/>`
          : ""),
    )
    .join("");
  return { width: w, height: 4 * h, body };
}

/** One truck and its wheels, taken apart, seen from the end of the board. */
function skateboardParts(): Diagram {
  const metal = "#b9c2c9";
  const st = `stroke="${INK}" stroke-width="6" stroke-linejoin="round"`;
  const cx = 420;
  const tag = (y: number, s: string, x: number, ty = y) =>
    text(800, y + 16, s, { size: 50, weight: 700, anchor: "start" }) +
    pointer(786, y, x, ty);
  let body = `<path d="M${cx} 100 V976" stroke="${LINE}" stroke-width="5" stroke-dasharray="14 12"/>`;
  // deck: grip tape on top, a slight dish across the width
  body += `<path d="M120 74 Q${cx} 122 720 74 L720 88 Q${cx} 136 120 88 Z" fill="#33383a" ${st}/>`;
  body += `<path d="M120 140 Q${cx} 188 720 140 L720 170 Q${cx} 218 120 170 Z" fill="${WOOD}" ${st}/>`;
  // bolts through the deck into the baseplate
  for (const x of [cx - 84, cx + 84])
    body += `<path d="M${x - 16} 236 h32 v12 h-10 v66 h-12 v-66 h-10 Z" fill="${metal}" stroke="${INK}" stroke-width="5"/>`;
  // baseplate
  body += `<path d="M${cx - 130} 350 H${cx + 130} V378 H${cx + 62} L${cx + 46} 412 H${cx - 46} L${cx - 62} 378 H${cx - 130} Z" fill="${metal}" ${st}/>`;
  const bushing = (y: number) =>
    `<path d="M${cx - 48} ${y} H${cx + 48} L${cx + 40} ${y + 50} H${cx - 40} Z" fill="#e9b949" ${st}/>`;
  body += bushing(620);
  // hanger with the axle through it
  body += `<path d="M100 786 H740" stroke="${INK}" stroke-width="24"/><path d="M100 786 H740" stroke="#e4e9ec" stroke-width="12"/>`;
  body += `<path d="M${cx - 56} 718 H${cx + 56} L${cx + 74} 758 H${cx + 176} V816 H${cx - 176} V758 H${cx - 74} Z" fill="${metal}" ${st}/>`;
  for (const x of [182, 658])
    body += `<rect x="${x - 50}" y="726" width="100" height="120" rx="24" fill="#f4f1e6" ${st}/>`;
  body += bushing(876);
  // kingpin, head up, and its nut
  body += `<path d="M${cx - 30} 440 h60 v24 h-18 v130 h-24 v-130 h-18 Z" fill="${metal}" ${st}/>`;
  body += `<rect x="${cx - 26}" y="956" width="52" height="32" rx="5" fill="${metal}" ${st}/>`;
  // a wheel from the side with its bearing
  body += `<circle cx="${cx}" cy="1130" r="96" fill="#f4f1e6" ${st}/><circle cx="${cx}" cy="1130" r="46" fill="${metal}" ${st}/><circle cx="${cx}" cy="1130" r="18" fill="#fff" ${st}/>`;
  for (let i = 0; i < 8; i++)
    body += `<circle cx="${cx + 32 * Math.cos((i * Math.PI) / 4)}" cy="${1130 + 32 * Math.sin((i * Math.PI) / 4)}" r="8" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  body += tag(70, "Grip tape", 712, 82) + tag(168, "Deck", 712, 158);
  body +=
    tag(262, "Bolts", cx + 92, 262) + tag(362, "Baseplate", cx + 122, 364);
  body += tag(510, "Kingpin", cx + 10, 510) + tag(644, "Bushing", cx + 44, 644);
  body += tag(722, "Hanger", cx + 120, 780) + tag(816, "Axle", 734, 788);
  body += tag(902, "Bushing", cx + 42, 900) + tag(976, "Nut", cx + 22, 972);
  body +=
    tag(1080, "Wheel", cx + 86, 1092) + tag(1166, "Bearing", cx + 40, 1140);
  return { width: 1080, height: 1250, body };
}

export const diagrams = {
  "ice-rescue-from-shore": iceRescue,
  "ice-skate-parts": skateTypes,
  "skateboard-truck-parts": skateboardParts,
};
