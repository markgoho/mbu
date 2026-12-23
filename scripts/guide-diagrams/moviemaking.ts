import { INK, type Diagram } from "./draw";
import { label, pointer } from "./shared/figure";
import {
  bar,
  big,
  box,
  circle,
  curvedArrow,
  DARK_STEEL,
  shape,
} from "./shared/shop";

/** From above: the camera turns, the tripod does not move. */
function pan(): Diagram {
  const [cx, cy] = [620, 760];
  const view = (a: number, fill: string) =>
    `<g transform="translate(${cx} ${cy}) rotate(${a})"><path d="M0 -60 L-150 -560 H150 Z" fill="${fill}" fill-opacity="0.75" stroke="${INK}" stroke-width="4" stroke-dasharray="14 12"/></g>`;
  const camera = (a: number, fill: string, o = 1) =>
    `<g transform="translate(${cx} ${cy}) rotate(${a})" opacity="${o}">${box(-46, -60, 92, 130, fill, 10)}${shape("M-30 -60 L-40 -104 H40 L30 -60 Z", "#5b6a73")}</g>`;
  const legs = [90, 210, 330]
    .map(a => {
      const t = (a * Math.PI) / 180;
      return bar(
        `M${cx} ${cy} L${(cx + 190 * Math.cos(t)).toFixed(0)} ${(cy + 190 * Math.sin(t)).toFixed(0)}`,
        18,
        DARK_STEEL,
      );
    })
    .join("");
  const body =
    view(-42, "#cfe6f2") +
    view(42, "#f3dfa2") +
    legs +
    camera(-42, "#aab2b5", 0.45) +
    camera(42, "#aab2b5") +
    circle(cx, cy, 14, "#b4472e") +
    curvedArrow(
      `M${cx - 190} ${cy - 260} A320 320 0 0 1 ${cx + 178} ${cy - 268}`,
    ) +
    big(230, 270, "Start", "middle", 64) +
    big(1010, 270, "End", "middle", 64) +
    label(cx, 380, "Pan", 60, "middle", 700) +
    label(880, 850, "Tripod stays put", 54, "start") +
    pointer(870, 850, cx + 14, 890);
  return { width: 1340, height: 990, body };
}

export const diagrams = { "pan-turns-on-the-tripod": pan };
