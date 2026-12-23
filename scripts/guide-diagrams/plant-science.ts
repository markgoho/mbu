import { INK, type Diagram } from "./draw";
import {
  big,
  lead,
  LEAF,
  leaf,
  move,
  path,
  SOIL,
  stroke,
} from "./shared/field";

const start = "start";
const PETAL = "#e7a3b4";
const GREEN = "#8fb35e";

/** The whole plant, then its flower cut in half. */
function flowerParts(): Diagram {
  let b =
    path("M20 1080 H470 V1370 H20 Z", SOIL, 0) +
    stroke("M20 1080 H470", INK, 5);
  const root =
    "M240 1080 C236 1160 250 1240 240 1340 M240 1110 C200 1150 160 1160 120 1210 M242 1120 C290 1160 330 1170 370 1220 M242 1190 C210 1230 180 1250 160 1300 M244 1200 C280 1240 310 1260 330 1310";
  b += stroke(root, "#6b4a30", 17) + stroke(root, "#f0e2c4", 9);
  b += stroke("M240 1084 V330", INK, 27) + stroke("M240 1084 V330", GREEN, 18);
  b +=
    move(248, 940, leaf("smooth", 210), 1, 58) +
    move(232, 850, leaf("smooth", 210), 1, -58) +
    move(248, 740, leaf("smooth", 180), 1, 58);
  // a fruit where an older flower was
  b +=
    stroke("M234 640 L150 560", INK, 19) +
    stroke("M234 640 L150 560", GREEN, 11);
  b += path(
    "M150 566 C84 560 64 480 110 440 C130 424 168 424 188 446 C226 490 210 562 150 566 Z",
    "#cf5f45",
  );
  for (const [x, y] of [
    [128, 478],
    [162, 474],
    [122, 516],
    [166, 516],
  ] as const)
    b += `<ellipse cx="${x}" cy="${y}" rx="8" ry="13" fill="#f4e6b8" stroke="${INK}" stroke-width="3"/>`;
  for (const a of [0, 72, 144, 216, 288])
    b += move(
      240,
      270,
      path("M0 0 C-60 -30 -50 -110 0 -120 C50 -110 60 -30 0 0 Z", PETAL),
      1,
      a,
    );
  b += `<circle cx="240" cy="270" r="24" fill="#e9b949" stroke="${INK}" stroke-width="5"/>`;
  b += stroke("M590 40 V1360", "#d9dcd3", 5);
  // the flower in section
  const x = 970;
  b +=
    stroke(`M${x} 1330 V1050`, INK, 45) + stroke(`M${x} 1330 V1050`, GREEN, 35);
  for (const s of [-1, 1]) {
    b += path(
      `M${x + s * 60} 990 C${x + s * 230} 960 ${x + s * 350} 760 ${x + s * 330} 480 C${x + s * 240} 420 ${x + s * 130} 640 ${x + s * 50} 960 Z`,
      PETAL,
    );
    b += path(
      `M${x + s * 40} 1040 C${x + s * 150} 1040 ${x + s * 250} 980 ${x + s * 290} 890 C${x + s * 190} 900 ${x + s * 100} 950 ${x + s * 40} 1000 Z`,
      LEAF,
    );
  }
  b += path(
    `M${x - 84} 960 Q${x - 70} 1064 ${x - 20} 1072 H${x + 20} Q${x + 70} 1064 ${x + 84} 960 Z`,
    GREEN,
  );
  for (const s of [-1, 1]) {
    const f = `M${x + s * 66} 975 C${x + s * 100} 820 ${x + s * 120} 700 ${x + s * 128} 590`;
    b += stroke(f, INK, 17) + stroke(f, "#f1efd8", 9);
    b += `<ellipse cx="${x + s * 130}" cy="562" rx="24" ry="44" fill="#e9b949" stroke="${INK}" stroke-width="5"/>`;
  }
  b += path(
    `M${x - 16} 460 H${x + 16} L${x + 20} 760 C${x + 84} 800 ${x + 84} 960 ${x + 40} 1010 H${x - 40} C${x - 84} 960 ${x - 84} 800 ${x - 20} 760 Z`,
    "#b9d38c",
  );
  b += path(
    `M${x - 46} 452 Q${x} 408 ${x + 46} 452 Q${x + 30} 480 ${x} 476 Q${x - 30} 480 ${x - 46} 452 Z`,
    "#d8c25e",
  );
  for (const [dx, y] of [
    [-24, 850],
    [24, 850],
    [-24, 900],
    [24, 900],
    [-20, 950],
    [20, 950],
  ] as const)
    b += `<ellipse cx="${x + dx}" cy="${y}" rx="14" ry="18" fill="#fff" stroke="${INK}" stroke-width="4"/>`;
  b += big(420, 120, "Flower", "middle", 48) + lead([390, 136], [300, 210]);
  b += big(40, 400, "Fruit", start, 48) + lead([130, 414], [146, 446]);
  b += big(500, 590, "Leaf", "end", 48) + lead([440, 606], [350, 690]);
  b += big(440, 1010, "Stem", "middle", 48) + lead([376, 998], [246, 1010]);
  b += big(390, 1335, "Roots", "middle", 48) + lead([330, 1300], [282, 1244]);
  // stigma, style and ovary make the pistil; anther and filament the stamen
  b += big(x, 340, "Stigma", "middle", 48) + lead([x, 356], [x, 436]);
  b += big(1390, 690, "Style", start, 48) + lead([1378, 684], [x + 6, 680]);
  b += big(1390, 950, "Ovary", start, 48) + lead([1378, 934], [x + 48, 912]);
  b += big(1390, 850, "Ovule", start, 48) + lead([1378, 838], [x + 24, 848]);
  b += big(1390, 1080, "Sepal", start, 48) + lead([1378, 1064], [x + 236, 926]);
  b += big(1390, 460, "Petal", start, 48) + lead([1378, 450], [x + 300, 520]);
  b += big(620, 300, "Anther", start, 48) + lead([710, 316], [x - 134, 540]);
  b += big(620, 1180, "Filament", start, 48) + lead([730, 1136], [x - 92, 850]);
  b += big(x, 90, "Stigma, style, ovary: the pistil", "middle", 48);
  b += big(x, 160, "Anther, filament: the stamen", "middle", 48);
  return { width: 1560, height: 1390, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "flower-in-section": flowerParts,
};
