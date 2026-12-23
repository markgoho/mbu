import { INK, LINE, text, type Diagram } from "./draw";
import {
  arrow,
  at,
  GEAR,
  label,
  limb,
  PANTS,
  pointer,
  SHIRT,
  SKIN,
  type Point,
} from "./shared/figure";

const SNOW = "#e3edf4";
const SHOE = "#e08a3c";
const BOOT = "#6b5b4d";

function trailSigns(): Diagram {
  const diamond = (x: number) =>
    `<path d="M${x} -105 L${x + 72} 0 L${x} 105 L${x - 72} 0 Z" fill="#1d1d1b"/>`;
  const cells: [string, string, string][] = [
    ["Easiest", "", `<circle r="92" fill="#2f9e4f"/>`],
    [
      "More",
      "difficult",
      `<rect x="-84" y="-84" width="168" height="168" fill="#2467b3"/>`,
    ],
    ["Most", "difficult", diamond(0)],
    ["Experts", "only", diamond(-76) + diamond(76)],
    [
      "Terrain",
      "park",
      `<ellipse rx="135" ry="88" fill="#f08a24"/><path d="M-85 38 H85 V-8 Q30 38 -30 38 Z M-78 -12 L-20 -44" fill="#fff" stroke="#fff" stroke-width="10" stroke-linejoin="round"/>`,
    ],
    [
      "Closed:",
      "keep out",
      `<path d="M-170 -40 Q0 0 170 -40" fill="none" stroke="${INK}" stroke-width="8"/><rect x="-142" y="-62" width="284" height="124" rx="10" fill="#c62828"/>` +
        text(0, 22, "CLOSED", { size: 64, weight: 800, fill: "#fff" }),
    ],
  ];
  const body = cells
    .map(([a, b, mark], i) =>
      at(
        190 + (i % 3) * 380,
        140 + Math.floor(i / 3) * 420,
        mark +
          text(0, 180, a, { size: 54, weight: 700 }) +
          text(0, 240, b, { size: 54, weight: 700 }),
      ),
    )
    .join("");
  return { width: 1140, height: 830, body };
}

const BEARING = 50;

/** A baseplate compass, travel arrow up. dial = where N on the dial points. */
const compass = (dial: number, needle?: number) => {
  const rot = (deg: number, s: string) =>
    `<g transform="rotate(${deg})">${s}</g>`;
  return (
    `<rect x="-95" y="-230" width="190" height="370" rx="18" fill="#fff" fill-opacity=".8" stroke="${INK}" stroke-width="6"/>
    <path d="M0 -122 V-200 M-24 -172 L0 -208 L24 -172" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cy="0" r="88" fill="#fff" stroke="${INK}" stroke-width="16"/>` +
    rot(
      dial,
      `<path d="M-44 -62 V62 M-22 -72 V72 M44 -62 V62 M22 -72 V72" stroke="#2b6cb0" stroke-width="4"/>
      <path d="M-13 60 V-32 H-26 L0 -70 L26 -32 H13 V60" fill="none" stroke="#c0392b" stroke-width="5" stroke-linejoin="round"/>`,
    ) +
    (needle === undefined
      ? ""
      : rot(
          needle,
          `<path d="M0 -58 L9 0 H-9 Z" fill="#c0392b" stroke="${INK}" stroke-width="3"/><path d="M0 58 L9 0 H-9 Z" fill="#fff" stroke="${INK}" stroke-width="3"/>`,
        )) +
    rot(
      dial,
      `<g transform="translate(0 -112)"><circle r="25" fill="${INK}"/>${rot(0, text(0, 13, "N", { size: 38, weight: 800, fill: "#fff" }))}</g>`,
    )
  );
};

function bearing(): Diagram {
  const [w, h] = [600, 760];
  const a = (BEARING * Math.PI) / 180;
  // the left edge of the baseplate lies along the route
  const center: Point = [320, 440];
  const edge = (along: number): Point => [
    center[0] - 95 * Math.cos(a) + along * Math.sin(a),
    center[1] - 95 * Math.sin(a) - along * Math.cos(a),
  ];
  const [start, goal] = [edge(-125), edge(235)];
  const map =
    `<rect x="40" y="130" width="520" height="590" fill="#f3efdf" stroke="${INK}" stroke-width="5"/>
    <g fill="none" stroke="#c9a878" stroke-width="4"><path d="M40 560 Q200 480 330 610 T560 600 M40 640 Q180 580 300 680 T560 680 M330 130 Q360 230 560 250 M420 130 Q450 180 560 190"/></g>
    <path d="M110 130 V720 M240 130 V720 M370 130 V720 M500 130 V720" stroke="#2b6cb0" stroke-width="4"/>` +
    label(75, 185, "N", 56, "middle", 800);
  const route = `<path d="M${start} L${goal}" stroke="${INK}" stroke-width="6" stroke-dasharray="14 10"/>`;
  const ends = `<circle cx="${start[0]}" cy="${start[1]}" r="16" fill="${GEAR}" stroke="${INK}" stroke-width="5"/>
    <path d="M${goal[0] - 16} ${goal[1] - 16} l32 32 m0 -32 l-32 32" stroke="${INK}" stroke-width="9"/>`;
  const plate = (dial: number) =>
    `<g transform="translate(${center}) rotate(${BEARING})">${compass(dial)}</g>`;
  const frame = (i: number, title: string, body: string) =>
    at(
      i * w,
      0,
      `<rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="none" stroke="${LINE}" stroke-width="3"/>` +
        text(w / 2, 84, title, { size: 64, weight: 700 }) +
        body,
    );
  const tree = (x: number, y: number, s: number) =>
    `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 0 V-30" stroke="${INK}" stroke-width="14"/><path d="M0 -190 L55 -30 H-55 Z" fill="#7fa06a" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`;
  const body =
    frame(
      0,
      "1. Join the points",
      map +
        route +
        plate(0) +
        ends +
        label(start[0] - 25, start[1] - 40, "Start", 60) +
        label(goal[0] - 20, goal[1] - 40, "Goal", 60),
    ) +
    frame(
      1,
      "2. Turn the dial",
      map +
        route +
        plate(-BEARING) +
        ends +
        arrow("M443 543 A160 160 0 0 0 475 402", 12),
    ) +
    frame(
      2,
      "3. Turn yourself",
      `<path d="M6 330 Q150 280 300 310 T594 300 V754 H6 Z" fill="${SNOW}"/><path d="M6 330 Q150 280 300 310 T594 300" fill="none" stroke="${INK}" stroke-width="4"/>` +
        tree(300, 316, 1) +
        tree(110, 322, 0.6) +
        tree(505, 312, 0.7) +
        at(300, 585, compass(-BEARING, -BEARING), 1.12) +
        `<path d="M300 330 V320" stroke="${INK}" stroke-width="6" stroke-dasharray="9 8"/>` +
        label(430, 420, "Walk", 60, "start"),
    );
  return { width: 3 * w, height: h, body };
}

function snowshoeParts(): Diagram {
  // left: from above, toe up. right: from the side, toe left
  const above = `<path d="M280 150 C390 150 430 230 425 340 L400 800 Q380 930 280 960 Q180 930 160 800 L135 340 C130 230 170 150 280 150 Z" fill="#c9d4db" stroke="${INK}" stroke-width="30"/>
    <path d="M280 150 C390 150 430 230 425 340 L400 800 Q380 930 280 960 Q180 930 160 800 L135 340 C130 230 170 150 280 150 Z" fill="none" stroke="${SHOE}" stroke-width="18"/>
    <path d="M205 280 Q280 235 355 280 L352 400 H208 Z" fill="#fff" stroke="${INK}" stroke-width="6"/>
    <path d="M132 415 H428" stroke="${INK}" stroke-width="22"/><path d="M132 415 H428" stroke="#fff" stroke-width="10"/>
    <path d="M215 330 Q225 300 280 300 Q335 300 345 330 L330 650 Q280 690 230 650 Z" fill="#8c9aa3" stroke="${INK}" stroke-width="6"/>
    <path d="M195 365 H365" stroke="${INK}" stroke-width="34"/><path d="M195 365 H365" stroke="${GEAR}" stroke-width="22"/>
    <path d="M225 560 Q280 720 335 560" fill="none" stroke="${INK}" stroke-width="26"/><path d="M225 560 Q280 720 335 560" fill="none" stroke="${GEAR}" stroke-width="15"/>`;
  const y = 700;
  const teeth = (x: number, n: number, s: number) =>
    Array.from(
      { length: n },
      (_, i) =>
        `<path d="M${x + i * s} ${y + 12} l${s / 2} 48 l${s / 2} -48 Z" fill="#fff" stroke="${INK}" stroke-width="5"/>`,
    ).join("");
  const side =
    `<g transform="rotate(-11 905 ${y - 18})">${teeth(860, 3, 32)}</g>` +
    teeth(1130, 3, 28) +
    `<path d="M700 ${y - 45} Q730 ${y} 790 ${y} H1400" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round" stroke-linejoin="round"/><path d="M700 ${y - 45} Q730 ${y} 790 ${y} H1400" fill="none" stroke="${SHOE}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/>` +
    // wire flipped up under the heel
    `<path d="M1100 ${y - 14} L1118 ${y - 92} H1160 L1176 ${y - 14}" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>` +
    // boot on the pivot, heel resting on the wire
    `<g transform="rotate(-17 905 ${y - 18})"><path d="M800 ${y - 26} Q790 ${y - 100} 870 ${y - 118} L1020 ${y - 175} L1030 ${y - 330} H1180 L1186 ${y - 26} Z" fill="${BOOT}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/><path d="M795 ${y - 24} H1190" stroke="${INK}" stroke-width="20" stroke-linecap="round"/></g>`.replace(
      "rotate(-17",
      "rotate(-11",
    ) +
    `<circle cx="905" cy="${y - 12}" r="15" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  const body =
    label(280, 80, "From above", 54, "middle", 700) +
    label(1080, 80, "Side", 54, "middle", 700) +
    above +
    label(470, 230, "Frame", 48, "start") +
    pointer(545, 245, 424, 290) +
    label(470, 345, "Toe strap", 48, "start") +
    pointer(500, 358, 350, 366) +
    label(470, 480, "Pivot", 48, "start") +
    pointer(495, 440, 405, 416) +
    label(470, 610, "Heel strap", 48, "start") +
    pointer(500, 622, 310, 620) +
    label(470, 850, "Deck", 48, "start") +
    pointer(462, 830, 350, 790) +
    side +
    label(790, 900, "Toe crampon", 48) +
    pointer(850, 855, 905, 748) +
    label(1190, 900, "Heel crampon", 48) +
    pointer(1180, 855, 1172, 746) +
    label(1310, 580, "Heel lift", 48) +
    pointer(1290, 595, 1170, 640) +
    "";
  return { width: 1440, height: 1000, body };
}

function flotation(): Diagram {
  const [w, h] = [480, 860];
  /** A person facing right on snowshoes; feet at (0, 0). */
  const person = (shoe: number) =>
    limb(
      [
        [-14, -190],
        [-30, -14],
      ],
      30,
      PANTS,
    ) +
    limb(
      [
        [14, -190],
        [28, -14],
      ],
      30,
      PANTS,
    ) +
    `<rect x="-88" y="-345" width="58" height="130" rx="20" fill="${GEAR}" stroke="${INK}" stroke-width="5"/>` +
    limb(
      [
        [0, -330],
        [0, -205],
      ],
      58,
      SHIRT,
    ) +
    limb(
      [
        [4, -322],
        [34, -268],
        [66, -226],
      ],
      20,
      SHIRT,
    ) +
    `<circle cy="-405" r="36" fill="${SKIN}" stroke="${INK}" stroke-width="5"/><path d="M-40 -410 A40 40 0 0 1 40 -410 Z" fill="${SHOE}" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M${-shoe / 2} 0 H${shoe / 2 - 22} q18 0 24 -20" fill="none" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M${-shoe / 2} 0 H${shoe / 2 - 22} q18 0 24 -20" fill="none" stroke="${SHOE}" stroke-width="13" stroke-linecap="round"/>`;
  const top = 560;
  const frame = (
    i: number,
    title: string,
    shoe: number,
    sink: number,
    below: string,
    packed: boolean,
  ) =>
    at(
      i * w,
      0,
      `<rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="none" stroke="${LINE}" stroke-width="3"/>` +
        text(w / 2, 74, title, { size: 62, weight: 700 }) +
        `<path d="M8 ${top} H${w / 2 - shoe / 2 - 26} V${top + sink + 14} H${w / 2 + shoe / 2 + 26} V${top} H${w - 8} V${h - 8} H8 Z" fill="${packed ? "#c6d6e2" : SNOW}" stroke="${INK}" stroke-width="4"/>` +
        at(w / 2, top + sink, person(shoe)) +
        label(w / 2, h - 92, below, 58) +
        label(w / 2, h - 36, packed ? "on packed snow" : "in deep powder", 58),
    );
  const body =
    frame(0, "Small", 180, 150, "Sinks", false) +
    frame(1, "Large", 330, 45, "Floats", false) +
    frame(2, "Small", 180, 6, "Is fine", true);
  return { width: 3 * w, height: h, body };
}

function slopes(): Diagram {
  const [w, h] = [560, 700];
  const boot = `<path d="M-70 -20 Q-78 -62 -30 -74 L8 -96 L10 -190 H78 L82 -20 Z" fill="${BOOT}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  const teeth = (x: number) =>
    [0, 26, 52]
      .map(
        d =>
          `<path d="M${x + d} 10 l13 40 l13 -40 Z" fill="#fff" stroke="${INK}" stroke-width="5"/>`,
      )
      .join("");
  // toe left
  const shoe =
    teeth(-68) +
    teeth(30) +
    `<path d="M-190 -34 Q-170 0 -120 0 H190" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><path d="M-190 -34 Q-170 0 -120 0 H190" fill="none" stroke="${SHOE}" stroke-width="17" stroke-linecap="round"/>` +
    boot;
  const frame = (
    i: number,
    title: string,
    a: string,
    b: string,
    body: string,
  ) =>
    at(
      i * w,
      0,
      `<clipPath id="slope-${i}"><rect x="8" y="8" width="${w - 16}" height="${h - 16}"/></clipPath><g clip-path="url(#slope-${i})">${body}</g><rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="none" stroke="${LINE}" stroke-width="3"/>` +
        text(w / 2, 74, title, { size: 64, weight: 700 }) +
        label(w / 2, h - 98, a, 62) +
        label(w / 2, h - 34, b, 62),
    );
  const hill = (d: string) =>
    `<path d="${d}" fill="${SNOW}" stroke="${INK}" stroke-width="5"/>`;
  const body =
    frame(
      0,
      "Uphill",
      "Kick the",
      "toe in",
      hill("M-20 180 L215 372 L200 420 H330 L600 660 V760 H-20 Z") +
        at(300, 395, shoe) +
        arrow("M430 250 L300 250", 14),
    ) +
    frame(
      1,
      "Downhill",
      "Drive the",
      "heel in",
      hill("M600 180 L400 330 L378 438 L-20 640 V760 H600 Z") +
        at(262, 392, `<g transform="rotate(14)">${shoe}</g>`) +
        arrow("M470 200 L418 330", 14),
    ) +
    frame(
      2,
      "Across",
      "Press the",
      "uphill edge in",
      hill("M600 215 L430 330 L408 398 H190 L-20 560 V760 H600 Z") +
        // seen from behind: a leg on each snowshoe is too small, so one shoe
        `<path d="M262 396 L268 120 H352 L358 396 Z" fill="${BOOT}" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
        [215, 285, 355]
          .map(
            x =>
              `<path d="M${x} 396 l15 42 l15 -42 Z" fill="#fff" stroke="${INK}" stroke-width="5"/>`,
          )
          .join("") +
        `<path d="M200 384 H410" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M200 384 H410" stroke="${SHOE}" stroke-width="19" stroke-linecap="round"/>` +
        arrow("M455 190 L418 340", 14),
    );
  return { width: 3 * w, height: h, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "trail-signs": trailSigns,
  "map-bearing-in-three-steps": bearing,
  "snowshoe-parts-top-and-side": snowshoeParts,
  "snowshoe-size-and-sinking": flotation,
  "snowshoe-on-slopes": slopes,
};
