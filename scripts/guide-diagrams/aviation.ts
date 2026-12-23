import { INK, MARK, arrow, shape, text, type Diagram } from "./draw";

const label = (x: number, y: number, s: string, size = 50, anchor = "middle") =>
  text(x, y, s, { size, weight: 700, anchor });

const pointer = (x1: number, y1: number, x2: number, y2: number) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${INK}" stroke-width="5"/><circle cx="${x2}" cy="${y2}" r="10" fill="${INK}"/>`;

const BODY = "#e9edf0";
const GLASS = "#b9d6e6";
const GRAY = "#aab2b5";

// ---- Airflow: exact flow past a Joukowski airfoil with the Kutta condition.
type Complex = [number, number];
const mul = (a: Complex, b: Complex): Complex => [
  a[0] * b[0] - a[1] * b[1],
  a[0] * b[1] + a[1] * b[0],
];
const div = (a: Complex, b: Complex): Complex => {
  const d = b[0] ** 2 + b[1] ** 2;
  return [(a[0] * b[0] + a[1] * b[1]) / d, (a[1] * b[0] - a[0] * b[1]) / d];
};
const sub = (a: Complex, b: Complex): Complex => [a[0] - b[0], a[1] - b[1]];

function airfoil(): Diagram {
  const center: Complex = [-0.09, 0.09];
  const radius = Math.hypot(1 - center[0], center[1]);
  const attack = (7 * Math.PI) / 180;
  const beta = Math.asin(center[1] / radius);
  const circulation = 4 * Math.PI * radius * Math.sin(attack + beta);
  const map = (s: Complex): Complex => {
    const inv = div([1, 0], s);
    return [s[0] + inv[0], s[1] + inv[1]];
  };
  // The air comes from the left; the chart is turned so that it comes level.
  const turn = (z: Complex): Complex =>
    mul(z, [Math.cos(-attack), Math.sin(-attack)]);
  const at = (z: Complex): string => {
    const [x, y] = turn(z);
    return `${(660 + x * 205).toFixed(1)} ${(400 - y * 205).toFixed(1)}`;
  };
  const step = (s: Complex, h: number): Complex => {
    const d = sub(s, center);
    const e1: Complex = [Math.cos(-attack), Math.sin(-attack)];
    const e2: Complex = [Math.cos(attack), Math.sin(attack)];
    const r2 = radius ** 2;
    const third = div(mul(e2, [r2, 0]), mul(d, d));
    const swirl = div([0, circulation / (2 * Math.PI)], d);
    const w: Complex = [
      e1[0] - third[0] + swirl[0],
      e1[1] - third[1] + swirl[1],
    ];
    const stretch = sub([1, 0], div([1, 0], mul(s, s)));
    const v = div(w, stretch);
    const speed = Math.hypot(...v);
    const move = div([v[0], -v[1]], stretch);
    return [s[0] + (move[0] * h) / speed, s[1] + (move[1] * h) / speed];
  };
  let b = `<rect width="1320" height="860" fill="#eef5f9"/>`;
  for (const y0 of [-1.35, -0.98, -0.66, -0.36, -0.14, 0.12, 0.45, 0.85]) {
    // Start on a level line well ahead of the wing.
    const z = mul([-3.3, y0 - 0.12], [Math.cos(attack), Math.sin(attack)]);
    const half: Complex = [z[0] / 2, z[1] / 2];
    const q = sub(mul(half, half), [1, 0]);
    const m = Math.sqrt(Math.hypot(...q));
    const t = Math.atan2(q[1], q[0]) / 2;
    const root: Complex = [m * Math.cos(t), m * Math.sin(t)];
    const one: Complex = [half[0] + root[0], half[1] + root[1]];
    const two = sub(half, root);
    let s = Math.hypot(...one) > Math.hypot(...two) ? one : two;
    let d = `M${at(map(s))}`;
    for (let i = 0; i < 900; i++) {
      s = step(s, 0.01);
      const p = map(s);
      if (turn(p)[0] > 3.05) break;
      if (i % 5 === 4) d += ` L${at(p)}`;
    }
    b += `<path d="${d}" fill="none" stroke="#3a78a8" stroke-width="6" marker-end="url(#air)"/>`;
  }
  let wing = "";
  for (let i = 0; i <= 120; i++) {
    const t = -beta + (i * 2 * Math.PI) / 120;
    const p = map([
      center[0] + radius * Math.cos(t),
      center[1] + radius * Math.sin(t),
    ]);
    wing += `${i ? "L" : "M"}${at(p)} `;
  }
  b += `<defs><marker id="air" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#3a78a8"/></marker></defs>`;
  b += shape(`${wing}Z`, GRAY);
  b += arrow(610, 330, 610, 150, 20);
  b += `<rect x="652" y="140" width="130" height="72" fill="#eef5f9"/>`;
  b += label(662, 196, "Lift", 60, "start");
  b += `<rect x="24" y="16" width="800" height="70" fill="#eef5f9"/>`;
  b += label(40, 68, "Faster air: lower pressure", 50, "start");
  b += `<rect x="24" y="776" width="800" height="70" fill="#eef5f9"/>`;
  b += label(40, 828, "Slower air: higher pressure", 50, "start");
  b += `<rect x="950" y="700" width="360" height="130" fill="#eef5f9"/>`;
  b += label(1296, 752, "Air leaves", 50, "end");
  b += label(1296, 812, "heading down", 50, "end");
  return { width: 1320, height: 860, body: b };
}

/** Two runways seen from above, north up. Each number reads as you land. */
function runways(): Diagram {
  const [cx, cy] = [560, 520];
  const strip = (turn: number, one: string, two: string) => {
    let s = `<rect x="-55" y="-440" width="110" height="880" fill="#4a5055" stroke="${INK}" stroke-width="4"/>`;
    s += `<path d="M0 -270 V270" stroke="#fff" stroke-width="7" stroke-dasharray="44 30"/>`;
    for (const [flip, number] of [
      [0, one],
      [180, two],
    ])
      s += `<g transform="rotate(${flip})"><path d="M-38 432 V388 M-18 432 V388 M18 432 V388 M38 432 V388" stroke="#fff" stroke-width="10"/>${text(0, 366, String(number), { size: 76, weight: 800, fill: "#fff" })}</g>`;
    return `<g transform="translate(${cx} ${cy}) rotate(${turn})">${s}</g>`;
  };
  let b = `<rect width="1240" height="1040" fill="#dfe6d3"/>`;
  b += strip(90, "9", "27") + strip(0, "36", "18");
  b += `<rect x="${cx - 52}" y="${cy - 52}" width="104" height="104" fill="#4a5055"/>`;
  b += arrow(cx + 100, 950, cx + 100, 740, 16);
  b += label(cx + 140, 830, "Landing north,", 50, "start");
  b += label(cx + 140, 892, "heading 360°:", 50, "start");
  b += label(cx + 140, 954, "runway 36", 50, "start");
  b += arrow(130, 420, 340, 420, 16);
  b += label(40, 252, "Landing east,", 50, "start");
  b += label(40, 314, "heading 090°:", 50, "start");
  b += label(40, 376, "runway 9", 50, "start");
  b += `<g transform="translate(1110 150)"><path d="M0 -100 L34 60 L0 34 L-34 60 Z" fill="${INK}"/>${label(0, 122, "N", 64)}</g>`;
  return { width: 1240, height: 1040, body: b };
}

// ---- Instruments
const DIAL = "#23282b";
const polar = (deg: number, r: number) => {
  const a = (deg * Math.PI) / 180;
  return [r * Math.sin(a), -r * Math.cos(a)] as const;
};
const needle = (deg: number, r: number, w: number) => {
  const [x, y] = polar(deg, r);
  const [bx, by] = polar(deg + 180, 24);
  return `<path d="M${bx} ${by} L${x} ${y}" stroke="#fff" stroke-width="${w}" stroke-linecap="round"/><circle r="13" fill="#fff"/>`;
};
const ticks = (from: number, to: number, step: number, r = 150, long = 20) => {
  let s = "";
  for (let a = from; a <= to + 0.01; a += step) {
    const [x1, y1] = polar(a, r);
    const [x2, y2] = polar(a, r - long);
    s += `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#fff" stroke-width="5"/>`;
  }
  return s;
};
const white = (x: number, y: number, s: string, size = 38) =>
  text(x, y + size * 0.36, s, { size, weight: 700, fill: "#fff" });
const arc = (a: number, z: number, r: number, color: string, w: number) => {
  const [x1, y1] = polar(a, r);
  const [x2, y2] = polar(z, r);
  return `<path d="M${x1} ${y1} A${r} ${r} 0 ${z - a > 180 ? 1 : 0} 1 ${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
};

/** Speeds are those of a Cessna 172S, in knots. */
function sixPack(): Diagram {
  const speed = (v: number) => 25 + ((v - 30) / 150) * 300;
  let airspeed =
    arc(speed(40), speed(85), 132, "#fff", 10) +
    arc(speed(48), speed(129), 148, "#5fae57", 14) +
    arc(speed(129), speed(163), 148, MARK, 14);
  const [rx, ry] = polar(speed(163), 162);
  const [qx, qy] = polar(speed(163), 122);
  airspeed += `<path d="M${rx} ${ry} L${qx} ${qy}" stroke="#e0432f" stroke-width="12"/>`;
  for (const v of [40, 80, 120, 160]) {
    const [x, y] = polar(speed(v), 96);
    airspeed += white(x, y, String(v), 36);
  }
  airspeed += needle(speed(105), 118, 9);
  const attitude = `<clipPath id="face"><circle r="158"/></clipPath><g clip-path="url(#face)"><rect x="-170" y="-170" width="340" height="170" fill="#4d9bd1"/><rect x="-170" width="340" height="170" fill="#8a5a33"/><path d="M-170 0 H170" stroke="#fff" stroke-width="7"/><path d="M-34 -44 H34 M-34 44 H34 M-20 -22 H20 M-20 22 H20" stroke="#fff" stroke-width="5"/></g>${[-60, -30, 0, 30, 60].map(a => ticks(a, a, 10, 156, 26)).join("")}<path d="M-110 0 H-48 L-28 22 M110 0 H48 L28 22" fill="none" stroke="${MARK}" stroke-width="13" stroke-linejoin="round"/><circle r="9" fill="${MARK}"/>`;
  let altimeter = ticks(0, 359, 36);
  for (let i = 0; i < 10; i++) {
    const [x, y] = polar(i * 36, 108);
    altimeter += white(x, y, String(i));
  }
  // 3,500 feet: the short hand between 3 and 4, the long hand on 5.
  altimeter += needle(3.5 * 36, 62, 18) + needle(5 * 36, 116, 9);
  const turn = `<path d="M-108 -14 H108" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cy="-14" r="20" fill="#fff"/><path d="M0 -30 V-66 M-26 -52 H26" stroke="#fff" stroke-width="9"/>${[90, 270, 110, 250].map(a => ticks(a, a, 10, 154, 24)).join("")}${white(-112, 62, "L")}${white(112, 62, "R")}<path d="M-74 74 Q0 108 74 74 L74 106 Q0 140 -74 106 Z" fill="#e8eceb"/><path d="M-19 86 V124 M19 86 V124" stroke="${INK}" stroke-width="4"/><circle cy="106" r="16" fill="${INK}"/>`;
  let heading = ticks(0, 359, 30, 154, 16);
  ["N", "3", "6", "E", "12", "15", "S", "21", "24", "W", "30", "33"].forEach(
    (s, i) => {
      const [x, y] = polar(i * 30, 116);
      heading += `<g transform="translate(${x} ${y}) rotate(${i * 30})">${white(0, 0, s, 34)}</g>`;
    },
  );
  heading += `<path d="M0 -74 L11 -50 V-20 L70 14 V28 L11 14 V46 L30 62 V72 L0 64 L-30 72 V62 L-11 46 V14 L-70 28 V14 L-11 -20 V-50 Z" fill="none" stroke="${MARK}" stroke-width="7" stroke-linejoin="round"/>`;
  // Hundreds of feet per minute, level flight at 0.
  let climb = "";
  for (const v of [0, 5, 10, 15, 20])
    for (const sign of v === 0 || v === 20 ? [1] : [1, -1]) {
      const a = 270 + sign * v * 9;
      const [x, y] = polar(a, 108);
      climb += ticks(a, a, 10) + white(x, y, String(v), 36);
    }
  climb += white(-50, -42, "UP", 26) + white(-44, 44, "DN", 26);
  climb += needle(270, 84, 9);
  const faces = [
    [airspeed, "Airspeed"],
    [attitude, "Attitude"],
    [altimeter, "Altimeter"],
    [turn, "Turn", "coordinator"],
    [heading, "Heading"],
    [climb, "Vertical", "speed"],
  ];
  let b = "";
  faces.forEach(([face, name, second], i) => {
    const x = 200 + (i % 3) * 400;
    const y = 190 + Math.floor(i / 3) * 470;
    b += `<g transform="translate(${x} ${y})"><circle r="176" fill="${GRAY}" stroke="${INK}" stroke-width="5"/><circle r="162" fill="${DIAL}"/>${face}</g>`;
    b += label(x, y + 234, name!, 52);
    if (second) b += label(x, y + 290, second, 52);
  });
  return { width: 1200, height: 970, body: b };
}

/** A high-wing airplane from the side, nose left, about 900 wide. */
const planeSide = (x: number, y: number, k = 1, rudder = BODY) =>
  `<g transform="translate(${x} ${y}) scale(${k})">
  ${shape("M330 -30 L392 -190 L446 -190 L440 -24 Z", BODY)}${shape("M412 -190 L446 -190 L452 -20 L424 -20 Z", rudder)}
  ${shape("M-372 -26 C-360 -56 -290 -66 -200 -68 L-140 -132 L70 -132 L150 -72 L452 -34 L446 6 L180 40 C60 62 -200 66 -300 50 C-350 42 -374 10 -372 -26 Z", BODY)}
  ${shape("M-184 -72 L-132 -122 L-74 -122 L-74 -72 Z", GLASS)}${shape("M-58 -122 L24 -122 L24 -72 L-58 -72 Z", GLASS)}${shape("M40 -122 L66 -122 L122 -72 L40 -72 Z", GLASS)}
  ${shape("M-160 -152 C-150 -168 -100 -172 60 -148 C70 -144 66 -138 56 -136 L-150 -136 C-160 -138 -164 -144 -160 -152 Z", GRAY)}
  <path d="M-60 -136 L-30 36" stroke="${INK}" stroke-width="12"/>
  ${shape("M330 -22 C340 -32 380 -34 462 -20 L462 -12 L340 -10 C330 -12 326 -16 330 -22 Z", GRAY)}
  <path d="M-280 54 L-290 104 M-20 58 L10 104" stroke="${INK}" stroke-width="13"/>
  <circle cx="-290" cy="112" r="30" fill="${INK}"/><circle cx="12" cy="112" r="34" fill="${INK}"/><circle cx="-290" cy="112" r="11" fill="${GRAY}"/><circle cx="12" cy="112" r="12" fill="${GRAY}"/>
  ${shape("M-372 -40 C-400 -34 -410 -18 -372 -4 Z", GRAY)}
  <path d="M-388 -140 V96" stroke="${INK}" stroke-width="13" stroke-linecap="round"/></g>`;

function fourForces(): Diagram {
  let b = `<rect width="1320" height="860" fill="#e4f0f7"/>`;
  b += planeSide(650, 440);
  b += arrow(600, 260, 600, 120, 26);
  b += label(660, 130, "Lift", 66, "start");
  b += arrow(600, 580, 600, 720, 26);
  b += label(660, 740, "Weight", 66, "start");
  b += arrow(220, 430, 80, 430, 26);
  b += label(130, 350, "Thrust", 66);
  b += arrow(1122, 430, 1262, 430, 26);
  b += label(1200, 370, "Drag", 66);
  return { width: 1320, height: 860, body: b };
}

/** From above, nose up, with the tail from the side below. */
function controls(): Diagram {
  const RED = "#e58a5e";
  const half = (s: 1 | -1) =>
    `<g transform="scale(${s} 1)">${shape("M40 -96 L520 -80 Q548 -60 540 20 L40 40 Z", BODY)}${shape("M56 0 L270 -6 L270 34 L56 42 Z", MARK)}${shape("M284 -6 L520 -14 L518 22 L284 33 Z", RED)}${shape("M10 390 L190 402 L200 440 L10 452 Z", BODY)}${shape("M16 432 L200 424 L196 470 L16 478 Z", RED)}</g>`;
  let b = `<g transform="translate(700 270)">${half(1)}${half(-1)}${shape("M-46 -190 Q-40 -226 0 -230 Q40 -226 46 -190 L50 40 L16 430 H-16 L-50 40 Z", BODY)}${shape("M-40 -110 Q0 -140 40 -110 L44 -84 H-44 Z", GLASS)}<path d="M-110 -238 H110" stroke="${INK}" stroke-width="13" stroke-linecap="round"/>${shape("M-7 330 H7 V440 H-7 Z", GRAY)}</g>`;
  b += pointer(1130, 440, 1110, 286) + label(1130, 492, "Aileron", 60);
  b += pointer(270, 440, 290, 286) + label(270, 492, "Aileron", 60);
  b += pointer(912, 560, 866, 300) + label(960, 612, "Flap", 60);
  b += pointer(488, 560, 534, 300) + label(440, 612, "Flap", 60);
  b += pointer(1010, 742, 850, 722) + label(1026, 762, "Elevator", 60, "start");
  // Tail from the side.
  b += `<path d="M40 800 H1360" stroke="#d9dcd3" stroke-width="5"/>`;
  b += `<g transform="translate(700 1050)">${shape("M-300 -44 L190 -20 L186 34 L-300 60 Z", BODY)}${shape("M-20 -30 L70 -190 L148 -190 L140 -20 Z", BODY)}${shape("M112 -190 L156 -190 L200 -16 L150 -18 L126 -40 Z", RED)}${shape("M40 0 C60 -10 120 -10 160 -4 L160 10 L50 12 Z", GRAY)}${shape("M160 -5 L226 0 L226 8 L160 11 Z", RED)}</g>`;
  b += pointer(1010, 900, 850, 920) + label(1026, 920, "Rudder", 60, "start");
  b +=
    pointer(1010, 1070, 906, 1056) + label(1026, 1090, "Elevator", 60, "start");
  b += text(60, 890, "The tail", { size: 50, anchor: "start" });
  b += text(60, 948, "from the side", { size: 50, anchor: "start" });
  return { width: 1400, height: 1140, body: b };
}

/** A flat four-cylinder engine from above. Opposed pistons move together. */
function engine(): Diagram {
  const y0 = 500;
  let b = `<rect x="300" y="${y0 - 120}" width="760" height="240" rx="20" fill="${GRAY}" stroke="${INK}" stroke-width="5"/>`;
  // Cylinder x, side (-1 is up), and the crank throw toward the cylinder.
  const cylinders: [number, 1 | -1, number][] = [
    [420, -1, 1],
    [540, 1, 1],
    [820, -1, -1],
    [940, 1, -1],
  ];
  let crank = "";
  let last = 200;
  for (const [x, side, reach] of cylinders) {
    const pin = y0 + side * reach * 56;
    crank += `<path d="M${last} ${y0} H${x - 34} V${pin} H${x + 34} V${y0}" />`;
    last = x + 34;
  }
  crank += `<path d="M${last} ${y0} H1090"/>`;
  for (const [x, side, reach] of cylinders) {
    const pin = y0 + side * reach * 56;
    const piston = pin + side * 190;
    const base = y0 + side * 120;
    const end = y0 + side * 380;
    b += `<path d="M${x - 78} ${base} V${end} H${x + 78} V${base}" fill="#fff" stroke="${INK}" stroke-width="16" stroke-linejoin="round"/>`;
    b += `<rect x="${x - 70}" y="${Math.min(base, base - side * 12)}" width="140" height="14" fill="#fff"/>`;
    for (let i = 0; i < 6; i++)
      b += `<path d="M${x - 88} ${base + side * (40 + i * 36)} H${x - 112} M${x + 88} ${base + side * (40 + i * 36)} H${x + 112}" stroke="${INK}" stroke-width="7"/>`;
    b += `<rect x="${x - 67}" y="${piston - 42}" width="134" height="84" rx="8" fill="${MARK}" stroke="${INK}" stroke-width="5"/>`;
    b += `<path d="M${x - 64} ${piston + side * 24} h128 M${x - 64} ${piston + side * 10} h128" stroke="${INK}" stroke-width="4"/>`;
    b += `<path d="M${x} ${pin} V${piston - side * 14}" stroke="${INK}" stroke-width="30" stroke-linecap="round"/><path d="M${x} ${pin} V${piston - side * 14}" stroke="#7fb2d6" stroke-width="20" stroke-linecap="round"/>`;
    b += `<rect x="${x - 13}" y="${side < 0 ? end - 58 : end}" width="26" height="58" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M${x} ${end} V${end - side * 22}" stroke="${INK}" stroke-width="7"/>`;
  }
  b += `<g fill="none" stroke-linejoin="round"><g stroke="${INK}" stroke-width="32">${crank}</g><g stroke="#c9704a" stroke-width="21">${crank}</g></g>`;
  b += shape(
    `M170 ${y0 - 40} L230 ${y0 - 34} V${y0 + 34} L170 ${y0 + 40} Q120 ${y0} 170 ${y0 - 40} Z`,
    GRAY,
  );
  b += shape(
    `M180 ${y0 - 40} Q150 ${y0 - 200} 176 ${y0 - 370} Q206 ${y0 - 380} 210 ${y0 - 340} Q214 ${y0 - 160} 206 ${y0 - 38} Z`,
    INK,
  );
  b += shape(
    `M180 ${y0 + 40} Q150 ${y0 + 200} 176 ${y0 + 370} Q206 ${y0 + 380} 210 ${y0 + 340} Q214 ${y0 + 160} 206 ${y0 + 38} Z`,
    INK,
  );
  b += label(150, 66, "Propeller", 52);
  b += pointer(1110, 90, 833, 90) + label(1126, 108, "Spark plug", 52, "start");
  b += pointer(1110, 240, 902, 260) + label(1126, 258, "Cylinder", 52, "start");
  b += pointer(1110, 340, 868, 376) + label(1126, 358, "Piston", 52, "start");
  b +=
    pointer(1130, 500, 1080, 500) + label(1146, 518, "Crankshaft", 52, "start");
  b +=
    pointer(1110, 660, 946, 578) + label(1126, 658, "Connecting", 52, "start");
  b += label(1126, 718, "rod", 52, "start");
  return { width: 1430, height: 960, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "airfoil-lift-airflow": airfoil,
  "runway-numbers-by-heading": runways,
  "six-pack-instruments": sixPack,
  "four-forces-in-level-flight": fourForces,
  "control-surfaces-two-views": controls,
  "flat-four-piston-engine": engine,
};
