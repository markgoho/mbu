import { INK, LINE, type Diagram } from "./draw";
import { colorWheel, onWheel } from "./shared/color-wheel";
import { label } from "./shared/figure";
import { big, box, circle, shape, stroke } from "./shared/shop";

const GREEN = "#7d9a5b";
const BLUE = "#6f93b5";
const RED = "#c8553d";

function wheel(): Diagram {
  const corners = [0, 4, 8].map(i => onWheel(i, 270, 620).join(" "));
  const body =
    colorWheel(620, 600, 300) +
    `<path d="M${corners.join(" L")} Z" fill="none" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` +
    label(620, 630, "Primary", 62) +
    label(620, 700, "colors", 62);
  return { width: 1240, height: 1240, body };
}

const panel = (
  col: number,
  row: number,
  w: number,
  title: string,
  body: string,
  x0 = 0,
) =>
  `<g transform="translate(${x0 + col * w} ${row * 460})"><rect x="10" y="10" width="${w - 20}" height="440" fill="#fff" stroke="${LINE}" stroke-width="4"/>${body}${big(w / 2, 430, title, "middle", 56)}</g>`;

function elements(): Diagram {
  const w = 380;
  const sphere = `<defs><radialGradient id="ball" cx="0.35" cy="0.3" r="0.8"><stop offset="0" stop-color="#fff"/><stop offset="0.5" stop-color="#a5aaa4"/><stop offset="1" stop-color="#3b403c"/></radialGradient></defs><ellipse cx="205" cy="318" rx="130" ry="24" fill="#c4c8c2"/><circle cx="185" cy="195" r="122" fill="url(#ball)"/>`;
  const weave = Array.from({ length: 24 }, (_, n) => {
    const [i, j] = [n % 6, Math.floor(n / 6)];
    const across = (i + j) % 2 === 0;
    return `<g transform="translate(${52 + i * 46} ${80 + j * 60})">${box(0, 0, 46, 60, across ? "#cdb489" : "#a98a5a")}${across ? stroke("M6 20 H40 M6 40 H40", 3) : stroke("M15 8 V52 M31 8 V52", 3)}</g>`;
  }).join("");
  const greys = ["#fff", "#cfd2cd", "#9fa49e", "#6b716b", "#3a3f3b", "#111"];
  const body =
    panel(
      0,
      0,
      w,
      "Line",
      stroke("M50 80 H330", 5) +
        stroke("M50 140 C110 80 160 200 220 140 S310 90 330 140", 8) +
        stroke("M50 235 L105 185 L150 250 L205 185 L255 250 L330 185", 12) +
        stroke("M60 340 L170 285 M190 340 L300 285", 18),
    ) +
    panel(
      1,
      0,
      w,
      "Shape",
      circle(110, 125, 62, BLUE) +
        box(220, 65, 115, 115, RED) +
        shape("M110 225 L180 340 H40 Z", "#e9b949") +
        shape(
          "M275 215 C340 205 355 260 322 285 C350 330 280 355 262 318 C205 335 195 275 235 262 C225 230 250 218 275 215 Z",
          GREEN,
        ),
    ) +
    panel(2, 0, w, "Form", sphere) +
    panel(
      3,
      0,
      w,
      "Value",
      greys.map((g, i) => box(37 + i * 51, 110, 51, 180, g)).join(""),
    ) +
    panel(
      0,
      1,
      w,
      "Space",
      shape("M165 150 H215 L320 350 H60 Z", "#c9ccc6") +
        stroke("M190 165 V190 M190 215 V250 M190 280 V330", 7, "#fff") +
        stroke("M40 150 H340", 5) +
        [
          [70, 330, 1],
          [115, 230, 0.62],
          [142, 178, 0.36],
        ]
          .flatMap(([x, y, s]) => [
            [x!, y!, s!],
            [380 - x!, y!, s!],
          ])
          .map(
            ([x, y, s]) =>
              `<g transform="translate(${x} ${y}) scale(${s})">${box(-7, -60, 14, 60, "#8a6a45")}${circle(0, -92, 44, GREEN)}</g>`,
          )
          .join(""),
      190,
    ) +
    panel(
      1,
      1,
      w,
      "Color",
      ["#d3202e", "#f28a1c", "#f7e017", "#2f9e44", "#1f5fb4", "#6f2f8f"]
        .map((c, i) =>
          box(50 + (i % 3) * 97, 90 + Math.floor(i / 3) * 125, 86, 112, c),
        )
        .join(""),
      190,
    ) +
    panel(2, 1, w, "Texture", weave, 190);
  return { width: w * 4, height: 920, body };
}

/** Half of a goblet whose edge is also a face in profile. */
const FACE =
  "L-250 -330 L-150 -330 C-165 -270 -165 -230 -160 -205 C-158 -185 -120 -150 -78 -112 C-70 -100 -84 -90 -104 -88 C-98 -76 -84 -66 -82 -54 C-80 -44 -92 -40 -98 -34 C-88 -26 -84 -14 -92 -4 C-104 8 -108 14 -100 28 C-90 48 -104 72 -132 84 C-160 96 -172 120 -166 150 C-160 200 -190 240 -250 262";

function vaseAndFaces(): Diagram {
  // One outline, colored two ways. Only the emphasis changes.
  const face = (flip: 1 | -1, fill: string) =>
    `<path transform="scale(${flip} 1)" d="M-330 -330 ${FACE.slice(0)} L-330 330 Z" fill="${fill}"/>`;
  const one = (x: number, vase: string, faces: string) =>
    `<g transform="translate(${x} 375)"><rect x="-330" y="-330" width="660" height="660" fill="${vase}"/>${face(1, faces)}${face(-1, faces)}<rect x="-330" y="-330" width="660" height="660" fill="none" stroke="${INK}" stroke-width="6"/></g>`;
  const body =
    one(375, "#24302a", "#fff") +
    one(1075, "#fff", "#c8553d") +
    big(375, 785, "See the vase", "middle", 58) +
    big(1075, 785, "See the faces", "middle", 58);
  return { width: 1450, height: 820, body };
}

function principles(): Diagram {
  const w = 480;
  const arch = (x: number) =>
    stroke(`M${x} 320 V200 A52 52 0 0 1 ${x + 104} 200 V320`, 24, BLUE);
  const wing = (s: 1 | -1) =>
    `<g transform="translate(240 200) scale(${s} 1)">${shape("M8 -20 C60 -140 190 -140 180 -50 C175 10 90 20 10 10 Z", "#e9a13b")}${shape("M8 14 C80 20 150 60 120 120 C90 160 30 110 8 40 Z", "#e9a13b")}${circle(120, -70, 20, "#fff")}${circle(80, 80, 15, "#fff")}</g>`;
  const dots = Array.from({ length: 15 }, (_, i) =>
    circle(
      80 + (i % 5) * 80,
      100 + Math.floor(i / 3 / 5 + Math.floor(i / 5)) * 100,
      32,
      i === 8 ? "#d3202e" : "#b9beb8",
    ),
  ).join("");
  const body =
    panel(0, 0, w, "Rhythm", [60, 188, 316].map(x => arch(x)).join("")) +
    panel(
      1,
      0,
      w,
      "Balance",
      wing(1) + wing(-1) + box(230, 150, 20, 150, INK, 10),
    ) +
    panel(
      2,
      0,
      w,
      "Proportion",
      stroke("M40 340 H440", 6) +
        box(150, 220, 44, 120, "#8a6a45") +
        circle(172, 150, 112, GREEN) +
        box(338, 285, 70, 55, "#f2efe2") +
        shape("M326 285 L373 245 L420 285 Z", RED),
    ) +
    panel(
      0,
      1,
      w,
      "Variety",
      circle(100, 120, 52, RED) +
        box(190, 70, 100, 100, BLUE) +
        shape("M390 60 L450 170 H330 Z", "#e9b949") +
        shape("M60 330 C60 220 170 220 160 330 Z", GREEN) +
        stroke("M210 310 L245 240 L280 320 L315 240", 16, "#6f2f8f") +
        circle(395, 280, 26, "#fff"),
    ) +
    panel(1, 1, w, "Emphasis", dots) +
    panel(
      2,
      1,
      w,
      "Unity",
      [
        "M10 340 V170 C120 90 200 210 300 150 S430 120 470 160 V340 Z|#c9dbe6",
        "M10 340 V230 C100 170 210 280 310 215 S430 190 470 225 V340 Z|#93b4c9",
        "M10 340 V290 C120 235 210 330 320 275 S430 260 470 285 V340 Z|#5f88a3",
      ]
        .map(s => shape(s.split("|")[0]!, s.split("|")[1]!))
        .join("") + circle(370, 90, 36, "#e4eef4"),
    );
  return { width: w * 3, height: 920, body };
}

export const diagrams = {
  "color-wheel-twelve-hues": wheel,
  "seven-elements-of-art": elements,
  "vase-or-two-faces": vaseAndFaces,
  "six-principles-of-design": principles,
};
