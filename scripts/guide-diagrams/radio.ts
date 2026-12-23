import { ARROW, INK, MUTED, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import {
  arrow,
  big,
  box,
  circle,
  curvedArrow,
  dashed,
  shape,
  size,
  STEEL,
  stroke,
} from "./shared/shop";

const BLUE = "#2b6cb0";
const EARTH = "#cfe0c4";
const SKY = "#d9e6f2";

const move = (x: number, y: number, body: string, turn = 0) =>
  `<g transform="translate(${x} ${y}) rotate(${turn})">${body}</g>`;
/** A mast standing on 0,0. */
const tower = (h: number) =>
  stroke(
    `M-${h / 5} 0 L0 ${-h} L${h / 5} 0 M-${h / 8} ${-h * 0.36} H${h / 8} M-${h / 8} ${-h * 0.36} L${h / 6} 0 M${h / 8} ${-h * 0.36} L-${h / 6} 0`,
    8,
  ) + circle(0, -h, 11, ARROW);
/** A small set with its antenna, standing on 0,0. */
const radio = box(-26, -64, 52, 64, "#e9b949", 8) + stroke("M14 -64 V-116", 7);

function spectrum(): Diagram {
  const x = (mhz: number) => 150 + (1440 * Math.log10(mhz / 0.3)) / 4;
  const [t, b] = [330, 450];
  const bands: [string, number, string][] = [
    ["MF", 0.3, "#f3dfa8"],
    ["HF", 3, "#cfe3c4"],
    ["VHF", 30, "#c9dcee"],
    ["UHF", 300, "#ecd0d8"],
  ];
  const above = (name: string, from: number, to: number, y: number) =>
    stroke(`M${(x(from) + x(to)) / 2} ${y + 14} V${t}`, 5) +
    `<rect x="${x(from)}" y="${t}" width="${Math.max(x(to) - x(from), 8)}" height="34" fill="${INK}"/>` +
    big((x(from) + x(to)) / 2, y, name, "middle", 46);
  const below = (name: string, from: number, to: number, y: number) =>
    stroke(`M${(x(from) + x(to)) / 2} ${b} V${y - 42}`, 5) +
    `<rect x="${x(from)}" y="${b - 34}" width="${Math.max(x(to) - x(from), 8)}" height="34" fill="${ARROW}"/>` +
    big((x(from) + x(to)) / 2, y, name, "middle", 46);
  return {
    width: 1740,
    height: 860,
    body:
      bands
        .map(
          ([name, from, fill]) =>
            box(x(from), t, 360, b - t, fill) +
            big(x(from) + 180, t + 78, name, "middle", 54),
        )
        .join("") +
      above("AM radio", 0.535, 1.705, 250) +
      above("CB radio", 26.965, 27.405, 250) +
      above("FM radio", 88, 108, 250) +
      above("GPS", 1227, 1575, 250) +
      above("Wi-Fi", 2400, 2483, 150) +
      below("160 m", 1.8, 2, 560) +
      below("80 m", 3.5, 4, 640) +
      below("40 m", 7, 7.3, 560) +
      below("20 m", 14, 14.35, 640) +
      below("2 m", 144, 148, 560) +
      below("70 cm", 420, 450, 560) +
      big(870, 60, "Everyday services", "middle", 50) +
      big(1200, 645, "Amateur bands", "middle", 50) +
      stroke(`M150 700 H1590`, 6) +
      (
        [
          ["300 kHz", 0.3],
          ["3 MHz", 3],
          ["30 MHz", 30],
          ["300 MHz", 300],
          ["3,000 MHz", 3000],
        ] as const
      )
        .map(
          ([name, f]) =>
            stroke(`M${x(f)} 686 V714`, 6) + big(x(f), 775, name, "middle", 46),
        )
        .join("") +
      big(870, 840, "Each step is 10 times higher", "middle", 46),
  };
}

function threePaths(): Diagram {
  const [cx, cy, r] = [800, 2350, 1700];
  const p = (deg: number, up: number) => {
    const a = (deg * Math.PI) / 180;
    return [cx + (r + up) * Math.sin(a), cy - (r + up) * Math.cos(a)] as const;
  };
  const stand = (deg: number, body: string) => {
    const [x, y] = p(deg, 0);
    return move(x, y, body, deg);
  };
  const arc = (from: number, to: number, up: number) =>
    `M${p(from, up).join(" ")} A${r + up} ${r + up} 0 0 1 ${p(to, up).join(" ")}`;
  const mast = p(-13, 160);
  const near = p(-24.5, 118);
  const bounce = p(5, 440);
  const far = p(23, 125);
  return {
    width: 1600,
    height: 940,
    body:
      `<circle cx="${cx}" cy="${cy}" r="${r + 480}" fill="none" stroke="${SKY}" stroke-width="80"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${EARTH}" stroke="${INK}" stroke-width="6"/>` +
      stand(-13, tower(160)) +
      stand(-24.5, radio) +
      stand(0, radio) +
      stand(23, radio) +
      // line of sight
      stroke(
        `M${mast.join(" ")} L${near[0] + 24} ${near[1] - 4}`,
        11,
        BLUE,
        'stroke-dasharray="26 14"',
      ) +
      // ground wave hugs the surface
      curvedArrow(arc(-10.6, -1.8, 34)) +
      // sky wave
      stroke(`M${mast.join(" ")} L${bounce.join(" ")}`, 11, "#7a3fa0") +
      stroke(`M${bounce.join(" ")} L${far.join(" ")}`, 11, "#7a3fa0") +
      circle(bounce[0], bounce[1], 12, "#7a3fa0") +
      big(800, 188, "Ionosphere", "middle", 52) +
      label(170, 560, "Line of sight", 50) +
      label(690, 498, "Ground wave", 50) +
      label(1430, 420, "Sky wave", 50) +
      big(800, 860, "Earth", "middle", 56),
  };
}

function station(): Diagram {
  const part = (x: number, y: number, w: number, name: string, fill = "#fff") =>
    box(x, y, w, 110, fill, 14) + big(x + w / 2, y + 72, name, "middle", 48);
  const back = (d: string) => stroke(d, 13, BLUE);
  const tip = (x: number, y: number, turn: number) =>
    move(x, y, `<path d="M-8 -26 L36 0 L-8 26 Z" fill="${BLUE}"/>`, turn);
  return {
    width: 1700,
    height: 760,
    body:
      box(350, 130, 390, 440, "#eef1ea", 20) +
      big(545, 110, "Transceiver", "middle", 50) +
      part(30, 170, 230, "Mic") +
      part(30, 420, 230, "Speaker") +
      part(390, 170, 310, "Transmitter") +
      part(390, 420, 310, "Receiver") +
      part(820, 170, 260, "Amplifier") +
      arrow(264, 225, 360, 225) +
      arrow(704, 225, 790, 225) +
      // sending goes through the amplifier, receiving comes round it
      stroke("M1084 225 H1180", 13, ARROW) +
      back("M1180 475 H744") +
      tip(728, 475, 180) +
      back("M386 475 H300") +
      tip(296, 475, 180) +
      // send/receive switch
      stroke("M1180 225 L1260 350", 13, ARROW) +
      circle(1180, 225, 14, "#fff") +
      circle(1180, 475, 14, "#fff") +
      circle(1260, 350, 14, "#fff") +
      pointer(1240, 560, 1184, 492) +
      big(1250, 610, "Send/receive") +
      big(1250, 664, "switch") +
      // one feedline to one antenna
      stroke("M1274 350 H1540", 24, INK) +
      stroke("M1274 350 H1540", 13, STEEL) +
      stroke(
        "M1540 350 V200 M1540 200 L1460 90 M1540 200 L1620 90 M1540 200 V90",
        11,
      ) +
      big(1410, 420, "Feedline", "middle", 48) +
      big(1540, 60, "Antenna", "middle", 48) +
      arrow(60, 700, 150, 700) +
      big(205, 717, "Sending", "start", 48) +
      back("M530 700 H460") +
      tip(456, 700, 180) +
      big(550, 717, "Receiving", "start", 48),
  };
}

function phone(): Diagram {
  const item = (x: number, y: number, w: number, a: string, b: string) =>
    box(x, y, w, 150, "#eef1ea", 18) +
    big(x + w / 2, y + 66, a) +
    big(x + w / 2, y + 122, b, "middle", 46);
  const both = (x1: number, y1: number, x2: number, y2: number) => {
    const [mx, my] = [(x1 + x2) / 2, (y1 + y2) / 2];
    return arrow(mx, my, x1, y1) + arrow(mx, my, x2, y2);
  };
  return {
    width: 1560,
    height: 980,
    body:
      box(650, 330, 260, 430, "#4a4f4b", 34) +
      box(672, 370, 216, 340, "#eef6fb", 10) +
      big(780, 555, "Phone") +
      item(600, 20, 360, "GPS", "satellites") +
      arrow(780, 178, 780, 296) +
      big(810, 260, "Listens only", "start", 48) +
      item(30, 330, 400, "Cellular", "miles to a tower") +
      both(462, 420, 618, 450) +
      item(1130, 330, 400, "Wi-Fi", "around a house") +
      both(1098, 420, 942, 450) +
      item(30, 640, 400, "Bluetooth", "across a room") +
      both(462, 700, 618, 660) +
      item(1130, 640, 400, "NFC", "an inch or two") +
      both(1098, 700, 942, 660) +
      big(780, 900, "Two-headed arrows: sends and receives", "middle", 48),
  };
}

function repeater(): Diagram {
  return {
    width: 1600,
    height: 900,
    body:
      shape(
        "M0 780 H340 Q600 760 720 470 Q800 380 880 470 Q1000 760 1260 780 H1600 V900 H0 Z",
        EARTH,
      ) +
      move(800, 420, tower(230)) +
      move(150, 780, radio) +
      move(1450, 780, radio) +
      arrow(185, 650, 735, 225) +
      stroke("M864 200 L1395 620", 13, BLUE) +
      move(
        1395,
        620,
        `<path d="M-8 -26 L36 0 L-8 26 Z" fill="${BLUE}"/>`,
        38.4,
      ) +
      dashed("M190 725 H510", MUTED, 8) +
      stroke("M520 695 L580 755 M580 695 L520 755", 13, "#c62828") +
      big(800, 140, "Repeater", "middle", 54) +
      big(330, 330, "In: 146.340 MHz", "middle", 48) +
      big(1290, 330, "Out: 146.940 MHz", "middle", 48) +
      big(800, 690, "Hill blocks", "middle", 48) +
      big(800, 745, "a direct signal", "middle", 48) +
      big(150, 855, "Radio A", "middle", 48) +
      big(1450, 855, "Radio B", "middle", 48),
  };
}

function dayAndNight(): Diagram {
  const panel = (y: number, day: boolean) =>
    move(
      0,
      y,
      `<rect x="0" y="0" width="1500" height="560" fill="${day ? "#fff" : "#e4e6ee"}"/>` +
        `<rect x="0" y="60" width="1500" height="60" fill="#b9cbe6"/>` +
        big(1480, 106, "E and F layers", "end", 48) +
        `<rect x="0" y="480" width="1500" height="80" fill="${EARTH}"/>` +
        stroke("M0 480 H1500", 6) +
        big(30, 40, day ? "Day" : "Night", "start", 54) +
        move(200, 480, tower(150)) +
        move(1360, 480, radio) +
        move(520, 480, radio) +
        // ground wave, day and night
        arrow(250, 452, 455, 452) +
        (day
          ? `<rect x="0" y="230" width="1500" height="56" fill="#f2b8a0"/>` +
            big(1480, 274, "D layer", "end", 48) +
            stroke("M200 330 L262 272", 13, ARROW) +
            stroke("M276 259 L292 244", 7, ARROW) +
            pointer(400, 190, 292, 246) +
            big(415, 200, "Signal soaked up here", "start", 48) +
            big(1480, 340, "Hears nothing", "end", 48)
          : curvedArrow("M200 330 L770 118 L1318 374") +
            big(770, 340, "Signal bounces back", "middle", 48)) +
        big(660, 440, "Near", "middle", 48) +
        big(1480, 536, "Hundreds of miles away", "end", 46),
    );
  return {
    width: 1500,
    height: 1150,
    body: panel(0, true) + panel(590, false),
  };
}

/** From above, to scale: WB2HOL's lengths and spacing at 15 px an inch. */
function yagi(): Diagram {
  const inch = 15;
  const y = 430;
  const refl = 520;
  const driven = refl + 8 * inch;
  const dir = driven + 12.5 * inch;
  const tape = (x: number, from: number, to: number) =>
    box(x - 11, from, 22, to - from, "#ffd93b");
  const whole = (x: number, length: number) =>
    tape(x, y - (length * inch) / 2, y + (length * inch) / 2);
  const gap = 0.5 * inch;
  const half = 17.75 * inch;
  return {
    width: 1560,
    height: 960,
    body:
      box(refl - 30, y - 13, dir - refl + 60, 26, "#fff", 6) +
      whole(refl, 41.375) +
      whole(dir, 35.125) +
      tape(driven, y - gap - half, y - gap) +
      tape(driven, y + gap, y + gap + half) +
      // hairpin joins the two halves; coax goes to the same two ends
      stroke(
        `M${driven + 11} ${y - 22} H${driven + 62} Q${driven + 86} ${y} ${driven + 62} ${y + 22} H${driven + 11}`,
        7,
        BLUE,
      ) +
      stroke(
        `M${driven - 11} ${y - 22} L${driven - 40} ${y} M${driven - 11} ${y + 22} L${driven - 40} ${y} H${refl - 150}`,
        9,
        INK,
      ) +
      pointer(330, 200, refl - 12, 230) +
      big(320, 190, "Reflector", "end") +
      big(320, 246, "41 3/8 in", "end") +
      pointer(360, y + 70, 400, y + 6) +
      big(350, y + 100, "Coax to radio", "end", 48) +
      pointer(driven, 88, driven, 152) +
      big(driven, 70, "Driven: two 17 3/4 in halves", "middle", 48) +
      pointer(960, 250, dir + 12, 270) +
      big(975, 240, "Director", "start") +
      big(975, 296, "35 1/8 in", "start") +
      pointer(960, 600, driven + 70, y + 20) +
      big(975, 610, "Hairpin: 5 in", "start") +
      big(975, 666, "of wire", "start") +
      arrow(980, y, 1160, y) +
      big(1180, y + 17, "Points at signal", "start", 46) +
      dashed(`M${refl} 750 V830 M${driven} 715 V830 M${dir} 705 V830`) +
      size(refl, 815, driven, 815) +
      size(driven, 815, dir, 815) +
      big((refl + driven) / 2, 885, "8 in", "middle", 46) +
      big((driven + dir) / 2, 885, "12 1/2 in", "middle", 46),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "spectrum-log-chart": spectrum,
  "three-signal-paths": threePaths,
  "station-signal-paths": station,
  "phone-radio-links": phone,
  "repeater-over-a-hill": repeater,
  "d-layer-day-and-night": dayAndNight,
  "tape-measure-antenna-plan": yagi,
};
