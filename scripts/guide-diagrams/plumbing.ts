import { INK, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import {
  arrow,
  bar,
  big,
  box,
  circle,
  COPPER,
  curvedArrow,
  DARK_STEEL,
  dashed,
  divider,
  shape,
  size,
  STEEL,
  stroke,
} from "./shared/shop";

const COLD = "#2b6cb0";
const HOT = "#c62828";
const BRASS = "#e0b04a";
const RUBBER = "#4a4f4b";
const PVC = "#f2f1ea";
const PURPLE = "#a884c9";
const CEMENT = "#7fb6d6";

const step = (x: number, y: number, n: number) =>
  `<circle cx="${x}" cy="${y}" r="36" fill="${INK}"/><text x="${x}" y="${y + 17}" font-size="48" font-weight="700" text-anchor="middle" fill="#fff">${n}</text>`;

const move = (x: number, y: number, body: string) =>
  `<g transform="translate(${x} ${y})">${body}</g>`;

/** Two triangles meeting at a point: a valve. */
const valve = (x: number, y: number, turned = false, s = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${turned ? 90 : 0}) scale(${s})">${shape("M-26 -20 L26 20 V-20 L-26 20 Z", BRASS)}</g>`;

function supplyLines(): Diagram {
  const [cold, hot] = [620, 760];
  const fixture = (
    x: number,
    name: string[],
    usesHot: boolean,
    shutoffs = true,
  ) =>
    box(x - 120, 170, 240, 150, "#eef1ea", 14) +
    name
      .map((n, i) => big(x, 262 + (i - (name.length - 1) / 2) * 54, n))
      .join("") +
    // the hot branch passes under the cold line
    (usesHot
      ? stroke(
          `M${x + 60} 320 V${cold - 26} M${x + 60} ${cold + 26} V${hot}`,
          16,
          HOT,
        ) + (shutoffs ? valve(x + 60, 430, true) : "")
      : "") +
    stroke(`M${usesHot ? x - 60 : x} 320 V${cold}`, 16, COLD) +
    (shutoffs ? valve(usesHot ? x - 60 : x, 430, true) : "");
  return {
    width: 1700,
    height: 880,
    body: move(
      0,
      -120,
      fixture(490, ["Kitchen", "sink"], true) +
        fixture(790, ["Shower"], true, false) +
        fixture(1090, ["Clothes", "washer"], true) +
        fixture(1390, ["Toilet"], false) +
        // in from the street, then along to the last fixture
        stroke(`M40 900 H220 V${cold} H1390`, 16, COLD) +
        arrow(20, 830, 120, 830) +
        big(24, 975, "From street", "start", 46) +
        box(182, 770, 76, 76, "#fff", 38) +
        big(220, 826, "M", "middle", 46) +
        big(275, 830, "Meter", "start", 46) +
        valve(220, 690, true, 1.4) +
        big(180, 690, "Main", "end", 46) +
        big(180, 742, "shutoff", "end", 46) +
        // water heater hangs off the cold line and feeds the hot line
        stroke(`M1540 ${cold} V800 M1390 ${cold} H1540`, 16, COLD) +
        stroke(`M1490 800 V${hot} H550`, 16, HOT) +
        box(1430, 800, 170, 170, "#eef1ea", 24) +
        big(1515, 880, "Water", "middle", 44) +
        big(1515, 930, "heater", "middle", 44) +
        label(660, 700, "hot", 50) +
        label(660, 598, "cold", 50) +
        pointer(330, 440, 402, 432) +
        big(320, 425, "Fixture", "end", 46) +
        big(320, 477, "shutoffs", "end", 46),
    ),
  };
}

function fittings(): Diagram {
  const cell = (i: number, name: string, body: string) =>
    move(
      240 + (i % 3) * 470,
      190 + Math.floor(i / 3) * 420,
      body + big(0, 205, name, "middle", 54),
    );
  const collar = (x: number, y: number, w: number, h: number) =>
    box(x - w / 2, y - h / 2, w, h, STEEL, 6);
  const thread = (x: number, from: number, to: number, r: number) =>
    Array.from({ length: Math.floor((to - from) / 16) }, (_, i) =>
      stroke(`M${x + from + 8 + i * 16} ${-r} l6 ${2 * r}`, 4),
    ).join("");
  return {
    width: 1420,
    height: 1290,
    body:
      cell(
        0,
        "Elbow",
        bar("M-100 -50 H20 Q60 -50 60 -10 V110", 78, STEEL) +
          collar(-95, -50, 44, 110) +
          collar(60, 105, 110, 44),
      ) +
      cell(
        1,
        "Tee",
        bar("M0 0 V110", 78, STEEL) +
          bar("M-110 -20 H110", 78, STEEL) +
          collar(-110, -20, 44, 110) +
          collar(110, -20, 44, 110) +
          collar(0, 105, 110, 44),
      ) +
      cell(
        2,
        "Coupling",
        bar("M-110 20 H110", 78, STEEL) +
          collar(-90, 20, 44, 110) +
          collar(90, 20, 44, 110),
      ) +
      cell(
        3,
        "Union",
        bar("M-130 20 H130", 70, STEEL) +
          box(-50, -52, 100, 144, BRASS, 8) +
          stroke("M-50 -4 H50 M-50 44 H50", 5),
      ) +
      cell(
        4,
        "Nipple",
        move(
          0,
          20,
          box(-120, -40, 240, 80, STEEL) +
            thread(0, -120, -40, 40) +
            thread(0, 40, 120, 40),
        ),
      ) +
      cell(
        5,
        "Plug",
        move(
          20,
          20,
          box(-100, -34, 60, 68, STEEL) +
            box(-40, -46, 110, 92, STEEL) +
            thread(0, -40, 68, 46),
        ),
      ) +
      cell(6, "Washer", circle(0, 20, 84, RUBBER) + circle(0, 20, 40, "#fff")) +
      cell(
        7,
        "Retaining nut",
        shape("M-96 20 L-48 -63 L48 -63 L96 20 L48 103 L-48 103 Z", BRASS) +
          circle(0, 20, 52, "#fff"),
      ) +
      cell(
        8,
        "Trap",
        bar(
          "M-110 -100 V30 Q-110 100 -45 100 Q20 100 20 30 V0 Q20 -30 50 -30 H130",
          54,
          PVC,
        ),
      ),
  };
}

function pvcSteps(): Diagram {
  const pipe = (x: number, len: number) => box(x, 190, len, 100, PVC);
  // a socket cut open, its mouth to the left
  const socket = (x: number) =>
    shape(
      `M${x} 150 H${x + 230} V330 H${x} V292 H${x + 150} V188 H${x} Z`,
      "#d9dcd3",
    );
  const coat = (x: number, color: string) =>
    `<rect x="${x - 130}" y="192" width="128" height="96" fill="${color}"/>`;
  const inside = (x: number, color: string) =>
    stroke(`M${x + 6} 199 H${x + 140} M${x + 6} 281 H${x + 140}`, 15, color);
  const cell = (i: number, title: string, body: string) =>
    move(
      (i % 2) * 740,
      Math.floor(i / 2) * 470,
      step(70, 70, i + 1) + big(125, 88, title, "start", 52) + body,
    );
  return {
    width: 1480,
    height: 920,
    body:
      cell(
        0,
        "Primer on both",
        coat(330, PURPLE) +
          pipe(60, 270).replace(`fill="${PVC}"`, `fill="none"`) +
          socket(430) +
          inside(430, PURPLE) +
          big(195, 400, "Pipe") +
          big(545, 400, "Fitting"),
      ) +
      cell(
        1,
        "Cement on both",
        coat(330, CEMENT) +
          pipe(60, 270).replace(`fill="${PVC}"`, `fill="none"`) +
          socket(430) +
          inside(430, CEMENT) +
          big(195, 400, "Pipe") +
          big(545, 400, "Fitting"),
      ) +
      cell(
        2,
        "Push in, small twist",
        socket(400) +
          pipe(140, 408) +
          arrow(40, 240, 124, 240) +
          curvedArrow("M250 330 Q180 240 240 158"),
      ) +
      cell(
        3,
        "Hold it still",
        socket(400) +
          pipe(140, 408) +
          arrow(40, 240, 124, 240) +
          arrow(730, 240, 646, 240) +
          big(400, 400, "So it can't push out"),
      ) +
      divider(730, 30, 730, 890) +
      divider(30, 450, 1450, 450),
  };
}

function pexCrimp(): Diagram {
  // cut open: fitting inside the tubing, ring outside it
  return {
    width: 1420,
    height: 760,
    body:
      shape("M60 300 H640 V324 H60 Z M60 476 H640 V500 H60 Z", "#8fb9e3") +
      shape(
        "M330 326 L350 338 L370 326 L390 338 L410 326 L430 338 L450 326 L470 338 L490 326 L510 338 L640 338 L640 270 H740 V338 H1040 V462 H740 V530 H640 V462 L510 462 L490 474 L470 462 L450 474 L430 462 L410 474 L390 462 L370 474 L350 462 L330 474 Z",
        BRASS,
      ) +
      box(430, 266, 130, 34, COPPER) +
      box(430, 500, 130, 34, COPPER) +
      dashed("M560 240 V180 M640 240 V180") +
      size(560, 200, 640, 200) +
      big(600, 90, "Small gap: about") +
      big(600, 148, "1/8 to 1/4 inch") +
      pointer(180, 200, 180, 312) +
      big(180, 180, "Tubing") +
      pointer(420, 620, 490, 520) +
      big(400, 675, "Crimp ring") +
      pointer(900, 600, 860, 440) +
      big(900, 660, "Fitting") +
      pointer(1000, 210, 642, 312) +
      big(1015, 170, "Pushed all", "start") +
      big(1015, 226, "the way on", "start"),
  };
}

function copperJoint(): Diagram {
  return {
    width: 1480,
    height: 860,
    body:
      // pipe goes into a fitting; the joint is the edge between them
      bar("M60 380 H760", 100, COPPER) +
      bar("M560 380 H1040", 136, "#c97b45") +
      stroke("M558 308 V452", 9, STEEL) +
      // solder touches the joint on top
      stroke("M552 300 Q500 200 380 150 L250 120", 13, DARK_STEEL) +
      circle(230, 116, 52, STEEL) +
      circle(230, 116, 16, "#fff") +
      // flame on the fitting from below
      shape("M800 690 Q726 590 800 462 Q874 590 800 690 Z", "#8fc4ea") +
      shape("M800 690 Q768 630 800 560 Q832 630 800 690 Z", "#fff") +
      box(776, 690, 48, 130, STEEL, 6) +
      pointer(430, 560, 550, 446) +
      big(420, 610, "Joint") +
      pointer(190, 560, 190, 420) +
      big(190, 610, "Pipe") +
      pointer(1190, 330, 1020, 360) +
      big(1205, 345, "Fitting", "start") +
      pointer(400, 80, 330, 132) +
      big(415, 90, "Solder on the joint", "start") +
      pointer(960, 640, 845, 600) +
      big(975, 640, "Flame on", "start") +
      big(975, 696, "the fitting", "start"),
  };
}

function basinWrench(): Diagram {
  return {
    width: 1400,
    height: 1180,
    body:
      // counter, bowl at the left, faucet above
      box(360, 250, 760, 50, "#d7dbd4") +
      shape("M80 250 H360 V290 Q360 500 230 500 H80 Z", "#eef1ea") +
      shape(
        "M690 250 V160 Q690 60 570 60 Q470 60 470 150 L510 150 Q510 100 570 100 Q640 100 640 160 V250 Z",
        STEEL,
      ) +
      // threaded shank, washer and mounting nut
      box(640, 300, 50, 210, STEEL) +
      Array.from({ length: 8 }, (_, i) =>
        stroke(`M640 ${366 + i * 18} l50 -7`, 4),
      ).join("") +
      box(600, 300, 130, 22, RUBBER) +
      box(608, 322, 114, 56, BRASS, 4) +
      // supply hose to the shutoff valve on the wall
      stroke("M665 510 Q665 700 560 760 Q440 830 330 880", 34, INK) +
      stroke("M665 510 Q665 700 560 760 Q440 830 330 880", 24, "#c9cfc6") +
      box(230, 850, 100, 64, BRASS, 10) +
      stroke("M60 882 H230", 26, COPPER) +
      stroke("M280 850 V810 M246 804 H314", 18, DARK_STEEL) +
      // basin wrench: jaw round the nut, long shaft, sliding T-handle
      stroke("M850 1050 V392", 22, DARK_STEEL) +
      shape("M840 402 V324 H650 Q634 350 650 376 H800 V402 Z", DARK_STEEL) +
      stroke("M740 1050 H960", 26, DARK_STEEL) +
      curvedArrow("M938 1112 Q850 1160 762 1120") +
      pointer(560, 425, 612, 364) +
      big(575, 475, "Mounting", "end", 48) +
      big(575, 529, "nut", "end", 48) +
      pointer(1000, 440, 830, 370) +
      big(1015, 440, "Jaw grips", "start") +
      big(1015, 496, "the nut", "start") +
      pointer(1000, 700, 862, 720) +
      big(1015, 700, "Long shaft", "start") +
      big(1015, 756, "fits behind", "start") +
      big(1015, 812, "the bowl", "start") +
      big(980, 1066, "Turn to loosen", "start") +
      big(205, 390, "Bowl") +
      pointer(280, 980, 280, 918) +
      big(280, 1030, "Shutoff valve"),
  };
}

function trapParts(): Diagram {
  const nut = (x: number, y: number) =>
    box(x - 66, y - 28, 132, 56, "#c9cfc6", 8) +
    stroke(
      `M${x - 30} ${y - 28} v56 M${x} ${y - 28} v56 M${x + 30} ${y - 28} v56`,
      4,
    );
  // the narrow side of each washer faces down, into the trap
  const washer = (x: number, y: number) =>
    shape(
      `M${x - 48} ${y - 16} H${x + 48} L${x + 36} ${y + 18} H${x - 36} Z`,
      RUBBER,
    );
  return {
    width: 1460,
    height: 1180,
    body:
      shape("M60 60 H700 Q680 170 440 170 H400 Q100 170 60 60 Z", "#eef1ea") +
      bar("M420 172 V300", 66, PVC) +
      dashed("M420 300 V720 M800 430 V720") +
      nut(420, 380) +
      washer(420, 480) +
      // trap arm comes out of the wall and turns down
      box(1240, 200, 60, 330, "#d9dcd3") +
      bar("M1240 330 H870 Q800 330 800 400 V430", 66, PVC) +
      nut(800, 510) +
      washer(800, 600) +
      // the U
      bar(
        "M420 700 V820 Q420 930 530 930 H690 Q800 930 800 820 V720",
        80,
        PVC,
      ) +
      shape("M400 1010 H820 L780 1150 H440 Z", "#8fb9e3") +
      pointer(270, 380, 352, 380) +
      big(255, 396, "Slip nut", "end") +
      pointer(270, 480, 372, 482) +
      big(255, 480, "Washer,", "end") +
      big(255, 536, "narrow", "end") +
      big(255, 592, "side down", "end") +
      pointer(970, 870, 792, 880) +
      big(985, 886, "Trap", "start") +
      pointer(970, 1080, 812, 1080) +
      big(985, 1096, "Bucket", "start") +
      big(1060, 270, "To the drain") +
      big(1360, 380, "Wall") +
      big(390, 125, "Sink"),
  };
}

function threadTape(): Diagram {
  return {
    width: 1500,
    height: 780,
    body:
      big(370, 70, "Looking at the end", "middle", 54) +
      circle(370, 400, 190, "#fff") +
      circle(370, 400, 160, BRASS) +
      circle(370, 400, 104, "#fff") +
      // tape leaves the top of the pipe toward the roll, wrapping clockwise
      stroke("M370 210 H640", 13, STEEL) +
      circle(645, 262, 54, "#fff") +
      circle(645, 262, 20, STEEL) +
      curvedArrow("M632 400 A262 262 0 0 1 470 642") +
      big(370, 730, "Wrap clockwise", "middle", 54) +
      divider(740, 40, 740, 740) +
      big(1120, 70, "From the side", "middle", 54) +
      box(790, 290, 280, 220, BRASS) +
      box(1070, 310, 330, 180, BRASS) +
      Array.from({ length: 11 }, (_, i) =>
        stroke(`M${1088 + i * 28} 310 l12 180`, 5),
      ).join("") +
      `<rect x="1086" y="304" width="262" height="192" fill="#fff" opacity=".86" stroke="${INK}" stroke-width="5"/>` +
      Array.from({ length: 4 }, (_, i) =>
        stroke(`M${1138 + i * 52} 304 V496`, 4, "#9aa39a"),
      ).join("") +
      arrow(1217, 470, 1217, 330) +
      pointer(1375, 600, 1375, 494) +
      big(1270, 655, "First thread bare", "middle", 46) +
      pointer(960, 600, 1105, 490) +
      big(900, 655, "Tape", "middle", 48),
  };
}

export const diagrams: Record<string, () => Diagram> = {
  "home-supply-lines": supplyLines,
  "pipe-fittings-chart": fittings,
  "pvc-joint-steps": pvcSteps,
  "pex-crimp-cutaway": pexCrimp,
  "copper-joint-heating": copperJoint,
  "basin-wrench-reach": basinWrench,
  "sink-trap-parts": trapParts,
  "thread-tape-direction": threadTape,
};
