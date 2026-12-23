import { ARROW, INK, line, MARK, text, type Diagram } from "./draw";

const YELLOW = "#f7d117";
const RED = "#e23b3b";
const BLUE = "#3f9fdc";
const BLACK = "#1d1d1b";
const WHITE = "#ffffff";

function rings(
  cx: number,
  cy: number,
  radius: number,
  colors: string[],
): string {
  // colors run from the outside in
  return colors
    .map((fill, i) => {
      const r = (radius * (colors.length - i)) / colors.length;
      return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" stroke="${fill === BLACK ? "#fff" : INK}" stroke-width="2"/>`;
    })
    .join("");
}

/** Scores in the rings, from the center out, along the right-hand radius. */
function scores(
  cx: number,
  cy: number,
  radius: number,
  values: string[],
  dark: (i: number) => boolean,
  size = 30,
): string {
  const step = radius / values.length;
  return values
    .map((v, i) =>
      text(i === 0 ? cx : cx + step * (i + 0.5), cy + size * 0.36, v, {
        size,
        weight: 700,
        fill: dark(i) ? "#fff" : INK,
      }),
    )
    .join("");
}

function arrowParts(): Diagram {
  const y = 330;
  let body = "";
  body += `<rect x="230" y="${y - 9}" width="1130" height="18" fill="#b98d57" stroke="${INK}" stroke-width="3"/>`;
  // target point, on the left
  body += `<path d="M230 ${y - 11} L170 ${y - 11} Q135 ${y - 9} 112 ${y} Q135 ${y + 9} 170 ${y + 11} L230 ${y + 11} Z" fill="#aab2b5" stroke="${INK}" stroke-width="3"/>`;
  // crest
  for (const [x, fill] of [
    [1010, RED],
    [1032, YELLOW],
    [1054, RED],
  ] as const)
    body += `<rect x="${x}" y="${y - 9}" width="22" height="18" fill="${fill}" stroke="${INK}" stroke-width="2"/>`;
  // vanes: one index vane up, one of the matching pair down
  body += `<path d="M1130 ${y - 9} Q1180 ${y - 78} 1290 ${y - 80} L1318 ${y - 9} Z" fill="${MARK}" stroke="${INK}" stroke-width="3"/>`;
  body += `<path d="M1130 ${y + 9} Q1180 ${y + 70} 1290 ${y + 72} L1318 ${y + 9} Z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>`;
  body += `<path d="M1138 ${y + 3} Q1190 ${y + 30} 1290 ${y + 32} L1318 ${y + 3} Z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>`;
  // nock with its slot
  body += `<path d="M1360 ${y - 10} L1440 ${y - 15} L1440 ${y - 5} L1408 ${y - 4} L1408 ${y + 4} L1440 ${y + 5} L1440 ${y + 15} L1360 ${y + 10} Z" fill="${RED}" stroke="${INK}" stroke-width="3"/>`;
  const label = (x: number, ly: number, tx: number, ty: number, s: string) => {
    body += line(x, ly < y ? ly + 20 : ly - 58, tx, ty);
    body += text(x, ly, s, { size: 60, weight: 700 });
  };
  label(170, 160, 170, y - 14, "Point");
  label(620, 160, 620, y - 12, "Shaft");
  label(1120, 160, 1225, y - 76, "Index fletching");
  label(980, 540, 1043, y + 12, "Crest");
  label(1290, 540, 1262, y + 74, "Fletching");
  label(1500, 160, 1425, y - 18, "Nock");
  return { width: 1600, height: 600, body };
}

function worldArcheryFace(): Diagram {
  const [cx, cy, r] = [450, 450, 425];
  const body =
    rings(cx, cy, r, [
      WHITE,
      WHITE,
      BLACK,
      BLACK,
      BLUE,
      BLUE,
      RED,
      RED,
      YELLOW,
      YELLOW,
    ]) +
    scores(
      cx,
      cy,
      r,
      ["10", "9", "8", "7", "6", "5", "4", "3", "2", "1"],
      i => i === 6 || i === 7,
      36,
    );
  return { width: 900, height: 900, body };
}

function nfaaFaces(): Diagram {
  const [cy, r] = [480, 360];
  const [a, b] = [400, 1200] as const;
  let body = text(a, 75, "Field", { size: 64, weight: 700 });
  body += rings(a, cy, r, [BLACK, BLACK, WHITE, WHITE, BLACK]);
  body += `<circle cx="${a}" cy="${cy}" r="${r / 10}" fill="none" stroke="#fff" stroke-width="2"/>`;
  body += scores(
    a,
    cy,
    r,
    ["5", "4", "4", "3", "3"],
    i => i === 0 || i > 2,
    58,
  );
  body += text(b, 75, "Blue indoor", { size: 64, weight: 700 });
  body += rings(b, cy, r, [BLUE, BLUE, BLUE, BLUE, WHITE]);
  body += `<circle cx="${b}" cy="${cy}" r="${r / 10}" fill="none" stroke="${INK}" stroke-width="2"/>`;
  body += scores(b, cy, r, ["5", "4", "3", "2", "1"], () => false, 58);
  return { width: 1600, height: 870, body };
}

function rangeLayout(): Diagram {
  const X = 300;
  const W = 760;
  let body = `<rect x="60" y="30" width="1240" height="1010" fill="#e6ebd9"/>`;
  body += `<rect x="60" y="30" width="1240" height="150" fill="#b9a37c"/>`;
  body += text(680, 122, "Backstop", { size: 56, weight: 700 });
  for (const side of [60, 1080]) {
    body += `<rect x="${side}" y="180" width="220" height="860" fill="#efe2b4"/>`;
    body += text(side + 110, 540, "Safety", { size: 56, weight: 700 });
    body += text(side + 110, 604, "zone", { size: 56, weight: 700 });
  }
  const lanes = [420, 595, 765, 940];
  for (const x of lanes) {
    body += rings(x, 245, 44, [WHITE, BLACK, BLUE, RED, YELLOW]);
    body += `<line x1="${x}" y1="690" x2="${x}" y2="318" stroke="${ARROW}" stroke-width="5" stroke-dasharray="14 12" marker-end="url(#head)"/>`;
    body += `<ellipse cx="${x}" cy="760" rx="34" ry="19" fill="#8a7a55" stroke="${INK}" stroke-width="3"/><circle cx="${x}" cy="760" r="15" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  }
  const rule = (y: number, name: string) => {
    body += `<line x1="${X}" x2="${X + W}" y1="${y}" y2="${y}" stroke="#fff" stroke-width="10"/><line x1="${X}" x2="${X + W}" y1="${y}" y2="${y}" stroke="${INK}" stroke-width="3"/>`;
    body += line(X + W, y, 1330, y, `stroke-dasharray="6 8"`);
    body += text(1345, y + 18, name, {
      anchor: "start",
      size: 56,
      weight: 700,
    });
  };
  rule(345, "Target line");
  rule(760, "Shooting line");
  rule(930, "Waiting line");
  for (const x of [560, 680, 800])
    body += `<circle cx="${x}" cy="985" r="17" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  return { width: 1720, height: 1070, body };
}

function bowTypes(): Diagram {
  let body = "";
  const limb = (d: string, width: number, fill = "#b98d57") =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${width + 6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${fill}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const string = (d: string) =>
    `<path d="${d}" fill="none" stroke="${INK}" stroke-width="4"/>`;
  // Longbow: one smooth curve, tips straight.
  body += string("M330 90 L330 750");
  body += limb("M330 90 Q190 420 330 750", 18);
  body += `<rect x="246" y="370" width="30" height="100" rx="10" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  // Recurve: the tips bend back, away from the archer.
  body += string("M860 128 L860 712");
  body += limb(
    "M812 78 Q836 92 854 128 Q868 170 800 270 Q752 345 750 420 Q752 495 800 570 Q868 670 854 712 Q836 748 812 762",
    18,
  );
  body += `<path d="M744 320 Q722 420 744 520 L776 520 Q762 470 780 440 L780 400 Q762 370 776 320 Z" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  // Compound: rigid riser, short limbs, a cam at each end, cables.
  body += `<path d="M1262 220 Q1200 420 1262 620" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/>`;
  body +=
    limb("M1262 216 L1362 150", 16, "#7d868a") +
    limb("M1262 624 L1362 690", 16, "#7d868a");
  body += string("M1404 150 L1404 690") + string("M1346 172 L1376 668");
  body += string("M1376 172 L1346 668");
  for (const cy of [150, 690])
    body += `<ellipse cx="1366" cy="${cy}" rx="40" ry="46" fill="#aab2b5" stroke="${INK}" stroke-width="4"/><circle cx="1362" cy="${cy}" r="9" fill="${INK}"/>`;
  body += `<rect x="1210" y="385" width="42" height="90" rx="12" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  const label = (x: number, name: string) => {
    body += text(x, 840, name, { size: 58, weight: 700 });
  };
  label(280, "Longbow");
  label(800, "Recurve bow");
  label(1320, "Compound bow");
  body += text(1470, 70, "Cam", { size: 54, weight: 600 });
  body += line(1430, 90, 1392, 116);
  return { width: 1600, height: 880, body };
}

/** Seen from above. */
function pullingArrows(): Diagram {
  let body = "";
  body += `<rect x="1180" y="120" width="130" height="600" fill="#d8bd7a" stroke="${INK}" stroke-width="3"/>`;
  body += `<rect x="1168" y="160" width="12" height="520" fill="#fff" stroke="${INK}" stroke-width="3"/>`;
  body += text(1245, 785, "Target", { size: 54, weight: 700 });
  // the arrow, point buried in the target
  body += `<line x1="720" x2="1168" y1="420" y2="420" stroke="${INK}" stroke-width="16"/><line x1="722" x2="1168" y1="420" y2="420" stroke="#b98d57" stroke-width="10"/>`;
  body += `<path d="M740 412 L860 412 L830 378 L752 378 Z" fill="${MARK}" stroke="${INK}" stroke-width="3"/><path d="M740 428 L860 428 L830 462 L752 462 Z" fill="${BLUE}" stroke="${INK}" stroke-width="3"/>`;
  body += `<line x1="660" x2="560" y1="420" y2="420" stroke="${ARROW}" stroke-width="12" marker-end="url(#head)"/>`;
  body += text(530, 350, "Pull straight", { size: 54, weight: 700 });
  // the archer stands to the side: shoulders, head, two arms
  const skin = "#8a5a3c";
  body += `<path d="M1000 250 Q1040 330 1085 408" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M1000 250 Q1040 330 1085 408" fill="none" stroke="#c9b48a" stroke-width="33" stroke-linecap="round"/>`;
  body += `<path d="M1090 215 Q1140 260 1150 330" fill="none" stroke="${INK}" stroke-width="40" stroke-linecap="round"/><path d="M1090 215 Q1140 260 1150 330" fill="none" stroke="#c9b48a" stroke-width="33" stroke-linecap="round"/>`;
  body += `<ellipse cx="1040" cy="215" rx="92" ry="44" fill="#c9b48a" stroke="${INK}" stroke-width="3"/><circle cx="1040" cy="215" r="36" fill="#3b2a1e" stroke="${INK}" stroke-width="3"/>`;
  body += `<ellipse cx="1155" cy="345" rx="12" ry="30" fill="${skin}" stroke="${INK}" stroke-width="3"/>`;
  body += `<ellipse cx="1090" cy="420" rx="24" ry="20" fill="${skin}" stroke="${INK}" stroke-width="3"/>`;
  body += text(1465, 270, "Palm flat", { size: 54, weight: 700 });
  body += line(1340, 262, 1172, 338);
  body += text(1130, 590, "Grip close to target", {
    size: 54,
    weight: 700,
    anchor: "end",
  });
  body += line(1000, 542, 1082, 444);
  body += text(1090, 90, "Stand to the side", {
    size: 54,
    weight: 700,
    anchor: "end",
  });
  body += line(960, 108, 1010, 172);
  // everyone else
  body += `<line x1="330" x2="330" y1="120" y2="720" stroke="${INK}" stroke-width="3"/>`;
  body += text(330, 90, "Target line", { size: 54, weight: 700 });
  for (const y of [300, 420, 540])
    body += `<ellipse cx="250" cy="${y}" rx="28" ry="52" fill="#c9b48a" stroke="${INK}" stroke-width="3"/><circle cx="250" cy="${y}" r="26" fill="#5a4632" stroke="${INK}" stroke-width="3"/>`;
  body += text(250, 785, "Others wait", { size: 54, weight: 700 });
  return { width: 1600, height: 840, body };
}

export const diagrams: Record<string, () => Diagram> = {
  "pulling-arrows-from-above": pullingArrows,
  "arrow-parts-labeled": arrowParts,
  "world-archery-target-face": worldArcheryFace,
  "nfaa-target-faces": nfaaFaces,
  "archery-range-layout": rangeLayout,
  "bow-types-drawn": bowTypes,
};
