import { campMap, measure, person, plate, sack } from "./camping";
import { ARROW, INK, LIGHT, MARK, text, type Diagram } from "./draw";
import { tickRemoval } from "./search-and-rescue";

const BARK = "#8a6a4a";
const LEAVES = "#b9824a";
const BED = "#d9b45f";
const SOIL = "#b59a72";
const SNOW = "#d3e6f3";
const SKIN = "#d9b08c";
const S = `stroke="${INK}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"`;

const lead = (x1: number, y1: number, x2: number, y2: number) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="5"/><circle cx="${x2}" cy="${y2}" r="10" fill="${INK}"/>`;

const label = (x: number, y: number, s: string, size = 54, anchor = "start") =>
  text(x, y, s, { size, anchor, weight: 700 });

const note = (x: number, y: number, s: string) =>
  text(x, y, s, { size: 46, anchor: "start" });

function wind(x: number, y: number, long: number): string {
  return `<g fill="#3c6e9f"><rect x="${x}" y="${y - 11}" width="${long - 60}" height="22"/><path d="M${x + long - 74} ${y - 46} L${x + long} ${y} L${x + long - 74} ${y + 46} Z"/></g>${text(x + long / 2 - 20, y - 56, "Wind", { size: 58, weight: 700, fill: "#2c5478" })}`;
}

const plane = (x: number, y: number, s: number) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="#c3cacc" ${S}><path d="M-70 4 Q-60 -18 -20 -18 H70 Q96 -18 104 -46 H122 L116 14 Q100 20 60 20 H-40 Q-66 20 -70 4 Z"/><path d="M-6 6 H46 L74 48 H44 Z"/></g>`;

/** FAA ground-to-air code, with a person to the same scale. */
function airCode(): Diagram {
  const mark = (d: string) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="24"/>`;
  const cell = (i: number, d: string, one: string, two: string) => {
    const x = 215 + (i % 3) * 415;
    const y = 160 + Math.floor(i / 3) * 500;
    return `<g transform="translate(${x} ${y})">${d}${label(0, 210, one, 50, "middle")}${label(0, 268, two, 50, "middle")}</g>`;
  };
  let b = `<rect width="1260" height="960" fill="${LIGHT}"/>`;
  b += cell(0, mark("M-75 -110 L0 110 L75 -110"), "Require", "assistance");
  b += cell(
    1,
    mark("M-82 -82 L82 82 M82 -82 L-82 82"),
    "Require",
    "medical help",
  );
  b += cell(2, mark("M-74 95 V-90 L74 90 V-95"), "No", "");
  b += cell(3, mark("M-80 -115 L0 0 L80 -115 M0 -8 V115"), "Yes", "");
  b += cell(4, mark("M-115 0 H112 M50 -66 L116 0 L50 66"), "Going", "this way");
  b += cell(
    5,
    measure(-115, 60, 115, 60) + person(0, 40, 37),
    "Long lines",
    "30 to 40 ft",
  );
  return { width: 1260, height: 960, body: b };
}

function mirrorAim(): Diagram {
  // 1: where to stand. The mirror turns halfway between sun and aircraft.
  const mx = 330;
  const my = 544;
  const at = (deg: number, r: number): [number, number] => [
    mx + r * Math.cos((deg * Math.PI) / 180),
    my - r * Math.sin((deg * Math.PI) / 180),
  ];
  const [sx, sy] = at(58, 500);
  const [ax, ay] = at(14, 690);
  let b = label(30, 80, "1", 72);
  b += `<path d="M${sx} ${sy} L${mx} ${my} L${ax - 40} ${ay + 10}" fill="none" stroke="${MARK}" stroke-width="16"/>`;
  b += `<circle cx="${sx}" cy="${sy}" r="56" fill="${MARK}" ${S}/>`;
  b += label(sx + 80, sy + 18, "Sun") + plane(ax + 30, ay - 6, 1);
  b += label(ax - 60, ay + 116, "Aircraft");
  // head in profile, the mirror beside the eye
  b += `<path d="M150 470 Q150 390 226 390 Q292 394 292 456 L308 490 L292 498 Q292 560 246 564 L250 640 H160 L166 556 Q150 530 150 470 Z" fill="${SKIN}" ${S}/>`;
  b += `<circle cx="270" cy="470" r="9" fill="${INK}"/>`;
  b += `<path d="M146 480 Q132 374 230 374 Q292 378 296 420 Q240 430 206 416 Q198 450 190 480 Z" fill="${INK}"/>`;
  b += `<path d="M110 700 Q130 630 200 628 Q276 632 300 700 Z" fill="#7f9a63" ${S}/>`;
  b += `<path d="M272 700 L352 598" stroke="${SKIN}" stroke-width="34" stroke-linecap="round"/>`;
  const [p1x, p1y] = at(126, 62);
  const [p2x, p2y] = at(-54, 62);
  b += `<path d="M${p1x} ${p1y} L${p2x} ${p2y}" stroke="${INK}" stroke-width="24"/><path d="M${p1x} ${p1y} L${p2x} ${p2y}" stroke="#dfe6e8" stroke-width="12"/>`;
  b +=
    label(520, 670, "Mirror close to your eye", 50) + lead(510, 652, 352, 578);
  b += `<path d="M0 702 H1200" stroke="${INK}" stroke-width="4"/>`;
  // the other arm, stretched out so the beam crosses its two fingers
  const [hx, hy] = at(14, 370);
  b += `<path d="M262 660 L${hx - 14} ${hy + 60}" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M262 660 L${hx - 14} ${hy + 60}" stroke="${SKIN}" stroke-width="28" stroke-linecap="round"/>`;
  b += `<g stroke-linecap="round"><path d="M${hx - 10} ${hy + 50} L${hx - 22} ${hy - 42} M${hx - 4} ${hy + 50} L${hx + 26} ${hy - 38}" stroke="${INK}" stroke-width="26"/><path d="M${hx - 10} ${hy + 50} L${hx - 22} ${hy - 42} M${hx - 4} ${hy + 50} L${hx + 26} ${hy - 38}" stroke="${SKIN}" stroke-width="15"/></g>`;
  b += label(hx - 20, hy - 76, "Fingers", 50);
  // 2: what you see past your outstretched hand
  b += `<g transform="translate(0 720)">${label(30, 80, "2", 72)}`;
  b += `<g fill="${SKIN}" ${S}><rect x="-44" y="-330" width="88" height="360" rx="44" transform="translate(560 420) rotate(-17)"/><rect x="-44" y="-330" width="88" height="360" rx="44" transform="translate(660 420) rotate(17)"/><path d="M500 390 Q500 360 540 362 H684 Q724 362 724 400 V560 Q724 620 690 640 V700 H540 V640 Q500 600 500 560 Z"/><rect x="640" y="392" width="78" height="120" rx="36"/><path d="M500 470 Q540 440 640 470 Q676 486 660 520 Q640 546 540 540 Q500 530 500 500 Z"/></g>`;
  b += plane(606, 180, 0.62);
  b += `<circle cx="493" cy="196" r="38" fill="#fff6cf" stroke="${MARK}" stroke-width="12"/>`;
  b += label(40, 200, "Bright spot") + lead(330, 184, 480, 194);
  b += label(860, 190, "Aircraft") + lead(850, 176, 652, 178);
  b += `${label(860, 256, "in the V")}</g>`;
  return { width: 1200, height: 1420, body: b };
}

/** Two trees far enough apart that the bag clears both trunks. */
function twoTreeHang(): Diagram {
  const FT = 44;
  const ground = 1010;
  const bottom = ground - 12 * FT;
  const x = 640;
  const trunk = (cx: number) =>
    `<path d="M${cx - 45} ${ground} L${cx - 34} 60 H${cx + 34} L${cx + 45} ${ground} Z" fill="${BARK}"/><g fill="#7f9a63"><circle cx="${cx}" cy="80" r="96"/><circle cx="${cx - 74}" cy="112" r="64"/><circle cx="${cx + 74}" cy="112" r="64"/></g>`;
  let b = `<rect y="${ground}" width="1280" height="80" fill="#d8cda9"/>`;
  b += trunk(180) + trunk(1100);
  // the line goes over a branch on each tree and is tied off low down
  b += `<path d="M190 214 L330 220 V232 L190 256 Z M1090 214 L950 220 V232 L1090 256 Z" fill="${BARK}"/>`;
  b += `<path d="M222 ${ground - 185} L268 226 Q276 210 290 222 L${x} ${bottom - 118} L990 222 Q1004 210 1012 226 L1058 ${ground - 185}" fill="none" ${S}/>`;
  b += `<path d="M138 ${ground - 185} H222 M138 ${ground - 173} H222 M1058 ${ground - 185} H1142 M1058 ${ground - 173} H1142" ${S}/>`;
  b += sack(x, bottom - 122, 104, 122);
  const mid = bottom - 44;
  b += measure(222, mid, x - 54, mid) + measure(x + 54, mid, 1058, mid);
  b += label(405, mid + 74, "6 ft or more", 48, "middle");
  b += label(872, mid + 74, "6 ft or more", 48, "middle");
  b +=
    measure(x, bottom + 6, x, ground) +
    plate(x, ground - 180, "12 ft or more", 54);
  b += person(860, ground, 5.5 * FT);
  return { width: 1280, height: 1090, body: b };
}

/** Lean-to from the side, 120 px a foot. The sleeper lies along the beam. */
function leanTo(): Diagram {
  const g = 760;
  let b = `<rect y="${g}" width="1240" height="90" fill="${SOIL}"/>`;
  b += `<path d="M430 ${g} Q440 644 520 640 H770 Q836 648 852 ${g} Z" fill="${BED}" ${S}/>`;
  b += `<ellipse cx="654" cy="592" rx="66" ry="48" fill="#a9a2c4" ${S}/>`;
  // roof: poles at 60 degrees with a thick layer on the windy side
  b += `<path d="M702 356 L452 ${g} L330 ${g} L620 300 Q668 262 720 318 Z" fill="${LEAVES}" ${S}/>`;
  b += `<path d="M716 330 L468 ${g}" stroke="${BARK}" stroke-width="22" stroke-linecap="round"/>`;
  b += `<path d="M742 372 V${g + 30}" stroke="${BARK}" stroke-width="26"/>`;
  b += `<circle cx="736" cy="352" r="30" fill="#c9a47c" ${S}/><circle cx="736" cy="352" r="13" fill="none" stroke="${INK}" stroke-width="4"/>`;
  b += wind(40, 480, 270);
  b += label(840, 250, "Crossbeam") + note(840, 306, "waist high or lower");
  b += lead(830, 262, 756, 334);
  b += label(330, 130, "Roof") + note(330, 186, "6 to 12 in of leaves");
  b += lead(470, 206, 580, 400);
  b += label(880, 500, "Sleeper") + lead(870, 490, 690, 586);
  b += label(900, 640, "Bed") + note(900, 696, "12 in or deeper");
  b += lead(890, 640, 806, 706);
  return { width: 1240, height: 850, body: b };
}

/** Debris shelter cut along its length, 90 px a foot. */
function debrisShelter(): Diagram {
  const g = 700;
  const ridge = (x: number) => 430 + ((1100 - x) * 270) / 1010;
  let b = `<rect y="${g}" width="1480" height="110" fill="${SOIL}"/>`;
  // a thin forked prop, set clear of the bed so there is a way in
  b += `<path d="M1160 ${g + 24} V452 M1160 470 L1132 402 M1160 470 L1190 396" fill="none" stroke="${BARK}" stroke-width="28" stroke-linecap="round"/>`;
  // roof layer, closed at the low, windy end
  b += `<path d="M1030 ${ridge(1030)} L90 ${g} H30 Q40 640 110 604 L1000 ${ridge(1000) - 92} Q1050 360 1050 ${ridge(1050)} Z" fill="${LEAVES}" ${S}/>`;
  b += `<path d="M130 ${g} L460 650 L950 588 Q996 590 1002 ${g} Z" fill="${BED}" ${S}/>`;
  // sleeper, feet in the low end
  b += `<path d="M470 646 Q458 616 490 610 L860 520 Q900 516 900 560 Q900 594 866 600 Z" fill="#a9a2c4" ${S}/>`;
  b += `<circle cx="938" cy="546" r="42" fill="${SKIN}" ${S}/><path d="M930 505 Q982 504 980 552 Q966 530 930 528 Z" fill="${INK}"/>`;
  b += `<path d="M1200 ${ridge(1200)} L96 ${g - 4}" stroke="#6b4f35" stroke-width="24" stroke-linecap="round"/>`;
  b += wind(20, 440, 270);
  b += label(640, 90, "Ridgepole") + lead(780, 106, 880, ridge(880));
  b += label(330, 230, "Leaves") + note(330, 286, "8 to 12 in");
  b += lead(440, 304, 520, 540);
  b +=
    label(1210, 580, "Entrance") +
    note(1210, 636, "faces away") +
    lead(1200, 590, 1072, 600);
  b += label(480, 784, "Deep bed") + lead(620, 740, 660, 664);
  return { width: 1480, height: 810, body: b };
}

function snowCave(): Diagram {
  let b = `<path d="M0 840 Q90 800 150 690 Q330 340 640 270 Q900 220 1300 262 V980 H0 Z" fill="${SNOW}" ${S}/>`;
  // tunnel slants up; the sleeping floor is a step above it
  b += `<path d="M118 744 Q134 726 158 676 Q330 650 520 596 Q536 440 760 420 Q1050 404 1090 560 L1090 580 H566 L556 680 Q360 716 106 766 Z" fill="#fff" ${S}/>`;
  for (const [x, top, low] of [
    [700, 262, 432],
    [900, 246, 446],
  ] as const) {
    b += `<rect x="${x - 15}" y="${top - 10}" width="30" height="${low - top + 10}" fill="#fff"/>`;
    b += `<path d="M${x - 15} ${top} V${low - 6} M${x + 15} ${top - 2} V${low - 8}" ${S}/>`;
  }
  b += `<rect x="620" y="552" width="456" height="28" rx="12" fill="#7f9a63" ${S}/>`;
  b += `<g transform="translate(-8 0)"><path d="M640 550 Q624 512 664 508 L960 484 Q1000 482 1000 520 Q1000 550 970 550 Z" fill="#a9a2c4" ${S}/><circle cx="1034" cy="516" r="32" fill="${SKIN}" ${S}/></g>`;
  b += `<path d="M1130 262 V90" stroke="${BARK}" stroke-width="16"/><path d="M1136 96 L1240 126 L1136 160 Z" fill="${ARROW}" ${S}/>`;
  b += label(1090, 60, "Marker", 54, "middle");
  b +=
    label(560, 100, "Air holes") +
    lead(690, 116, 700, 240) +
    lead(770, 116, 890, 226);
  b += label(40, 420, "Low") + label(40, 480, "entrance");
  b += lead(130, 500, 140, 716);
  b +=
    label(620, 690, "Sleeping floor") +
    note(620, 746, "higher than the entrance");
  b += lead(780, 640, 780, 588);
  b += measure(985, 254, 985, 440) + label(1003, 370, "18 in or more", 42);
  b += label(620, 890, "No flames inside");
  return { width: 1300, height: 980, body: b };
}

function ferroRod(): Diagram {
  // The rod runs at 45 degrees from the tinder up to the right.
  let b = `<rect y="780" width="1200" height="100" fill="${SOIL}"/>`;
  let nest = "";
  for (let i = 0; i < 26; i++)
    nest += `M${250 + ((i * 53) % 210)} ${730 + ((i * 29) % 46)} q${(50 + 20 * Math.cos(i * 0.9)).toFixed(0)} ${(-46 + 18 * Math.sin(i * 0.9)).toFixed(0)} ${120 + ((i * 17) % 40)} ${((i * 23) % 40) - 16}`;
  b += `<path d="M226 782 Q220 706 330 716 H520 Q640 704 630 782 Z" fill="${BED}"/><path d="${nest}" fill="none" stroke="#8a6a2c" stroke-width="6"/>`;
  b += `<path d="M448 672 L740 380" stroke="#6d7679" stroke-width="30" stroke-linecap="round"/>`;
  b += `<path d="M700 420 L800 320" stroke="${ARROW}" stroke-width="54" stroke-linecap="round"/>`;
  // scraper, square to the rod, held close to the tinder
  b += `<path d="M530 612 L370 452" stroke="${INK}" stroke-width="34"/><path d="M528 610 L372 454" stroke="#c3cacc" stroke-width="22"/>`;
  b += `<g stroke="${ARROW}" stroke-width="9" stroke-linecap="round"><path d="M500 648 L480 706 M478 640 L430 700 M514 654 L516 712 M458 632 L390 676"/></g>`;
  const fist = (x: number, y: number, turn: number) =>
    `<g transform="translate(${x} ${y}) rotate(${turn})" fill="${SKIN}" ${S}><path d="M40 -56 H190 V56 H40 Z" stroke="none"/><path d="M50 -56 H200 M50 56 H200"/><rect x="-66" y="-68" width="136" height="136" rx="40"/><path d="M-62 -34 H10 M-64 0 H14 M-62 34 H10"/></g>`;
  b += fist(770, 350, -45) + fist(368, 450, -135);
  b += `<g transform="translate(866 420) rotate(-45)" fill="${ARROW}"><rect x="0" y="-13" width="170" height="26"/><path d="M160 -48 L250 0 L160 48 Z"/></g>`;
  b += label(830, 560, "Pull the rod") + label(830, 624, "back");
  b += label(30, 80, "Hold the scraper still") + lead(520, 100, 470, 540);
  b += label(690, 740, "Tinder") + lead(680, 724, 590, 740);
  return { width: 1200, height: 880, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "tick-pull-straight-up": tickRemoval,
  "ground-to-air-five-symbols": airCode,
  "mirror-aim-with-fingers": mirrorAim,
  "bear-bag-two-trees": twoTreeHang,
  "bear-camp-triangle": () => campMap(),
  "lean-to-side-view": leanTo,
  "debris-shelter-cutaway": debrisShelter,
  "snow-cave-cutaway": snowCave,
  "ferro-rod-pull-back": ferroRod,
};
