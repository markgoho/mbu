import { ARROW, INK, LINE, text, type Diagram } from "./draw";
import {
  at,
  dot,
  GEAR,
  label,
  limb,
  pointer,
  SKIN,
  type Point,
} from "./shared/figure";
import {
  face,
  floor,
  head,
  leg,
  neck,
  SHOE,
  SHORTS,
  TOP,
  torso,
} from "./shared/person";

const GRASS = "#cfe0b8";

/** Chip: low and mostly roll. Pitch: high and mostly carry. */
function chipAndPitch(): Diagram {
  const [w, h] = [1200, 430];
  const shot = (name: string, peak: number, land: number, flyAt: number) =>
    `<rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="#fff" stroke="${LINE}" stroke-width="3"/>` +
    `<rect x="9" y="330" width="${w - 18}" height="${h - 339}" fill="#b5cb93"/><rect x="420" y="330" width="720" height="${h - 339}" fill="${GRASS}"/><path d="M9 330 H${w - 9}" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M1050 330 V120" stroke="${INK}" stroke-width="7"/><path d="M1050 122 h84 l-22 28 l22 28 h-84 Z" fill="${ARROW}" stroke="${INK}" stroke-width="4"/>` +
    `<path d="M120 312 Q${(120 + land) / 2} ${2 * peak - 312} ${land} 316" fill="none" stroke="${ARROW}" stroke-width="10"/>` +
    `<path d="M${land + 14} 316 H1010" stroke="${INK}" stroke-width="10" stroke-dasharray="4 20" stroke-linecap="round"/>` +
    `<circle cx="120" cy="313" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="1026" cy="313" r="15" fill="#fff" stroke="${INK}" stroke-width="5"/>` +
    text(36, 76, name, { size: 58, weight: 700, anchor: "start" }) +
    text((120 + land) / 2, flyAt, "Fly", { size: 50, weight: 700 }) +
    text((land + 1020) / 2, 392, "Roll", { size: 50, weight: 700 }) +
    text(260, 392, "Fringe", { size: 46 });
  return {
    width: w,
    height: 2 * h,
    body:
      shot("Chip and run", 226, 480, 206) +
      at(0, h, shot("Pitch", 70, 870, 142)),
  };
}

/** Address for a right-handed player with a middle iron, front and side. */
function setup(): Diagram {
  const club = (d: string) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ball = (x: number, y: number) =>
    `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${INK}" stroke-width="5"/>`;
  // Facing us: feet as wide as the shoulders, ball in the middle
  const front =
    floor(40, 560, 800) +
    [-1, 1]
      .map(
        s =>
          limb(
            [
              [300 + s * 34, 470],
              [300 + s * 62, 620],
              [300 + s * 70, 770],
            ],
            44,
            SKIN,
          ) +
          limb(
            [
              [300 + s * 70, 782],
              [300 + s * 92, 788],
            ],
            28,
            SHOE,
          ) +
          limb(
            [
              [300 + s * 34, 470],
              [300 + s * 56, 590],
            ],
            58,
            SHORTS,
          ),
      )
      .join("") +
    `<path d="M216 268 Q300 236 384 268 L356 474 H244 Z" fill="${TOP}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    face([300, 214], 50) +
    limb(
      [
        [232, 282],
        [252, 390],
        [298, 478],
      ],
      32,
      SKIN,
    ) +
    limb(
      [
        [368, 282],
        [350, 390],
        [306, 468],
      ],
      32,
      SKIN,
    ) +
    limb(
      [
        [232, 282],
        [242, 336],
      ],
      40,
      TOP,
    ) +
    limb(
      [
        [368, 282],
        [359, 336],
      ],
      40,
      TOP,
    ) +
    club("M306 452 L294 780 L276 788") +
    dot([303, 468], 20) +
    dot([299, 496], 20) +
    ball(306, 784) +
    `<path d="M230 268 V860 M370 268 V860" stroke="${ARROW}" stroke-width="5" stroke-dasharray="14 12"/>` +
    text(300, 906, "Shoulder width", { size: 50, weight: 700 });
  // From the side: hinge at the hips, arms hang, knees soft
  const [hip, sh]: [Point, Point] = [
    [205, 452],
    [330, 292],
  ];
  const side =
    floor(40, 640, 800) +
    leg(hip, [262, 610], [226, 772], [284, 786]) +
    neck(sh, [372, 244]) +
    torso(sh, hip) +
    head([388, 228], 46, 1, 38) +
    club("M356 462 L560 776 L586 780") +
    limb(
      [
        [336, 304],
        [350, 390],
        [356, 470],
      ],
      30,
      SKIN,
    ) +
    limb(
      [
        [336, 304],
        [343, 350],
      ],
      38,
      TOP,
    ) +
    dot([357, 476], 20) +
    ball(604, 784) +
    `<path d="M164 420 L300 246" stroke="${ARROW}" stroke-width="7" stroke-dasharray="16 12"/>` +
    text(20, 226, "Straight", { size: 50, weight: 700, anchor: "start" }) +
    text(20, 280, "back", { size: 50, weight: 700, anchor: "start" }) +
    text(20, 560, "Hips", { size: 50, weight: 700, anchor: "start" }) +
    text(20, 614, "back", { size: 50, weight: 700, anchor: "start" }) +
    pointer(92, 520, 180, 468) +
    text(410, 560, "", {}) +
    text(330, 690, "Knees", { size: 50, weight: 700, anchor: "start" }) +
    text(330, 742, "soft", { size: 50, weight: 700, anchor: "start" }) +
    pointer(330, 664, 278, 622) +
    text(430, 420, "Arms hang", { size: 50, weight: 700, anchor: "start" }) +
    pointer(424, 404, 366, 400);
  return {
    width: 1320,
    height: 940,
    body:
      text(300, 90, "Front", { size: 58, weight: 700 }) +
      text(960, 90, "Side", { size: 58, weight: 700 }) +
      front +
      at(640, 0, side),
  };
}

/** Where the mini goes. Source: PDGA Official Rules 802.06. */
function miniMarker(): Diagram {
  const disc = (x: number, y: number) =>
    `<circle cx="${x}" cy="${y}" r="105" fill="#9cc6e0" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="78" fill="none" stroke="${INK}" stroke-width="4"/>`;
  const mini = (x: number, y: number) =>
    `<circle cx="${x}" cy="${y}" r="50" fill="${GEAR}" stroke="${INK}" stroke-width="6"/>`;
  const basket = (x: number) =>
    `<circle cx="${x}" cy="110" r="52" fill="#fff" stroke="${INK}" stroke-width="7"/><circle cx="${x}" cy="110" r="12" fill="${INK}"/><path d="M${x} 58 V162 M${x - 52} 110 H${x + 52} M${x - 37} 73 L${x + 37} 147 M${x + 37} 73 L${x - 37} 147" stroke="${INK}" stroke-width="4"/>`;
  const panel = (x: number, good: boolean) => {
    const c = x + 260;
    return (
      `<path d="M${c} 660 V170" stroke="${INK}" stroke-width="6" stroke-dasharray="18 14"/>` +
      basket(c) +
      disc(c, 660) +
      (good ? mini(c, 505) : mini(c + 142, 598)) +
      (good
        ? `<path d="M${c - 210} 830 l34 38 l62 -78" fill="none" stroke="#3c7a4a" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`
        : `<path d="M${c - 210} 796 l66 66 m0 -66 l-66 66" stroke="${ARROW}" stroke-width="18" stroke-linecap="round"/>`) +
      text(c + 30, 852, good ? "Front edge" : "Off the line", {
        size: 54,
        weight: 700,
      })
    );
  };
  return {
    width: 1060,
    height: 910,
    body:
      `<rect width="1060" height="910" fill="#eaf1df"/><path d="M530 20 V890" stroke="${LINE}" stroke-width="4"/>` +
      panel(0, true) +
      panel(530, false) +
      label(104, 128, "Basket", 46) +
      label(110, 520, "Mini", 48) +
      label(80, 676, "Disc", 48),
  };
}

export const diagrams = {
  "chip-and-pitch-flight": chipAndPitch,
  "golf-address-position": setup,
  "mini-marker-position": miniMarker,
};
