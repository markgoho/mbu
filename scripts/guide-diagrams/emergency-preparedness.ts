import {
  ARROW,
  DARK,
  INK,
  LIGHT,
  line,
  LINE,
  MARK,
  text,
  type Diagram,
} from "./draw";

const BLUE = "#2b6cb0";
const bold = { weight: 700 } as const;

/** Source: FEMA, ICS organizational structure. */
function commandChart(): Diagram {
  let body = `<rect x="380" y="20" width="520" height="150" rx="14" fill="${MARK}" stroke="${INK}" stroke-width="5"/>`;
  body += text(640, 84, "Incident", { size: 56, ...bold });
  body += text(640, 144, "Commander", { size: 56, ...bold });
  const wide = `<path d="M640 170 V240 M160 300 V240 H1120 V300 M480 240 V300 M800 240 V300" fill="none" stroke="${INK}" stroke-width="6"/>`;
  body += wide;
  [
    ["Operations", "do the work"],
    ["Planning", "make the plan"],
    ["Logistics", "get supplies"],
    ["Finance", "track costs"],
  ].forEach(([name, job], i) => {
    const x = 160 + i * 320;
    body += `<rect x="${x - 148}" y="300" width="296" height="180" rx="14" fill="${LIGHT}" stroke="${INK}" stroke-width="5"/>`;
    body += text(x, 380, name!, { size: 54, ...bold });
    body += text(x, 444, job!, { size: 44 });
  });
  return { width: 1280, height: 500, body };
}

/** Seen from the end of the poles. Source: pamphlet, page 77. */
function blanketStretcher(): Diagram {
  const cloth = (d: string) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#d9822b" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/>`;
  const pole = (x: number, y: number) =>
    `<circle cx="${x}" cy="${y}" r="29" fill="#e6c98f" stroke="${INK}" stroke-width="6"/><circle cx="${x}" cy="${y}" r="13" fill="none" stroke="${INK}" stroke-width="3"/>`;
  const title = (y: number, s: string) =>
    text(30, y, s, { anchor: "start", size: 54, ...bold });
  let body = title(60, "1. Set a pole two-fifths in");
  let b = 220;
  body += cloth(`M110 ${b} H860`) + pole(410, b - 40);

  body += title(320, "2. Fold over, add a pole");
  b = 520;
  body += cloth(
    `M860 ${b} H410 A44 44 0 0 1 410 ${b - 88} C480 ${b - 88} 470 ${b - 26} 540 ${b - 26} H710`,
  );
  body += pole(410, b - 44) + pole(630, b - 66);

  body += title(630, "3. Fold the rest back over");
  b = 850;
  body += cloth(
    `M590 ${b - 104} Q606 ${b - 110} 630 ${b - 110} A42 42 0 0 1 630 ${b - 26} H540 C470 ${b - 26} 480 ${b - 88} 410 ${b - 88} A44 44 0 0 0 410 ${b} H640 A69 69 0 0 0 640 ${b - 138} C560 ${b - 138} 500 ${b - 116} 400 ${b - 116}`,
  );
  body += pole(410, b - 44) + pole(630, b - 68);
  return { width: 960, height: 890, body };
}

const flow = (d: string, color: string, dashed: boolean, width = 14) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linejoin="round" ${dashed ? 'stroke-dasharray="30 20"' : ""} marker-end="url(#${color === BLUE ? "head2" : "head"})"/>`;
const blueHead = `<defs><marker id="head2" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="${BLUE}"/></marker></defs>`;

const star = (x: number, y: number, r: number) => {
  const points = Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const q = i % 2 ? r * 0.42 : r;
    return `${x + q * Math.cos(a)},${y + q * Math.sin(a)}`;
  }).join(" ");
  return `<polygon points="${points}" fill="${MARK}" stroke="${INK}" stroke-width="5"/>`;
};

function evacuationMap(): Diagram {
  const [width, height] = [1240, 940];
  let body = `${blueHead}<rect width="${width}" height="${height}" fill="#fff"/>`;
  // blocks between the streets
  for (const [x, w] of [
    [20, 300],
    [410, 300],
    [800, 420],
  ] as const)
    for (const [y, h] of [
      [120, 180],
      [390, 180],
      [660, 180],
    ] as const)
      body += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#dfe6d0"/>`;
  body += `<path d="M95 765 V695 L175 640 L255 695 V765 Z" transform="translate(0 40)" fill="#fff" stroke="${INK}" stroke-width="6" stroke-linejoin="round"/>`;
  body += text(175, 785, "Home", { size: 44, ...bold });
  body += star(1110, 212, 72);
  // two ways, on different streets all the way
  body += flow("M175 675 V615 H365 V75 H1110 V118", BLUE, false);
  body += flow("M268 790 H365 V890 H755 V345 H1110 V305", ARROW, true);
  const tag = (x: number, y: number, s: string, w: number) =>
    `<rect x="${x - w / 2}" y="${y - 52}" width="${w}" height="72" rx="10" fill="#fff" stroke="${INK}" stroke-width="4"/>` +
    text(x, y, s, { size: 50, ...bold });
  body += tag(560, 230, "Route 1", 220);
  body += tag(560, 500, "Route 2", 220);
  body += line(560, 178, 560, 92) + line(680, 480, 742, 480);
  body += text(920, 200, "Meeting", { size: 50, ...bold });
  body += text(920, 258, "place", { size: 50, ...bold });
  return { width, height, body };
}

/** Two ways out of every room. Source: NFPA home escape planning. */
export function escapePlan(): Diagram {
  const [L, T, R, B] = [40, 110, 1040, 690];
  let body = blueHead;
  body += `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="${LIGHT}"/>`;
  const walls = [
    `M${L} ${T} H${R} V${B} H${L} Z`,
    // hall: y 340 to 460, open to the living room
    `M${L} 340 H700 M${L} 460 H700`,
    `M370 ${T} V340 M700 ${T} V340 M370 460 V${B} M700 460 V${B}`,
  ];
  body += `<path d="${walls.join(" ")}" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="square"/>`;
  const gap = (x: number, y: number, w: number, h: number) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${LIGHT}"/>`;
  // room doors, then the front door
  body += gap(250, 332, 84, 16) + gap(580, 332, 84, 16);
  body += gap(250, 452, 84, 16) + gap(580, 452, 84, 16);
  body += gap(R - 9, 355, 18, 90);
  const window = (x: number, y: number) =>
    `<rect x="${x - 55}" y="${y - 11}" width="110" height="22" fill="#fff" stroke="${INK}" stroke-width="5"/><path d="M${x - 55} ${y} H${x + 55}" stroke="${INK}" stroke-width="4"/>`;
  for (const x of [130, 460, 870]) body += window(x, T);
  for (const x of [130, 460]) body += window(x, B);
  const label = (x: number, y: number, s: string) =>
    text(x, y, s, { size: 46, ...bold });
  body += label(205, 235, "Bedroom") + label(535, 235, "Bedroom");
  body += label(240, 610, "Bath") + label(592, 610, "Kitchen");
  body += label(870, 270, "Living") + label(870, 325, "room");
  // first way: door, hall, front door
  const join = (d: string) =>
    `<path d="${d}" fill="none" stroke="${BLUE}" stroke-width="14" stroke-linejoin="round"/>`;
  body += join("M292 270 V400 M622 270 V400 M292 530 V400 M622 530 V400");
  body += flow("M285 400 H1340", BLUE, false);
  // second way: window, then around the outside
  const out = (d: string) =>
    `<path d="${d}" fill="none" stroke="${ARROW}" stroke-width="14" stroke-linejoin="round" stroke-dasharray="30 20"/>`;
  body += out("M130 190 V30 M460 190 V30 M870 190 V30");
  body += flow("M130 30 H1450 V255", ARROW, true);
  body += out("M130 545 V770 M460 545 V770");
  body += flow("M130 770 H1450 V590", ARROW, true);
  // meeting place: a tree
  body += `<rect x="1434" y="400" width="32" height="90" fill="#8a6238" stroke="${INK}" stroke-width="5"/><circle cx="1450" cy="355" r="78" fill="${DARK}" stroke="${INK}" stroke-width="5"/>`;
  body += text(1450, 542, "Meet here", { size: 46, ...bold });
  // key
  body += join("M60 840 H190");
  body += text(210, 856, "First way out", {
    anchor: "start",
    size: 48,
    ...bold,
  });
  body += out("M700 840 H850");
  body += text(870, 856, "Second way out", {
    anchor: "start",
    size: 48,
    ...bold,
  });
  body += `<path d="M1190 90 V360 M1190 440 V710" stroke="${DARK}" stroke-width="12" stroke-dasharray="4 22" stroke-linecap="round"/>`;
  body += `<path d="M20 805 H1560" stroke="${LINE}" stroke-width="3"/>`;
  return { width: 1580, height: 890, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "incident-command-chart": commandChart,
  "blanket-stretcher-folds": blanketStretcher,
  "two-evacuation-routes": evacuationMap,
  "home-escape-plan": escapePlan,
};
