import { INK, type Diagram } from "./draw";
import { big, lead, move, path, stroke } from "./shared/field";

const STOMACH = "#e3a08c";
const VAT = "#c9b46a";
const GUT = "#efc9bb";
const start = "start";

const tube = (d: string, w = 26, fill = GUT) =>
  stroke(d, INK, w + 9) + stroke(d, fill, w);
/** A coil of small intestine about 230 wide. */
const coil = (x: number, y: number) =>
  tube(
    `M${x} ${y} H${x + 40} C${x + 76} ${y} ${x + 60} ${y - 80} ${x + 90} ${y - 80} C${x + 124} ${y - 80} ${x + 96} ${y + 80} ${x + 130} ${y + 80} C${x + 164} ${y + 80} ${x + 136} ${y - 80} ${x + 170} ${y - 80} C${x + 200} ${y - 80} ${x + 184} ${y} ${x + 220} ${y} H${x + 260}`,
    24,
  );

/** Each gut laid out in a line, mouth at the left. Not to one scale. */
function fourGuts(): Diagram {
  let b = "";
  const row = (y: number, name: string, body: string) => {
    b += big(40, y - 180, name, start, 56) + move(0, y, body);
    if (y > 400) b += stroke(`M40 ${y - 270} H1400`, "#d9dcd3", 5);
  };
  const colon = (x: number, w = 52) => tube(`M${x} 0 H1390`, w);
  row(
    310,
    "Cow: four compartments",
    tube("M40 -40 H300") +
      path(
        "M250 -60 C300 -150 560 -150 590 -20 C610 100 500 150 400 146 C280 142 220 40 250 -60 Z",
        VAT,
      ) +
      `<circle cx="590" cy="66" r="52" fill="${VAT}" stroke="${INK}" stroke-width="5"/>` +
      `<circle cx="690" cy="34" r="60" fill="${STOMACH}" stroke="${INK}" stroke-width="5"/>` +
      path(
        "M744 20 C810 -30 910 -20 926 30 C930 90 830 120 760 80 Z",
        STOMACH,
      ) +
      tube("M912 40 H950") +
      move(0, 40, coil(930, 0)) +
      tube("M1180 40 H1390", 40) +
      path("M1200 50 C1190 110 1230 130 1250 100 L1254 50 Z", GUT) +
      big(400, 20, "Rumen", "middle", 48) +
      big(430, 205, "Reticulum", "middle", 46) +
      lead([470, 164], [580, 76]) +
      big(690, 205, "Omasum", "middle", 46) +
      lead([690, 162], [690, 50]) +
      big(940, 205, "Abomasum", "middle", 46) +
      lead([900, 162], [850, 60]),
  );
  row(
    810,
    "Horse: big cecum and colon",
    tube("M40 0 H300") +
      path(
        "M280 -10 C300 -74 400 -70 410 -6 C414 60 320 80 290 40 Z",
        STOMACH,
      ) +
      tube("M400 0 H450") +
      coil(440, 0) +
      path(
        "M690 -36 C760 -50 800 -20 800 20 C800 110 780 170 740 170 C700 170 690 90 680 30 Z",
        VAT,
      ) +
      tube("M790 0 H1230 C1290 0 1290 96 1230 96 H960", 72, VAT) +
      tube("M960 100 C880 100 880 180 960 180 H1390", 30) +
      big(290, 160, "Small stomach", "middle", 46) +
      lead([330, 116], [350, 20]) +
      big(660, 205, "Cecum", "middle", 46) +
      lead([690, 164], [736, 110]) +
      big(1050, 16, "Large colon", "middle", 46),
  );
  row(
    1310,
    "Pig: one simple stomach",
    tube("M40 0 H320") +
      path(
        "M290 -40 C320 -110 480 -110 500 -10 C500 70 360 100 310 50 Z",
        STOMACH,
      ) +
      tube("M490 0 H560") +
      coil(550, 0) +
      path("M800 10 C790 70 830 84 850 56 L852 10 Z", GUT) +
      colon(800, 48) +
      big(400, 160, "Stomach", "middle", 46) +
      lead([400, 116], [400, 20]) +
      big(690, 170, "Small intestine", "middle", 46) +
      lead([680, 126], [680, 60]) +
      big(1130, 120, "Large intestine", "middle", 46) +
      lead([1130, 76], [1130, 10]),
  );
  row(
    1810,
    "Chicken: crop and gizzard",
    tube("M40 0 H560", 22) +
      path("M180 4 C150 90 180 130 230 130 C286 130 306 90 280 4 Z", GUT) +
      path(
        "M410 -30 C440 -50 500 -50 520 -26 V26 C500 50 440 50 410 30 Z",
        STOMACH,
      ) +
      path(
        "M540 -20 C560 -80 700 -80 710 0 C704 80 566 84 540 24 Z",
        "#b9705f",
      ) +
      tube("M700 0 H750", 22) +
      coil(740, 0) +
      tube("M1010 0 H1240", 34) +
      tube(
        "M1030 -16 C1060 -80 1130 -90 1190 -84 M1030 16 C1060 80 1130 90 1190 84",
        22,
        VAT,
      ) +
      path(
        "M1230 -40 C1280 -50 1330 -30 1330 0 C1330 30 1280 50 1230 40 Z",
        GUT,
      ) +
      big(230, 200, "Crop", "middle", 46) +
      lead([230, 156], [230, 90]) +
      big(500, 260, "Proventriculus", "middle", 46) +
      lead([470, 216], [464, 10]) +
      big(660, 170, "Gizzard", "middle", 46) +
      lead([640, 126], [630, 20]) +
      big(1070, 200, "Two ceca", "middle", 46) +
      lead([1090, 156], [1120, 84]) +
      big(1300, 130, "Cloaca", "middle", 46) +
      lead([1300, 88], [1284, 14]),
  );
  return { width: 1440, height: 2110, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "four-guts-compared": fourGuts,
};
