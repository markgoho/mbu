import { ARROW, INK, LINE, MUTED, text, type Diagram } from "./draw";
import { arrow, at, limb, pointer, SKIN } from "./shared/figure";

// A lower molar in section. The neck of the tooth is at y = -40.
const CROWN =
  "C-180 -120 -170 -230 -120 -250 Q-60 -262 0 -215 Q60 -262 120 -250 C170 -230 180 -120 128 -40";
const ROOTS =
  "C125 80 125 220 95 330 Q75 345 66 320 C55 220 50 130 0 95 C-50 130 -55 220 -66 320 Q-75 345 -95 330 C-125 220 -125 80 -128 -40";
const ENAMEL = `M-128 -40 ${CROWN} C140 -110 130 -170 100 -180 Q50 -190 0 -160 Q-50 -190 -100 -180 C-130 -170 -140 -110 -128 -40 Z`;
const PULP =
  "M-60 -110 Q-30 -95 0 -100 Q30 -95 60 -110 Q72 -60 66 0 C80 100 96 220 87 352 L74 352 C78 220 60 110 36 50 Q0 20 -36 50 C-60 110 -78 220 -74 352 L-87 352 C-96 220 -80 100 -66 0 Q-72 -60 -60 -110 Z";

type Colors = { enamel: string; dentin: string; pulp: string; ink: string };
const NATURAL: Colors = {
  enamel: "#ffffff",
  dentin: "#f0d996",
  pulp: "#dd8478",
  ink: INK,
};

const molar = (c: Colors = NATURAL, cementum = "#b9925c") =>
  `<path d="M128 -40 ${ROOTS}" fill="none" stroke="${c.ink}" stroke-width="22"/><path d="M128 -40 ${ROOTS}" fill="none" stroke="${cementum}" stroke-width="15"/>` +
  `<path d="M-128 -40 ${CROWN} ${ROOTS} Z" fill="${c.dentin}"/>` +
  `<path d="${PULP}" fill="${c.pulp}" stroke="${c.ink}" stroke-width="4"/>` +
  `<path d="${ENAMEL}" fill="${c.enamel}" stroke="${c.ink}" stroke-width="5" stroke-linejoin="round"/>`;

/** Bone with its socket, the ligament and the gums around one molar. */
const socket = (half: number) =>
  `<path d="M${-half} -8 H${half} V400 H${-half} Z" fill="#e9dfc8"/>` +
  [
    [-150, 60],
    [-190, 160],
    [-150, 260],
    [-205, 330],
    [0, 230],
    [10, 330],
    [160, 80],
    [200, 180],
    [155, 270],
    [200, 350],
  ]
    .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="9" fill="#cdbf9f"/>`)
    .join("") +
  `<path d="M128 -40 ${ROOTS}" fill="none" stroke="${INK}" stroke-width="50"/><path d="M128 -40 ${ROOTS}" fill="none" stroke="#a7c79a" stroke-width="43"/>`;
const gums = (half: number) =>
  [-1, 1]
    .map(
      s =>
        `<g transform="scale(${s} 1)"><path d="M${half} -70 Q190 -92 134 -58 L140 6 Q180 -14 ${half} -8 Z" fill="#ea9aa0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/></g>`,
    )
    .join("");

function anatomy(): Diagram {
  const k = 1.45;
  const [cx, cy] = [640, 440];
  const P = (x: number, y: number): [number, number] => [
    cx + x * k,
    cy + y * k,
  ];
  let body = at(cx, cy, socket(245) + molar() + gums(245), k);
  const left = (y: number, s: string, to: [number, number]) =>
    text(262, y + 17, s, { size: 48, weight: 700, anchor: "end" }) +
    pointer(274, y, ...to);
  const right = (y: number, s: string[], to: [number, number]) =>
    s
      .map((l, i) =>
        text(1012, y + 17 + i * 52, l, {
          size: 48,
          weight: 700,
          anchor: "start",
        }),
      )
      .join("") + pointer(1000, y, ...to);
  body +=
    left(110, "Enamel", P(-138, -205)) + left(230, "Dentin", P(-88, -140));
  body +=
    left(420, "Pulp", P(-30, -60)) +
    text(262, 489, "chamber", { size: 48, weight: 700, anchor: "end" });
  body += left(640, "Root canal", P(-80, 150));
  body += right(330, ["Gum"], P(205, -50));
  body += right(520, ["Cementum"], P(125, 100));
  body += right(690, ["Ligament"], P(138, 160));
  body += right(860, ["Bone"], P(215, 300));
  for (const s of [-1, 1])
    body += arrow(`M${cx + s * 81 * k} 1070 V${cy + 352 * k}`);
  body += `<rect x="${cx - 320}" y="1076" width="640" height="68" fill="#fff"/>`;
  body += text(cx, 1126, "Nerves and blood vessels", { size: 48, weight: 700 });
  return { width: 1290, height: 1160, body };
}

/** Three lower molars from the cheek side with the plaque spots marked. */
function plaque(): Diagram {
  const [cy, k] = [420, 1.25];
  const crown = (cx: number) =>
    at(
      cx,
      cy,
      `<path d="M-128 60 V-40 ${CROWN} V60 Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M0 -215 Q-6 -170 4 -130" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`,
      k,
    );
  const gap = 161.5 * 2 * k;
  const xs = [640 - gap, 640, 640 + gap];
  let body = `<svg x="20" y="0" width="1240" height="720">`;
  const shift = (s: string) => `<g transform="translate(-20 0)">${s}</g>`;
  body += shift(xs.map(crown).join(""));
  const purple = "#8a4f9e";
  const spots = [
    // grooves
    ...xs.map(x =>
      at(
        x,
        cy,
        `<path d="M-46 -240 Q0 -206 46 -240 Q20 -196 6 -150 L-4 -150 Q-20 -196 -46 -240 Z" fill="${purple}"/>`,
        k,
      ),
    ),
    // between the teeth, at and just under the contact
    ...[640 - gap / 2, 640 + gap / 2].map(x =>
      at(
        x,
        cy,
        `<path d="M0 -196 Q-16 -150 -14 -110 Q-6 -80 -26 -44 H26 Q6 -80 14 -110 Q16 -150 0 -196 Z" fill="${purple}"/>`,
        k,
      ),
    ),
    // along the gumline
    ...xs.map(x =>
      at(
        x,
        cy,
        `<path d="M-134 -30 Q0 40 134 -30 L132 -58 Q0 8 -132 -58 Z" fill="${purple}"/>`,
        k,
      ),
    ),
  ];
  body += shift(spots.join(""));
  const scallop = xs
    .map(
      x =>
        `Q${x - 128 * k} ${cy - 44 * k} ${x - 128 * k} ${cy - 30 * k} Q${x} ${cy + 40 * k} ${x + 128 * k} ${cy - 30 * k} Q${x + 128 * k} ${cy - 44 * k} ${x + gap / 2} ${cy - 50 * k}`,
    )
    .join(" ");
  body += shift(
    `<path d="M${xs[0]! - gap / 2} ${cy - 50 * k} ${scallop} V640 H${xs[0]! - gap / 2} Z" fill="#ea9aa0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`,
  );
  body += "</svg>";
  body +=
    text(640, 66, "Grooves", { size: 54, weight: 700 }) +
    pointer(640, 80, 640, 138);
  body +=
    text(990, 66, "Between teeth", { size: 54, weight: 700 }) +
    pointer(960, 80, 640 + gap / 2, 226);
  body +=
    text(640, 560, "Gumline", { size: 54, weight: 700 }) +
    pointer(640, 512, 640, 420);
  return { width: 1280, height: 640, body };
}

/** What a bitewing X-ray shows: dense is white, decay is dark. */
function xray(): Diagram {
  const c: Colors = {
    enamel: "#f4f6f7",
    dentin: "#a3aaae",
    pulp: "#4a5054",
    ink: "none",
  };
  const [k, cy] = [1.1, 330];
  const [a, b] = [470, 470 + 161.5 * 2 * 1.1 + 4];
  const P = (cx: number, x: number, y: number): [number, number] => [
    cx + x * k,
    cy + y * k,
  ];
  let body = `<svg x="270" y="20" width="756" height="720" viewBox="270 20 756 720"><rect x="270" y="20" width="756" height="720" fill="#1b1f22"/>`;
  // bone, then the dark ligament line around the roots
  body += `<path d="M270 ${cy + 4} Q470 ${cy - 4} 1026 ${cy + 4} V740 H270 Z" fill="#7b8286"/>`;
  for (let i = 0; i < 90; i++) {
    const x = 280 + ((i * 197) % 740);
    const y = cy + 24 + ((i * 131) % 380);
    body += `<path d="M${x} ${y} q12 -10 24 4" fill="none" stroke="#5f666a" stroke-width="5"/>`;
  }
  for (const x of [a, b])
    body += at(
      x,
      cy,
      `<path d="M128 -40 ${ROOTS}" fill="none" stroke="#24292c" stroke-width="30"/>` +
        molar(c, "#a3aaae"),
      k,
    );
  // filling in the second tooth, decay on the side of the first
  body += at(
    b,
    cy,
    `<path d="M-52 -238 Q0 -206 52 -238 L42 -150 H-42 Z" fill="#fff" stroke="#3c4245" stroke-width="5"/>`,
    k,
  );
  body += at(
    a,
    cy,
    `<path d="M160 -164 L122 -152 Q90 -158 84 -126 Q92 -104 122 -118 L157 -132 Z" fill="#2a2f32"/>`,
    k,
  );
  body += "</svg>";
  const left = (y: number, s: string, to: [number, number]) =>
    text(238, y + 17, s, { size: 50, weight: 700, anchor: "end" }) +
    pointer(250, y, ...to);
  const right = (y: number, s: string, to: [number, number]) =>
    text(1056, y + 17, s, { size: 50, weight: 700, anchor: "start" }) +
    pointer(1044, y, ...to);
  body +=
    left(120, "Enamel", P(a, -140, -190)) + left(250, "Dentin", P(a, -94, -60));
  body += left(400, "Pulp", P(a, -40, -10)) + left(640, "Bone", P(a, 0, 260));
  body +=
    right(120, "Filling", P(b, 30, -190)) +
    right(330, "Decay", P(a, 118, -130));
  return { width: 1270, height: 760, body };
}

/** The same molar as decay goes deeper. */
function decayStages(): Diagram {
  const hole = (d: string) =>
    `<path d="${d}" fill="#4b3527" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/>`;
  const stages: [string, string, string][] = [
    ["Healthy", "", ""],
    [
      "Enamel",
      "",
      hole("M-24 -226 Q0 -208 24 -226 Q18 -184 0 -180 Q-18 -184 -24 -226 Z"),
    ],
    [
      "Dentin",
      "",
      hole(
        "M-34 -232 Q0 -206 34 -232 Q26 -180 40 -154 Q20 -122 0 -122 Q-20 -122 -40 -154 Q-26 -180 -34 -232 Z",
      ),
    ],
    [
      "Pulp",
      `<ellipse cx="-82" cy="362" rx="46" ry="36" fill="#c9b04a" stroke="${INK}" stroke-width="5"/>`,
      hole(
        "M-48 -240 Q0 -206 48 -240 Q40 -180 56 -150 Q36 -110 26 -76 H-24 Q-36 -110 -56 -150 Q-40 -180 -48 -240 Z",
      ),
    ],
  ];
  const [w, h] = [600, 720];
  const body = stages
    .map(([name, under, over], i) =>
      at(
        (i % 2) * w,
        Math.floor(i / 2) * h,
        `<rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="none" stroke="${LINE}" stroke-width="3"/>` +
          at(
            300,
            262,
            socket(245) +
              under +
              molar(i === 3 ? { ...NATURAL, pulp: "#b8322a" } : NATURAL) +
              over +
              gums(245),
            0.9,
          ) +
          (i === 3
            ? text(466, 626, "Abscess", { size: 48, weight: 700 }) +
              pointer(362, 612, 240, 598)
            : "") +
          text(300, 692, name, { size: 56, weight: 700 }),
      ),
    )
    .join("");
  return { width: 2 * w, height: 2 * h, body };
}

/** One upper front tooth, root up. */
const incisor = () =>
  `<path d="M-46 0 C-44 -80 -30 -170 0 -186 C30 -170 44 -80 46 0 Z" fill="#f0d996" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/><path d="M-46 0 Q0 -34 46 0 C60 50 62 100 56 128 Q0 142 -56 128 C-62 100 -60 50 -46 0 Z" fill="#fff" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>`;

/** A thumb and a finger that pinch from both sides of the crown. */
const pinch =
  limb(
    [
      [-240, 340],
      [-168, 176],
      [-82, 84],
    ],
    62,
    SKIN,
  ) +
  limb(
    [
      [240, 340],
      [176, 168],
      [82, 84],
    ],
    62,
    SKIN,
  );

/** Knocked-out adult tooth. Source: ADA MouthHealthy, dental emergencies. */
function knockedOut(): Diagram {
  const [w, h] = [640, 640];
  const hold =
    at(340, 250, pinch + incisor()) +
    text(440, 130, "Not the", { size: 50, weight: 700, anchor: "start" }) +
    text(440, 184, "root", { size: 50, weight: 700, anchor: "start" }) +
    pointer(432, 134, 366, 150) +
    text(60, 250, "Crown", { size: 50, weight: 700, anchor: "start" }) +
    pointer(214, 244, 306, 290);
  const rinse =
    `<path d="M120 60 H330 Q400 60 400 126 V146 H330 V130 H120 Z" fill="#cfd6da" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    `<path d="M352 146 V520 M378 146 V520" stroke="#6fb0d6" stroke-width="12" stroke-linecap="round"/>` +
    at(365, 330, pinch + incisor(), 0.8) +
    text(60, 290, "Up to", { size: 50, weight: 700, anchor: "start" }) +
    text(60, 344, "10 sec", { size: 50, weight: 700, anchor: "start" });
  const back =
    `<path d="M30 60 H610 V214 Q560 246 510 214 Q460 180 410 214 L396 214 Q388 110 320 100 Q252 110 244 214 L230 214 Q180 180 130 214 Q80 246 30 214 Z" fill="#ea9aa0" stroke="${INK}" stroke-width="5" stroke-linejoin="round"/>` +
    [90, 180, 460, 550]
      .map(
        x =>
          `<path d="M${x - 40} 214 Q${x} 186 ${x + 40} 214 C${x + 46} 270 ${x + 46} 310 ${x + 40} 334 Q${x} 344 ${x - 40} 334 C${x - 46} 310 ${x - 46} 270 ${x - 40} 214 Z" fill="#fff" stroke="${INK}" stroke-width="5"/>`,
      )
      .join("") +
    at(320, 330, incisor()) +
    arrow("M432 520 V392") +
    arrow("M208 520 V392");
  const milk =
    `<path d="M200 90 L236 520 H404 L440 90" fill="#eef4f7" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/><path d="M210 200 L236 516 H404 L430 200 Z" fill="#fff" stroke="${INK}" stroke-width="4"/>` +
    `<g opacity=".55">${at(320, 400, incisor(), 0.72)}</g>`;
  const names = [
    "1. Hold the crown",
    "2. Rinse if dirty",
    "3. Put it back",
    "4. Or into milk",
  ];
  const body = [hold, rinse, back, milk]
    .map((d, i) =>
      at(
        (i % 2) * w,
        Math.floor(i / 2) * h,
        `<rect x="6" y="6" width="${w - 12}" height="${h - 12}" fill="none" stroke="${LINE}" stroke-width="3"/>${d}<rect x="9" y="552" width="${w - 18}" height="${h - 562}" fill="#fff"/>` +
          text(w / 2, 612, names[i]!, { size: 56, weight: 700 }),
      ),
    )
    .join("");
  return { width: 2 * w, height: 2 * h, body };
}

/** Plaque pH after one sugary snack: the shape of the Stephan curve. */
function acidAttack(): Diagram {
  const X = (m: number) => 150 + m * 17;
  const Y = (ph: number) => 90 + (7 - ph) * 220;
  const pts: [number, number][] = [
    [0, 6.8],
    [2, 6.2],
    [5, 5.3],
    [9, 4.9],
    [14, 5],
    [20, 5.2],
    [27, 5.5],
    [36, 5.95],
    [46, 6.4],
    [60, 6.75],
  ];
  let d = `M${X(0)} ${Y(6.8)}`;
  for (let i = 1; i < pts.length; i++) {
    const [p0, p1, p2, p3] = [
      pts[Math.max(0, i - 2)]!,
      pts[i - 1]!,
      pts[i]!,
      pts[Math.min(pts.length - 1, i + 1)]!,
    ];
    const c1 = [
      X(p1[0]) + (X(p2[0]) - X(p0[0])) / 6,
      Y(p1[1]) + (Y(p2[1]) - Y(p0[1])) / 6,
    ];
    const c2 = [
      X(p2[0]) - (X(p3[0]) - X(p1[0])) / 6,
      Y(p2[1]) - (Y(p3[1]) - Y(p1[1])) / 6,
    ];
    d += ` C${c1.join(" ")} ${c2.join(" ")} ${X(p2[0])} ${Y(p2[1])}`;
  }
  let body = `<rect x="150" y="${Y(5.5)}" width="1020" height="${Y(4.6) - Y(5.5)}" fill="#f3d3c8"/><rect x="150" y="60" width="1020" height="${Y(5.5) - 60}" fill="#e3edd6"/>`;
  body += `<path d="M150 ${Y(5.5)} H1170" stroke="${ARROW}" stroke-width="6" stroke-dasharray="18 12"/>`;
  body += `<path d="${d}" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/>`;
  body += `<path d="M150 60 V${Y(4.6)} H1170" fill="none" stroke="${INK}" stroke-width="5"/>`;
  for (const ph of [7, 5.5])
    body += text(130, Y(ph) + 16, ph === 7 ? "7" : "5.5", {
      size: 48,
      anchor: "end",
      weight: 600,
    });
  body += text(50, 250, "pH", { size: 50, weight: 700, anchor: "start" });
  for (const m of [0, 20, 40, 60])
    body += text(X(m), Y(4.6) + 56, String(m), { size: 48, fill: MUTED });
  body += text(660, Y(4.6) + 116, "Minutes after a sugary snack", {
    size: 50,
    weight: 700,
  });
  body += text(790, 160, "Saliva repairs enamel", { size: 50, weight: 700 });
  body += text(860, 580, "Acid dissolves enamel", { size: 50, weight: 700 });
  return { width: 1220, height: Math.round(Y(4.6)) + 140, body };
}

/** Years of training after high school, from the ranges on the page. */
function careerYears(): Diagram {
  const jobs: [string, number, number][] = [
    ["Dental assistant", 1, 1],
    ["Lab technician", 2, 2],
    ["Hygienist", 2, 4],
    ["Dentist", 8, 8],
    ["Orthodontist", 10, 11],
    ["Oral surgeon", 12, 14],
  ];
  const X = (y: number) => 440 + y * 50;
  let body = "";
  jobs.forEach(([name, low, high], i) => {
    const y = 40 + i * 104;
    body += text(416, y + 52, name, { size: 50, weight: 700, anchor: "end" });
    body += `<rect x="440" y="${y}" width="${low * 50}" height="70" fill="#6f93b3" stroke="${INK}" stroke-width="4"/>`;
    if (high > low)
      body += `<rect x="${X(low)}" y="${y}" width="${(high - low) * 50}" height="70" fill="#dfe8ef" stroke="${INK}" stroke-width="4" stroke-dasharray="12 8"/>`;
    body += text(
      X(high) + 18,
      y + 52,
      low === high ? String(low) : `${low}–${high}`,
      { size: 50, weight: 700, anchor: "start" },
    );
  });
  body += text(440, 720, "Years after high school", {
    size: 50,
    weight: 600,
    anchor: "start",
    fill: MUTED,
  });
  return { width: 1310, height: 750, body };
}

export const diagrams = {
  "lower-molar-section": anatomy,
  "plaque-spots": plaque,
  "bitewing-densities": xray,
  "decay-depth-stages": decayStages,
  "knocked-out-tooth-steps": knockedOut,
  "acid-attack-curve": acidAttack,
  "dental-training-years": careerYears,
};
