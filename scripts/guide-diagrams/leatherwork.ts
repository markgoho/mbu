import { INK, MUTED, type Diagram } from "./draw";
import { label } from "./shared/figure";
import {
  arrow,
  at,
  big,
  box,
  DARK_STEEL,
  dashed,
  shape,
  STEEL,
  stroke,
} from "./shared/shop";

const LEATHER = "#c98f5a";
const LEATHER2 = "#e0b98a";

/** Half a hide, backbone along the top, neck to the left. */
function hideSections(): Diagram {
  const outline =
    "M150 150 C260 130 420 150 560 140 H1290 C1330 150 1340 210 1330 270 C1325 350 1350 420 1420 560 C1440 610 1380 640 1340 610 C1290 570 1270 540 1220 530 C1040 560 820 570 640 545 C590 560 570 610 560 670 C540 710 480 700 470 660 C470 590 450 540 400 500 C300 470 210 420 160 330 C110 280 110 190 150 150 Z";
  const body =
    `<defs><clipPath id="hide"><path d="${outline}"/></clipPath></defs><g clip-path="url(#hide)"><rect width="1500" height="760" fill="#d9b184"/><rect x="560" y="100" width="1000" height="330" fill="#b5763f"/><path d="M0 430 H1500 V760 H0 Z" fill="#efd9bb"/></g>` +
    `<path d="${outline}" fill="none" stroke="${INK}" stroke-width="7"/>` +
    dashed("M560 142 V430 M330 430 H1340", INK, 6) +
    big(330, 280, "Shoulder", "middle", 60) +
    label(330, 340, "bends easily", 48).replaceAll("#fff", "#d9b184") +
    big(940, 270, "Back", "middle", 66) +
    label(940, 335, "firmest, most even", 50).replaceAll("#fff", "#b5763f") +
    big(900, 505, "Belly: stretches", "middle", 56) +
    label(750, 100, "Backbone", 52) +
    label(105, 235, "Neck", 50, "end");
  return {
    width: 1560,
    height: 740,
    body: `<g transform="translate(90 0)">${body}</g>`,
  };
}

/** One long thread, a needle on each end, through every hole. */
function saddleStitch(): Diagram {
  const holes = 7;
  const x = (i: number) => 190 + i * 165;
  const [top, mid, bottom] = [250, 330, 410];
  const [blue, red] = ["#2b6cb0", "#b4472e"];
  const slab = (y: number, fill: string) => box(60, y, 1330, 80, fill, 8);
  const gaps = Array.from(
    { length: holes },
    (_, i) =>
      `<rect x="${x(i) - 15}" y="${top - 3}" width="30" height="166" fill="#fff"/>`,
  ).join("");
  /** Stitch i spans hole i to i + 1: on the top when `up`, else beneath. */
  const thread = (startUp: boolean, color: string, dx: number) => {
    let d = "";
    for (let i = 0; i < holes - 1; i++) {
      const up = (i % 2 === 0) === startUp;
      const y = up ? top - 26 : bottom + 26;
      d += `${i ? "L" : "M"}${x(i) + dx} ${y} L${x(i + 1) + dx} ${y} `;
    }
    const last = ((holes - 2) % 2 === 0) === startUp;
    d += `L${x(holes - 1) + dx} ${last ? bottom + 90 : top - 90}`;
    return stroke(d, 17, "#fff") + stroke(d, 11, color);
  };
  const needle = (y: number, down: boolean) =>
    `<g transform="translate(${x(holes - 1) + (down ? -7 : 7)} ${y}) scale(1 ${down ? 1 : -1})"><path d="M-9 0 L9 0 L6 80 L0 100 L-6 80 Z" fill="${STEEL}" stroke="${INK}" stroke-width="4"/></g>`;
  const body =
    slab(top, LEATHER) +
    slab(mid, LEATHER2) +
    gaps +
    // The middle of the thread lies in the first hole.
    stroke(`M${x(0) + 7} ${top - 26} V${mid}`, 11, blue) +
    stroke(`M${x(0) - 7} ${bottom + 26} V${mid} H${x(0) + 7}`, 11, red) +
    thread(false, red, -7) +
    thread(true, blue, 7) +
    needle(bottom + 85, true) +
    needle(top - 85, false) +
    label(100, 110, "Side view", 54, "start", 700) +
    label(1130, 120, "Needle 1", 52, "end") +
    label(1130, 580, "Needle 2", 52, "end");
  return { width: 1450, height: 650, body };
}

function hardware(): Diagram {
  const leather = (x: number, y: number) =>
    box(x - 150, y, 300, 34, LEATHER) + box(x - 150, y + 34, 300, 34, LEATHER2);
  /** A rivet post through two layers, before the cap goes on. */
  const rivet = (x: number, above: number) =>
    leather(x, 220) +
    box(x - 15, 220 - above, 30, 68 + above, STEEL) +
    box(x - 62, 288, 124, 22, STEEL, 11) +
    shape(`M${x - 62} 96 Q${x} 48 ${x + 62} 96 Z`, STEEL) +
    dashed(`M${x} 100 V${220 - Math.max(above, 0) - 6}`);
  const setter = (x: number, turn: number) =>
    leather(x, 790) +
    box(x - 60, 858, 120, 20, STEEL, 10) +
    shape(`M${x - 62} 790 Q${x} 742 ${x + 62} 790 Z`, STEEL) +
    at(
      x,
      764,
      turn,
      shape("M-34 0 Q0 -16 34 0 V-40 H24 V-215 H-24 V-40 H-34 Z", DARK_STEEL),
    );
  const body =
    rivet(230, 22) +
    rivet(690, -14) +
    rivet(1150, 74) +
    big(230, 390, "Right", "middle", 58) +
    big(690, 390, "Too short", "middle", 58) +
    big(1150, 390, "Too long", "middle", 58) +
    label(1330, 190, "Post", 48, "start") +
    stroke("M1320 172 H1180", 5, MUTED) +
    setter(360, 0) +
    setter(1010, 20) +
    arrow(360, 430, 360, 535) +
    label(480, 660, "Setter", 48, "start") +
    big(360, 960, "Straight", "middle", 58) +
    big(1010, 960, "Tilted", "middle", 58);
  return { width: 1470, height: 1000, body };
}

export const diagrams = {
  "hide-back-shoulder-belly": hideSections,
  "saddle-stitch-side-view": saddleStitch,
  "rivet-length-and-setter": hardware,
};
