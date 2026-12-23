import { ARROW, INK, line, text, type Diagram } from "./draw";
import {
  arrow,
  at,
  label,
  leader,
  limb,
  SKIN,
  WATER,
  waves,
} from "./shared/water";

/** A hook in an arm, seen from the side. y = 0 is the skin. */
function hookStringMethod(): Diagram {
  const string = `<g fill="none" stroke="#2b6cb0" stroke-width="8" stroke-linecap="round"><ellipse cx="562" cy="-27" rx="27" ry="13" transform="rotate(-40 562 -27)"/><path d="M584 -43 Q680 -56 880 -56"/></g>`;
  const arrow = (x1: number, y1: number, x2: number, y2: number) =>
    `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${ARROW}" stroke-width="14" marker-end="url(#head)"/>`;
  const press = arrow(400, -165, 400, -80);
  const panel = (row: number, step: string, eyeY: number, extra: string) =>
    text(40, row * 400 + 56, step, { anchor: "start", size: 48, weight: 700 }) +
    `<g transform="translate(0 ${row * 400 + 245})">
      <rect x="40" y="0" width="880" height="125" fill="#f0c9ae"/>
      <line x1="40" x2="920" y1="0" y2="0" stroke="${INK}" stroke-width="4"/>
      <path d="M224 ${eyeY} L530 -42 A48 48 0 0 1 530 54 L440 48" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round"/>
      <path d="M404 46 L450 34 L450 61 Z" fill="${INK}"/>
      <path d="M444 46 L482 22" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>
      <circle cx="207" cy="${eyeY}" r="17" fill="none" stroke="${INK}" stroke-width="11"/>
      ${string}${extra}
    </g>`;
  const body =
    panel(
      0,
      "1. Loop strong line around the bend",
      -84,
      text(130, -70, "Eye", { size: 44 }) +
        text(300, 100, "Barb", { size: 44 }) +
        line(355, 84, 452, 40),
    ) +
    panel(1, "2. Press the shank down and hold it", -46, press) +
    panel(
      2,
      "3. Jerk the line, away from the eye",
      -46,
      press + arrow(640, -110, 810, -110),
    );
  return { width: 960, height: 1190, body };
}

/** A spinning reel under its rod, and a baitcaster on top of its rod. */
function reels(): Diagram {
  const w = 1200;
  const h = 760;
  const METAL = "#aab2b5";
  const DARK = "#3a4147";
  const LINE = "#2b6cb0";
  const rod = (y: number) =>
    `<path d="M60 ${y} H1140" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><rect x="60" y="${y - 24}" width="330" height="48" rx="20" fill="#c99a5b" stroke="${INK}" stroke-width="6"/>`;
  const panel = (y: number, name: string, body: string) =>
    at(
      0,
      y,
      `<rect width="${w}" height="${h}" fill="#f5f3ea"/>` +
        label(36, 76, name, { anchor: "start", size: 62, weight: 700 }) +
        body,
    );
  const named = (
    s: string,
    x: number,
    y: number,
    tx: number,
    ty: number,
    anchor: "start" | "end",
  ) =>
    label(x, y, s, { size: 54, weight: 600, anchor }) +
    leader(x + (anchor === "start" ? -10 : 10), y - 18, tx, ty);
  const spinning =
    rod(170) +
    // stem and body
    `<path d="M430 182 H560 L520 200 L500 400 H440 L470 200 Z" fill="${DARK}" stroke="${INK}" stroke-width="6"/>` +
    `<path d="M390 390 H560 V530 H430 Q380 520 390 390 Z" fill="${DARK}" stroke="${INK}" stroke-width="6"/>` +
    // rotor, spool with line, drag knob on the front
    `<path d="M556 376 H610 V544 H556 Z" fill="${METAL}" stroke="${INK}" stroke-width="6"/>` +
    `<rect x="610" y="392" width="24" height="136" fill="${METAL}" stroke="${INK}" stroke-width="6"/><rect x="634" y="404" width="96" height="112" fill="${LINE}" stroke="${INK}" stroke-width="6"/><path d="M658 404 V516 M682 404 V516 M706 404 V516" stroke="#fff" stroke-width="4"/><rect x="730" y="392" width="24" height="136" fill="${METAL}" stroke="${INK}" stroke-width="6"/>` +
    `<rect x="754" y="424" width="46" height="72" rx="10" fill="#c8453a" stroke="${INK}" stroke-width="6"/>` +
    // bail: a wire from one side of the rotor to the other, in front of the spool
    `<path d="M584 544 L700 560 Q850 560 776 390 Q750 350 690 352 L584 376" fill="none" stroke="${INK}" stroke-width="15" stroke-linejoin="round"/><path d="M584 544 L700 560 Q850 560 776 390 Q750 350 690 352 L584 376" fill="none" stroke="#fff" stroke-width="5"/>` +
    // handle
    `<path d="M460 470 L330 600" stroke="${INK}" stroke-width="24" stroke-linecap="round"/><path d="M460 470 L330 600" stroke="${METAL}" stroke-width="12" stroke-linecap="round"/><rect x="262" y="584" width="100" height="52" rx="24" fill="#c99a5b" stroke="${INK}" stroke-width="6"/><circle cx="460" cy="470" r="17" fill="${INK}"/>` +
    named("Bail", 880, 330, 772, 384, "start") +
    named("Drag", 880, 470, 772, 458, "start") +
    named("Spool", 780, 670, 684, 480, "start") +
    named("Handle", 230, 540, 326, 596, "end") +
    named("Body", 260, 420, 420, 440, "end") +
    label(1130, 110, "Rod", { size: 54, weight: 600, anchor: "end" });
  // from above, handle side down
  const bait =
    rod(330) +
    `<rect x="450" y="190" width="290" height="46" rx="16" fill="${DARK}" stroke="${INK}" stroke-width="6"/>` +
    `<rect x="700" y="226" width="34" height="204" fill="${DARK}" stroke="${INK}" stroke-width="6"/>` +
    `<rect x="560" y="236" width="110" height="184" fill="${LINE}" stroke="${INK}" stroke-width="6"/><path d="M560 262 H670 M560 288 H670 M560 314 H670 M560 340 H670 M560 366 H670 M560 392 H670" stroke="#fff" stroke-width="4"/>` +
    `<rect x="478" y="236" width="56" height="184" rx="12" fill="#e9b949" stroke="${INK}" stroke-width="6"/>` +
    `<rect x="450" y="420" width="290" height="62" rx="16" fill="${DARK}" stroke="${INK}" stroke-width="6"/>` +
    // on the handle side: star drag, then the crank
    `<path d="M520 506 L700 506 M540 494 L680 518 M540 518 L680 494" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M520 506 L700 506 M540 494 L680 518 M540 518 L680 494" stroke="#c8453a" stroke-width="11" stroke-linecap="round"/>` +
    `<rect x="600" y="482" width="20" height="76" fill="${METAL}" stroke="${INK}" stroke-width="5"/>` +
    `<path d="M440 566 H780" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M440 566 H780" stroke="${METAL}" stroke-width="13" stroke-linecap="round"/><rect x="412" y="576" width="56" height="84" rx="22" fill="#c99a5b" stroke="${INK}" stroke-width="6"/><rect x="752" y="576" width="56" height="84" rx="22" fill="#c99a5b" stroke="${INK}" stroke-width="6"/>` +
    named("Thumb bar", 400, 170, 500, 262, "end") +
    named("Spool", 850, 170, 640, 262, "start") +
    named("Star drag", 850, 480, 694, 506, "start") +
    named("Handle", 380, 600, 444, 570, "end");
  return {
    width: w,
    height: h * 2 + 16,
    body:
      panel(0, "Spinning, from the side", spinning) +
      panel(h + 16, "Baitcasting, from above", bait),
  };
}

/** A bass, facing left, about 400 long. y = 0 is its middle. */
const fish = () =>
  `<g stroke="${INK}" stroke-width="6" stroke-linejoin="round"><path d="M150 -4 L226 -70 Q206 0 226 66 L150 12 Z" fill="#6f8f4e"/><path d="M-50 -66 L-34 -112 L0 -84 L30 -116 L78 -52 Z" fill="#6f8f4e"/><path d="M40 58 L70 92 L98 40 Z" fill="#6f8f4e"/><path d="M-196 6 Q-120 -76 -20 -72 Q90 -62 160 -14 V18 Q80 66 -20 70 Q-130 70 -186 26 L-150 14 Z" fill="#93ad69"/><path d="M-96 -56 Q-66 0 -96 58" fill="none"/><path d="M-60 14 L-18 34 L-54 44 Z" fill="#6f8f4e"/></g><circle cx="-134" cy="-18" r="10" fill="#fff" stroke="${INK}" stroke-width="5"/><circle cx="-134" cy="-18" r="4" fill="${INK}"/>`;

function release(): Diagram {
  const w = 1200;
  const h = 500;
  const panel = (i: number, name: string, body: string) =>
    at(
      0,
      i * (h + 14),
      `<rect width="${w}" height="${h}" fill="#f5f3ea"/><rect y="170" width="${w}" height="${h - 170}" fill="${WATER}"/>` +
        label(36, 76, name, { anchor: "start", size: 60, weight: 700 }) +
        body +
        waves(0, w, 170),
    );
  // one hand under the belly, one around the tail
  const belly = (x: number) =>
    limb(
      [
        [x + 184, 130],
        [x + 90, 400],
        [x + 6, 398],
      ],
      50,
      SKIN,
    ) +
    `<rect x="${x - 60}" y="374" width="110" height="40" rx="20" fill="${SKIN}" stroke="${INK}" stroke-width="5"/>`;
  const tail = (x: number) =>
    limb(
      [
        [x + 316, 130],
        [x + 172, 290],
      ],
      50,
      SKIN,
    ) +
    `<rect x="${x + 138}" y="272" width="46" height="78" rx="20" fill="${SKIN}" stroke="${INK}" stroke-width="5"/><path d="M${x + 142} 298 H${x + 178} M${x + 142} 322 H${x + 178}" stroke="${INK}" stroke-width="4"/>`;
  const current =
    arrow("M80 230 H230", 15) +
    label(90, 300, "Current", { anchor: "start", size: 52 });
  const body =
    panel(
      0,
      "1. Take the hook out in the water",
      belly(620) +
        at(620, 310, fish()) +
        // hook in the lip, pliers on its shank
        `<path d="M446 318 Q430 344 412 330 Q404 318 418 300 L432 262" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>` +
        `<path d="M330 126 L420 258 L440 286 M380 122 L436 252 L424 288" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="M330 126 L420 258 L440 286 M380 122 L436 252 L424 288" fill="none" stroke="#aab2b5" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
    ) +
    panel(
      1,
      "2. Hold it level, facing the current",
      belly(620) + at(620, 310, fish()) + tail(620) + current,
    ) +
    panel(2, "3. Let it swim away", at(560, 310, fish()) + current);
  return { width: w, height: h * 3 + 28, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "hook-removal-string-method": hookStringMethod,
  "spinning-and-baitcasting-reels": reels,
  "fish-release-drawn": release,
};
