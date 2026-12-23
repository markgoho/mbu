import { INK, LINE, text, type Diagram } from "./draw";
import { at, label, pointer } from "./shared/figure";
import {
  carAbove,
  GRASS,
  hatch,
  ROAD,
  truckNoZones,
  YELLOW,
  zone,
} from "./shared/road";

/** What a car's mirrors show, and the two places they miss. 20 px to a foot. */
function carBlindSpots(): Diagram {
  const [w, h, l] = [1100, 1060, 190];
  const lane = (n: number) => l + n * 240;
  const x = lane(1) + 120;
  const y = 300;
  const seen = (d: string) =>
    `<path d="${d}" fill="#cfe6f2" stroke="${INK}" stroke-width="4" stroke-dasharray="14 12"/>`;
  const body =
    hatch +
    `<rect x="${l}" width="720" height="${h}" fill="${ROAD}"/><path d="M${l} 0 V${h} M${lane(3)} 0 V${h}" stroke="${INK}" stroke-width="6"/>` +
    seen(`M${x - 74} ${y - 14} L${lane(0) + 40} ${h} H${x} L${x - 60} ${y + 150} Z`) +
    seen(`M${x + 74} ${y - 14} L${lane(3) - 40} ${h} H${x} L${x + 60} ${y + 150} Z`) +
    zone(
      `M${x - 74} ${y + 10} L${lane(0) + 8} ${y + 70} V${y + 610} L${x - 80} ${y + 20} Z`,
    ) +
    zone(
      `M${x + 74} ${y + 10} L${lane(3) - 8} ${y + 70} V${y + 610} L${x + 80} ${y + 20} Z`,
    ) +
    `<path d="M${lane(1)} 0 V${h} M${lane(2)} 0 V${h}" stroke="#fff" stroke-width="8" stroke-dasharray="90 80"/>` +
    at(x, y, carAbove(), 2) +
    at(lane(0) + 82, y + 245, carAbove("#fff"), 2) +
    label(w / 2 - 5, 80, "Your car", 56, "middle", 700) +
    pointer(w / 2 - 5, 96, x, 170) +
    label(16, 290, "Blind", 56, "start", 700) +
    label(16, 350, "spot", 56, "start", 700) +
    pointer(150, 340, lane(0) + 175, y + 85) +
    label(920, 290, "Blind", 56, "start", 700) +
    label(920, 350, "spot", 56, "start", 700) +
    pointer(912, 330, lane(3) - 55, y + 110) +
    label(x, 890, "Seen in", 56) +
    label(x, 952, "the mirrors", 56);
  return { width: w, height: h, body };
}

/** A divided road seen from above, with the parts that make it safer. */
function safeRoad(): Diagram {
  const [w, h] = [1300, 1000];
  // west-bound lanes 210-370, median 370-470, east-bound 470-630; shoulders outside
  const [a, b] = [720, 930];
  const walk = (y1: number, y2: number) => {
    let s = "";
    for (let y = y1 + 10; y < y2 - 10; y += 40)
      s += `<rect x="640" y="${y}" width="62" height="22" fill="#fff"/>`;
    return s;
  };
  const turn = (x: number, y: number, d: string) =>
    at(x, y, `<path d="${d}" fill="none" stroke="#fff" stroke-width="10"/>`);
  const body =
    `<rect width="${w}" height="${h}" fill="${GRASS}"/>
    <rect y="230" width="${w}" height="540" fill="${ROAD}"/><rect x="${a}" width="${b - a}" height="${h}" fill="${ROAD}"/>
    <path d="M0 230 H${a} V0 M${b} 0 V230 H${w} M0 770 H${a} V${h} M${b} ${h} V770 H${w}" fill="none" stroke="${INK}" stroke-width="6"/>
    <path d="M0 290 H630 M${b} 290 H${w} M0 710 H630 M${b} 710 H${w}" stroke="#fff" stroke-width="9"/>
    <path d="M0 370 H630 M${b} 370 H${w} M0 630 H630 M${b} 630 H${w}" stroke="#fff" stroke-width="7" stroke-dasharray="60 44"/>
    <path d="M${(a + b) / 2} 0 V225 M${(a + b) / 2} 775 V${h}" stroke="${YELLOW}" stroke-width="10"/>
    <path d="M0 452 H260 Q320 452 340 470 H600 A14 14 0 0 1 600 498 H340 Q300 548 230 548 H0 Z" fill="${GRASS}" stroke="${INK}" stroke-width="6"/>
    <rect x="${b + 20}" y="452" width="${w}" height="96" rx="40" fill="${GRASS}" stroke="${INK}" stroke-width="6"/>
    <path d="M320 552 H625" stroke="#fff" stroke-width="9"/><path d="M626 503 V706" stroke="#fff" stroke-width="16"/><path d="M${b + 14} 294 V448" stroke="#fff" stroke-width="16"/>` +
    walk(232, 768) +
    turn(505, 530, "M0 0 H60 Q84 0 84 -16") +
    at(110, 590, `<g transform="rotate(90) scale(.62)">${carAbove()}</g>`) +
    at(300, 670, `<g transform="rotate(90) scale(.62)">${carAbove()}</g>`) +
    at(1220, 330, `<g transform="rotate(270) scale(.62)">${carAbove()}</g>`) +
    at(440, 526, `<g transform="rotate(90) scale(.5)">${carAbove("#fff")}</g>`) +
    label(40, 90, "Shoulder", 56, "start") +
    pointer(170, 110, 170, 260) +
    label(400, 90, "Crosswalk", 56, "start") +
    pointer(560, 110, 668, 258) +
    label(1010, 90, "Median", 56, "start") +
    pointer(1100, 110, 1100, 500) +
    label(300, 900, "Turn lane", 56, "start") +
    pointer(400, 850, 366, 528) +
    label(40, 900, "Edge line", 56, "start") +
    pointer(140, 850, 140, 712);
  return { width: w, height: h, body };
}

/** Lincoln's head, upside down in the groove: how much of it shows is the test. */
function pennyTest(): Diagram {
  // the penny is 0.75 inch across and 400 px, so 1/32 inch is 17 px
  const penny = (id: string, bottom: number) =>
    `<clipPath id="${id}"><circle cy="${bottom - 200}" r="200"/></clipPath>
    <circle cy="${bottom - 200}" r="200" fill="#d79a66" stroke="${INK}" stroke-width="7"/>
    <g clip-path="url(#${id})"><g transform="translate(0 ${bottom - 200}) rotate(180) scale(-1 1)">
      <path d="M-150 210 C-140 120 -80 108 -52 90 C-70 74 -80 58 -76 34 L-98 26 L-78 -14 C-92 -66 -84 -132 -20 -156 C56 -172 104 -118 100 -46 C100 6 82 34 74 74 C90 116 150 120 170 210 Z" fill="#a4663a" stroke="${INK}" stroke-width="6"/>
      <path d="M-72 40 C-52 104 22 108 62 60" fill="none" stroke="${INK}" stroke-width="14"/><circle cx="-54" cy="-28" r="8" fill="${INK}"/></g></g>`;
  const panel = (x: number, id: string, depth: number, name: string, a: string, b: string) => {
    const top = 500;
    const ribs = [-270, -130, 10, 150]
      .map(
        rx =>
          `<rect x="${rx}" y="${top}" width="122" height="170" rx="8" fill="#8b9197" stroke="${INK}" stroke-width="5"/>`,
      )
      .join("");
    return at(
      x,
      0,
      penny(id, top + depth) +
        `<rect x="-285" y="${top}" width="570" height="170" fill="#5d646a"/>` +
        ribs +
        text(0, 750, name, { size: 64, weight: 700 }) +
        text(0, 822, a, { size: 52 }) +
        text(0, 884, b, { size: 52 }),
    );
  };
  const body =
    `<path d="M600 40 V900" stroke="${LINE}" stroke-width="4"/>` +
    panel(300, "p1", 120, "Tread left", "The tread hides", "part of the head") +
    panel(900, "p2", 32, "Too worn", "You see all", "of the head");
  return { width: 1200, height: 920, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "car-blind-spots-mirrors": carBlindSpots,
  "truck-no-zones-around": truckNoZones,
  "divided-road-safety-parts": safeRoad,
  "penny-tread-test": pennyTest,
};
