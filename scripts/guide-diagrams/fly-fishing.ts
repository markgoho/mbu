import { ARROW, INK, type Diagram } from "./draw";
import {
  arrow,
  at,
  CLOTH,
  HAIR,
  label,
  leader,
  limb,
  paddlerTop,
  SAND,
  SKIN,
  WATER,
  waves,
  type Point,
} from "./shared/water";

const LINE = "#d9622b";
const LEADER = "#3f7fb5";

/** An angler from the side, facing right. (0, 0) is the feet. */
const angler = (hand: Point) =>
  `<path d="M-30 -118 L-34 0 M14 -118 L20 0" stroke="${INK}" stroke-width="42" stroke-linecap="round"/><path d="M-30 -118 L-34 0 M14 -118 L20 0" stroke="${CLOTH}" stroke-width="32" stroke-linecap="round"/>` +
  `<path d="M-46 -236 Q-8 -262 32 -236 L30 -104 H-46 Z" fill="#7c9a5c" stroke="${INK}" stroke-width="6"/>` +
  `<rect x="-18" y="-278" width="26" height="36" fill="${SKIN}" stroke="${INK}" stroke-width="5"/><circle cx="-2" cy="-302" r="36" fill="${SKIN}" stroke="${INK}" stroke-width="6"/><path d="M-40 -306 Q-38 -348 0 -346 Q32 -346 38 -316 L66 -312 V-302 L-40 -302 Z" fill="${HAIR}" stroke="${INK}" stroke-width="4"/><path d="M12 -302 H36 V-288 H18 Z" fill="${INK}"/>` +
  limb([[-6, -220], [16, -172], hand], 24, SKIN);

const rod = (hand: Point, tip: Point) =>
  `<path d="M${hand.join(" ")} L${tip.join(" ")}" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><circle cx="${hand[0] - 6}" cy="${hand[1] + 20}" r="16" fill="#aab2b5" stroke="${INK}" stroke-width="5"/>`;
const flyLine = (d: string, color = LINE) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
const fly = (x: number, y: number) =>
  `<g transform="translate(${x} ${y})" stroke="${INK}" stroke-width="5" fill="none" stroke-linecap="round"><path d="M0 0 H26 Q44 4 38 18 Q30 28 20 20"/><path d="M4 -2 L-4 -20 M10 -2 L10 -24 M16 -2 L24 -20"/></g>`;

function casts(): Diagram {
  const w = 1200;
  const h = 640;
  const ground = `<rect y="600" width="${w}" height="${h - 600}" fill="${SAND}"/><rect x="600" y="600" width="600" height="${h - 600}" fill="${WATER}"/><path d="M0 600 H${w}" stroke="${INK}" stroke-width="5"/>`;
  const hand: Point = [88, -214];
  const tip: Point = [0, -470];
  const panel = (y: number, name: string, body: string) =>
    at(
      0,
      y,
      `<rect width="${w}" height="${h}" fill="#f5f3ea"/>${ground}` +
        label(36, 74, name, { anchor: "start", size: 60, weight: 700 }) +
        body,
    );
  const bush = (x: number) =>
    `<path d="M${x - 70} 600 Q${x - 110} 520 ${x - 60} 480 Q${x - 60} 380 ${x} 370 Q${x + 60} 380 ${x + 56} 480 Q${x + 90} 540 ${x + 64} 600 Z" fill="#5f9a63" stroke="${INK}" stroke-width="6"/>`;
  const body =
    panel(
      0,
      "Overhead cast",
      at(
        560,
        600,
        angler(hand) +
          rod(hand, tip) +
          // back cast: line straight out behind
          flyLine("M0 -470 Q-190 -482 -380 -468") +
          flyLine("M-380 -468 L-490 -460", LEADER),
      ) +
        arrow("M330 220 H130", 14) +
        label(230, 290, "Open space", { size: 54, weight: 700 }) +
        arrow("M720 160 H1080", 14) +
        label(900, 240, "Then forward", { size: 54, weight: 700 }),
    ) +
    panel(
      h + 16,
      "Roll cast",
      bush(110) +
        at(
          560,
          600,
          angler(hand) +
            rod(hand, tip) +
            // the D hangs behind the rod and ends on the water in front
            flyLine("M0 -470 C-290 -440 -290 -120 50 -26 Q90 -6 130 -6 H300") +
            flyLine("M300 -6 H440", LEADER),
        ) +
        label(395, 370, "D", { size: 90, weight: 700 }) +
        arrow("M720 160 H1080", 14) +
        label(900, 240, "Then forward", { size: 54, weight: 700 }) +
        label(900, 550, "Line on water", { size: 54, weight: 700 }),
    );
  return { width: w, height: h * 2 + 16, body };
}

function castSpace(): Diagram {
  const w = 1200;
  const h = 620;
  const person = (x: number, y: number) =>
    at(
      x,
      y,
      paddlerTop({ faded: false }).replaceAll("#ef7d2a", "#7c9a5c"),
      90,
      1.1,
    );
  const panel = (y: number, name: string, mark: string, body: string) =>
    at(
      0,
      y,
      `<rect width="${w}" height="${h}" fill="#e6ecd4"/><path d="M900 0 H${w} V${h} H860 Q940 300 900 0 Z" fill="${WATER}"/>` +
        `<ellipse cx="600" cy="350" rx="520" ry="215" fill="#fff" fill-opacity="0.6" stroke="${mark}" stroke-width="8" stroke-dasharray="20 14"/>` +
        label(36, 74, name, { anchor: "start", size: 60, weight: 700 }) +
        `<path d="M630 372 L800 372" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>` +
        `<path d="M630 372 L440 372" stroke="${INK}" stroke-width="7" stroke-dasharray="14 10"/>` +
        flyLine("M800 372 H1060") +
        `<path d="M440 372 H150" stroke="${LINE}" stroke-width="8" stroke-dasharray="14 10"/>` +
        person(600, 350) +
        body,
    );
  const body =
    panel(
      0,
      "Clear: cast",
      "#3c9a5f",
      label(290, 310, "Back cast", { size: 54, weight: 700 }) +
        label(910, 310, "Forward", { size: 54, weight: 700 }),
    ) +
    panel(
      h + 16,
      "Not clear: stop",
      ARROW,
      person(280, 352) +
        `<circle cx="400" cy="490" r="52" fill="#5f9a63" stroke="${INK}" stroke-width="6"/><path d="M372 470 L428 510 M400 452 V528 M430 470 L370 510" stroke="${INK}" stroke-width="4"/>` +
        label(300, 270, "Person", { size: 54, weight: 700 }) +
        label(560, 525, "Bush", { size: 54, weight: 700 }),
    );
  return { width: w, height: h * 2 + 16, body };
}

function lineDepths(): Diagram {
  const w = 1200;
  const h = 330;
  const row = (i: number, name: string, d: string, lead: string, f: Point) =>
    at(
      0,
      i * h,
      `<rect width="${w}" height="${h}" fill="#f5f3ea"/><rect y="110" width="${w}" height="${h - 110}" fill="${WATER}"/><path d="M0 ${h} V290 Q300 270 600 286 T${w} 280 V${h} Z" fill="${SAND}" stroke="${INK}" stroke-width="4"/>` +
        waves(0, w, 110) +
        `<path d="M0 60 L150 18" stroke="${INK}" stroke-width="9"/>` +
        flyLine(d) +
        flyLine(lead, LEADER) +
        fly(...f) +
        label(w - 30, 70, name, { anchor: "end", size: 58, weight: 700 }),
    );
  const body =
    row(
      0,
      "Floating",
      "M150 18 Q190 104 290 106 H900",
      "M900 106 H1080",
      [1080, 106],
    ) +
    row(
      1,
      "Intermediate",
      "M150 18 Q190 120 300 146 H900",
      "M900 146 L1080 150",
      [1080, 150],
    ) +
    row(
      2,
      "Sink tip",
      "M150 18 Q190 104 290 106 H620 Q740 112 900 206",
      "M900 206 L1060 240",
      [1060, 240],
    ) +
    row(
      3,
      "Full sinking",
      "M150 18 Q190 130 330 200 Q440 246 560 248 H900",
      "M900 248 H1080",
      [1080, 248],
    );
  return { width: w, height: h * 4, body };
}

/** Reel to fly as one unbroken line, thick to thin. */
function tackle(): Diagram {
  const guides = [470, 660, 840, 1000, 1130];
  const body =
    `<path d="M170 170 H1290" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M700 170 H1290" stroke="${INK}" stroke-width="7"/><rect x="100" y="150" width="230" height="40" rx="18" fill="#c99a5b" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M150 190 V230" stroke="${INK}" stroke-width="12"/><circle cx="150" cy="290" r="72" fill="#aab2b5" stroke="${INK}" stroke-width="7"/><circle cx="150" cy="290" r="44" fill="${LINE}" stroke="${INK}" stroke-width="5"/><circle cx="150" cy="290" r="14" fill="${INK}"/>` +
    flyLine(
      "M190 262 Q330 214 470 206 H1290 Q1420 206 1420 330 V440 Q1420 520 1330 520 H1060",
    ) +
    guides
      .map(
        x =>
          `<path d="M${x - 14} 176 L${x} 194 L${x + 14} 176" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="${x}" cy="206" r="13" fill="none" stroke="${INK}" stroke-width="5"/>`,
      )
      .join("") +
    `<circle cx="1296" cy="190" r="15" fill="none" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M1060 515 L560 518 V522 L1060 525 Z" fill="${LEADER}" stroke="${LEADER}" stroke-width="2"/><path d="M560 520 H270" stroke="${INK}" stroke-width="3"/>` +
    `<circle cx="1060" cy="520" r="9" fill="${INK}"/><circle cx="560" cy="520" r="7" fill="${INK}"/>` +
    at(270, 520, `<g transform="scale(-1.5 1.5)">${fly(0, 0)}</g>`) +
    label(700, 120, "Rod", { size: 60, weight: 700 }) +
    label(250, 350, "Reel", { size: 60, weight: 700, anchor: "start" }) +
    label(1390, 380, "Fly line", { size: 60, weight: 700, anchor: "end" }) +
    label(810, 470, "Leader", { size: 60, weight: 700 }) +
    label(415, 470, "Tippet", { size: 60, weight: 700 }) +
    label(230, 630, "Fly", { size: 60, weight: 700 });
  return { width: 1500, height: 680, body };
}

function tick(): Diagram {
  const body =
    `<rect y="560" width="1200" height="240" fill="#f0c9ae"/><path d="M0 560 H1200" stroke="${INK}" stroke-width="6"/>` +
    // mouthparts in the skin, head just above it, body above that
    `<path d="M592 540 V592 M608 540 V592" stroke="${INK}" stroke-width="7"/>` +
    `<g stroke="${INK}" stroke-width="8" fill="none" stroke-linecap="round"><path d="M560 474 Q480 470 470 420 M556 452 Q470 430 480 370 M640 474 Q720 470 730 420 M644 452 Q730 430 720 370"/></g>` +
    `<ellipse cx="600" cy="370" rx="88" ry="112" fill="#7a4a2c" stroke="${INK}" stroke-width="7"/>` +
    `<path d="M572 476 Q600 462 628 476 L620 546 H580 Z" fill="#4c2d1a" stroke="${INK}" stroke-width="6"/>` +
    // the two arms go around the body and meet on the head
    [-1, 1]
      .map(
        k =>
          `<path d="M600 40 Q${600 + k * 170} 200 ${600 + k * 150} 380 L${600 + k * 22} 540" fill="none" stroke="${INK}" stroke-width="30" stroke-linejoin="round"/><path d="M600 40 Q${600 + k * 170} 200 ${600 + k * 150} 380 L${600 + k * 22} 540" fill="none" stroke="#c3cacd" stroke-width="18" stroke-linejoin="round"/>`,
      )
      .join("") +
    `<rect x="574" y="22" width="52" height="60" rx="12" fill="#c3cacd" stroke="${INK}" stroke-width="6"/>` +
    arrow("M930 500 V250", 22) +
    label(930, 200, "Straight up", { size: 62, weight: 700 }) +
    label(40, 440, "Grip at", { anchor: "start", size: 62, weight: 700 }) +
    label(40, 510, "the skin", { anchor: "start", size: 62, weight: 700 }) +
    leader(320, 490, 572, 534) +
    label(60, 690, "Skin", { anchor: "start", size: 62, weight: 700 }) +
    label(400, 130, "Tweezers", { anchor: "end", size: 62, weight: 700 }) +
    leader(412, 112, 540, 122);
  return { width: 1200, height: 800, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "overhead-and-roll-cast": casts,
  "casting-space-from-above": castSpace,
  "fly-line-depths": lineDepths,
  "fly-tackle-reel-to-fly": tackle,
  "tick-removal-drawn": tick,
};
