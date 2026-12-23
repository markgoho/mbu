import { ARROW, INK, arrow, shape, text, type Diagram } from "./draw";

const HALO = `paint-order="stroke" stroke="#fff" stroke-width="12" stroke-linejoin="round"`;
const label = (
  x: number,
  y: number,
  s: string,
  size = 50,
  anchor = "middle",
  fill = INK,
) => text(x, y, s, { size, weight: 700, anchor, fill });
const halo = (
  x: number,
  y: number,
  s: string,
  size = 50,
  anchor = "middle",
  fill = INK,
) => label(x, y, s, size, anchor, fill).replace("<text ", `<text ${HALO} `);
const draw = (d: string, color = INK, w = 6, more = "") =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${more}/>`;
const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  more = "",
) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${more}/>`;
const circle = (x: number, y: number, r: number, fill: string, more = "") =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${more}/>`;
const lead = (x1: number, y1: number, x2: number, y2: number) =>
  draw(`M${x1} ${y1}L${x2} ${y2}`, INK, 5) + circle(x2, y2, 9, INK);
const EDGE = `stroke="${INK}" stroke-width="5"`;
/** The same rocket twice, from the side and looking up from below. */
function fins(): Diagram {
  const rocket = (x: number, tilt: number) => {
    let s = shape(
      `M${x - 46} 260C${x - 44} 170 ${x - 20} 110 ${x} 80C${x + 20} 110 ${x + 44} 170 ${x + 46} 260Z`,
      "#d9583b",
    );
    s += rect(x - 46, 260, 92, 500, "#f3f3ee", EDGE);
    for (const side of [-1, 1])
      s +=
        `<g transform="translate(${x + side * 46} 700) rotate(${side === 1 ? tilt : 0})">` +
        shape(`M0 -110L${side * 110} 20V90L0 60Z`, "#4f7fb0") +
        "</g>";
    // The third fin faces us, edge on.
    s +=
      `<g transform="translate(${x} 700) rotate(${tilt ? -tilt * 0.6 : 0})">` +
      shape("M-8 -110H8V60H-8Z", "#4f7fb0") +
      "</g>";
    return (
      s + shape(`M${x - 26} 760H${x + 26}L${x + 20} 784H${x - 20}Z`, "#4a5358")
    );
  };
  const below = (x: number, turns: number[]) => {
    let s = "";
    for (const t of turns)
      s +=
        `<g transform="translate(${x} 1070) rotate(${t})">` +
        rect(-7, -170, 14, 124, "#4f7fb0", EDGE) +
        "</g>";
    return (
      s + circle(x, 1070, 50, "#f3f3ee", EDGE) + circle(x, 1070, 24, "#4a5358")
    );
  };
  let b =
    label(330, 56, "Straight", 60) +
    label(970, 56, "Crooked", 60) +
    draw("M650 20V1240", "#d9dcd3", 5);
  b += rocket(330, 0) + rocket(970, 22);
  b += below(330, [0, 120, 240]) + below(970, [0, 95, 240]);
  b +=
    halo(330, 880, "seen from below", 48) +
    halo(970, 880, "seen from below", 48);
  b +=
    label(330, 1230, "even: 120° apart", 50) + label(970, 1230, "uneven", 50);
  b +=
    arrow(120, 420, 120, 180, 22) +
    label(120, 480, "flies", 48) +
    label(120, 534, "true", 48);
  b +=
    draw(
      "M1150 470C1240 400 1240 280 1140 220",
      ARROW,
      14,
      `marker-end="url(#head)"`,
    ) +
    label(1190, 530, "spins,", 48) +
    label(1190, 584, "veers", 48);
  return { width: 1300, height: 1260, body: b };
}

/** Simple sections of a capsule and the Space Shuttle orbiter. */
function vehicles(): Diagram {
  let b = label(30, 66, "Capsule", 60, "start");
  // Nose at the top, heat shield under the cabin, service section below it.
  b += rect(330, 420, 260, 210, "#cfd5d8", EDGE);
  b +=
    shape("M330 400H590L530 190H390Z", "#f3f3ee") +
    rect(410, 146, 100, 44, "#7d8d97", EDGE);
  b += shape("M322 400H598C590 440 330 440 322 400Z", "#8b4a2f");
  b += circle(460, 300, 26, "#a9d3ea", EDGE);
  for (const side of [-1, 1]) {
    const x = side === -1 ? 90 : 610;
    b +=
      rect(x, 490, 220, 76, "#3f6ea5", EDGE) +
      draw(
        `M${x + 55} 490V566M${x + 110} 490V566M${x + 165} 490V566M${x} 528H${x + 220}`,
        "#cfe0f2",
        4,
      );
    b += draw(side === -1 ? "M310 528H330" : "M590 528H610", INK, 10);
  }
  b += shape("M420 630H500L524 690H396Z", "#6a757b");
  b += lead(740, 154, 512, 168) + label(756, 170, "docking hatch", 50, "start");
  b += lead(740, 254, 520, 280) + label(756, 270, "crew cabin", 50, "start");
  b += lead(740, 354, 590, 414) + label(756, 370, "heat shield", 50, "start");
  b += lead(880, 470, 800, 510) + label(896, 486, "solar panels", 50, "start");
  b +=
    lead(740, 640, 560, 600) +
    label(756, 656, "service section:", 50, "start") +
    label(756, 712, "power, air, engine", 50, "start");
  b +=
    draw("M20 760H1380", "#d9dcd3", 5) +
    label(30, 836, "Space Shuttle", 60, "start");
  // Side view, nose to the left, bay doors open.
  b += shape("M1010 1020L1130 850H1210L1180 1020Z", "#f3f3ee");
  b += shape(
    "M130 1130C150 1070 230 1030 330 1020H1190V1180H260C190 1180 130 1170 130 1130Z",
    "#f3f3ee",
  );
  b +=
    rect(450, 1020, 540, 90, "#5a656b", EDGE) +
    rect(470, 990, 44, 60, "#7d8d97", EDGE) +
    rect(620, 1040, 300, 52, "#d8b45a", EDGE);
  b +=
    shape("M560 1180L1000 1130H1190V1196H560Z", "#dfe3e5") +
    draw("M150 1170C190 1196 230 1200 300 1200H1190", INK, 18);
  b += draw("M218 1072L262 1050L276 1080L236 1096Z", INK, 5);
  b +=
    shape("M1190 1040L1250 1020V1090L1190 1080Z", "#6a757b") +
    shape("M1190 1110L1250 1092V1170L1190 1160Z", "#6a757b");
  b +=
    lead(200, 950, 300, 1070) +
    label(40, 936, "crew cabin", 50, "start") +
    lead(500, 930, 492, 1000) +
    label(440, 916, "docking port", 50, "start");
  b +=
    lead(850, 950, 800, 1060) +
    label(900, 936, "cargo bay", 50) +
    lead(400, 1290, 420, 1206) +
    label(200, 1340, "heat tiles underneath", 50, "start");
  b +=
    lead(1220, 1290, 1226, 1140) +
    label(1370, 1340, "main engines", 50, "end") +
    lead(860, 1270, 860, 1166) +
    label(860, 1310, "wing", 50);
  return { width: 1400, height: 1370, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "rocket-fins-straight-or-crooked": fins,
  "capsule-and-shuttle-sections": vehicles,
};
