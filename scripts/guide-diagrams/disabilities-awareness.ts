import { INK, text, type Diagram } from "./draw";
import { arrow, dot, limb, pointer, SKIN, type Point } from "./shared/figure";
import { floor, head, neck, SHOE, SHORTS, TOP } from "./shared/person";

/** Human guide: grip above the elbow, half a step behind. Standard human guide (sighted guide) technique. */
function humanGuide(): Diagram {
  const G = 960;
  const trousers = (
    hip: Point,
    knee: Point,
    ankle: Point,
    toe: Point,
    fill: string,
  ) => limb([hip, knee, ankle], 50, fill) + limb([ankle, toe], 28, SHOE);
  let body = floor(30, 1170, G);
  // the guide, in front, walking right
  const gs: Point = [740, 372];
  const gh: Point = [728, 596];
  body += trousers(gh, [706, 770], [640, 916], [690, 936], SHORTS);
  body += trousers(gh, [776, 760], [806, 920], [864, 938], SHORTS);
  body +=
    neck(gs, [752, 300]) +
    `<g>${limb([gh, gs], 82, "#e9d9a8")}</g>` +
    head([758, 262], 58);
  // the guide's arm hangs with the elbow a little bent
  const ge: Point = [716, 512];
  body +=
    limb([[738, 392], ge, [784, 604]], 38, SKIN) +
    limb(
      [
        [738, 392],
        [727, 452],
      ],
      48,
      "#e9d9a8",
    );
  body += dot([788, 610], 20);
  // the person who is blind, half a step behind
  const bs: Point = [500, 384];
  const bh: Point = [490, 602];
  body += trousers(bh, [462, 772], [396, 916], [446, 936], "#8a7a94");
  body += trousers(bh, [534, 766], [560, 920], [618, 938], "#8a7a94");
  body += limb(
    [
      [506, 410],
      [540, 520],
      [568, 604],
    ],
    34,
    "#c99a74",
  );
  body += neck(bs, [512, 314]) + limb([bh, bs], 82, TOP) + head([518, 276], 58);
  // cane in the far hand, tip on the ground ahead
  body += `<path d="M560 590 L716 ${G - 10}" stroke="${INK}" stroke-width="17" stroke-linecap="round"/><path d="M560 590 L716 ${G - 10}" stroke="#fff" stroke-width="10" stroke-linecap="round"/><path d="M694 ${G - 62} L716 ${G - 10}" stroke="#c0392b" stroke-width="10"/>`;
  body += dot([570, 612], 19, "#c99a74");
  // near arm: upper arm down, forearm level, hand around the guide's arm
  body +=
    limb(
      [
        [500, 404],
        [512, 520],
        [690, 486],
      ],
      36,
      SKIN,
    ) +
    limb(
      [
        [500, 404],
        [507, 464],
      ],
      46,
      TOP,
    );
  body += `<rect x="686" y="462" width="66" height="44" rx="20" transform="rotate(-8 719 484)" fill="${SKIN}" stroke="${INK}" stroke-width="5"/><path d="M702 470 l4 32 M718 468 l4 32 M734 466 l4 32" stroke="${INK}" stroke-width="4"/>`;
  body +=
    text(836, 420, "Hand just", { size: 52, weight: 700, anchor: "start" }) +
    text(836, 478, "above the elbow", {
      size: 52,
      weight: 700,
      anchor: "start",
    }) +
    pointer(824, 440, 748, 478);
  body += text(758, 160, "Guide", { size: 56, weight: 700 });
  body +=
    text(300, 80, "Half a step behind", { size: 52, weight: 700 }) +
    pointer(420, 100, 496, 212);
  body +=
    arrow("M960 700 H1130") +
    text(1040, 660, "Walking", { size: 50, weight: 600 });
  return { width: 1240, height: 1000, body: body };
}

/** Accessible entrance to scale: a 2-foot rise needs a 24-foot ramp. ADA 2010 Standards 404, 405, 505. */
function rampEntrance(): Diagram {
  const f = 34; // px to a foot
  const G = 640;
  const st = `stroke="${INK}" stroke-width="5" stroke-linejoin="round"`;
  const top = G - 2 * f;
  const [r0, r1] = [60, 60 + 24 * f];
  const land = r1 + 5.5 * f;
  let body = "";
  // building with a level landing at the door
  body += `<rect x="${land - 5 * f}" y="${top - 10 * f}" width="${7 * f}" height="${10 * f}" fill="#f0e6d2" ${st}/>`;
  body += `<rect x="${land - 4 * f}" y="${top - 7 * f}" width="${3.4 * f}" height="${7 * f}" fill="#cfe6f2" ${st}/><path d="M${land - 1 * f} ${top - 3.4 * f} h-20" stroke="${INK}" stroke-width="9" stroke-linecap="round"/>`;
  body += `<rect x="${land - 0.1 * f}" y="${top - 3.8 * f}" width="26" height="32" rx="5" fill="#2b6cb0" ${st}/>`;
  // ramp and landing
  body += `<path d="M${r0} ${G} L${r1} ${top} H${land + 2 * f} V${G} Z" fill="#c9cdc6" ${st}/>`;
  // handrail, 34 to 38 inches up, running past both ends
  const rail = 3 * f;
  body += `<path d="M${r0 - f} ${G - rail} H${r0} L${r1} ${top - rail} H${r1 + f}" fill="none" stroke="${INK}" stroke-width="13" stroke-linejoin="round" stroke-linecap="round"/>`;
  for (let i = 0; i <= 4; i++) {
    const x = r0 + (i * 24 * f) / 4;
    const y = G - (i * 2 * f) / 4;
    body += `<path d="M${x} ${y} V${y - rail}" stroke="${INK}" stroke-width="7"/>`;
  }
  // a person using a wheelchair on the ramp
  const s = f * 1.02;
  body +=
    `<g transform="translate(${r0 + 10.6 * f} ${G - 0.885 * f}) rotate(${(-Math.atan(1 / 12) * 180) / Math.PI})">` +
    limb(
      [
        [-4, -1.75 * s],
        [0, -3.05 * s],
      ],
      30,
      TOP,
    ) +
    head([4, -3.95 * s], 21) +
    limb(
      [
        [0, -1.6 * s],
        [1.35 * s, -1.65 * s],
        [1.6 * s, -0.5 * s],
      ],
      20,
      SHORTS,
    ) +
    limb(
      [
        [1.6 * s, -0.42 * s],
        [2.05 * s, -0.4 * s],
      ],
      13,
      SHOE,
    ) +
    `<path d="M${-0.75 * s} ${-3 * s} L${-0.6 * s} ${-1.35 * s} H${1.1 * s} L${1.5 * s} ${-0.25 * s} H${2 * s} M${-0.75 * s} ${-3 * s} h-14" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    `<circle cx="0" cy="${-1 * s}" r="${1 * s}" fill="none" stroke="${INK}" stroke-width="7"/><circle cx="0" cy="${-1 * s}" r="5" fill="${INK}"/><circle cx="${1.3 * s}" cy="${-0.27 * s}" r="${0.27 * s}" fill="#fff" stroke="${INK}" stroke-width="6"/>` +
    limb(
      [
        [0, -2.85 * s],
        [-0.25 * s, -2.1 * s],
        [0.35 * s, -1.9 * s],
      ],
      13,
      SKIN,
    ) +
    "</g>";
  body += floor(20, 1280, G);
  // dimensions
  body += `<path d="M${r0} 670 v26 M${r1} 670 v26 M${r0} 683 H${r1}" stroke="${INK}" stroke-width="4"/>`;
  body += text((r0 + r1) / 2, 744, "24 ft long", { size: 52, weight: 700 });
  body += text(land + 2 * f + 16, top + 50, "2 ft", {
    size: 52,
    weight: 700,
    anchor: "start",
  });
  body +=
    text(110, 400, "Handrails", { size: 52, weight: 700, anchor: "start" }) +
    pointer(230, 416, 260, G - rail - 14);
  body +=
    text(420, 150, "Door button", { size: 52, weight: 700, anchor: "start" }) +
    pointer(706, 166, land + 8, top - 3.5 * f);
  body +=
    text(420, 280, "Wide door", { size: 52, weight: 700, anchor: "start" }) +
    pointer(680, 280, land - 3.4 * f, top - 5.6 * f);
  body +=
    text(land - 1.2 * f, 744, "Flat landing", {
      size: 52,
      weight: 700,
      anchor: "middle",
    }) + pointer(land - 1.2 * f, 700, land - 1.2 * f, top + 14);
  return { width: 1310, height: 780, body };
}

export const diagrams = {
  "human-guide-grip": humanGuide,
  "ramp-one-in-twelve": rampEntrance,
};
