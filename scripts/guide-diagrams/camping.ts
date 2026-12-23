import {
  ARROW,
  DARK,
  INK,
  LIGHT,
  line,
  MARK,
  MUTED,
  text,
  type Diagram,
} from "./draw";

// The outdoor badges share these pieces, so the other files import them.

const BARK = "#8a6a4a";
const LEAF = "#7f9a63";
const WATER = "#8fc1e3";

/** A measured distance: a line with a head at each end. */
export function measure(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = ARROW,
): string {
  const angle = (Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI;
  const long = Math.hypot(x2 - x1, y2 - y1);
  return `<g transform="translate(${x1} ${y1}) rotate(${angle})" fill="${color}" stroke="none"><rect x="14" y="-4" width="${long - 28}" height="8"/><path d="M0 0 L26 -15 L26 15 Z"/><path d="M${long} 0 L${long - 26} -15 L${long - 26} 15 Z"/></g>`;
}

/** Text on a white plate, so it can sit on top of a drawing. */
export function plate(
  x: number,
  y: number,
  s: string,
  size = 46,
  width = s.length * size * 0.54 + 24,
): string {
  return `<rect x="${x - width / 2}" y="${y - size * 0.98}" width="${width}" height="${size * 1.34}" rx="10" fill="#fff" opacity="0.94"/>${text(x, y, s, { size, weight: 700 })}`;
}

/** A plain standing figure, seen from the front. */
export function person(x: number, ground: number, high: number): string {
  const u = high / 100;
  return `<g transform="translate(${x} ${ground}) scale(${u})" fill="${MUTED}"><circle cx="0" cy="-91" r="8.5"/><path d="M-13 -78 Q0 -84 13 -78 L16 -46 L10 -46 L9 -66 L9 0 L1.5 0 L0 -38 L-1.5 0 L-9 0 L-9 -66 L-10 -46 L-16 -46 Z"/></g>`;
}

function foliage(x: number, y: number, r: number): string {
  return `<g fill="${LEAF}"><circle cx="${x}" cy="${y}" r="${r}"/><circle cx="${x - r * 0.8}" cy="${y + r * 0.3}" r="${r * 0.7}"/><circle cx="${x + r * 0.8}" cy="${y + r * 0.3}" r="${r * 0.7}"/></g>`;
}

export function sack(x: number, top: number, w: number, h: number): string {
  return `<path d="M${x - 12} ${top} Q${x - w / 2} ${top + 22} ${x - w / 2} ${top + 50} L${x - w / 2} ${top + h - 20} Q${x - w / 2} ${top + h} ${x - w / 2 + 20} ${top + h} L${x + w / 2 - 20} ${top + h} Q${x + w / 2} ${top + h} ${x + w / 2} ${top + h - 20} L${x + w / 2} ${top + 50} Q${x + w / 2} ${top + 22} ${x + 12} ${top} Z" fill="${MARK}" stroke="${INK}" stroke-width="5"/>`;
}

/** The hang, drawn to scale from the numbers on the badge's own page. */
export function bearHang(o: {
  up: number;
  trunk: number;
  below?: number;
  toggle?: boolean;
}): Diagram {
  const FT = 44;
  const ground = 1110;
  const edge = 215; // right side of the trunk
  const branch = ground - 20 * FT;
  const x = edge + o.trunk * FT;
  const bottom = ground - o.up * FT;
  const top = o.below ? branch + o.below * FT : bottom - 2.6 * FT;
  const rope = `fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"`;
  let b = `<rect x="0" y="${ground}" width="1200" height="80" fill="#d8cda9"/>`;
  b += foliage(190, 95, 120) + foliage(560, 130, 90) + foliage(740, 165, 62);
  b += `<path d="M115 ${ground} L128 60 L198 60 L${edge} ${ground} Z" fill="${BARK}"/>`;
  b += `<path d="M190 ${branch - 28} Q500 ${branch - 22} 860 ${branch - 8} L860 ${branch + 4} Q500 ${branch + 4} 190 ${branch + 34} Z" fill="${BARK}"/>`;
  if (o.toggle) {
    // PCT: the line runs back down through the clip; a stick jams under it.
    b += `<path d="M${x - 9} ${top - 34} L${x - 9} ${branch - 16} Q${x + 2} ${branch - 32} ${x + 13} ${branch - 16} L${x + 13} ${top - 8} Q${x + 60} ${top + 30} ${x + 66} ${top + 110} L${x + 70} ${ground - 6.4 * FT}" ${rope}/>`;
    b += sack(x, top, 96, bottom - top);
    b += `<ellipse cx="${x + 2}" cy="${top - 20}" rx="17" ry="25" fill="none" stroke="#3c6e9f" stroke-width="9"/>`;
    b += `<rect x="${x - 20}" y="${top + 4}" width="100" height="15" rx="7" fill="${BARK}" stroke="${INK}" stroke-width="4"/>`;
  } else {
    b += `<path d="M985 ${ground} L992 60 L1052 60 L1070 ${ground} Z" fill="${BARK}"/>${foliage(1030, 80, 105)}`;
    b += `<path d="M${x} ${top + 4} L${x} ${branch - 14} Q${x + 8} ${branch - 26} ${x + 20} ${branch - 14} L986 ${ground - 4.2 * FT}" ${rope}/>`;
    b += `<path d="M982 ${ground - 4.35 * FT} L1064 ${ground - 4.35 * FT} M982 ${ground - 4.1 * FT} L1064 ${ground - 4.1 * FT}" ${rope}/>`;
    b += sack(x, top, 100, bottom - top);
  }
  b += person(o.toggle ? 880 : 790, ground, 5.5 * FT);
  // distances
  b += measure(x, bottom + 8, x, ground);
  b += plate(x, ground - 3.4 * FT, `${o.up} ft up`, 54);
  const mid = bottom - 0.75 * FT;
  b += measure(edge - 8, mid, x - 50, mid);
  b += plate((edge + x - 50) / 2, mid - 34, `${o.trunk} ft`, 54);
  if (o.below) {
    b += line(x + 70, top, x + 175, top, `stroke-dasharray="10 8"`);
    b += measure(x + 150, branch + 8, x + 150, top);
    b += plate(x + 268, (branch + top) / 2 + 16, `${o.below} ft`, 54);
    b += text(x + 110, top + 62, "Stick jams", { anchor: "start", size: 46 });
    b += text(x + 110, top + 114, "under the clip", {
      anchor: "start",
      size: 46,
    });
  } else
    b +=
      plate(846, 370, "Tied to the", 46, 250) +
      plate(846, 424, "second tree", 46, 250);
  return { width: 1200, height: 1190, body: b };
}

function tent(x: number, y: number, s = 1): string {
  return `<g transform="translate(${x} ${y}) scale(${s})" stroke="${INK}" stroke-width="5" stroke-linejoin="round"><path d="M-70 40 L0 -50 L70 40 Z" fill="${MARK}"/><path d="M-22 40 L0 -14 L22 40 Z" fill="${INK}"/></g>`;
}

function pine(x: number, y: number, s = 1): string {
  return `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-7" y="34" width="14" height="24" fill="${BARK}"/><path d="M0 -62 L34 -8 L18 -8 L44 36 L-44 36 L-18 -8 L-34 -8 Z" fill="${LEAF}"/></g>`;
}

/** Bird's-eye camp plan at 1.9 px a foot, so 200 ft is 380 px. */
export function campMap(toilet?: string): Diagram {
  const label = (x: number, y: number, s: string) =>
    text(x, y, s, { size: 50, weight: 700 });
  let b = `<rect width="1300" height="1240" fill="${LIGHT}"/>`;
  b += `<path d="M0 0 H1300 V96 Q1130 150 960 110 T620 118 T290 104 T0 130 Z" fill="${WATER}"/>`;
  b += text(650, 74, "Stream", { size: 54, weight: 700 });
  // windbreak on the upwind side of the tents
  for (const [x, y] of [
    [70, 500],
    [118, 590],
    [64, 680],
    [150, 450],
  ] as const)
    b += pine(x, y);
  b += pine(620, 330, 0.9) + pine(690, 390, 0.9) + pine(1220, 800, 0.9);
  b += pine(110, 1010, 0.9) + pine(190, 1080, 0.9) + pine(820, 840, 0.8);
  // tents
  b += tent(300, 560) + tent(400, 600, 0.85);
  b += label(345, 700, "Tents");
  // kitchen: a stove on a table
  b += `<g stroke="${INK}" stroke-width="5"><rect x="935" y="545" width="150" height="80" rx="8" fill="#cfa877"/><rect x="960" y="562" width="100" height="46" rx="6" fill="#aab2b5"/><circle cx="987" cy="585" r="13" fill="none"/><circle cx="1033" cy="585" r="13" fill="none"/></g>`;
  b += label(1010, 690, "Cooking");
  // food; with no toilet in the plan it moves toward the middle
  const food = toilet ? 500 : 700;
  b += `<circle cx="${food}" cy="1080" r="62" fill="${LEAF}"/>${sack(food, 1036, 62, 82)}`;
  b += label(food, 1200, "Food");
  if (toilet) {
    b += `<g transform="translate(1010 1090)" stroke="${INK}" stroke-width="5"><ellipse cx="0" cy="26" rx="58" ry="22" fill="#6b5138"/><path d="M52 -62 L20 10" stroke-width="11"/><path d="M10 0 L34 10 L18 42 Q0 40 0 24 Z" fill="#aab2b5"/></g>`;
    b += label(1010, 1200, toilet);
    b += measure(1010, 712, 1010, 1018) + plate(1010, 885, "200 ft");
    b += measure(580, 1090, 930, 1090) + plate(755, 1075, "200 ft");
  }
  // distances, edge to edge
  b += measure(345, 118, 345, 498) + plate(345, 320, "200 ft");
  b += measure(480, 585, 918, 585) + plate(700, 570, "200 ft");
  b += toilet
    ? measure(370, 726, 478, 1010) + plate(420, 885, "200 ft")
    : measure(400, 726, 650, 1024) + plate(525, 890, "200 ft");
  // wind
  b += `<g fill="#3c6e9f"><rect x="850" y="262" width="230" height="22"/><path d="M1070 226 L1150 273 L1070 320 Z"/></g>`;
  b += text(985, 236, "Wind", { size: 54, weight: 700, fill: "#2c5478" });
  return { width: 1300, height: 1240, body: b };
}

/** Side view of a loaded pack: where each strap goes. */
export function packFit(): Diagram {
  const skin = "#d9b08c";
  const shirt = "#b9c4ad";
  const strap = "#3c4a57";
  let b = "";
  // legs and trousers
  b += `<path d="M556 730 L742 730 L738 1180 L640 1180 L636 900 L628 1180 L560 1180 Z" fill="#77806c" stroke="${INK}" stroke-width="5"/>`;
  // neck, head, hair
  b += `<path d="M612 250 L682 250 L690 330 L596 330 Z" fill="${skin}" stroke="${INK}" stroke-width="5"/>`;
  b += `<path d="M578 170 Q578 78 660 78 Q738 80 738 158 L752 192 L736 200 Q738 262 690 266 L630 266 Q578 250 578 170 Z" fill="${skin}" stroke="${INK}" stroke-width="5"/>`;
  b += `<path d="M574 214 Q556 66 664 64 Q742 66 742 140 Q690 146 662 128 Q640 160 640 204 Z" fill="${INK}"/>`;
  // torso
  b += `<path d="M560 352 Q640 288 716 340 Q756 440 746 560 L744 742 L556 742 Q548 560 560 352 Z" fill="${shirt}" stroke="${INK}" stroke-width="5"/>`;
  // pack
  b += `<path d="M352 236 Q352 200 392 200 L510 200 Q546 200 546 236 L546 720 Q546 752 514 752 L372 752 Q330 752 330 712 L330 300 Z" fill="#6f8f9c" stroke="${INK}" stroke-width="6"/>`;
  b += `<path d="M352 292 L546 292 M330 600 L546 600" stroke="${INK}" stroke-width="5"/>`;
  // shoulder strap: over the shoulder, down the front, back under the arm
  b += `<path d="M546 372 Q600 306 654 318 Q726 338 728 440 Q722 560 546 640" fill="none" stroke="${strap}" stroke-width="32" stroke-linecap="butt"/>`;
  // load lifter at 45 degrees, from the top of the strap to the pack
  b += `<path d="M622 318 L546 242" stroke="${ARROW}" stroke-width="18"/>`;
  // sternum strap leaves the shoulder strap and crosses the chest
  b += `<path d="M722 424 L752 424" stroke="${ARROW}" stroke-width="22"/>`;
  // hip belt, behind the arm
  b += `<path d="M540 676 L650 684 L686 684 L748 678 L748 736 L540 744 Z" fill="${strap}" stroke="${INK}" stroke-width="5"/>`;
  b += `<rect x="722" y="684" width="34" height="46" rx="6" fill="#aab2b5" stroke="${INK}" stroke-width="5"/>`;
  // arm over the strap and the belt
  b += `<path d="M604 392 Q646 350 684 396 Q700 520 690 600 L716 800 Q712 838 684 836 Q660 834 660 806 L622 610 Q600 500 604 392 Z" fill="${shirt}" stroke="${INK}" stroke-width="5"/>`;
  b += `<path d="M656 780 L714 780 Q722 850 690 856 Q658 854 656 780 Z" fill="${skin}" stroke="${INK}" stroke-width="5"/>`;
  // labels
  const lead = (x1: number, y1: number, x2: number, y2: number) =>
    `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="5"/><circle cx="${x2}" cy="${y2}" r="9" fill="${INK}"/>`;
  const L = (x: number, y: number, a: string, c: string, anchor = "start") =>
    text(x, y, a, { anchor, size: 54, weight: 700 }) +
    text(x, y + 54, c, { anchor, size: 46 });
  b += L(40, 84, "Load lifter", "about 45°");
  b += `<path d="M330 72 H536 L584 280" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="584" cy="280" r="9" fill="${INK}"/>`;
  b += L(850, 300, "Shoulder strap", "snug, no gap") + lead(840, 306, 706, 366);
  b +=
    L(850, 470, "Sternum strap", "across the chest") + lead(840, 460, 748, 426);
  b += L(850, 700, "Hip belt", "on the hip bones") + lead(840, 700, 758, 706);
  b += text(60, 440, "Heavy", { anchor: "start", size: 54, weight: 700 });
  b += text(60, 494, "gear close", { anchor: "start", size: 46 });
  b += text(60, 548, "to the back", { anchor: "start", size: 46 });
  b += `<rect x="446" y="400" width="84" height="150" rx="10" fill="${MARK}" stroke="${INK}" stroke-width="5"/>`;
  b += lead(316, 480, 470, 480);
  return { width: 1260, height: 1180, body: b };
}

/** A pack cut open from the side: what goes in each zone. */
function packZones(): Diagram {
  const box = (
    x: number,
    y: number,
    w: number,
    h: number,
    fill: string,
    rx = 16,
  ) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${INK}" stroke-width="5"/>`;
  let b = "";
  // the wearer's back, on the right
  b += `<path d="M840 150 Q800 480 850 940 L960 940 L960 90 Q880 90 840 150 Z" fill="#e6d3bf"/>`;
  b +=
    text(905, 500, "Your", { size: 44 }) + text(905, 552, "back", { size: 44 });
  // pack shell, lid and side pocket
  b += `<path d="M400 230 L800 230 L800 950 Q800 980 770 980 L430 980 Q400 980 400 950 Z" fill="#fff" stroke="${INK}" stroke-width="9"/>`;
  b += `<path d="M392 220 Q400 90 600 90 Q800 90 808 220 Z" fill="${DARK}" stroke="${INK}" stroke-width="9"/>`;
  // first aid kit in the lid
  b += box(540, 130, 120, 76, "#fff", 10);
  b += `<path d="M600 142 V194 M574 168 H626" stroke="${ARROW}" stroke-width="16"/>`;
  // top: rain jacket and lunch
  b +=
    box(420, 252, 170, 120, "#8fb4c9", 40) + box(606, 252, 174, 120, "#f1dfa7");
  b += text(693, 328, "Lunch", { size: 46, weight: 700 });
  // core: heavy things against the back, lighter ones outside
  b += box(600, 396, 180, 150, "#c98a5a") + box(600, 562, 180, 150, "#c98a5a");
  b += text(690, 490, "Food", { size: 46, weight: 700 });
  b += text(690, 656, "Stove", { size: 46, weight: 700 });
  b += box(420, 396, 164, 190, "#e4e2d2", 40);
  b += text(502, 484, "Light", { size: 46, weight: 700 });
  b += text(502, 536, "gear", { size: 46, weight: 700 });
  // bottom: sleeping bag
  b += box(420, 734, 360, 224, "#a9a2c4", 90);
  b += `<path d="M508 736 V956 M690 736 V956" stroke="${INK}" stroke-width="5"/>`;
  // bottle in the pocket on the near side, over the pack body
  b += box(452, 634, 76, 170, "#8fc1e3", 14) + box(466, 604, 48, 34, "#fff", 6);
  b += `<path d="M430 730 H550 L542 890 H438 Z" fill="${DARK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const L = (
    y: number,
    name: string,
    a: string,
    c: string,
    tip: number,
    ty: number,
  ) =>
    text(30, y, name, { anchor: "start", size: 54, weight: 700 }) +
    text(30, y + 52, a, { anchor: "start", size: 44 }) +
    (c ? text(30, y + 102, c, { anchor: "start", size: 44 }) : "") +
    `<path d="M${name.length * 31 + 40} ${y - 18} L${tip} ${ty}" stroke="${INK}" stroke-width="5"/><circle cx="${tip}" cy="${ty}" r="9" fill="${INK}"/>`;
  b += L(110, "Pockets", "first aid", "", 556, 168);
  b += L(300, "Top", "rain gear,", "lunch", 450, 312);
  b += L(480, "Core", "heavy gear", "", 620, 420);
  b += L(660, "Side", "water", "", 470, 680);
  b += L(850, "Bottom", "sleeping bag", "", 500, 930);
  return { width: 980, height: 1010, body: b };
}

function groundBed(): Diagram {
  const layer = (
    y: number,
    h: number,
    fill: string,
    name: string,
    note: string,
    inset = 0,
  ) =>
    `<path d="M${60 + inset} ${y} H${700 - inset} L${640 - inset} ${y + h} H${inset} Z" transform="translate(20 0)" fill="${fill}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    text(750, y + h / 2 + 2, name, { anchor: "start", size: 54, weight: 700 }) +
    text(750, y + h / 2 + 54, note, { anchor: "start", size: 44 });
  let b = "";
  // sleeping bag, mummy shape lying on the stack
  b += `<path d="M96 150 Q80 90 170 84 L560 62 Q700 60 700 110 Q700 160 600 178 L200 196 Q110 200 96 150 Z" fill="#a9a2c4" stroke="${INK}" stroke-width="5"/>`;
  b += `<path d="M560 64 Q520 120 574 180" fill="none" stroke="${INK}" stroke-width="5"/>`;
  b += `<ellipse cx="640" cy="112" rx="44" ry="34" fill="#efe9f6" stroke="${INK}" stroke-width="5"/>`;
  b += text(750, 118, "Sleeping bag", {
    anchor: "start",
    size: 54,
    weight: 700,
  });
  b += text(750, 170, "on top", { anchor: "start", size: 44 });
  b += layer(250, 100, "#e39a5c", "Sleeping pad", "blocks the cold");
  b += layer(420, 90, "#cfd8d2", "Tent floor", "");
  b += layer(580, 90, "#7fa3bd", "Ground cloth", "smaller than tent", 45);
  b += `<path d="M0 790 Q180 760 360 784 T740 778 L740 900 L0 900 Z" fill="#b59a72"/>`;
  b += text(750, 850, "Ground", { anchor: "start", size: 54, weight: 700 });
  return { width: 1130, height: 900, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "bear-bag-one-branch": () => bearHang({ up: 12, trunk: 8 }),
  "campsite-plan-distances": () => campMap("Latrine"),
  "pack-straps-side-view": packFit,
  "pack-zones-cutaway": packZones,
  "ground-bed-stack": groundBed,
};
