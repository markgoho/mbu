import { INK, type Diagram } from "./draw";
import { big, lead, move, path, stroke } from "./shared/field";

const COAT = "#d9b27c";
const EAR = "#a97a48";
const TIE = "#2b6cb0";
const PAD = "#f7f3e6";
const start = "start";

const strip = (d: string) => stroke(d, INK, 32) + stroke(d, "#8fbbe8", 23);
const knot = (x: number, y: number) =>
  `<rect x="${x - 22}" y="${y - 18}" width="44" height="36" rx="12" fill="${TIE}" stroke="${INK}" stroke-width="5"/>`;

/** A dog's head seen from the side, facing right. */
const head = (ear: string) =>
  path(
    "M-150 330 C-170 200 -190 90 -160 0 C-140 -90 -60 -130 20 -110 C60 -100 84 -72 100 -44 C150 -46 210 -36 262 -28 C292 -24 300 0 290 20 C286 44 270 56 250 60 C200 84 130 92 70 96 C40 130 40 230 60 330 Z",
    COAT,
    6,
  ) +
  path(
    "M250 -30 C290 -34 306 -14 298 8 C280 16 256 4 250 -30 Z",
    "#3a332c",
    4,
  ) +
  stroke("M288 26 C230 50 160 52 118 44", INK, 6) +
  `<circle cx="66" cy="-46" r="12" fill="${INK}"/>` +
  ear;
const ear = path(
  "M-60 -92 C-110 -80 -140 0 -120 80 C-108 124 -60 120 -46 70 C-36 20 -20 -40 -60 -92 Z",
  EAR,
);

/** Loop, cross under the jaw, tie behind the ears. The nostrils stay clear. */
function muzzle(): Diagram {
  const loop = strip("M168 -40 C148 -8 146 44 164 80");
  let b = "";
  const panel = (
    y: number,
    n: string,
    one: string,
    two: string,
    body: string,
  ) =>
    move(280, y, body) +
    big(640, y - 40, n, start, 90) +
    big(720, y - 50, one, start, 54) +
    big(720, y + 16, two, start, 54);
  b += panel(
    170,
    "1",
    "Loop halfway down",
    "the muzzle; pull snug",
    head(ear) +
      loop +
      strip("M170 -46 L120 -120 M176 -46 L250 -118") +
      knot(172, -48),
  );
  b += panel(
    680,
    "2",
    "Bring the ends down;",
    "knot under the jaw",
    head(ear) +
      loop +
      strip("M160 86 L110 176 M168 86 L216 172") +
      knot(162, 90),
  );
  b += panel(
    1190,
    "3",
    "Tie in a bow",
    "behind the ears",
    head("") +
      loop +
      strip("M152 88 C70 96 -40 60 -150 -6") +
      ear +
      strip(
        "M-168 -14 C-230 -70 -262 -30 -180 -8 M-172 0 C-236 20 -240 70 -176 8 M-180 0 L-236 100",
      ) +
      knot(162, 90) +
      knot(-172, -4),
  );
  b +=
    stroke("M30 505 H1330 M30 1015 H1330", "#fff", 60) +
    stroke("M30 505 H1330 M30 1015 H1330", "#d9dcd3", 5);
  return { width: 1360, height: 1500, body: b };
}

/** The layers in order, on a front leg seen from the front. */
function pawLayers(): Diagram {
  const paw = (claws: number[]) =>
    path(
      "M-62 -330 V-70 C-104 -50 -120 0 -112 50 C-108 84 -84 96 -60 90 C-50 116 -14 118 0 98 C14 118 50 116 60 90 C84 96 108 84 112 50 C120 0 104 -50 62 -70 V-330 Z",
      COAT,
      6,
    ) +
    stroke(
      "M-58 88 C-62 60 -60 40 -52 24 M0 96 V22 M58 88 C62 60 60 40 52 24",
      INK,
      5,
    ) +
    claws
      .map(x =>
        path(
          `M${x - 9} ${Math.abs(x) > 50 ? 82 : 102} h18 l-7 26 h-4 Z`,
          "#4a4038",
          3,
        ),
      )
      .join("");
  // everything above the tips of the two middle toes is covered
  const wrap = (fill: string, turns: string, color: string) =>
    path(
      "M-72 -290 V-76 C-118 -52 -132 0 -124 56 C-120 106 -84 112 -62 96 Q-60 48 0 46 Q60 48 62 96 C84 112 120 106 124 56 C132 0 118 -52 72 -76 V-290 Z",
      fill,
      6,
    ) + stroke(turns, color, 5);
  const turns =
    "M-72 -250 L72 -214 M-72 -204 L72 -168 M-72 -158 L72 -122 M-74 -110 L90 -66 M-110 -48 L122 -8 M-126 6 L112 40";
  let b = "";
  const X = [190, 580, 970];
  b += move(
    X[0]!,
    380,
    paw([-88, -30, 30, 88]) +
      `<ellipse cx="0" cy="-96" rx="44" ry="22" fill="#b4472e" stroke="${INK}" stroke-width="4" opacity=".9"/>` +
      `<rect x="-62" y="-150" width="124" height="104" rx="10" fill="${PAD}" stroke="${INK}" stroke-width="5" fill-opacity=".88"/>`,
  );
  b += move(X[1]!, 380, paw([-30, 30]) + wrap(PAD, turns, "#b9b29c"));
  b += move(X[2]!, 380, paw([-30, 30]) + wrap("#8fbbe8", turns, "#4d7fae"));
  const names = [
    ["1. Clean pad", "over the wound"],
    ["2. Soft gauze", "from toes up"],
    ["3. Outer wrap,", "snug, not tight"],
  ];
  names.forEach(([one, two], i) => {
    b +=
      big(X[i]!, 600, one!, "middle", 50) + big(X[i]!, 660, two!, "middle", 50);
  });
  b +=
    big(1180, 80, "Middle", start, 50) +
    big(1180, 138, "toes show", start, 50) +
    lead([1240, 160], [1004, 466]);
  return { width: 1430, height: 700, body: b };
}

export const diagrams: Record<string, () => Diagram> = {
  "gauze-muzzle-three-steps": muzzle,
  "paw-bandage-layers": pawLayers,
};
