import { ARROW, INK, LINE, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import {
  bar,
  big,
  box,
  circle,
  dashed,
  shape,
  STEEL,
  stroke,
  WOOD,
} from "./shared/shop";
import { barLine, GAP, note, staff, time } from "./shared/staff";

type Bar = [string, 1 | 2 | 4][];
/** An original tune. Every measure adds up to four beats. */
const TUNE: Bar[] = [
  [
    ["C4", 1],
    ["E4", 1],
    ["G4", 2],
  ],
  [
    ["A4", 1],
    ["G4", 1],
    ["E4", 2],
  ],
  [
    ["D4", 1],
    ["E4", 1],
    ["F4", 1],
    ["D4", 1],
  ],
  [["C4", 4]],
];

function melody(): Diagram {
  const top = 190;
  const [start, wide] = [330, 285];
  let body = staff(60, start + wide * 4, top) + time(235, top, "4", "4");
  TUNE.forEach((measure, m) => {
    if (measure.reduce((n, [, beats]) => n + beats, 0) !== 4)
      throw new Error("beats");
    let beat = 0;
    for (const [name, beats] of measure) {
      const x = start + m * wide + 45 + beat * 64;
      body += note(beats === 4 ? start + m * wide + 130 : x, name, beats, top);
      beat += beats;
    }
    if (m < 3) body += barLine(start + (m + 1) * wide, top);
  });
  const end = start + 4 * wide;
  body +=
    barLine(end - 26, top) +
    stroke(`M${end - 6} ${top} V${top + 4 * GAP}`, 13) +
    label(110, 80, "Clef", 52) +
    pointer(110, 98, 110, 162) +
    label(330, 80, "Time", 52) +
    pointer(310, 98, 250, 178) +
    label(620, 80, "Bar line", 52) +
    pointer(620, 98, start + wide, 184) +
    label(end - 60, 80, "End", 52) +
    pointer(end - 40, 98, end - 16, 184);
  for (let m = 0; m < 4; m++)
    body +=
      stroke(
        `M${start + m * wide + 18} 470 v18 H${start + (m + 1) * wide - 18} v-18`,
        5,
        LINE,
      ) + label(start + (m + 0.5) * wide, 545, "4 beats", 48);
  return { width: end + 50, height: 580, body };
}

/** The leader's right hand, as the leader sees it. */
function beats(): Diagram {
  const path = (d: string) => stroke(d, 13, ARROW, 'marker-end="url(#head)"');
  const n = (x: number, y: number, s: string) =>
    circle(x, y, 40, "#fff") + big(x, y + 20, s, "middle", 58);
  const body =
    path("M330 90 V480") +
    path("M318 520 C270 440 200 420 140 495") +
    path("M130 520 C230 410 450 410 545 492") +
    path("M560 500 C560 330 470 170 375 85") +
    n(330, 560, "1") +
    n(85, 540, "2") +
    n(605, 540, "3") +
    n(330, 45, "4") +
    path("M960 90 V480") +
    path("M975 520 C1030 420 1140 420 1195 492") +
    path("M1210 500 C1200 320 1110 170 1005 85") +
    n(960, 560, "1") +
    n(1250, 540, "2") +
    n(960, 45, "3") +
    big(330, 700, "4 beats", "middle", 64) +
    big(1040, 700, "3 beats", "middle", 64) +
    stroke("M740 40 V720", 4, LINE);
  return { width: 1340, height: 740, body };
}

function vibration(): Diagram {
  const string = (y: number) =>
    stroke(
      `M60 ${y} Q250 ${y - 70} 440 ${y} Q250 ${y + 70} 60 ${y}`,
      4,
      LINE,
      'stroke-dasharray="12 10"',
    ) +
    stroke(`M60 ${y} Q250 ${y - 40} 440 ${y}`, 9, ARROW) +
    circle(60, y, 14, STEEL) +
    circle(440, y, 14, STEEL);
  const at = (x: number, y: number, s: string) =>
    `<g transform="translate(${x} ${y})">${s}</g>`;
  const reed =
    // Mouthpiece from the side; the thin reed lies along its underside
    shape("M60 190 L190 110 H440 V215 H200 Z", "#5b6a73") +
    shape("M56 200 L200 222 H440 V244 H190 Z", ARROW) +
    stroke("M50 226 q-16 18 0 36 M86 240 q-14 16 0 32", 6);
  const lips =
    // Cup mouthpiece cut open, with the lips against its rim
    stroke(
      "M210 70 C330 80 300 165 360 172 H460 M210 280 C330 270 300 185 360 178 H460",
      14,
      INK,
    ) +
    shape("M200 88 C130 90 120 150 208 172 Z", ARROW) +
    shape("M200 262 C130 260 120 200 208 178 Z", ARROW) +
    stroke("M90 130 q-18 45 0 90 M60 112 q-26 63 0 126", 6);
  const drum =
    box(90, 130, 320, 160, WOOD) +
    dashed("M90 130 Q250 70 410 130 M90 130 Q250 190 410 130", LINE, 4) +
    stroke("M90 130 Q250 168 410 130", 10, ARROW) +
    bar("M430 20 L275 112", 12, WOOD) +
    circle(268, 118, 15, WOOD);
  const hammer =
    string(120) +
    bar("M250 300 V215", 16, WOOD) +
    shape("M214 215 V178 Q250 140 286 178 V215 Z", "#e2dccb");
  const cell = (x: number, y: number, s: string, a: string, b: string) =>
    at(x, y, s) +
    big(x + 250, y + 385, a, "middle", 58) +
    label(x + 250, y + 445, b, 48);
  const body =
    cell(20, 20, at(0, 50, string(120)), "Strings", "string") +
    cell(550, 20, reed, "Woodwind", "reed or air") +
    cell(1080, 20, lips, "Brass", "buzzing lips") +
    cell(285, 530, drum, "Drum", "drumhead") +
    cell(815, 530, hammer, "Piano", "struck string");
  return { width: 1590, height: 1000, body };
}

export const diagrams = {
  "four-measure-melody": melody,
  "beat-patterns-in-4-and-3": beats,
  "what-vibrates-first": vibration,
};
