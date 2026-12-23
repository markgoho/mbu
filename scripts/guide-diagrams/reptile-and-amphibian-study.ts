import { INK, type Diagram } from "./draw";
import { big, lead, move, path, stroke } from "./shared/field";

const start = "start";
const FROG = "#8fb35e";
const SHELL = "#7f8a55";

function fieldMarks(): Diagram {
  let b = "";
  b += stroke("M700 30 V1300 M30 660 H1370", "#d9dcd3", 5);
  // a tree frog's front foot: four toes, each with a round pad
  const toe = (d: string, x: number, y: number) =>
    stroke(d, INK, 45) +
    stroke(d, FROG, 35) +
    `<circle cx="${x}" cy="${y}" r="42" fill="#c5d79c" stroke="${INK}" stroke-width="5"/>`;
  b += move(
    340,
    400,
    toe("M0 40 L-170 -30", -176, -34) +
      toe("M0 20 L-90 -200", -94, -206) +
      toe("M0 20 L64 -220", 66, -226) +
      toe("M0 40 L176 -80", 180, -84) +
      stroke("M0 30 V96", INK, 88) +
      stroke("M0 30 V102", FROG, 78),
  );
  b += big(130, 90, "Toe pad") + lead([150, 106], [236, 186]);
  b += big(350, 625, "Tree frog foot", "middle", 54);
  // turtle: 5 vertebral scutes, 4 costal scutes a side, small ones round the rim
  const sx = 1040;
  const sy = 320;
  b += `<ellipse cx="${sx}" cy="${sy}" rx="190" ry="235" fill="${SHELL}" stroke="${INK}" stroke-width="7"/>`;
  const at = (a: number, f: number) =>
    `${(sx + 190 * f * Math.sin(a)).toFixed(0)} ${(sy - 235 * f * Math.cos(a)).toFixed(0)}`;
  let lines = `M${Array.from({ length: 41 }, (_, i) => at((i / 40) * 2 * Math.PI, 0.8)).join("L")}Z`;
  for (let i = 0; i < 24; i++)
    lines += `M${at(((i + 0.5) / 24) * 2 * Math.PI, 0.8)}L${at(((i + 0.5) / 24) * 2 * Math.PI, 1)}`;
  const ys = [-188, -112, -38, 38, 112, 188];
  const pinch = (i: number) => (i === 0 || i === 5 ? 38 : 40);
  for (let i = 0; i < 5; i++) {
    const [y0, y1] = [ys[i]!, ys[i + 1]!];
    const m = (y0 + y1) / 2;
    for (const s of [-1, 1])
      lines += `M${sx + s * pinch(i)} ${sy + y0}L${sx + s * 66} ${sy + m}L${sx + s * pinch(i + 1)} ${sy + y1}`;
    if (i) lines += `M${sx - 40} ${sy + y0}H${sx + 40}`;
  }
  // seams between the side scutes run from the middle of the inner vertebral scutes
  for (const i of [1, 2, 3]) {
    const m = (ys[i]! + ys[i + 1]!) / 2;
    const y = m * 1.12;
    const x = 152 * Math.sqrt(1 - (y / 188) ** 2);
    for (const s of [-1, 1])
      lines += `M${sx + s * 66} ${sy + m}L${sx + s * x} ${sy + y}`;
  }
  b += stroke(lines, "#3f4629", 6);
  b += `<circle cx="${sx}" cy="${sy - 262}" r="0"/>`;
  b += big(800, 90, "Scute") + lead([810, 106], [956, 284]);
  b += big(1040, 625, "Turtle shell plates", "middle", 54);
  // three snake patterns
  const snake = (y: number, marks: string, name: string) => {
    const d = `M60 ${y} H440`;
    return (
      stroke(d, INK, 82) +
      stroke(d, "#cdb98d", 70) +
      marks +
      big(500, y + 17, name, start, 48)
    );
  };
  b += snake(
    790,
    stroke("M60 772 H440 M60 808 H440", "#4e6b3a", 12),
    "Stripes",
  );
  b += snake(
    930,
    [90, 170, 250, 330, 410]
      .map(x =>
        stroke(`M${x} 899 V961`, "#7a3f2a", 28, `style="stroke-linecap:butt"`),
      )
      .join(""),
    "Bands",
  );
  b += snake(
    1070,
    [100, 185, 270, 355, 435]
      .map(
        x =>
          `<ellipse cx="${x}" cy="1060" rx="27" ry="19" fill="#7a5a33" stroke="${INK}" stroke-width="3"/>`,
      )
      .join(""),
    "Blotches",
  );
  b += big(350, 1240, "Snake patterns", "middle", 54);
  // salamander from the side, with upright grooves between the legs
  const leg = (d: string) => stroke(d, INK, 29) + stroke(d, "#3f4250", 20);
  b += leg("M900 960 L870 1040 L840 1044 M1110 960 L1140 1040 L1112 1046");
  b += path(
    "M770 930 C772 890 830 876 868 898 C940 876 1060 880 1130 904 C1230 930 1300 900 1352 830 C1340 950 1240 1000 1130 978 C1050 1000 950 1000 872 972 C820 984 770 970 770 930 Z",
    "#3f4250",
  );
  for (let i = 0; i < 9; i++) {
    const x = 922 + i * 21;
    b += stroke(`M${x} 928 Q${x + 5} 952 ${x} 978`, "#a4a9bd", 5);
  }
  for (const [x, y] of [
    [838, 902],
    [892, 906],
    [945, 899],
    [1000, 896],
    [1058, 900],
    [1112, 912],
    [1165, 926],
    [1226, 922],
    [1284, 894],
  ] as const)
    b += `<circle cx="${x}" cy="${y}" r="13" fill="#f0c64a" stroke="${INK}" stroke-width="3"/>`;
  b += `<circle cx="808" cy="914" r="9" fill="#fff"/><circle cx="808" cy="914" r="5" fill="${INK}"/>`;
  b += big(960, 770, "Round spots") + lead([960, 788], [1000, 892]);
  b += big(1060, 1130, "Grooves on the side") + lead([1040, 1084], [1006, 966]);
  b += big(1040, 1240, "Spotted salamander", "middle", 54);
  return { width: 1400, height: 1310, body: b };
}

/** Arrows run from the food to the animal that eats it. */
function wetlandWeb(): Diagram {
  const W = 330;
  const H = 104;
  const boxes: Record<string, [number, number, string, string]> = {
    plants: [390, 1150, "Algae, plants", "#cfe0ae"],
    tadpoles: [210, 930, "Tadpoles", "#a9d3c2"],
    insects: [760, 930, "Insects", "#f3e2ad"],
    salamanders: [1030, 690, "Salamanders", "#a9d3c2"],
    frogs: [600, 690, "Frogs", "#a9d3c2"],
    turtles: [185, 540, "Turtles", "#d7c592"],
    snakes: [760, 420, "Water snakes", "#d7c592"],
    raccoon: [250, 170, "Raccoons", "#e3dcd3"],
    heron: [880, 170, "Herons", "#e3dcd3"],
  };
  const eaten: [string, string, number?, number?][] = [
    ["plants", "tadpoles"],
    ["plants", "insects"],
    ["insects", "frogs"],
    ["insects", "salamanders"],
    ["tadpoles", "turtles"],
    ["frogs", "snakes"],
    ["salamanders", "snakes"],
    ["frogs", "raccoon"],
    ["snakes", "heron"],
    ["turtles", "raccoon"],
    ["salamanders", "heron", 120, 110],
  ];
  let b = "";
  for (const [from, to, dx = 0, ex = 0] of eaten) {
    const [ax, ay] = boxes[from]!;
    const [bx, by] = boxes[to]!;
    const x1 = ax + dx;
    const x2 = bx + ex;
    const y1 = ay - H / 2;
    const y2 = by + H / 2 + 18;
    const t = 0.18;
    b += `<line x1="${x1 + (x2 - x1) * (dx ? 0 : t)}" y1="${y1}" x2="${x2 - (x2 - x1) * (ex ? 0 : t)}" y2="${y2}" stroke="#b4472e" stroke-width="11" marker-end="url(#head)"/>`;
  }
  for (const [x, y, name, fill] of Object.values(boxes))
    b += `<rect x="${x - W / 2}" y="${y - H / 2}" width="${W}" height="${H}" rx="18" fill="${fill}" stroke="${INK}" stroke-width="5"/>${big(x, y + 17, name, "middle", 48)}`;
  return { width: 1240, height: 1240, body: b };
}

/** A length of snake, cut away on the side. Sources: National Zoo; PMC7391877. */
function snakeCutaway(): Diagram {
  const W = 1400;
  let b = path(`M0 698 H${W} V860 H0 Z`, "#c9ab7e");
  b += path("M0 240 H1400 V690 H0 Z", "#f0d9c4", 0);
  b +=
    stroke("M0 240 H1400", INK, 14) +
    stroke("M0 236 H1400", "#6f8f55", 40) +
    stroke("M0 214 H1400 M0 258 H1400", INK, 6);
  // belly plates: each overlaps the next one toward the tail
  for (let x = 1390; x > -90; x -= 104)
    b += path(
      `M${x} 640 L${x + 118} 640 Q${x + 122} 684 ${x + 92} 690 L${x - 12} 706 Q${x - 6} 670 ${x} 640 Z`,
      "#e6e0c4",
    );
  // muscle from each rib to the plates
  for (let x = 40; x < 1420; x += 104)
    b += path(
      `M${x + 18} 470 L${x + 40} 474 L${x - 44} 640 L${x - 80} 640 Z`,
      "#c96a58",
      4,
    );
  // ribs curve down from the backbone
  for (let x = 40; x < 1420; x += 104)
    b +=
      stroke(`M${x} 350 C${x + 62} 390 ${x + 60} 480 ${x + 8} 560`, INK, 25) +
      stroke(
        `M${x} 350 C${x + 62} 390 ${x + 60} 480 ${x + 8} 560`,
        "#f7f0da",
        16,
      );
  for (let x = -12; x < 1420; x += 104)
    b += path(
      `M${x} 322 H${x + 92} L${x + 84} 372 H${x + 8} Z M${x + 30} 322 L${x + 40} 292 H${x + 62} L${x + 66} 322 Z`,
      "#f7f0da",
    );
  b += `<path d="M960 90 H1230" stroke="#b4472e" stroke-width="24" marker-end="url(#head)"/>`;
  b += big(700, 108, "Snake moves this way", "middle", 50);
  const tag = (x: number, y: number, s: string) => {
    const w = s.length * 27 + 50;
    return `<rect x="${x - w / 2}" y="${y - 52}" width="${w}" height="74" rx="12" fill="#fff" stroke="${INK}" stroke-width="4"/>${big(x, y, s, "middle", 48)}`;
  };
  b +=
    lead([170, 850], [150, 672]) +
    lead([540, 850], [527, 574]) +
    lead([830, 850], [812, 500]) +
    lead([1190, 850], [1158, 348]);
  b +=
    tag(190, 890, "Belly plates") +
    tag(555, 890, "Muscles") +
    tag(840, 890, "Ribs") +
    tag(1190, 890, "Backbone");
  return { width: W, height: 940, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "herp-field-marks": fieldMarks,
  "wetland-who-eats-whom": wetlandWeb,
  "snake-ribs-and-plates": snakeCutaway,
};
