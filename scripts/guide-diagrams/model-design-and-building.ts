/** Model Design and Building: the framing, plumbing and mechanical models. */
import { type Diagram, INK, text } from "./draw";
import { isometric } from "./shared/iso";
import { arrow, box, circle, shape, stroke } from "./shared/shop";

const word = (x: number, y: number, s: string, anchor = "middle", fill = INK) =>
  text(x, y, s, { size: 48, weight: 600, anchor, fill });
const leader = (x1: number, y1: number, [x2, y2]: [number, number]) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#fff" stroke-width="10"/><path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="4"/><circle cx="${x2}" cy="${y2}" r="8" fill="${INK}"/>`;

function framing(): Diagram {
  const { point, face, solid } = isometric(660, 720, 84);
  const wood: [string, string, string] = ["#f1dfb9", "#d3b57f", "#e3cb98"];
  const dark: [string, string, string] = ["#d9a873", "#b27f4a", "#c79259"];
  const stone: [string, string, string] = ["#d9dcd6", "#a9afa6", "#c2c7bf"];
  const ply: [string, string, string] = ["#f7ecd2", "#cdb489", "#dcc79c"];
  const [length, depth] = [6, 5];
  const at = [0, 1.45, 2.9, 4.35, 5.8];
  const bridge = (x: number) =>
    [
      [0.32, 1.12],
      [1.12, 0.32],
    ]
      .map(([a, b]) => {
        const p = point(x + 0.2, 4, a!);
        const q = point(x + 1.45, 4, b!);
        return `<path d="M${p} L${q}" stroke="${INK}" stroke-width="17"/><path d="M${p} L${q}" stroke="#c79259" stroke-width="10"/>`;
      })
      .join("");
  const rafter = (x: number, y1: number, y2: number) => {
    const z = (y: number) => 6.1 + y * 1.3;
    const deep = 0.42;
    return (
      face("#f1dfb9", [
        [x, y1, z(y1) + deep],
        [x + 0.2, y1, z(y1) + deep],
        [x + 0.2, y2, z(y2) + deep],
        [x, y2, z(y2) + deep],
      ]) +
      face("#d3b57f", [
        [x + 0.2, y1, z(y1)],
        [x + 0.2, y2, z(y2)],
        [x + 0.2, y2, z(y2) + deep],
        [x + 0.2, y1, z(y1) + deep],
      ]) +
      face("#e3cb98", [
        [x, y2, z(y2)],
        [x + 0.2, y2, z(y2)],
        [x + 0.2, y2, z(y2) + deep],
        [x, y2, z(y2) + deep],
      ])
    );
  };
  return {
    width: 1400,
    height: 1240,
    body:
      solid([0, length], [0, 0.5], [-1, 0], stone) +
      solid([0, 0.5], [0.5, depth], [-1, 0], stone) +
      solid([0, length], [0, 0.4], [0, 0.2], dark) +
      solid([0, 0.4], [0.4, depth], [0, 0.2], dark) +
      solid([0.5, length], [4.4, 4.8], [-0.5, 0.2], dark) +
      at
        .map(
          (x, i) =>
            solid([x, x + 0.2], [0, depth], [0.2, 1.2], wood) +
            (i < at.length - 1 ? bridge(x) : ""),
        )
        .join("") +
      solid([0, length], [0, 2.8], [1.2, 1.35], ply) +
      solid([0, length], [0, 0.4], [1.35, 1.55], dark) +
      solid([0, 0.4], [0.4, 2.8], [1.35, 1.55], dark) +
      // The rafter tails hang outside the wall, behind the plate.
      at.map(x => rafter(x, -0.9, 0)).join("") +
      at.map(x => solid([x, x + 0.2], [0, 0.4], [1.55, 5.7], wood)).join("") +
      [1.3, 2.6]
        .map(y => solid([0, 0.4], [y, y + 0.2], [1.55, 5.7], wood))
        .join("") +
      solid([0, length], [0, 0.4], [5.7, 6.05], wood) +
      solid([0, 0.4], [0.4, 2.8], [5.7, 6.05], wood) +
      at.map(x => rafter(x, 0, 1.6)).join("") +
      word(330, 90, "Rafter") +
      leader(400, 106, point(0.2, 1.4, 8.1)) +
      word(1120, 330, "Stud", "start") +
      leader(1112, 326, point(4.5, 0.4, 4.2)) +
      word(1130, 700, "Sole plate", "start") +
      leader(1122, 690, point(5.6, 0.3, 1.5)) +
      word(20, 560, "Subfloor", "start") +
      leader(180, 578, point(1.2, 2.3, 1.35)) +
      word(1120, 1010, "Joist", "start") +
      leader(1112, 1000, point(6, 3.2, 0.7)) +
      word(20, 800, "Sill", "start") +
      leader(100, 790, point(0.2, 4.9, 0.1)) +
      word(300, 1160, "Bridging") +
      leader(340, 1112, point(2.35, 4, 0.7)) +
      word(860, 1200, "Girder", "start") +
      leader(870, 1150, point(5.1, 4.8, -0.2)),
  };
}

function plumbing(): Diagram {
  const [COLD, HOT, WASTE] = ["#2f74b5", "#c8322b", "#7a5c3c"];
  const pipe = (d: string, color: string, width = 16) =>
    stroke(d, width + 10, "#fff") + stroke(d, width, color);
  const vent = (d: string) =>
    stroke(d, 20, "#5d8a3c") + stroke(d, 9, "#fff");
  // Each fixture's drain runs through a trap to its own pipe in the wall.
  const wall = [560, 850, 1130];
  const drains = `M${wall[0]} 560 V920 M${wall[1]} 640 V920 M${wall[2]} 640 V946`;
  return {
    width: 1300,
    height: 1190,
    body:
      shape("M60 270 L650 60 L1240 270 V840 H60 Z", "#faf7ee") +
      stroke("M20 840 H1280", 7) +
      // Vents: up from each drain, joined, then out through the roof.
      vent(`M${wall[0]} 560 V270 H${wall[2]} V640 M${wall[1]} 640 V270 V40`) +
      // Waste: down to one sloping pipe and out to the sewer.
      stroke(`${drains}`, 26, WASTE) +
      stroke("M560 916 L1270 960", 26, WASTE) +
      // Traps.
      stroke("M470 480 V570 a28 28 0 0 0 56 0 V560 H560", 20, WASTE) +
      stroke("M1010 700 V740 a24 24 0 0 0 48 0 V720 H1130", 20, WASTE) +
      stroke("M780 690 q0 36 36 36 H850", 24, WASTE) +
      // Supply lines.
      pipe("M20 1040 H1050 M150 1040 V780 M676 1040 V600 H704 M420 1040 V460 M985 1040 V660", COLD) +
      pipe("M230 560 V500 H330 V985 H940 V660 M390 985 V460", HOT) +
      // Water heater, sink, toilet and tub.
      box(100, 560, 170, 270, "#dfe4e5", 26) +
      text(185, 710, "Heater", { size: 46, weight: 600 }) +
      shape("M370 440 H530 Q520 492 450 492 Q380 492 370 440 Z", "#fff") +
      shape("M700 540 H746 V640 H830 Q826 700 776 704 V770 H716 V690 L700 640 Z", "#fff") +
      shape("M930 640 H1100 V690 Q1096 712 1070 712 H960 Q934 712 930 690 Z", "#fff") +
      word(450, 410, "Sink") +
      word(760, 520, "Toilet") +
      word(1010, 610, "Tub") +
      // Key.
      stroke("M40 1140 H100", 16, COLD) +
      word(116, 1156, "Cold", "start", COLD) +
      stroke("M330 1140 H390", 16, HOT) +
      word(406, 1156, "Hot", "start", HOT) +
      stroke("M600 1140 H660", 26, WASTE) +
      word(680, 1156, "Waste", "start", WASTE) +
      vent("M950 1140 H1010") +
      word(1030, 1156, "Vent", "start", "#3f6627"),
  };
}

function leverPulley(): Diagram {
  return {
    width: 1300,
    height: 900,
    body:
      box(60, 820, 1140, 44, "#cdb489") +
      // Post with an arm that carries the pulley.
      box(180, 90, 56, 730, "#e8d5ad") +
      box(180, 90, 470, 48, "#e8d5ad") +
      // String: from the load, over the wheel, down to the lever.
      stroke("M500 420 V230 A70 70 0 0 1 640 230 V610", 8, "#2b6cb0") +
      stroke("M570 128 V230", 14) +
      circle(570, 230, 64, "#aab2b5") +
      circle(570, 230, 12, INK) +
      box(430, 420, 140, 110, "#e9b949") +
      word(500, 492, "Load") +
      // Lever, pinned to the post.
      box(190, 610, 880, 40, "#d9a873", 8) +
      circle(208, 630, 15, INK) +
      circle(640, 630, 11, INK) +
      arrow(1030, 440, 1030, 590) +
      arrow(380, 540, 380, 420) +
      word(1030, 410, "Push down") +
      word(700, 240, "Pulley", "start") +
      word(840, 730, "Lever") +
      word(290, 730, "Pivot", "start") +
      stroke("M284 712 L222 648", 4) +
      word(700, 440, "String", "start") +
      stroke("M690 426 L648 426", 4),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "house-corner-framing": framing,
  "house-plumbing-lines": plumbing,
  "lever-and-pulley-model": leverPulley,
};
