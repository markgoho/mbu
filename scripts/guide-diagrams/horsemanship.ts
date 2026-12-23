import { INK, LINE, MARK, type Diagram } from "./draw";
import {
  arrow,
  GEAR,
  label,
  pointer,
  SHIRT,
  type Point,
} from "./shared/figure";
import { HORSE } from "./shared/horse";

const LEATHER = "#b07a4c";
const horse = `<path d="${HORSE}" fill="${INK}" fill-rule="evenodd"/>`;

function parts(): Diagram {
  // [name, label x, label y, anchor, line start, spot on the horse]
  const list: [string, number, number, string, Point, Point][] = [
    ["Poll", 480, 70, "start", [470, 60], [334, 120]],
    ["Neck", 620, 135, "start", [610, 125], [450, 252]],
    ["Withers", 800, 200, "middle", [790, 215], [745, 297]],
    ["Back", 985, 200, "middle", [980, 215], [920, 324]],
    ["Hip", 1135, 200, "middle", [1130, 215], [1042, 352]],
    ["Muzzle", 24, 530, "start", [110, 485], [176, 392]],
    ["Nostril", 24, 220, "start", [110, 235], [164, 350]],
    ["Shoulder", 24, 660, "start", [250, 642], [590, 452]],
    ["Barrel", 860, 820, "middle", [860, 775], [850, 552]],
    ["Flank", 1030, 900, "middle", [1030, 855], [1060, 522]],
    ["Stifle", 1450, 560, "start", [1442, 548], [1165, 612]],
    ["Hock", 1450, 880, "start", [1442, 866], [1325, 794]],
    ["Cannon bone", 24, 960, "start", [340, 945], [608, 942]],
    ["Fetlock", 24, 1070, "start", [225, 1055], [600, 1030]],
    ["Hoof", 24, 1180, "start", [165, 1165], [570, 1097]],
  ];
  const body =
    horse +
    list
      .map(
        ([s, x, y, anchor, from, to]) =>
          pointer(...from, ...to) + label(x, y, s, 54, anchor),
      )
      .join("");
  return { width: 1620, height: 1220, body };
}

function tack(): Diagram {
  const strap = (d: string, w = 12) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 5}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${LEATHER}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  // drawn in the horse's own coordinates, then enlarged
  const bridle =
    strap("M236 392 Q340 470 480 430 Q620 390 706 352", 9) +
    strap("M186 318 L288 352", 10) +
    strap("M322 186 L300 250 L232 384", 10) +
    strap("M322 196 L240 206", 9) +
    strap("M322 186 Q372 250 372 300 Q370 345 336 362", 7) +
    strap("M322 186 L336 162", 10) +
    `<circle cx="232" cy="392" r="15" fill="none" stroke="${INK}" stroke-width="8"/>`;
  const saddle =
    `<path d="M690 372 Q800 330 990 352 L1000 560 Q850 610 700 560 Z" fill="${SHIRT}" stroke="${INK}" stroke-width="5"/>` +
    strap("M768 540 L768 706", 24) +
    `<path d="M745 380 Q735 470 752 570 Q830 610 880 560 Q900 470 900 390 Z" fill="${LEATHER}" stroke="${INK}" stroke-width="5"/>
    <path d="M738 352 Q745 312 778 318 Q850 392 930 318 Q972 300 978 338 Q950 412 850 408 Q770 404 738 352 Z" fill="#c9925f" stroke="${INK}" stroke-width="5"/>` +
    strap("M828 400 L828 610", 8) +
    `<path d="M828 610 L800 672 H856 Z" fill="none" stroke="${INK}" stroke-width="10" stroke-linejoin="round"/>`;
  const tag = (
    x: number,
    y: number,
    s: string,
    from: Point,
    to: Point,
    anchor = "middle",
  ) => pointer(...from, ...to) + label(x, y, s, 50, anchor);
  const zoom = (
    x: number,
    clip: string,
    ox: number,
    oy: number,
    k: number,
    extra: string,
  ) =>
    `<clipPath id="${clip}"><rect x="${x}" y="8" width="784" height="984"/></clipPath><g clip-path="url(#${clip})"><g transform="translate(${x - ox * k} ${-oy * k}) scale(${k})">${horse}<g transform="translate(0 -48)">${extra}</g></g></g><rect x="${x}" y="8" width="784" height="984" fill="none" stroke="${LINE}" stroke-width="3"/>`;
  const h = ([x, y]: Point): Point => [8 + (x - 80) * 1.8, (y - 48) * 1.8];
  const b = ([x, y]: Point): Point => [
    808 + (x - 560) * 1.45,
    (y - 178) * 1.45,
  ];
  const body =
    zoom(8, "bridle-view", 80, 0, 1.8, bridle) +
    zoom(808, "saddle-view", 560, 130, 1.45, saddle) +
    tag(660, 180, "Headstall", [560, 200], h([334, 166])) +
    tag(140, 260, "Browband", [190, 280], h([262, 204])) +
    tag(150, 435, "Cheekpiece", [240, 452], h([276, 298])) +
    tag(420, 900, "Noseband", [420, 855], h([284, 351])) +
    tag(210, 900, "Bit", [220, 855], h([236, 407])) +
    tag(650, 600, "Throatlatch", [620, 555], h([373, 300])) +
    tag(660, 900, "Reins", [650, 855], h([440, 437])) +
    tag(1010, 130, "Pommel", [1010, 150], b([752, 326])) +
    tag(1190, 210, "Seat", [1190, 225], b([850, 372])) +
    tag(1400, 130, "Cantle", [1400, 150], b([955, 312])) +
    tag(1520, 460, "Pad", [1490, 475], b([960, 500])) +
    tag(900, 560, "Flap", [955, 545], b([770, 460])) +
    tag(910, 940, "Girth", [940, 895], b([768, 670])) +
    tag(1410, 690, "Stirrup leather", [1310, 645], b([830, 560])) +
    tag(1370, 940, "Stirrup", [1290, 920], b([848, 655]));
  return { width: 1600, height: 1000, body };
}

function hoof(): Diagram {
  const body =
    // wall, open at the heels, then white line and sole
    `<path d="M345 870 C250 760 220 560 270 380 C320 200 450 110 600 110 C750 110 880 200 930 380 C980 560 950 760 855 870 C800 905 760 880 740 840 L460 840 C440 880 400 905 345 870 Z" fill="#8b8f93" stroke="${INK}" stroke-width="6"/>
    <path d="M385 815 C305 720 285 560 325 405 C370 250 470 175 600 175 C730 175 830 250 875 405 C915 560 895 720 815 815 L720 850 L480 850 Z" fill="#fff" stroke="${INK}" stroke-width="4"/>
    <path d="M400 795 C325 710 305 560 343 412 C385 265 480 193 600 193 C720 193 815 265 857 412 C895 560 875 710 800 795 L720 850 L480 850 Z" fill="#e9dcc0" stroke="${INK}" stroke-width="4"/>` +
    // bars, turned in from each heel
    `<path d="M388 838 L478 610 L500 625 L436 850 Z M812 838 L722 610 L700 625 L764 850 Z" fill="#8b8f93" stroke="${INK}" stroke-width="5"/>` +
    // heel bulbs and frog, its point toward the toe
    `<path d="M430 905 Q520 960 600 900 Q680 960 770 905 Q740 830 690 830 L510 830 Q460 830 430 905 Z" fill="#d8b79a" stroke="${INK}" stroke-width="5"/>
    <path d="M600 430 L685 830 Q650 880 600 800 Q550 880 515 830 Z" fill="#6d5a4a" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>` +
    arrow("M474 815 L556 470", 15) +
    arrow("M726 815 L644 470", 15) +
    label(600, 75, "Toe", 54, "middle", 700) +
    label(600, 1010, "Heel", 54, "middle", 700) +
    label(24, 300, "Wall", 54, "start") +
    pointer(150, 285, 285, 380) +
    label(1176, 300, "White line", 54, "end") +
    pointer(935, 305, 836, 352) +
    label(24, 560, "Sole", 54, "start") +
    pointer(150, 545, 390, 520) +
    label(24, 800, "Bar", 54, "start") +
    pointer(125, 785, 422, 795) +
    label(1176, 720, "Frog:", 54, "end") +
    label(1176, 780, "don't pick", 54, "end") +
    pointer(1035, 705, 612, 690);
  return { width: 1200, height: 1040, body };
}

function blindSpots(): Diagram {
  const body =
    `<path d="M600 330 L490 20 L710 20 Z" fill="#c9c9c9" stroke="${INK}" stroke-width="4" stroke-dasharray="16 12"/>
    <path d="M600 960 L370 1380 L830 1380 Z" fill="#c9c9c9" stroke="${INK}" stroke-width="4" stroke-dasharray="16 12"/>` +
    // horse from above, head up
    `<path d="M548 520 Q470 590 485 720 Q500 790 480 880 Q480 1010 600 1025 Q720 1010 720 880 Q700 790 715 720 Q730 590 652 520 Q640 440 632 420 L568 420 Q560 440 548 520 Z" fill="#b98a5e" stroke="${INK}" stroke-width="6"/>
    <path d="M586 1005 Q570 1100 592 1180 Q612 1190 616 1110 Q626 1060 614 1005 Z" fill="${INK}"/>
    <path d="M568 440 Q545 390 566 330 Q575 270 600 268 Q625 270 634 330 Q655 390 632 440 Q600 460 568 440 Z" fill="#b98a5e" stroke="${INK}" stroke-width="6"/>
    <path d="M572 435 L550 398 L588 412 Z M628 435 L650 398 L612 412 Z" fill="#b98a5e" stroke="${INK}" stroke-width="5"/>
    <path d="M600 425 L600 640" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>
    <circle cx="562" cy="360" r="8" fill="${INK}"/><circle cx="638" cy="360" r="8" fill="${INK}"/>` +
    // a person from above, walking in at an angle
    `<g transform="translate(150 480) rotate(118)"><ellipse rx="62" ry="32" fill="${SHIRT}" stroke="${INK}" stroke-width="6"/><circle r="30" fill="${GEAR}" stroke="${INK}" stroke-width="6"/></g>` +
    arrow("M225 520 L455 632", 15) +
    label(600, 130, "Blind", 54) +
    label(600, 1290, "Blind", 54) +
    label(30, 780, "Walk up to", 54, "start") +
    label(30, 842, "the shoulder", 54, "start") +
    label(100, 385, "You", 54, "start");
  return { width: 960, height: 1400, body };
}

function patterns(): Diagram {
  // 12 px to a foot
  const cone = (x: number, y: number) =>
    `<path d="M${x} ${y - 34} L${x + 24} ${y + 14} L${x - 24} ${y + 14} Z" fill="${MARK}" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;
  const half = (cx: number, y: number, feet: number, gait: string) => {
    const r = feet * 12;
    return (
      `<path d="M${cx} ${y - 46} L${cx} ${y - 38 - r}" stroke="${INK}" stroke-width="4" stroke-dasharray="14 10"/>` +
      arrow(`M${cx - r} ${y - 46} A${r} ${r} 0 0 1 ${cx + r} ${y - 62}`, 14) +
      cone(cx - r, y) +
      cone(cx + r, y) +
      `<circle cx="${cx}" cy="${y - 46}" r="10" fill="${INK}"/>` +
      label(cx + 14, y - r * 0.5, `${feet} ft`, 54, "start", 700) +
      label(cx, y + 85, gait, 54)
    );
  };
  const body =
    arrow("M265 170 L875 170", 14) +
    cone(215, 180) +
    cone(935, 180) +
    label(575, 120, "60 ft", 54, "middle", 700) +
    label(575, 255, "Walk, then trot or jog", 54) +
    half(225, 760, 16, "Walk") +
    half(880, 760, 30, "Trot or jog");
  return { width: 1280, height: 880, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "parts-of-the-horse": parts,
  "saddle-and-bridle-parts": tack,
  "underside-of-the-hoof": hoof,
  "blind-spots-from-above": blindSpots,
  "riding-patterns-to-scale": patterns,
};
