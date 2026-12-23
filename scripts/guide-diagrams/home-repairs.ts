import { ARROW, INK, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import {
  arrow,
  bar,
  big,
  box,
  circle,
  curvedArrow,
  DARK_STEEL,
  dashed,
  divider,
  PALE_WOOD,
  shape,
  STEEL,
  stroke,
  WOOD,
} from "./shared/shop";

const BRASS = "#e0b04a";
const RUBBER = "#4a4f4b";
const WATER = "#bfe0ef";
const DRYWALL = "#e6e6df";
const RED = "#c62828";

const step = (x: number, y: number, n: number) =>
  `<circle cx="${x}" cy="${y}" r="36" fill="${INK}"/><text x="${x}" y="${y + 17}" font-size="48" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>`;

const move = (x: number, y: number, body: string) =>
  `<g transform="translate(${x} ${y})">${body}</g>`;

function doorSeal(): Diagram {
  const panel = (x: number, sealed: boolean) =>
    move(
      x,
      0,
      big(340, 70, sealed ? "New strip" : "Worn strip", "middle", 56) +
        box(6, 130, 164, 400, WOOD) +
        box(170, 130, 120, 140, WOOD) +
        box(206, 330, 430, 120, "#dfe6d3", 4) +
        big(88, 345, "Frame", "middle", 46) +
        label(440, 408, "Door", 50) +
        (sealed
          ? `<rect x="210" y="271" width="74" height="58" rx="24" fill="${RUBBER}" stroke="${INK}" stroke-width="5"/>` +
            pointer(400, 230, 262, 300) +
            big(410, 222, "Squeezed", "start", 48)
          : box(210, 270, 74, 16, RUBBER) +
            curvedArrow("M188 550 V308 H400 V205") +
            big(430, 220, "Draft", "start", 50)),
    );
  return {
    width: 1460,
    height: 660,
    body:
      panel(20, false) +
      divider(715, 40, 715, 560) +
      panel(760, true) +
      big(730, 630, "From above, door closed", "middle", 48),
  };
}

function caulkBead(): Diagram {
  const panel = (x: number, good: boolean) =>
    move(
      x,
      0,
      big(330, 70, good ? "Neat bead" : "Too much", "middle", 56) +
        box(40, 430, 600, 110, PALE_WOOD) +
        box(40, 150, 230, 280, WOOD) +
        (good
          ? shape("M273 310 Q292 408 400 428 L273 428 Z", "#fff")
          : shape(
              "M273 200 Q330 190 350 250 Q440 230 450 320 Q560 330 540 428 L273 428 Z",
              "#fff",
            )) +
        big(155, 305, "Trim", "middle", 50) +
        big(330, 505, "Siding", "middle", 50),
    );
  return {
    width: 1440,
    height: 580,
    body: panel(20, false) + divider(715, 40, 715, 550) + panel(740, true),
  };
}

function screenSpline(): Diagram {
  return {
    width: 1450,
    height: 780,
    body:
      shape(
        "M420 380 L610 380 L610 540 L740 540 L740 380 L900 380 L900 660 L420 660 Z",
        STEEL,
      ) +
      stroke(
        "M40 368 H600 L622 392 V528 H728 V392 L750 368 H850 L925 335",
        9,
        INK,
        'stroke-dasharray="16 7"',
      ) +
      circle(675, 470, 50, RUBBER) +
      // the wheel edge-on, narrower than the groove it rolls along
      box(610, 268, 130, 26, DARK_STEEL, 8) +
      box(645, 142, 60, 278, "#dfe6d3", 22) +
      arrow(675, 20, 675, 128) +
      pointer(960, 220, 698, 220) +
      big(975, 235, "Roller", "start") +
      pointer(960, 480, 712, 472) +
      big(975, 497, "Spline", "start") +
      pointer(960, 610, 870, 600) +
      big(975, 627, "Frame", "start") +
      pointer(200, 300, 240, 362) +
      big(200, 280, "Mesh") +
      pointer(960, 352, 905, 344) +
      big(975, 367, "Extra, to trim", "start") +
      pointer(340, 682, 612, 520) +
      big(320, 730, "Groove"),
  };
}

function bracedBench(): Diagram {
  const panel = (x: number, braced: boolean) => {
    const lean = braced ? 0 : 90;
    const leg = (at: number) =>
      bar(`M${at + lean} 215 L${at} 600`, 44, PALE_WOOD);
    return move(
      x,
      0,
      big(340, 70, braced ? "With braces" : "No braces", "middle", 56) +
        (braced
          ? bar("M140 510 L545 245", 34, WOOD) + bar("M130 540 H550", 34, WOOD)
          : "") +
        leg(130) +
        leg(550) +
        box(60 + lean, 160, 560, 56, WOOD) +
        stroke("M20 606 H670", 7) +
        arrow(lean - 60, 188, lean + 46, 188) +
        big(
          340,
          690,
          braced ? "Stays square" : "Leans and folds",
          "middle",
          52,
        ),
    );
  };
  return {
    width: 1600,
    height: 730,
    body: panel(60, false) + divider(815, 40, 815, 700) + panel(900, true),
  };
}

function saggingDoor(): Diagram {
  const hinge = box(-18, -50, 36, 100, STEEL, 6);
  return {
    width: 1400,
    height: 1000,
    body:
      shape(
        "M380 60 L980 60 L980 920 L920 920 L920 120 L440 120 L440 920 L380 920 Z",
        WOOD,
      ) +
      stroke("M330 926 H1030", 7) +
      // hung from its bottom hinge, tipped away from the top one
      `<g transform="translate(456 790) rotate(2.9)">` +
      box(0, -652, 430, 758, "#dfe6d3") +
      box(60, -580, 310, 250, "none") +
      box(60, -250, 310, 270, "none") +
      circle(388, -290, 18, BRASS) +
      `</g>` +
      move(449, 790, hinge) +
      `<g transform="translate(462 250) rotate(12)">${hinge}</g>` +
      pointer(300, 250, 448, 250) +
      big(285, 240, "Top hinge", "end") +
      big(285, 296, "is loose", "end") +
      pointer(1050, 130, 850, 137) +
      big(1065, 145, "Wide gap", "start") +
      pointer(1050, 270, 917, 200) +
      big(1065, 285, "Rubs here", "start") +
      pointer(1050, 840, 882, 914) +
      big(1065, 840, "Drags here", "start"),
  };
}

function shutoffValves(): Diagram {
  const body = (x: number) =>
    bar(`M${x - 215} 430 H${x + 215}`, 70, "#d98f5c") +
    box(x - 82, 370, 164, 120, BRASS, 18) +
    box(x - 22, 320, 44, 52, BRASS);
  return {
    width: 1620,
    height: 720,
    body:
      big(270, 70, "Lever: open", "middle", 54) +
      body(270) +
      box(245, 286, 260, 40, RED, 14) +
      big(270, 600, "In line", "middle", 52) +
      big(270, 660, "with the pipe", "middle", 52) +
      divider(540, 40, 540, 690) +
      big(810, 70, "Lever: closed", "middle", 54) +
      body(810) +
      box(790, 120, 40, 220, RED, 14) +
      big(810, 600, "Across", "middle", 52) +
      big(810, 660, "the pipe", "middle", 52) +
      divider(1080, 40, 1080, 690) +
      big(1350, 70, "Round handle", "middle", 54) +
      // the wheel seen from above
      circle(1350, 330, 130, RED) +
      circle(1350, 330, 88, "#fff") +
      stroke("M1350 242 V418 M1262 330 H1438", 22, RED) +
      circle(1350, 330, 28, BRASS) +
      curvedArrow("M1194 240 A182 182 0 0 1 1500 226") +
      big(1350, 600, "Clockwise", "middle", 52) +
      big(1350, 660, "to close", "middle", 52),
  };
}

function faucetOrder(): Diagram {
  const y = 300;
  return {
    width: 1640,
    height: 640,
    body:
      dashed(`M60 ${y} H1600`) +
      shape(`M70 ${y - 34} H100 V${y + 34} H70 Z`, STEEL) +
      box(100, y - 13, 80, 26, STEEL) +
      // handle, a lever with a hub
      box(304, y - 190, 42, 130, "#dfe6d3", 18) +
      box(270, y - 70, 110, 140, "#dfe6d3", 18) +
      // retaining nut
      box(500, y - 76, 90, 152, BRASS, 8) +
      stroke(`M500 ${y - 26} H590 M500 ${y + 26} H590`, 5) +
      // cartridge
      box(720, y - 16, 70, 32, STEEL) +
      box(790, y - 54, 190, 108, WATER, 12) +
      stroke(
        `M840 ${y - 54} V${y + 54} M930 ${y - 54} V${y + 54}`,
        15,
        RUBBER,
      ) +
      // faucet body
      shape(
        `M1130 ${y - 90} H1360 V${y - 60} H1560 V${y + 60} H1360 V${y + 90} H1130 Z`,
        STEEL,
      ) +
      box(1130, y - 60, 130, 120, "#fff") +
      step(120, 480, 1) +
      step(325, 480, 2) +
      step(545, 480, 3) +
      step(850, 480, 4) +
      big(120, 575, "Screw") +
      big(325, 575, "Handle") +
      big(545, 575, "Nut") +
      big(850, 575, "Cartridge") +
      big(1340, 575, "Faucet body"),
  };
}

function toiletTank(): Diagram {
  const chain = Array.from(
    { length: 12 },
    (_, i) =>
      `<ellipse cx="595" cy="${312 + i * 39}" rx="9" ry="21" fill="none" stroke="${INK}" stroke-width="5"/>`,
  ).join("");
  return {
    width: 1500,
    height: 1020,
    body:
      `<rect x="340" y="350" width="820" height="500" fill="${WATER}"/>` +
      stroke("M340 350 H1160", 6, "#2b6cb0") +
      stroke("M340 180 V850 H520 M670 850 H980 M1050 850 H1160 V180", 16) +
      box(310, 120, 880, 58, "#fff", 12) +
      // handle and arm
      box(280, 236, 60, 50, STEEL, 10) +
      stroke("M340 260 L595 290", 16, DARK_STEEL) +
      chain +
      // drain and flapper
      stroke("M520 850 V960 M670 850 V960", 16) +
      shape("M510 848 Q520 762 595 758 Q672 762 680 848 Z", "#c8553d") +
      // overflow tube, which joins the drain below the flapper
      box(720, 310, 60, 520, "#fff") +
      stroke("M750 832 V905 H676", 32, INK) +
      stroke("M750 826 V905 H664", 20, "#fff") +
      // fill valve, float, refill hose, supply
      box(980, 270, 70, 580, "#dfe6d3") +
      box(935, 360, 160, 110, "#e9b949", 14) +
      box(965, 214, 100, 60, "#dfe6d3", 10) +
      stroke("M965 244 Q850 200 750 250 V330", 12, "#2f7d4f") +
      stroke("M1000 850 V960 M1030 850 V960", 8) +
      pointer(230, 262, 284, 262) +
      big(215, 278, "Handle", "end") +
      pointer(230, 520, 585, 500) +
      big(215, 536, "Chain", "end") +
      pointer(230, 780, 530, 810) +
      big(215, 796, "Flapper", "end") +
      pointer(1250, 250, 1062, 246) +
      big(1265, 266, "Fill valve", "start") +
      pointer(1250, 420, 1092, 415) +
      big(1265, 436, "Float", "start") +
      pointer(1250, 640, 776, 600) +
      big(1265, 630, "Overflow", "start") +
      big(1265, 686, "tube", "start") +
      arrow(595, 880, 595, 980) +
      big(490, 990, "To bowl", "end", 48) +
      arrow(1015, 1005, 1015, 930) +
      big(1070, 990, "Water in", "start", 48),
  };
}

function drywallPatch(): Diagram {
  const wall = (y: number) =>
    box(60, y, 420, 74, DRYWALL) + box(860, y, 420, 74, DRYWALL);
  const backing = (y: number) => box(380, y - 60, 580, 58, WOOD);
  const screw = (x: number, y: number) =>
    shape(
      `M${x - 18} ${y + 74} H${x + 18} L${x + 5} ${y + 60} V${y - 40} L${x} ${y - 52} L${x - 5} ${y - 40} V${y + 60} Z`,
      STEEL,
      3,
    );
  const patch = (y: number) => box(492, y, 356, 74, "#f5e9bd");
  const all = [430, 540, 800, 910];
  return {
    width: 1340,
    height: 1070,
    body:
      step(60, 60, 1) +
      big(115, 78, "Screw a board behind the hole", "start") +
      backing(190) +
      wall(190) +
      screw(430, 190) +
      screw(910, 190) +
      divider(40, 320, 1300, 320) +
      step(60, 390, 2) +
      big(115, 408, "Screw a patch to the board", "start") +
      backing(520) +
      wall(520) +
      patch(520) +
      all.map(x => screw(x, 520)).join("") +
      divider(40, 650, 1300, 650) +
      step(60, 720, 3) +
      big(115, 738, "Tape, thin coats, then sand", "start") +
      backing(850) +
      wall(850) +
      patch(850) +
      all.map(x => screw(x, 850)).join("") +
      shape("M250 926 Q670 990 1090 926 Z", "#fff") +
      stroke("M420 931 H550 M790 931 H920", 9, ARROW) +
      pointer(330, 1010, 440, 934) +
      big(320, 1035, "Tape", "end", 48) +
      pointer(990, 1010, 700, 950) +
      big(1005, 1035, "Compound", "start", 48),
  };
}

function wallAnchors(): Diagram {
  const wall = (x: number) =>
    box(x - 20, 140, 60, 170, DRYWALL) + box(x - 20, 350, 60, 170, DRYWALL);
  const screw = (x: number, end: number) =>
    shape(
      `M${x - 74} 300 L${x - 52} 318 H${end - 16} L${end} 330 L${end - 16} 342 H${x - 52} L${x - 74} 360 Z`,
      STEEL,
      4,
    );
  return {
    width: 1620,
    height: 640,
    body:
      big(270, 70, "Screw in a stud", "middle", 54) +
      box(290, 140, 190, 380, WOOD) +
      box(230, 140, 60, 380, DRYWALL) +
      screw(250, 430) +
      big(270, 600, "Strongest", "middle", 52) +
      divider(540, 40, 540, 610) +
      big(810, 70, "Plastic anchor", "middle", 54) +
      wall(790) +
      shape(
        "M748 292 H766 V308 H832 L920 272 L928 298 L850 330 L928 362 L920 388 L832 352 H766 V368 H748 Z",
        BRASS,
        4,
      ) +
      screw(790, 890) +
      big(810, 600, "Light things", "middle", 52) +
      divider(1080, 40, 1080, 610) +
      big(1350, 70, "Toggle bolt", "middle", 54) +
      wall(1330) +
      shape("M1373 180 L1400 180 L1420 330 L1400 480 L1373 480 Z", BRASS, 4) +
      screw(1330, 1500) +
      big(1350, 600, "Heavier things", "middle", 52),
  };
}

function frameCorner(): Diagram {
  const screwHead = (x: number, y: number) =>
    circle(x, y, 17, "#fff") +
    stroke(`M${x - 9} ${y} H${x + 9} M${x} ${y - 9} V${y + 9}`, 4);
  const panel = (x: number, fixed: boolean) =>
    move(
      x,
      0,
      big(330, 70, fixed ? "Pulled square" : "Corner opening", "middle", 54) +
        shape("M80 140 L600 140 L600 270 L210 270 Z", WOOD) +
        `<g transform="${fixed ? "" : "translate(-14 14) rotate(3 210 270)"}">` +
        shape("M80 140 L210 270 L210 640 L80 640 Z", WOOD) +
        `</g>` +
        (fixed
          ? shape("M112 172 H440 V238 H178 V500 H112 Z", STEEL) +
            screwHead(400, 205) +
            screwHead(280, 205) +
            screwHead(145, 330) +
            screwHead(145, 455) +
            pointer(380, 420, 172, 390) +
            big(395, 420, "Flat metal", "start") +
            big(395, 476, "corner", "start")
          : pointer(380, 420, 132, 208) + big(395, 437, "Gap", "start")),
    );
  return {
    width: 1480,
    height: 700,
    body: panel(20, false) + divider(715, 40, 715, 670) + panel(765, true),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "door-seal-from-above": doorSeal,
  "caulk-bead-size": caulkBead,
  "screen-spline-groove": screenSpline,
  "workbench-braces": bracedBench,
  "sagging-door-signs": saggingDoor,
  "water-shutoff-handles": shutoffValves,
  "faucet-parts-in-order": faucetOrder,
  "toilet-tank-parts": toiletTank,
  "drywall-patch-steps": drywallPatch,
  "wall-anchor-types": wallAnchors,
  "frame-corner-brace": frameCorner,
};
