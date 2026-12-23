import { INK, type Diagram } from "./draw";
import { big, GRASS, lead, LEAF, move, path, stroke } from "./shared/field";
import { label } from "./shared/figure";
import { northAmerica } from "./shared/north-america";

const start = "start";
const OLIVE = "#8f9a62";
const PALE = "#efe3b4";

/** A perched songbird with every part in Requirement 2a. Source: Cornell Lab. */
function perchedBird(): Diagram {
  // facing left, about 45 degrees
  let b = "";
  b += path(
    "M380 1085 C600 1060 860 1100 1100 1070 L1104 1112 C860 1140 600 1104 380 1128 Z",
    "#8a6a4a",
  );
  // tail, then body
  b += path("M905 760 L1200 985 L1172 1040 L1120 1034 L850 850 Z", "#6c7548");
  b += stroke("M900 806 L1168 1010 M925 800 L1186 1000", INK, 4);
  b += path(
    "M470 330 C480 230 560 180 650 190 C740 200 790 260 800 340 C850 420 930 560 960 740 C960 800 900 880 800 910 C690 930 560 880 500 760 C460 670 460 560 480 480 C470 440 462 390 470 330 Z",
    PALE,
  );
  // crown, nape, back and rump share the darker upper side
  b += path(
    "M470 320 C484 230 560 180 650 190 C740 200 790 260 800 340 C850 420 930 560 960 740 L964 800 L900 820 C860 700 800 560 740 460 C700 420 690 380 660 340 C600 300 530 310 470 320 Z",
    OLIVE,
  );
  // rump: a paler patch just above the tail
  b += path(
    "M912 640 C940 700 955 740 964 800 L900 822 C886 772 872 730 858 694 Z",
    "#d9c24f",
  );
  // folded wing with two wing bars
  b += path(
    "M640 480 C740 450 820 520 860 640 C900 760 960 850 1010 900 C920 900 800 850 730 770 C660 690 610 570 640 480 Z",
    "#6c7548",
  );
  b +=
    stroke("M652 612 C704 638 766 620 818 572", "#fff", 25) +
    stroke("M704 714 C754 728 824 700 866 666", "#fff", 25);
  b += stroke(
    "M644 596 C700 622 760 606 808 556 M660 628 C708 654 774 636 826 588 M692 698 C750 714 818 686 858 650 M714 730 C760 744 832 716 872 682",
    INK,
    4,
  );
  b += stroke(
    "M770 760 C830 790 890 820 960 868 M800 740 C860 780 900 810 976 876",
    INK,
    4,
  );
  // bill in two halves
  b +=
    path("M476 326 L352 372 L470 376 Z", "#6e6552") +
    path("M352 372 L470 376 L480 404 Z", "#8d836b");
  // lore: from the bill to the eye
  b += path("M474 330 L556 318 L552 356 L474 372 Z", "#4c4a34", 3);
  b += `<circle cx="592" cy="336" r="42" fill="#fff" stroke="${INK}" stroke-width="4"/><circle cx="592" cy="336" r="27" fill="${INK}"/><circle cx="583" cy="327" r="7" fill="#fff"/>`;
  // legs: tarsus down to toes that grip the branch
  for (const x of [680, 780])
    b +=
      stroke(`M${x + 16} 900 L${x - 20} 1072`, INK, 23) +
      stroke(`M${x + 16} 900 L${x - 20} 1072`, "#a08a6c", 14) +
      [-70, -44, -18]
        .map(
          (dx, i) =>
            stroke(
              `M${x - 20} 1070 Q${x + dx - 6} 1056 ${x + dx - 10} ${1100 + i * 4}`,
              INK,
              17,
            ) +
            stroke(
              `M${x - 20} 1070 Q${x + dx - 6} 1056 ${x + dx - 10} ${1100 + i * 4}`,
              "#a08a6c",
              9,
            ),
        )
        .join("") +
      stroke(`M${x - 18} 1070 Q${x + 24} 1056 ${x + 26} 1104`, INK, 17) +
      stroke(`M${x - 18} 1070 Q${x + 24} 1056 ${x + 26} 1104`, "#a08a6c", 9);
  const L = 300;
  const R = 1090;
  const left = (y: number, s: string, to: [number, number]) =>
    big(L, y, s, "end", 48) + lead([L + 12, y - 16], to);
  const right = (x: number, y: number, s: string, to: [number, number]) =>
    big(x, y, s, start, 48) + lead([x - 12, y - 16], to);
  b += left(110, "Forehead", [506, 268]);
  b += left(215, "Lore", [510, 342]);
  b += left(320, "Upper mandible", [404, 360]);
  b += left(420, "Lower mandible", [420, 383]);
  b += left(520, "Chin", [494, 416]);
  b += left(620, "Throat", [506, 490]);
  b += left(720, "Breast", [520, 640]);
  b += left(810, "Flank", [690, 790]);
  b += left(910, "Belly", [620, 860]);
  b += left(1040, "Toes", [610, 1084]);
  b += right(700, 80, "Crown", [650, 212]);
  b += right(850, 180, "Eye ring", [622, 312]);
  b += right(900, 290, "Nape", [770, 330]);
  b += right(980, 400, "Back", [830, 490]);
  b +=
    right(R, 510, "Wing bars", [812, 578]) +
    stroke(`M${R - 12} 494 L866 668`, INK, 5) +
    `<circle cx="866" cy="668" r="10" fill="${INK}" stroke="#fff" stroke-width="3"/>`;
  b += right(R, 660, "Rump", [930, 730]);
  b += right(R, 820, "Tail", [1070, 912]);
  b += right(900, 1200, "Tarsus", [768, 1036]);
  return { width: 1460, height: 1230, body: move(100, 0, b) };
}

/** The top of a spread left wing, body on the right. Source: Cornell Lab. */
function spreadWing(): Diagram {
  const P = "#7fa6cf";
  const S = "#a7c987";
  const T = "#e5b26a";
  const G = "#f0dc97";
  const L = "#c9a9d6";
  const A = "#d98a6a";
  const feather = (
    x: number,
    y: number,
    turn: number,
    len: number,
    w: number,
    fill: string,
  ) =>
    move(
      x,
      y,
      path(
        `M${-w * 0.3} 0 C${-w * 0.62} ${len * 0.35} ${-w * 0.6} ${len * 0.85} 0 ${len} C${w * 0.6} ${len * 0.85} ${w * 0.62} ${len * 0.35} ${w * 0.3} 0 Z`,
        fill,
        4,
      ) + stroke(`M0 0 V${len * 0.94}`, INK, 3),
      1,
      turn,
    );
  let b = "";
  // the bones run from the shoulder (right) up to the wrist, then to the tip
  const wrist: [number, number] = [600, 250];
  const tip: [number, number] = [430, 262];
  const elbow: [number, number] = [1080, 380];
  const mix = (
    a: [number, number],
    c: [number, number],
    t: number,
  ): [number, number] => [a[0] + (c[0] - a[0]) * t, a[1] + (c[1] - a[1]) * t];
  for (let i = 0; i < 4; i++) {
    const [x, y] = mix(elbow, [1240, 400], i / 3.4);
    b += feather(x, y, -4 - i * 5, 300 - i * 34, 66, T);
  }
  for (let i = 9; i >= 0; i--) {
    const [x, y] = mix(wrist, elbow, i / 9.4);
    b += feather(x, y, 12 - i * 1.6, 420 - i * 8, 66, S);
  }
  for (let i = 0; i < 10; i++) {
    const [x, y] = mix(tip, wrist, i / 10);
    b += feather(
      x,
      y,
      80 - i * 6.7,
      [430, 480, 505, 510, 505, 495, 480, 465, 450, 435][i]!,
      56,
      P,
    );
  }
  // greater coverts over the bases of the secondaries
  for (let i = 10; i >= 0; i--) {
    const [x, y] = mix(wrist, elbow, i / 10);
    b += feather(x, y - 6, 12 - i * 1.6, 180, 60, G);
  }
  // lesser coverts, small and in rows, up to the front edge
  for (const [row, len] of [
    [0, 96],
    [1, 74],
  ] as const)
    for (let i = 14; i >= 0; i--) {
      const [x, y] = mix(
        [wrist[0] + 6, wrist[1] - 4 - row * 24],
        [1200, 392 - row * 34],
        i / 14,
      );
      b += feather(x, y, 8 - i, len, 50, L);
    }
  b += path(
    `M420 236 C480 214 560 196 610 206 C760 236 960 300 1240 330 L1236 366 C1000 350 780 290 612 240 C560 236 480 252 424 270 Z`,
    PALE,
  );
  // the alula sits at the wrist, on the front edge
  for (const [i, len] of [
    [0, 150],
    [1, 128],
    [2, 104],
  ] as const)
    b += feather(604 - i * 4, 226 + i * 10, 72 - i * 9, len, 42, A);
  b += big(560, 110, "Alula", "middle", 52) + lead([556, 128], [500, 262]);
  b +=
    big(960, 150, "Lesser coverts", "middle", 52) +
    lead([940, 168], [900, 330]);
  b +=
    big(1390, 560, "Greater", start, 52) +
    big(1390, 618, "coverts", start, 52) +
    lead([1378, 552], [1010, 488]);
  b += big(230, 790, "Primaries", "middle", 52) + lead([240, 742], [290, 600]);
  b +=
    big(830, 900, "Secondaries", "middle", 52) + lead([830, 852], [812, 690]);
  b +=
    big(1290, 790, "Tertials", "middle", 52) + lead([1270, 742], [1160, 616]);
  b += big(1390, 380, "Body side", start, 46);
  return { width: 1690, height: 940, body: move(50, 0, b) };
}

/** A made-up bird. The colors are the ones in the guide's table. */
function practiceRangeMap(): Diagram {
  const k = 1.5;
  let b = `<rect width="1300" height="1240" fill="#dcebf3"/>`;
  b += `<g transform="translate(560 720) scale(${k})">`;
  b += `<defs><clipPath id="land">${northAmerica()}</clipPath></defs>${northAmerica()}`;
  b += `<g clip-path="url(#land)" opacity=".78">`;
  b += `<path d="M-460 -420 H500 V-110 C300 -90 100 -110 -60 -110 C-180 -110 -280 -120 -460 -130 Z" fill="#dd6b3c"/>`;
  b += `<path d="M-460 -130 C-280 -120 -180 -110 -60 -110 C100 -110 300 -90 500 -110 V60 C300 40 60 50 -60 40 C-180 34 -300 20 -460 20 Z" fill="#8a5da6"/>`;
  b += `<path d="M-460 20 C-300 20 -180 34 -60 40 C60 50 300 40 500 60 V420 H-460 Z" fill="#3f7fb5"/></g></g>`;
  b += label(560, 440, "1  Summer only", 52, "middle", 700);
  b += label(600, 700, "2  All year", 52, "middle", 700);
  b += label(590, 860, "3  Winter only", 52, "middle", 700);
  return { width: 1300, height: 1240, body: b };
}

function yardPlan(): Diagram {
  let b = `<rect width="1300" height="1180" fill="${GRASS}" stroke="${INK}" stroke-width="10"/>`;
  const bush = (x: number, y: number, r: number, berries = false) =>
    `<circle cx="${x}" cy="${y}" r="${r}" fill="${LEAF}" stroke="${INK}" stroke-width="5"/>` +
    (berries
      ? [
          [-24, -14],
          [16, -28],
          [26, 16],
          [-10, 24],
        ]
          .map(
            ([dx, dy]) =>
              `<circle cx="${x + dx!}" cy="${y + dy!}" r="9" fill="#b3372a"/>`,
          )
          .join("")
      : "");
  b +=
    path("M430 960 H870 V1175 H430 Z", "#e3e0d6") +
    big(650, 1085, "House", "middle", 54);
  for (const x of [90, 200, 310, 420, 530]) b += bush(x, 100, 62, true);
  b += big(410, 226, "Native berry shrubs: food, cover", "middle", 46);
  b +=
    bush(230, 560, 170) +
    `<circle cx="230" cy="560" r="24" fill="#8a6a4a" stroke="${INK}" stroke-width="5"/>`;
  b += big(230, 790, "Shade tree", "middle", 46);
  b += `<circle cx="650" cy="560" r="62" fill="#9cc9e3" stroke="${INK}" stroke-width="7"/><circle cx="650" cy="560" r="80" fill="none" stroke="${INK}" stroke-width="5"/>`;
  b += big(650, 700, "Birdbath", "middle", 46);
  b += stroke(
    "M1040 90 L1230 210 M1050 200 L1220 100 M1100 70 L1170 230 M1030 150 H1240 M1130 60 L1080 230",
    "#8a6a4a",
    15,
  );
  b += big(1130, 300, "Brush pile", "middle", 46);
  b +=
    path("M980 470 H1060 V550 H980 Z", "#cdb489") +
    `<circle cx="1020" cy="510" r="13" fill="${INK}"/>`;
  b += big(1050, 620, "Nest box", "middle", 46);
  for (const [x, y] of [
    [940, 800],
    [1010, 850],
    [1090, 800],
    [1160, 860],
    [1230, 800],
    [960, 910],
    [1070, 920],
    [1200, 930],
  ] as const)
    b +=
      [0, 72, 144, 216, 288]
        .map(
          a =>
            `<ellipse cx="${x}" cy="${y - 17}" rx="10" ry="16" fill="#b57ab8" stroke="${INK}" stroke-width="2" transform="rotate(${a} ${x} ${y})"/>`,
        )
        .join("") +
      `<circle cx="${x}" cy="${y}" r="10" fill="#e9b949" stroke="${INK}" stroke-width="3"/>`;
  b +=
    big(1090, 1010, "Native", "middle", 46) +
    big(1090, 1066, "wildflowers", "middle", 46);
  return { width: 1300, height: 1180, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "songbird-parts": perchedBird,
  "spread-wing-feathers": spreadWing,
  "practice-range-map": practiceRangeMap,
  "bird-yard-plan": yardPlan,
};
